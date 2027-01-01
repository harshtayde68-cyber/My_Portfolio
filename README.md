# Harsh Tayde’s portfolio

[Visit the portfolio](https://harsh-tayde.web.app/) · [GitHub](https://github.com/harshtayde68-cyber) · [LinkedIn](https://www.linkedin.com/in/harsh-tayde-b351b2410/) · [Email](mailto:harshtayde68@gmail.com)

I’m Harsh, a computer science student specializing in AI and machine learning at Bosscoder School of Technology in Bengaluru. This is where I share my frontend projects, hackathon work, and Java exercises.

I built the portfolio with **HTML, CSS, and vanilla JavaScript**. It runs directly from the repository with no package installation or build step.

[![Portfolio homepage with Harsh’s introduction and portrait framed by a silver torus knot](.github/portfolio-preview.jpg)](https://harsh-tayde.web.app/)

## ES6 Module-Based Portfolio Application

The assignment separates project data, rendering, reusable helpers, and startup logic. The browser loads four native ES modules. Each project uses the same HTML template and the existing CSS, including the preview styles, scroll animation, and pointer tilt.

## Selected projects

| Project and source | What it does | Demo |
| --- | --- | --- |
| [LogMind AI](https://github.com/harshtayde68-cyber/LogMind-Ai) | Groups related incidents and matches them with past solutions. I built the dashboard and log upload interface for the hackathon prototype. | [Open LogMind](https://logmind-ai.web.app/) |
| [TravelMate](https://github.com/harshtayde68-cyber/TravelMate) | Combines destination discovery, local guides, and an AI trip planner in our team’s Tripzy app. | [Open Tripzy](https://tripzy-travelmate.onrender.com/) |
| [FIZZL Tilt Board](https://github.com/harshtayde68-cyber/FIZZL-Tilt_Board) | Lets you guide a marble through 20 mazes with phone tilt, a gamepad, or a keyboard. | [Play FIZZL](https://board12-five.vercel.app/) |
| [Aster](https://github.com/harshtayde68-cyber/Aster) | Visualizes a fictional digital asset portfolio with interactive charts. | — |
| [StudentPay](https://github.com/harshtayde68-cyber/StudentPay-_Student_expense_tracker) | Tracks purchases, monthly budgets, and weekly spending. | [Open StudentPay](https://studentpay-2326.web.app/) |
| [Java Lab](https://github.com/harshtayde68-cyber/JAVA_LAB) | Collects Java exercises on stacks, string reversal, and balanced brackets. | — |

## Run locally

Use Git, Python 3, and a browser with ES module support. If you already have the repository open, run just the last command from its root.

```sh
git clone https://github.com/harshtayde68-cyber/My_Portfolio.git
cd My_Portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [127.0.0.1:8000](http://127.0.0.1:8000/). Use HTTP because browsers can block module imports from `file://` URLs. Refresh after editing a file. Press **Ctrl+C** in the terminal to stop the server.

## Module structure

[index.html](index.html) contains an empty `.project-grid`, the reusable `#project-card` template, and one entry point.

```html
<script type="module" src="./main.js"></script>
```

| Module | Responsibility |
| --- | --- |
| [projects.js](projects.js) | Exports the ordered `projects` array. Each object describes one card, including its preview, technologies, and links. |
| [render.js](render.js) | Imports `projects`. Exports `renderProjects()` to populate the grid and `renderCalendar(days)` to update the GitHub chart. |
| [utils.js](utils.js) | Exports `clampUnit(value)` to keep progress and tilt values between 0 and 1, and `formatLocalTime(date)` for the IST clock. |
| [main.js](main.js) | Calls `init()` after HTML parsing. Renders the cards before connecting navigation, scroll and pointer effects, certificates, email actions, the clock, and calendar refreshes. |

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

- Desktop cards tilt with the pointer, and a native SVG cursor shows “View ↗” over linked previews. Both effects turn off on touch devices and when visitors prefer reduced motion.
- Certificate cards open a preview with a link to the original file. Press **Esc** to close it. Without JavaScript or dialog support, the original opens directly.
- Visitors can start a Gmail draft, open their mail app, or copy the email address. If clipboard access fails, the page selects the address for manual copying.

### GitHub contribution calendar

[main.js](main.js) reads the username from the GitHub link in Achievements. It fetches the past year of activity from the third-party [GitHub Contributions API](https://github-contributions-api.jogruber.de/v4/harshtayde68-cyber?y=last) on page load and **every hour** while the page stays open. No token or scheduled deployment is required.

The [bundled calendar](assets/github-activity.svg) and dated summary in [index.html](index.html) appear first. A successful refresh updates the chart, total, date, and alt text together. A failed refresh leaves the current display intact.

## Update the portfolio

| Change | Where to edit |
| --- | --- |
| Add, remove, or reorder projects | Edit the `projects` array in [projects.js](projects.js) and reload. The grid follows the array order. |
| Add a certificate | Place the preview and original in [assets/certificates](assets/certificates/). Copy a `.certificate` card and update its title, image source, and original file link. |
| Replace the portrait | The homepage uses [profile image1.png](profile%20image1.png). Social sharing uses [assets/harsh-tayde.jpg](assets/harsh-tayde.jpg). |
| Adjust the design | Edit the color and spacing variables in [style.css](style.css). The `depth` class adds the raised surface and tilt. The `reveal` class adds the scroll entrance. |
| Change the email | Update the visible address, accessible label, Gmail recipient, and `mailto:` link in `#contact`. Update the email link at the top of this README too. |

For a new card, copy an object in `projects.js`. Set `title`, `category`, `description`, `technologies`, `previewClass`, and `repository`. Provide an `image` with `src` and `alt`, or a `code` preview with `filename` and `source` like Java Lab. A `demo` adds a **Live demo** link and makes the preview open it. Without a demo, the preview opens the repository. A `contribution` adds the expandable **My contribution** note.

## Verification checklist and demo

Run the local server, open [Selected work](http://127.0.0.1:8000/#projects), and open the browser developer tools.

- [ ] **Separation** — In Sources, locate the project records, rendering functions, utilities, and initialization in their respective files.
- [ ] **Imports and exports** — Follow the named imports from `main.js` to `render.js` and `utils.js`, then from `render.js` to `projects.js`. Check the names against the exports.
- [ ] **HTTP delivery** — In Network, disable caching and reload. Confirm all four JavaScript files return HTTP 200 with a JavaScript MIME type.
- [ ] **Console** — Reload and interact with the site. Check for failed imports, uncaught exceptions, and other errors.
- [ ] **Data and output** — Compare the six cards with the array in order. Check five images, Java Lab’s code, six repository links, four demos, and LogMind AI’s contribution note.

To demonstrate the data flow, temporarily remove the final object in `projects.js`, save, and refresh. Five cards should remain. Undo that edit, save, and refresh to restore Java Lab. No HTML edit is needed.

On desktop, hover over cards, expand the contribution note, open a certificate and press **Esc**, then try **Copy email**. At 390 px wide, use the mobile menu to visit Projects and check the single-column layout. With reduced motion enabled, the cards should stay visible without tilt or entrance animations.

## Preview and deploy

The [Firebase Hosting configuration](firebase.json) serves the repository root. Keep private files outside it. The default project in [.firebaserc](.firebaserc) is `harsh-tayde`.

To test Hosting locally, run `firebase emulators:start --only hosting` with the Firebase CLI and open the URL it prints.

Before opening a pull request, check the mobile menu, keyboard navigation, project links, and certificate previews. The [GitHub Actions workflow](.github/workflows/firebase-hosting-pull-request.yml) creates a preview for branches in this repository and skips forks.

**Production deployment is manual.** A maintainer signed in to the Firebase CLI with access to `harsh-tayde` can publish the local files with `firebase deploy --only hosting`.
