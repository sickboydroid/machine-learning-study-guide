# Maintaining the study guide

## Code map

The root launch scripts delegate to the `mlp` package. Downloaded course materials live in the untracked `courses/` directory; existing direct-root libraries are recognized automatically. Automated tests are grouped under `tests/`.

| File | Responsibility |
| --- | --- |
| `mlp/server.py` | Course catalog, registered file index, loopback HTTP routes, and server lifecycle |
| `mlp/layout.py` | Project paths and course directory layout |
| `mlp/download_progress.py` | Live terminal and browser download status |
| `mlp/platform.py` | Cross-platform file locks, paths, and virtual environment executables |
| `mlp/support.py` | Original course identifiers, shared database schema, and Linux desktop dispatch |
| `mlp/progress.py` | Dated completion history and the current streak |
| `mlp/preferences.py` | Preference defaults, storage, and validation |
| `mlp/backup.py` | Portable, versioned study data export and import |
| `mlp/notebooks.py` | Loopback Jupyter Notebook startup, file URLs, and shutdown |
| `mlp/catalog/ml-specialization.json` | Local path and lesson index for the original ML specialization |
| `mlp/index.html` | Page shell, accessible controls, and icon symbols |
| `mlp/assets/guide.js` | Navigation, filters, progress view, player, and study position |
| `mlp/assets/settings.js`, `mlp/assets/settings.css` | Settings dialog, appearance, study options, and data tools |
| `mlp/assets/completion-chart.js` | Date ranges, monthly aggregation, and the completion chart |
| `mlp/assets/sky.js` | Eclipse event timeline, Canvas fallback, and synthesized sound |
| `mlp/assets/marine.js` | Procedural sea creatures, skin materials and swimming animation |
| `mlp/assets/fleet.js` | On-demand Three.js flyby models and moving parts |
| `mlp/assets/drifters.js` | Perspective rendering and disk lighting for visitors and orbital rubble |
| `mlp/assets/eclipse.js` | Three.js scene, lensing shader and particle system |
| `mlp/assets/guide.css` | Layout, typography, course meters, and responsive styles |
| `mlp/downloads.py` | Pinned public downloads, resumable cache, validated archive import, and offline coverage |
| `mlp/setup.py` | Isolated notebook environment and course setup |

Plyr and the Adwaita Sans variable font are bundled with their licenses under `mlp/assets/plyr` and `mlp/assets/fonts`. The Markdown viewer uses the packages in `mlp/assets/markdown/package-lock.json`. From its folder, run `npm ci` and `npm run build` to regenerate the checked-in renderer. Browser dependencies are local.

Eclipse loads Three.js only when selected. The files in `mlp/assets/three` come from the `three@0.180.0` npm package. To update, copy `build/three.core.min.js`, `build/three.module.min.js` and the package license together. Check both WebGL 2 rendering and the 2D fallback.

The app serves allowlisted UI assets and registered course files. A registered Markdown file can also resolve related files within its course directory. The viewer sanitizes HTML before rendering it.

## State and routes

The combined guide and the original ML guide share `${XDG_STATE_HOME:-~/.local/state}/ml-course-map/progress.sqlite3`. Completion IDs in the original guide are derived from the week ID, item kind, and title. Changing those fields in the JSON changes what an existing checkmark maps to. The guide stores visited files and video positions separately, using identifiers derived from paths relative to each program. On Windows, the default progress database is `%LOCALAPPDATA%/ml-course-map/progress.sqlite3`. Moving the library to another absolute root changes the database namespace. A JSON backup from Settings can transfer study data to the new root.

The browser gets the catalog and stored flags from `GET library`. On launch, an existing server is checked before building a new catalog. A cold launch builds the lesson tree first. The exercise tree indexes once, on the first exercise browse or file search. `GET exercises` lists roots, `GET exercises/index` lists searchable files, and `GET exercises/<id>` lists a folder. The source catalog registers IDs before the deferred index adds exercise files.

`GET coverage` reports the lecture and notebook counts shown by the installer’s verification command.

`GET activity` returns dated completion counts and a streak derived from those dates. Reads and writes share the local 03:00 cutoff in `mlp.support.STUDY_DAY_SQL`. `POST theme/<mode>`, `POST theme-setting/<name>/<value>` and `POST study-setting/<name>/<value>` store preferences in the guide’s SQLite database. `GET backup` exports the current library’s study data using portable course identifiers. `POST backup` validates and merges completions, dates and visits in a transaction, restores preferences, and applies imported resume positions. Save and open actions require the server’s local origin and startup token.

`POST open/<id>` routes registered notebooks to the guide's Jupyter Notebook process. The process starts on the first open, reuses its token-protected loopback address, and exits with the guide. The setup command installs the environment alongside the checkout.

## Verification

- Run `node --test tests/test_eclipse.cjs` to check flyby sequencing, timing and audio envelopes.
- Run the Python suite and `node --check` on changed browser scripts.
- Test with an isolated `XDG_STATE_HOME` and `XDG_RUNTIME_DIR` so test checkmarks and activity cannot affect your own data.
- From a browser, check filtering across more than one course and subsection. Open a lesson, seek, close it, stop the server, and confirm that playback, visited color, and the lesson scroll position survive the restart.
- Mark an item complete with **Hide completed** enabled and confirm the next unfinished item remains reachable. Verify the item appears in the overall total, completion chart, and course total, then undo it.
- Open a notebook from a lesson and another from the exercise library. Confirm both tabs use the same Jupyter server and that the Python kernel can import the course packages.
- Open and close **Settings** from a lesson and confirm the dialog leaves the current route and scroll position in place. Check that Tasks starts off, persists when enabled, and that exporting and importing a backup restores its preferences and dates.
- Check the sidebar at narrow and wide widths, including the collapsed program state and visible course progress. Use reduced-motion mode to check the static player fallback.
- After changing download sources, use a fresh destination for a real download and run it twice. Check that the second run preserves existing files and that a wrong checksum or malformed archive fails before publishing files.

Keep the library folders outside Git tracking. They hold downloaded resources and personal work. Place implementation notes here whenever a change alters the catalog format or storage model.
