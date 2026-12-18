"""Portable, versioned backups of the guide's local study data."""
from datetime import date

from .layout import course_directory
from .platform import display_path
from .preferences import preference_key, resume_store, validated_resume_value

FORMAT = "mlp-study-backup"
VERSION = 1
MAX_BACKUP_BYTES = 8 * 1024 * 1024


def _course_roots(root, directories):
    return {"": display_path(root), **{name: display_path(course_directory(root) / name) for name in directories}}


def export_data(root, directories, ml_directory):
    roots = _course_roots(root, directories)
    names = {path: name for name, path in roots.items()}
    placeholders = ",".join("?" for _ in roots)
    with resume_store() as db:
        if not db.in_transaction:
            db.execute("BEGIN")
        completions = db.execute(f"""SELECT c.course_root, c.item_id, d.study_day
            FROM completed c LEFT JOIN completion_days d USING (course_root, item_id)
            WHERE c.course_root IN ({placeholders}) ORDER BY c.course_root, c.item_id""", tuple(names))
        completed = [{"course": names[course], "item": item, "day": day} for course, item, day in completions]
        resume = dict(db.execute("SELECT key, value FROM guide_resume WHERE guide_root = ? ORDER BY key",
                                 (roots[""],)))
        visits = [item for (item,) in db.execute("SELECT item_id FROM recent_visits WHERE course_root = ? ORDER BY rowid",
                                                (roots[ml_directory],))]
    return {"format": FORMAT, "version": VERSION, "completed": completed, "resume": resume, "recentVisits": visits}


def _item_id(value):
    return isinstance(value, str) and 0 < len(value) <= 256 and not any(ord(char) < 32 for char in value)


def import_data(root, directories, ml_directory, backup):
    roots = _course_roots(root, directories)
    if not isinstance(backup, dict) or backup.get("format") != FORMAT or type(backup.get("version")) is not int or backup["version"] != VERSION:
        raise ValueError("Choose a supported MLP JSON backup.")
    completed, resume, visits = (backup.get(key) for key in ("completed", "resume", "recentVisits"))
    if not isinstance(completed, list) or not isinstance(resume, dict) or not isinstance(visits, list):
        raise ValueError("The backup is missing study data.")
    records = {}
    for record in completed:
        if (not isinstance(record, dict) or not isinstance(record.get("course"), str)
                or record["course"] not in roots or not _item_id(record.get("item")) or "day" not in record):
            raise ValueError("The backup contains an invalid completion.")
        day = record["day"]
        if day is not None:
            if not isinstance(day, str) or date.fromisoformat(day).isoformat() != day:
                raise ValueError("The backup contains an invalid completion date.")
        key = roots[record["course"]], record["item"]
        if key in records:
            raise ValueError("The backup contains duplicate completions.")
        records[key] = day
    resume = {key: validated_resume_value(key, value) for key, value in resume.items()}
    if not all(_item_id(item) for item in visits):
        raise ValueError("The backup contains an invalid visit.")

    with resume_store() as db:
        if not db.in_transaction:
            db.execute("BEGIN IMMEDIATE")
        for (course, item), day in records.items():
            key = course, item
            added = db.execute("INSERT OR IGNORE INTO completed VALUES (?, ?)", key).rowcount
            existing = db.execute("SELECT study_day FROM completion_days WHERE course_root = ? AND item_id = ?", key).fetchone()
            if added and day is None:
                # Legacy completions may have no known date; importing must not create a streak.
                db.execute("DELETE FROM completion_days WHERE course_root = ? AND item_id = ?", key)
                db.execute("DELETE FROM completion_undos WHERE course_root = ? AND item_id = ?", key)
            elif day is not None and (added or existing is None):
                db.execute("INSERT OR IGNORE INTO completion_days VALUES (?, ?, ?)", (*key, day))
                db.execute("UPDATE completion_days SET study_day = ? WHERE course_root = ? AND item_id = ?", (day, *key))
        # Replace preferences (including implicit defaults), merge visit and resume positions.
        current_keys = db.execute("SELECT key FROM guide_resume WHERE guide_root = ?", (roots[""],)).fetchall()
        db.executemany("DELETE FROM guide_resume WHERE guide_root = ? AND key = ?",
                       [(roots[""], key) for (key,) in current_keys if preference_key(key)])
        db.executemany("""INSERT INTO guide_resume VALUES (?, ?, ?)
            ON CONFLICT (guide_root, key) DO UPDATE SET value = excluded.value""",
                       [(roots[""], key, value) for key, value in resume.items()])
        db.executemany("INSERT OR IGNORE INTO recent_visits VALUES (?, ?)", [(roots[ml_directory], item) for item in visits])
    return {"completed": len(records)}
