"""Project paths and the course library layout."""
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent
PROJECT_ROOT = APP_DIR.parent
ML_DIR = "Machine Learning Specialization"
DL_DIR = "Deep Learning Specialization"
MIT_DIR = "MIT 6.S191 - Introduction to Deep Learning"
FAST_DIR = "fast.ai - Practical Deep Learning for Coders"
PROGRAM_DIRECTORIES = dict(ml=ML_DIR, dl=DL_DIR, mit=MIT_DIR, fast=FAST_DIR)


def course_directory(root):
    """Use the organized course folder and recognize existing direct-root libraries."""
    nested = root / "courses"
    if nested.exists() or not any((root / name).is_dir() for name in PROGRAM_DIRECTORIES.values()):
        return nested
    return root
