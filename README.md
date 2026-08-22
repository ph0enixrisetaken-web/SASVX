# ARASAKA // STUDY DIVISION

GitHub Pages-ready build of the ARASAKA Study web app.

## Run locally
Open `index.html` in a browser. For the most reliable local behavior, use a simple static server (for example VS Code Live Server).

## GitHub Pages
Upload the whole project preserving the folder structure, then enable GitHub Pages from the repository settings. The entry point is `index.html`.

## Structure
- `index.html` — page markup and app layout
- `css/` — visual layers, separated to reduce future breakage
- `js/00-theme-boot.js` — very early theme/bootstrap logic
- `js/10-app.js` — current application logic kept in execution order for compatibility
- `assets/` — reserved for future icons, corp assets, and audio

## Safe development rule
Keep the existing localStorage keys and script order unless you deliberately migrate state.


## Architecture v2
- `js/01-state.js` — shared state, persistence, themes, grade bands and utilities
- `js/02-achievements.js` — achievement tree, unlock logic, reward overlay and corp broadcasts
- `js/03-profile.js` — profile identity, XP, level-up and corp identity
- `js/04-reminders.js` — dashboard "days since last grade" widget + optional browser notifications
- `js/05-voice.js` — voice input for the score field (Web Speech API, degrades gracefully if unsupported)
- `js/06-pdf-report.js` — PDF report export (lazy-loads html2canvas + jsPDF from CDN on demand)
- `js/10-app.js` — analytics, settings, CRUD, navigation and rendering orchestration
- `js/00-chart-loader.js` — lazy Chart.js loader; graphs are loaded only when requested

The project remains a static GitHub Pages site.

## Performance / v2 refactor
- Chart.js is lazy-loaded only when the Charts page is opened.
- PDF export libraries (html2canvas, jsPDF) are lazy-loaded only when "Отчёт PDF" is pressed.
- The large Arasaka sigil is stored as a cached asset instead of two duplicated base64 payloads inside `index.html`, and is compressed/downscaled.
- Feature logic is split into state, achievements, profile/XP, reminders, voice input, PDF export, and app/UI orchestration files.

## Security notes
- All user-supplied text (imported JSON fields, grade-band labels, work types) is HTML-escaped before being inserted into the page, to avoid stored self-XSS via the import/export feature.
- Imported `type` values are validated against the fixed list of work types instead of being trusted as-is.

## Reminders — honesty note
This is a static site with no backend, so there is no true background push notification when the browser is fully closed. The "days since last grade" widget on the dashboard always works (no permission needed). The optional browser notification only fires while a tab with the site is open (checked on load and every 30 minutes).

