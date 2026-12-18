"""Live transfer statistics shared by the terminal and the local study guide."""
from contextlib import contextmanager
import json
import os
from pathlib import Path
import shutil
import sys
from threading import Event, Lock, Thread
from time import monotonic, time


PROGRESS_FILE = "download-progress.json"
SETUP_PROGRESS_FILE = "setup-progress.json"
_active = None


def byte_size(size):
    for unit in ("B", "KiB", "MiB", "GiB", "TiB"):
        if size < 1024 or unit == "TiB":
            return f"{size:.1f} {unit}" if unit != "B" else f"{size:.0f} B"
        size /= 1024


def duration(seconds):
    seconds = max(0, int(seconds))
    hours, rest = divmod(seconds, 3600)
    minutes, seconds = divmod(rest, 60)
    return f"{hours}h {minutes:02}m" if hours else f"{minutes:02}m {seconds:02}s"


def bar(fraction, width=12):
    filled = int(max(0, min(1, fraction)) * width)
    return "[" + "#" * filled + "-" * (width - filled) + "]"


class Transfer:
    def __init__(self, reporter, name):
        self.reporter = reporter
        self.name = name
        self.done = 0
        self.total = None
        self.rate = None
        self.eta = None
        self.last = monotonic()
        self.sample = None

    def update(self, done, total=None, speed=None, eta=None):
        with self.reporter.lock:
            now = monotonic()
            elapsed = now - self.last
            if speed is None and elapsed >= .25 and self.sample is not None:
                measured = max(0, done - self.sample) / elapsed
                self.rate = measured if self.rate is None or done < self.sample else self.rate * .5 + measured * .5
            elif speed is not None:
                self.rate = max(0, speed)
            if elapsed >= .25 or self.sample is None or speed is not None:
                self.last = now
                self.sample = done
            self.done = done
            self.total = total if total and total >= done else None
            self.eta = eta if eta is not None and eta >= 0 else (
                max(0, self.total - done) / self.rate if self.total and self.rate else None)

    def snapshot(self):
        return {"name": self.name, "downloaded": self.done, "total": self.total,
                "speed": self.rate, "eta": self.eta}


class ProgressReporter:
    def __init__(self, path=None, title="Downloading course materials", display=True):
        self.path = path
        self.display = display
        self.lock = Lock()
        self.stop_event = Event()
        self.transfers = []
        self.state = "running"
        self.phase = title
        self.finished = 0
        self.jobs = None
        self.failed = 0
        self.line_width = 0
        self.last_log = 0
        self.worker = Thread(target=self._run, daemon=True)

    def start(self):
        self.refresh(force=True)
        self.worker.start()

    def set_phase(self, name, jobs=None):
        with self.lock:
            self.phase = name
            self.jobs = jobs
            self.finished = self.failed = 0
        self.refresh(force=True)

    def completed_job(self, failed):
        with self.lock:
            self.finished += 1
            self.failed += int(failed)

    def snapshot(self):
        return {"state": self.state, "phase": self.phase, "finished": self.finished,
                "jobs": self.jobs, "failed": self.failed, "updated": time(),
                "transfers": [transfer.snapshot() for transfer in self.transfers]}

    def _clear(self):
        if self.line_width:
            print("\r" + " " * self.line_width + "\r", end="", flush=True)
            self.line_width = 0

    def message(self, message):
        with self.lock:
            self._clear()
            print(message, flush=True)

    def _line(self, data):
        text = data["phase"]
        if data["jobs"]:
            text += f" {bar(data['finished'] / data['jobs'])} {data['finished']}/{data['jobs']}"
        transfers = data["transfers"]
        if transfers:
            active = transfers[int(monotonic() // 4) % len(transfers)]
            size, total = active["downloaded"], active["total"]
            label = active["name"]
            info = f"{bar(size / total, 10)} {size / total:.0%}" if total else byte_size(size)
            speed = byte_size(active["speed"]) + "/s" if active["speed"] is not None else "calculating"
            eta = duration(active["eta"]) if active["eta"] is not None else "--"
            text += f" | {label} {info} | {speed} | ETA {eta}"
            if len(transfers) > 1:
                text += f" | {len(transfers)} active"
        return text

    def refresh(self, force=False):
        with self.lock:
            data = self.snapshot()
            if self.path is not None:
                try:
                    temporary = self.path.with_name(self.path.name + f".{os.getpid()}.tmp")
                    temporary.write_text(json.dumps(data), encoding="utf-8")
                    temporary.replace(self.path)
                except OSError:
                    # The terminal display continues if the optional status file is unavailable.
                    pass
            if not self.display:
                return
            if sys.stdout.isatty():
                width = shutil.get_terminal_size((100, 24)).columns - 1
                line = self._line(data)
                if len(line) > width and data["transfers"]:
                    # Keep the key metrics visible even in narrow terminals.
                    transfer = data["transfers"][int(monotonic() // 4) % len(data["transfers"])]
                    total = transfer["total"]
                    progress = f"{bar(transfer['downloaded'] / total, 8)} {transfer['downloaded'] / total:.0%}" if total else byte_size(transfer["downloaded"])
                    speed = byte_size(transfer["speed"]) + "/s" if transfer["speed"] is not None else "calculating"
                    eta = duration(transfer["eta"]) if transfer["eta"] is not None else "--"
                    metrics = f" {progress} | {speed} | ETA {eta}"
                    label = transfer["name"]
                    if data["jobs"]:
                        label = f"{data['finished']}/{data['jobs']} · " + label
                    available = max(0, width - len(metrics))
                    line = label[:available] + metrics if available else metrics.strip()
                line = line[:width]
                print("\r" + line.ljust(self.line_width), end="", flush=True)
                self.line_width = len(line)
            elif force or monotonic() - self.last_log >= 10:
                print(self._line(data), flush=True)
                self.last_log = monotonic()

    def _run(self):
        while not self.stop_event.wait(1):
            self.refresh()

    def finish(self, state):
        self.stop_event.set()
        self.worker.join()
        with self.lock:
            self.state = state
            self._clear()
        self.refresh(force=True)
        with self.lock:
            self._clear()
            if self.display:
                print(f"Download {state}.", flush=True)


@contextmanager
def reporting(path=None, title="Downloading course materials", *, display=True):
    global _active
    previous = _active
    reporter = ProgressReporter(path, title, display)
    _active = reporter
    reporter.start()
    try:
        yield reporter
    except Exception:
        reporter.state = "failed"
        raise
    finally:
        reporter.finish(reporter.state if reporter.state != "running" else "interrupted")
        _active = previous


@contextmanager
def track_transfer(name):
    if _active is None:
        with reporting(title=name) as reporter:
            with track_transfer(name) as transfer:
                yield transfer
            reporter.state = "completed"
        return
    reporter = _active
    transfer = Transfer(reporter, name)
    with reporter.lock:
        reporter.transfers.append(transfer)
    try:
        yield transfer
    finally:
        with reporter.lock:
            reporter.transfers.remove(transfer)


def set_phase(name, jobs=None):
    if _active is not None:
        _active.set_phase(name, jobs)


def completed_job(failed):
    if _active is not None:
        _active.completed_job(failed)


def message(text):
    if _active is not None:
        _active.message(text)
    else:
        print(text, flush=True)


def read_progress(cache):
    """Return the most recent live setup or course report, aging out abrupt exits."""
    reports = []
    for filename in (PROGRESS_FILE, SETUP_PROGRESS_FILE):
        try:
            data = json.loads((Path(cache) / filename).read_text(encoding="utf-8"))
            if data["state"] == "running" and time() - data["updated"] > 15:
                data["state"] = "interrupted"
            reports.append(data)
        except (OSError, ValueError, KeyError, TypeError):
            continue
    return max(reports, key=lambda data: (data["state"] == "running", data["updated"]), default=None)
