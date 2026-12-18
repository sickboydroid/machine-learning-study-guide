#!/usr/bin/env python3
"""Launch MLP and resume course downloads from an application-menu shortcut."""
import argparse
import os
from pathlib import Path
import subprocess
import sys

from .layout import APP_DIR, PROJECT_ROOT
from .notebooks import NOTEBOOK_ENV
from .platform import WINDOWS, environment_bin, lock_file


HERE = PROJECT_ROOT
CACHE = HERE / ".course-downloads"
DOWNLOAD_LOG = CACHE / "shortcut-download.log"
OFFLINE_READY = NOTEBOOK_ENV / "mlp-offline-ready"


def desktop_value(value):
    return str(value).replace("\\", "\\\\").replace("\n", "\\n").replace("\r", "\\r").replace("\t", "\\t")


def desktop_argument(value):
    value = str(value).replace("%", "%%")
    quoted = "".join("\\" + char if char in '\\"$`' else char for char in value)
    return desktop_value(f'"{quoted}"')


def install_linux_shortcut():
    data = Path(os.environ.get("XDG_DATA_HOME", ""))
    if not data.is_absolute():
        data = Path.home() / ".local" / "share"
    entry = data / "applications" / "io.github.sickboydroid.mlp-study.desktop"
    entry.parent.mkdir(parents=True, exist_ok=True)
    command = " ".join(map(desktop_argument, (sys.executable, HERE / "study_shortcut.py", "--launch")))
    icon = desktop_value(APP_DIR / "assets" / "guide-icon.svg")
    entry.write_text(
        f"[Desktop Entry]\nType=Application\nName=MLP · Machine Learning Path\n"
        f"Comment=Study machine learning and download course materials\nExec={command}\n"
        f"Icon={icon}\nTerminal=true\nCategories=Education;Science;\n",
        encoding="utf-8",
    )
    print(f"Installed the MLP application shortcut at {entry}")


def download():
    with (CACHE / "shortcut.lock").open("a+b") as lock:
        try:
            lock_file(lock)
        except BlockingIOError:
            return 0
        if OFFLINE_READY.is_file():
            return 0

        notebook = environment_bin(NOTEBOOK_ENV) / ("jupyter-notebook.exe" if WINDOWS else "jupyter-notebook")
        script = "download_courses.py" if notebook.is_file() else "setup_study_guide.py"
        with DOWNLOAD_LOG.open("w", encoding="utf-8") as log:
            result = subprocess.run(
                [sys.executable, "-u", HERE / script],
                stdout=log, stderr=subprocess.STDOUT,
                env={**os.environ, "PYTHONUTF8": "1"},
            )
            if result.returncode:
                print("\nCourse download incomplete. Open MLP again to resume.", file=log)
            else:
                OFFLINE_READY.touch()
        return result.returncode


def launch():
    if not OFFLINE_READY.is_file():
        try:
            CACHE.mkdir(exist_ok=True)
            options = (
                {"creationflags": subprocess.CREATE_NEW_PROCESS_GROUP | subprocess.CREATE_NO_WINDOW}
                if WINDOWS else {"start_new_session": True}
            )
            subprocess.Popen(
                [sys.executable, HERE / "study_shortcut.py", "--download"],
                stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                **options,
            )
            print(f"Course download progress: {DOWNLOAD_LOG}", flush=True)
        except OSError as error:
            print(f"Could not start the course download: {error}", file=sys.stderr)
    return subprocess.call([sys.executable, HERE / "ml_learning_path.py"])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    actions = parser.add_mutually_exclusive_group(required=True)
    actions.add_argument("--install", action="store_true", help="Install the Linux application-menu shortcut")
    actions.add_argument("--launch", action="store_true", help="Open MLP and resume course downloads")
    actions.add_argument("--download", action="store_true", help=argparse.SUPPRESS)
    args = parser.parse_args()

    if args.install:
        if not sys.platform.startswith("linux"):
            parser.error("On Windows, use start-mlp.cmd -InstallShortcut.")
        install_linux_shortcut()
        return 0
    return download() if args.download else launch()


if __name__ == "__main__":
    sys.exit(main())
