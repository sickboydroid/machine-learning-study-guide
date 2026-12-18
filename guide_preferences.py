"""Defaults and validation for persisted MLP preferences."""
from contextlib import contextmanager
import re

from guide_support import progress_store

DEFAULT_THEME = "eclipse"
THEMES = {"system", "light", "dark", "sepia", "aubergine", "eclipse"}
THEME_TOGGLE_DEFAULTS = {"motion": None, "ambient": False, "chimes": True}
THEME_SETTINGS_DEFAULTS = {**THEME_TOGGLE_DEFAULTS, "volume": 35}
STUDY_SETTINGS_DEFAULTS = {"lab-tasks": False, "hide-completed": False}
LEGACY_THEMES = {"orbit": "eclipse", "dawn": "eclipse", "glacier": "light",
                 "blush": "sepia", "midnight": "dark", "glossy": "aubergine"}


@contextmanager
def resume_store():
    with progress_store() as db:
        db.execute("""CREATE TABLE IF NOT EXISTS guide_resume (
            guide_root TEXT NOT NULL,
            key TEXT NOT NULL,
            value TEXT NOT NULL,
            PRIMARY KEY (guide_root, key)
        )""")
        yield db


def preference_key(key):
    return key in {"theme", "sidebar"} or key.startswith(("theme/", "study/"))


def validated_resume_value(key, value):
    """Validate the portable storage format independently of downloaded materials."""
    if not isinstance(key, str) or not isinstance(value, str):
        raise ValueError("Invalid saved preference or position.")
    if key == "theme":
        value = LEGACY_THEMES.get(value, value)
        valid = value in THEMES
    elif key == "theme/volume":
        valid = bool(re.fullmatch(r"\d{1,3}", value)) and 0 <= int(value) <= 100
    elif key.startswith("theme/"):
        valid = key.removeprefix("theme/") in THEME_TOGGLE_DEFAULTS and value in {"0", "1"}
    elif key.startswith("study/"):
        valid = key.removeprefix("study/") in STUDY_SETTINGS_DEFAULTS and value in {"0", "1"}
    elif key == "sidebar":
        valid = bool(re.fullmatch(r"\d{3}", value)) and 220 <= int(value) <= 528
    elif key == "week":
        valid = bool(re.fullmatch(r"[a-z0-9-]+/w\d{1,3}(?:/[a-z0-9-]{1,100}/(?:\d{1,6}|-))?", value))
    elif re.fullmatch(r"visited/[a-f0-9]{24}", key):
        valid = value == "1"
    else:
        valid = (bool(re.fullmatch(r"[a-f0-9]{24}", key)) and
                 bool(re.fullmatch(r"\d{1,5}", value)) and int(value) <= 86400)
    if not valid:
        raise ValueError("Invalid saved preference or position.")
    return value
