# Development guide

[Back to the portfolio](../README.md) · [Run locally](../README.md#run-locally)

## Module structure

[index.html](../index.html) contains an empty `.project-grid`, the reusable `#project-card` template, and one entry point.

```html
<script type="module" src="./src/js/main.js" onerror="document.documentElement.classList.remove('enhanced')"></script>
```

| Module | Responsibility |
| --- | --- |
| [projects.js](../src/js/projects.js) | Exports the ordered `projects` array. Each object describes one card, including its preview, technologies, and links. |
| [render.js](../src/js/render.js) | Imports `projects`. Exports `renderProjects()` to populate the grid and `renderCalendar(days)` to update the GitHub chart. |
| [utils.js](../src/js/utils.js) | Exports `clampUnit(value)` to keep progress and tilt values between 0 and 1, and `formatLocalTime(date)` for the IST clock. |
| [main.js](../src/js/main.js) | Calls `init()` after HTML parsing. Renders the cards before connecting navigation, scroll and pointer effects, certificates, email actions, the clock, and calendar refreshes. |

### Named imports and exports

```js
// utils.js
export function clampUnit(value) {
  return Math.max(0, Math.min(1, value));
}
```

```js
// render.js
import { projects } from './projects.js';

export function renderProjects() {
  const grid = document.querySelector('.project-grid');
  const template = document.querySelector('#project-card');
  grid.replaceChildren(...projects.map((project) => createProjectCard(template, project)));
}
```

```js
// main.js
import { renderCalendar, renderProjects } from './render.js';
import { clampUnit, formatLocalTime } from './utils.js';
```

The project cards require JavaScript. The **All repositories** link remains available when scripts are disabled.

## How the site works

- The theme toggle switches between light and dark. The page reads the saved preference before loading the stylesheet to avoid a flash of the wrong palette.
- Desktop cards tilt with the pointer, and a native SVG cursor shows “View ↗” over linked previews. Both effects turn off on touch devices and when visitors prefer reduced motion.
- Certificate cards open a preview with a link to the original file. Press **Esc** to close it. Without JavaScript or dialog support, the original opens directly.
- Visitors can start a Gmail draft, open their mail app, or copy the email address. If clipboard access fails, the page selects the address for manual copying.

### GitHub contribution calendar

[main.js](../src/js/main.js) reads the username from the GitHub link in Achievements. It fetches the past year of activity from the third-party [GitHub Contributions API](https://github-contributions-api.jogruber.de/v4/harshtayde68-cyber?y=last) on page load and **every hour** while the page stays open. No token or scheduled deployment is required.

The [bundled calendar](../assets/github-activity.svg) and dated summary in [index.html](../index.html) appear first. A successful refresh updates the chart, total, date, and alt text together. A failed refresh leaves the current display intact.

## Verification checklist and demo

Follow the [local setup instructions](../README.md#run-locally), open [Selected work](http://127.0.0.1:8000/#projects), and open the browser developer tools.

- [ ] **Separation** — In Sources, locate the project records, rendering functions, utilities, and initialization in their respective files.
- [ ] **Imports and exports** — Follow the named imports from `main.js` to `render.js` and `utils.js`, then from `render.js` to `projects.js`. Check the names against the exports.
- [ ] **HTTP delivery** — In Network, disable caching and reload. Confirm all four JavaScript files return HTTP 200 with a JavaScript MIME type.
- [ ] **Console** — Reload and interact with the site. Check for failed imports, uncaught exceptions, and other errors.
- [ ] **Data and output** — Compare the six cards with the array in order. Check five images, Java Lab’s code, six repository links, four demos, and LogMind AI’s contribution note.

To demonstrate the data flow, temporarily remove the final object in `projects.js`, save, and refresh. Five cards should remain. Undo that edit, save, and refresh to restore Java Lab. No HTML edit is needed.

Change the theme and reload to check that the preference persists. Verify that **View resume** in About opens Google Drive in a new tab. On desktop, hover over cards, expand the contribution note, open a certificate and press **Esc**, then try **Copy email**. At 390 px wide, use the mobile menu to visit Projects and check the single-column layout. With reduced motion enabled, the cards should stay visible without tilt or entrance animations.
