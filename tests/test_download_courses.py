from contextlib import redirect_stdout
from io import BytesIO, StringIO
import hashlib
from pathlib import Path
import shutil
import stat
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import Mock, patch
import zipfile

from mlp.downloads import (
    WINDOWS, archive_path, archives_in, course_parser, download, guide, https_file, import_archive, merge,
    sha256, unpack, video_jobs, response_size, update_aria_progress, update_ytdlp_progress,
)
from mlp.download_progress import PROGRESS_FILE, ProgressReporter, Transfer, read_progress
from mlp.platform import library_path
from mlp.support import course_sources


class ImportTests(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(TemporaryDirectory()))
        self.cache = self.root / "cache"
        self.cache.mkdir()
        self.archive = self.root / "course.zip"

    def write_zip(self, entries):
        with zipfile.ZipFile(self.archive, "w") as file:
            for name, data in entries:
                file.writestr(name, data)

    def test_import_and_retry_preserve_existing_study_files(self):
        self.write_zip([("bundle/1. machine-learning/lesson.mp4", b"video"),
                        ("bundle/exercise/lab.ipynb", b"notebook")])
        import_archive("ml", str(self.archive), sha256(self.archive), self.root, self.cache)
        target = guide.course_directory(self.root) / guide.ML_DIR / "exercise" / "lab.ipynb"
        self.assertEqual(target.read_bytes(), b"notebook")
        target.write_bytes(b"user work")
        import_archive("ml", str(self.archive), sha256(self.archive), self.root, self.cache)
        self.assertEqual(target.read_bytes(), b"user work")

    def test_remote_archives_require_a_checksum(self):
        with self.assertRaisesRegex(ValueError, "Supply --sha256"):
            import_archive("dl", "https://example.com/export.zip", "", self.root, self.cache)

    def test_archive_checksum_mismatch_leaves_library_untouched(self):
        self.write_zip([("bundle/1. machine-learning/lesson.mp4", b"video")])
        with self.assertRaisesRegex(ValueError, "SHA-256"):
            import_archive("ml", str(self.archive), "0" * 64, self.root, self.cache)
        self.assertFalse((guide.course_directory(self.root) / guide.ML_DIR).exists())

    def test_reject_traversal_and_special_files(self):
        self.write_zip([("../escaped", b"file")])
        with self.assertRaisesRegex(ValueError, "unsafe"):
            unpack(self.archive, self.cache)
        link = zipfile.ZipInfo("link")
        link.external_attr = (stat.S_IFLNK | 0o777) << 16
        self.write_zip([(link, b"../escape")])
        with self.assertRaisesRegex(ValueError, "symbolic link"):
            unpack(self.archive, self.cache)
        self.assertFalse((self.root / "escaped").exists())

    def test_merge_preserves_existing_folders_and_rejects_symlink_targets(self):
        stage = self.root / "stage"
        stage.mkdir()
        (stage / "notes.txt").write_text("course")
        target = self.root / "target"
        try:
            target.symlink_to(self.cache, target_is_directory=True)
        except OSError as error:
            if getattr(error, "winerror", None) == 1314:
                self.skipTest("Windows cannot create symlinks for this user")
            raise
        with self.assertRaisesRegex(OSError, "symbolic link"):
            merge(stage, target)
        self.assertFalse((self.cache / "notes.txt").exists())

    def test_public_aliases_become_regular_in_tree_files(self):
        alias = zipfile.ZipInfo("book/clean/images")
        alias.external_attr = (stat.S_IFLNK | 0o777) << 16
        self.write_zip([("book/images/chart.png", b"picture"), (alias, b"../images")])
        unpack(self.archive, self.cache, public_links=True)
        image = self.cache / "book/clean/images/chart.png"
        self.assertEqual(image.read_bytes(), b"picture")
        self.assertFalse(image.parent.is_symlink())

    def test_find_named_archives_and_choose_explicit_override(self):
        (self.root / "ml.zip").touch()
        (self.root / "dl.tar.gz").touch()
        self.assertEqual(set(archives_in(self.root)), {"ml", "dl"})
        (self.root / "ml.tgz").touch()
        with self.assertRaisesRegex(ValueError, "Multiple archives"):
            archives_in(self.root)
        self.assertEqual(archives_in(self.root, {"ml"}), {"dl": str(self.root / "dl.tar.gz")})

    def test_windows_course_names_match_the_public_dataset_paths(self):
        name = next(item[0] for item in course_sources()["dl_data_files"] if ":" in item[0])
        self.assertIn(":", archive_path(name, windows=False).parts[0])
        self.assertNotIn(":", archive_path(name, windows=True).parts[0])
        self.assertEqual(archive_path(name, windows=False).parts[1:], archive_path(name, windows=True).parts[1:])
        with self.assertRaises(ValueError):
            archive_path("lab/notes.txt:extra", windows=True)

    @unittest.skipUnless(WINDOWS, "Tests Windows extended-length paths")
    def test_import_preserves_long_windows_course_paths(self):
        name = "bundle/1. machine-learning/" + "/".join(["lesson-" + "a" * 90] * 3) + "/lesson.mp4"
        self.write_zip([(name, b"video")])
        root = library_path(self.root)
        self.addCleanup(shutil.rmtree, guide.course_directory(root) / guide.ML_DIR, ignore_errors=True)
        import_archive("ml", str(self.archive), "", root, root / "cache")
        target = guide.course_directory(root) / guide.ML_DIR / name.removeprefix("bundle/")
        self.assertGreater(len(str(target)), 260)
        self.assertEqual(target.read_bytes(), b"video")


class DownloadSourcesTests(unittest.TestCase):
    def test_https_fallback_resumes_without_curl(self):
        cache = Path(self.enterContext(TemporaryDirectory()))
        url = "https://example.com/archive.zip"
        destination = cache / hashlib.sha256(url.encode()).hexdigest()
        partial = destination.with_suffix(".part")
        partial.write_bytes(b"first ")
        response = BytesIO(b"second")
        response.status = 206
        response.headers = {"Content-Range": "bytes 6-11/12", "Content-Length": "6"}
        opener = Mock()
        opener.open.return_value = response
        with patch("mlp.downloads.shutil.which", return_value=None), \
                patch("mlp.downloads.build_opener", return_value=opener):
            result = https_file(url, cache, hashlib.sha256(b"first second").hexdigest())
        self.assertEqual(result, destination)
        self.assertEqual(result.read_bytes(), b"first second")
        self.assertEqual(opener.open.call_args.args[0].get_header("Range"), "bytes=6-")

    def test_download_progress_parsers(self):
        headers = "HTTP/1.1 302 Found\r\nContent-Length: 10\r\n\r\nHTTP/2 206\r\nContent-Range: bytes 500-999/1000\r\n\r\n"
        self.assertEqual(response_size(headers), 1000)
        self.assertEqual(response_size("HTTP/2 200\ncontent-length: 500\n\n"), 500)
        reporter = ProgressReporter()
        progress = Transfer(reporter, "Lecture")
        update_ytdlp_progress(progress, "250|NA|1000|125|6")
        self.assertEqual(progress.snapshot(), {"name": "Lecture", "downloaded": 250, "total": 1000,
                                               "speed": 125, "eta": 6})
        update_aria_progress(progress, "[#ab123 1MiB/4MiB(25%) CN:2 DL:1MiB ETA:3s]")
        self.assertEqual(progress.snapshot()["downloaded"], 1024**2)
        self.assertEqual(progress.snapshot()["total"], 4 * 1024**2)
        self.assertEqual(progress.snapshot()["eta"], 3)

    def test_download_progress_snapshot_ages_out_interrupted_sessions(self):
        cache = Path(self.enterContext(TemporaryDirectory()))
        reporter = ProgressReporter(cache / PROGRESS_FILE, display=False)
        progress = Transfer(reporter, "Example")
        reporter.transfers.append(progress)
        progress.update(512, 2048, 256)
        reporter.refresh()
        self.assertEqual(read_progress(cache)["transfers"][0]["eta"], 6)
        with patch("mlp.download_progress.time", return_value=read_progress(cache)["updated"] + 30):
            self.assertEqual(read_progress(cache)["state"], "interrupted")

    def test_setup_with_no_course_downloads_creates_folder_layout(self):
        root = Path(self.enterContext(TemporaryDirectory()))
        parser = course_parser()
        args = parser.parse_args(["--root", str(root), "--skip-public"])
        with redirect_stdout(StringIO()):
            self.assertEqual(download(args, parser), 0)
        self.assertTrue((guide.course_directory(root) / guide.ML_DIR / "1. machine-learning").is_dir())
        self.assertTrue((guide.course_directory(root) / guide.DL_DIR / "1. Neural Networks and Deep Learning" / "lectures").is_dir())
        self.assertTrue((guide.course_directory(root) / guide.MIT_DIR / "slides").is_dir())
        self.assertTrue((guide.course_directory(root) / guide.FAST_DIR / "lectures" / "Part 2").is_dir())
    def test_sources_cover_every_catalog_video(self):
        root = Path(self.enterContext(TemporaryDirectory()))
        jobs = dict(video_jobs(root, course_sources(), ("ml", "mit", "fast")))
        catalog = guide.legacy.COURSE
        expected_ml = {
            guide.course_directory(root) / guide.ML_DIR / catalog["paths"][row["path"]]
            for course in catalog["courses"] for week in course["weeks"]
            for group in week["groups"] for row in group["rows"] if row["kind"] == "video"
        }
        self.assertEqual({path for path in jobs if path.is_relative_to(guide.course_directory(root) / guide.ML_DIR)}, expected_ml)
        self.assertEqual(len(jobs), len(expected_ml) + 9 + 26)
        self.assertTrue(all(jobs.values()))

        existing = next(iter(expected_ml))
        existing.parent.mkdir(parents=True)
        existing.write_bytes(b"studying")
        self.assertNotIn(existing, dict(video_jobs(root, course_sources(), ("ml",))))

    def test_verify_selected_program_reports_incomplete_without_creating_cache(self):
        root = Path(self.enterContext(TemporaryDirectory()))
        parser = course_parser()
        args = parser.parse_args(["--root", str(root), "--verify", "--only", "dl"])
        output = StringIO()
        with redirect_stdout(output):
            self.assertEqual(download(args, parser), 2)
        self.assertEqual(len(output.getvalue().splitlines()), 1)
        self.assertTrue(output.getvalue().startswith("dl"))
        self.assertFalse((root / ".course-downloads").exists())


if __name__ == "__main__":
    unittest.main()
