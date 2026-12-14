# Golemite's website

This branch is the website, served by GitHub Pages at https://shedris-ship-it.github.io/golemite-releases/. The installers are under [Releases](https://github.com/shedris-ship-it/golemite-releases/releases/latest).

Plain files, no build step: what is here is what is served.

| File | What it is |
| --- | --- |
| `index.html` | The home page: what Golemite does, the characters, the price, questions |
| `privacy.html` | The privacy page, the same promises as `PRIVACY.md` in the app |
| `js/config.js` | The Plus checkout link, the customer portal link and the support email. All three are also written straight into `index.html` (and the email into `privacy.html`) so they show without JavaScript: change them in both places |
| `js/site.js` | The character picker, the newest download (asked of GitHub's API), the Plus button |
| `js/golem.js`, `css/golem.css` | The mascot, taken from the app (`src/renderer/golem.ts`, `static/golem.css`) so the site draws the same golem |
| `fonts/` | Inter, under the SIL Open Font License (`fonts/LICENSE.txt`) |

Every claim on the site is checked against the app or the service it names. When the app changes (a new pack, a new brain, a price), the pages change with it.
