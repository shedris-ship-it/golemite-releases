# Golemite's website

This branch is the website, served by GitHub Pages at https://shedris-ship-it.github.io/golemite-releases/. The installers are under [Releases](https://github.com/shedris-ship-it/golemite-releases/releases/latest).

Plain files, no build step: what is here is what is served.

| File | What it is |
| --- | --- |
| `index.html` | The home page: the cast, the try-it demo, what Golemite does, the characters, the price, questions |
| `privacy.html` | The privacy page: what the app sends and keeps, in plain words |
| `js/config.js` | The Plus checkout link, the customer portal link and the support email. All three are also written straight into `index.html` (and the email into `privacy.html`) so they show without JavaScript: change them in both places |
| `js/data.js` | The sixteen characters with their lines, and the stones. Made from the app's own lists (`RUNES` and `STONES` in `src/shared.ts`, `VOICES` in `src/main/persona.ts`): make it again when they change, never edit it by hand |
| `js/site.js` | The character pickers, the demo, the voice samples, the newest download (asked of GitHub's API), the Plus button |
| `js/golem.js`, `css/golem.css` | The mascot, taken from the app (`src/renderer/golem.ts`, `static/golem.css`) so the site draws the same golem. Redo both when the mascot changes |
| `audio/` | Each character saying its hello line (and a second line), recorded through the app's own voice code (`LiveVoiceLine`) with that character's voice, and checked against a transcript |
| `img/session*.webp` | The app's window in a staged session. Take them again when the window changes |
| `fonts/` | Inter and Fraunces, under the SIL Open Font License (`fonts/LICENSE.txt`) |

Every claim on the site is checked against the app or the service it names. When the app changes (a new pack, a new brain, a price), the pages change with it.
