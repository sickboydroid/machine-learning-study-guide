"""Read dated completions for the courses in the current library."""
from collections import Counter
from datetime import date, timedelta

from guide_support import STUDY_DAY_SQL, progress_store


def completion_history(library, today=None):
    tracked_steps = set(library.keys.values())
    roots = sorted({root for root, _ in tracked_steps})
    completions = Counter()
    with progress_store() as db:
        today = today or date.fromisoformat(db.execute(f"SELECT {STUDY_DAY_SQL}").fetchone()[0])
        if roots:
            placeholders = ",".join("?" for _ in roots)
            rows = db.execute(f"SELECT course_root, item_id, study_day FROM completion_days "
                              f"WHERE course_root IN ({placeholders})", roots)
            for root, item, stored_day in rows:
                if (root, item) not in tracked_steps:
                    continue
                try:
                    day = date.fromisoformat(stored_day)
                except (ValueError, TypeError):
                    continue
                if day <= today:
                    completions[day] += 1

    one_day = timedelta(days=1)
    dated = sorted(completions.items())
    streaks = []
    previous_day = None
    for day, count in dated:
        if previous_day is None or day - previous_day != one_day:
            streaks.append({"start": day.isoformat(), "days": 0, "completed": 0})
        streak = streaks[-1]
        streak["end"] = day.isoformat()
        streak["days"] += 1
        streak["completed"] += count
        previous_day = day
    current = streaks.pop() if previous_day is not None and today - previous_day <= one_day else None
    start = today - timedelta(days=29)
    return {
        "currentStreak": current["days"] if current else 0,
        "currentStreakDetails": current,
        "pastStreaks": streaks[::-1],
        "completedToday": completions[today],
        "history": [{"day": day.isoformat(), "completed": count}
                    for day, count in dated if day < start],
        "days": [{"day": day.isoformat(), "completed": completions[day]}
                 for day in (start + offset * one_day for offset in range(30))],
    }
