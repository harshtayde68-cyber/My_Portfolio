# Harsh Tayde’s portfolio

[Visit the portfolio](https://harsh-tayde.web.app/) · [GitHub](https://github.com/harshtayde68-cyber) · [LinkedIn](https://www.linkedin.com/in/harsh-tayde-b351b2410/) · [Email](mailto:harshtayde68@gmail.com)

I’m Harsh, a computer science student specializing in AI and machine learning at Bosscoder School of Technology in Bengaluru. This is where I share my frontend projects, hackathon work, and Java exercises.

I built the portfolio with **HTML, CSS, and vanilla JavaScript**. For local development, serve the source directly. The [production build](#preview-and-deploy) uses esbuild. See the [live Lighthouse assessment](#production-lighthouse-assessment) for the latest results.

[![Portfolio homepage with Harsh’s introduction and portrait framed by a silver torus knot](.github/portfolio-preview.jpg)](https://harsh-tayde.web.app/)

## ES6 Module-Based Portfolio Application

The assignment separates project data, rendering, reusable helpers, and startup logic. During development, the browser loads four native ES modules. Each project uses the same HTML template and the existing CSS, including the preview styles, scroll animation, and pointer tilt.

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
<script type="module" src="./main.js" onerror="document.documentElement.classList.remove('enhanced')"></script>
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
| Add a certificate | Copy a `.certificate` card. Update the title, original file link, full-resolution `src`, all `srcset` candidates, and image dimensions. Keep the images in [assets/certificates](assets/certificates/). |
| Replace the portrait | Generate [640 px](assets/portrait-640.webp) and [1087 px](assets/portrait-1087.webp) versions in both AVIF and WebP from the [source portrait](profile%20image1.png). Social sharing uses [assets/harsh-tayde.jpg](assets/harsh-tayde.jpg). |
| Adjust the design | Edit the color and spacing variables in [style.css](style.css). The `depth` class adds the raised surface and tilt. The `reveal` class adds the scroll entrance. |
| Change the email | Update the visible address, accessible label, Gmail recipient, and `mailto:` link in `#contact`. Update the email link at the top of this README too. |

For a new card, copy an object in `projects.js`. Set `title`, `category`, `description`, `technologies`, `previewClass`, and `repository`. Provide an `image` with `src`, `alt`, and an optional 560 px `small` preview, or a `code` preview with `filename` and `source` like Java Lab. A `demo` adds a **Live demo** link and makes the preview open it. Without a demo, the preview opens the repository. A `contribution` adds the expandable **My contribution** note.

## Verification checklist and demo

Run the local server, open [Selected work](http://127.0.0.1:8000/#projects), and open the browser developer tools.

- [ ] **Separation** — In Sources, locate the project records, rendering functions, utilities, and initialization in their respective files.
- [ ] **Imports and exports** — Follow the named imports from `main.js` to `render.js` and `utils.js`, then from `render.js` to `projects.js`. Check the names against the exports.
- [ ] **HTTP delivery** — In Network, disable caching and reload. Confirm all four JavaScript files return HTTP 200 with a JavaScript MIME type.
- [ ] **Console** — Reload and interact with the site. Check for failed imports, uncaught exceptions, and other errors.
- [ ] **Data and output** — Compare the six cards with the array in order. Check five images, Java Lab’s code, six repository links, four demos, and LogMind AI’s contribution note.

To demonstrate the data flow, temporarily remove the final object in `projects.js`, save, and refresh. Five cards should remain. Undo that edit, save, and refresh to restore Java Lab. No HTML edit is needed.

On desktop, hover over cards, expand the contribution note, open a certificate and press **Esc**, then try **Copy email**. At 390 px wide, use the mobile menu to visit Projects and check the single-column layout. With reduced motion enabled, the cards should stay visible without tilt or entrance animations.

## Production Lighthouse assessment

On 1 January 2027, I ran Lighthouse 13.9.1 against [the live Firebase homepage](https://harsh-tayde.web.app/) before and after deployment. The original live HTML matched commit [`87712c5`](https://github.com/harshtayde68-cyber/My_Portfolio/commit/87712c5). The supplied desktop snapshot scored 99 for performance. The fresh baseline measured 100, so the comparison below uses the new paired audits for both device modes.

| Category | Desktop before | Desktop after | Mobile before | Mobile after |
| --- | ---: | ---: | ---: | ---: |
| Performance | 100 | 100 | 100 | 100 |
| Accessibility | 100 | 100 | 100 | 100 |
| Best Practices | 100 | 100 | 100 | 100 |
| SEO | 85 | 100 | 85 | 100 |

All three final runs per device scored 100 in each category. Each timing below is the median of three independent cold navigations, rounded after calculating the median.

| Metric | Desktop before | Desktop after | Mobile before | Mobile after |
| --- | ---: | ---: | ---: | ---: |
| First Contentful Paint | 307 ms | 307 ms | 953 ms | 841 ms |
| Largest Contentful Paint | 369 ms | 352 ms | 1,392 ms | 1,286 ms |
| Total Blocking Time | 0 ms | 0 ms | 0 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0.00045 | 0 | 0 |
| Speed Index | 394 ms | 451 ms | 968 ms | 1,206 ms |
| Transferred during navigation | 492 KiB | 228 KiB | 403 KiB | 239 KiB |

Median transfer fell by 54% on desktop and 41% on mobile. LCP improved in both modes, while Speed Index rose by 57 ms on desktop and 238 ms on mobile. Two desktop runs recorded a small shift in the hero headline. One trace identified the font swap. Network timing and animation frames can vary across runs.

### Audit evidence

Download the HTML files and open them in a browser. Each link shows the run with the median LCP for that group. The [complete production evidence](reports/lighthouse/production/) includes all 12 original JSON reports, screenshots within the reports, and audit settings.

| Device | Before deployment | After deployment |
| --- | --- | --- |
| Desktop | [Baseline run 1](reports/lighthouse/production/baseline-desktop-1.report.html) | [Final run 2](reports/lighthouse/production/final-desktop-2.report.html) |
| Mobile | [Baseline run 3](reports/lighthouse/production/baseline-mobile-3.report.html) | [Final run 2](reports/lighthouse/production/final-mobile-2.report.html) |

### Crawlability and delivery

- **Crawl files.** Firebase previously returned the homepage for both missing files. Lighthouse reported 491 invalid robots lines. The catch-all rewrite is gone. [robots.txt](https://harsh-tayde.web.app/robots.txt) returns plain text and points to the [XML sitemap](https://harsh-tayde.web.app/sitemap.xml). Only the canonical homepage belongs in it. Section fragments navigate within the same page. Unknown paths return HTTP 404.
- **Links.** Lighthouse found one anchor without a destination, the certificate dialog’s **Open original** link. It starts with a real certificate URL and follows the selected card. The project renderer assigns each link before inserting the card. All 40 rendered anchors have destinations. The menu, copy, and close actions use buttons. The canonical URL, title, description, Open Graph metadata, and Twitter card remain intact.
- **Images.** The animated knot was the LCP element in all 12 production traces. Both hero images are discoverable in the initial HTML, use high fetch priority, and offer responsive AVIF with WebP fallbacks. Each loaded once without a separate preload. Lazy project and certificate previews offer smaller WebPs. Dialogs still open full-size images. Lighthouse estimated another 17 KiB of image savings on desktop and 64 KiB on mobile. The current sizes retain detail in the enlarged portrait and certificate text.
- **Critical requests.** [The build](build.mjs) inlines the compact stylesheet and bundles four ES modules into one deferred module. The browser can render without waiting for another CSS request. The preloaded WOFF2 font uses `font-display: swap`. The GitHub refresh keeps low priority and a local fallback.
- **Caching.** [Firebase Hosting](firebase.json) gives content-hashed files under `/static/` a one-year immutable lifetime. Rebuilding after a content change generates a new URL. HTML, robots, sitemap, and unversioned source files revalidate. Stable asset URLs also revalidate so shared links can receive updates. Reports stay outside the deployed directory.

### Production verification

The production build and Firebase deployment completed successfully. Chrome checks at 390, 575, 768, and 1440 px matched the previous release’s text, section dimensions, and existing destinations. The checks covered mobile navigation, smooth scrolling, keyboard controls, tilt, reduced motion, certificate previews, email copy and fallback, and the GitHub calendar. All six final Lighthouse reports passed the console audit and recorded HTTP 200 for every network request.

Two diagnostics remain despite the category scores. Lighthouse lists the initial JavaScript bundle in its dependency tree. It also flags the Java Lab preview in an unscored label check because the link's accessible name describes its GitHub destination while the visible preview contains a Java snippet.

### How to interpret the results

**LCP** measures when the largest visible content element paints. **CLS** measures unexpected layout movement. **INP** measures the latency from a click, tap, or key interaction to the next visual update across a visit. A navigation audit alone supplies no suitable INP interaction sample.

**TBT** is a lab diagnostic for responsiveness. It sums the time beyond 50 ms for long main-thread tasks in the measured loading window. A TBT of zero cannot establish an INP value. Lighthouse simulates one page load at a time. Field measurements reflect real devices, networks, caches, and visitor interactions. Check [PageSpeed Insights](https://pagespeed.web.dev/) for sufficient real-user data before drawing conclusions about the [75th-percentile Core Web Vitals](https://web.dev/articles/vitals).

### Reproduce the live audits

Use Chrome and Node.js with npm. The recorded environment used Chrome 159.0.8154.113 and Node 26.14.0. Run the following in a POSIX shell before and after a deployment. Each invocation writes a new directory to keep previous results intact.

```sh
out=$(mktemp -d)
echo "$out"
for mode in desktop mobile; do
  set --
  if [ "$mode" = desktop ]; then set -- --preset=desktop; fi
  for run in 1 2 3; do
    npx --yes lighthouse@13.9.1 https://harsh-tayde.web.app/ "$@" \
      --only-categories=performance,accessibility,best-practices,seo \
      --throttling-method=simulate --chrome-flags="--headless" \
      --output=json --output=html --output-path="$out/$mode-$run" --quiet
  done
done
```

Compare each metric separately. Desktop used 1350 × 940, 40 ms RTT, 10,240 Kbps, and 1× CPU. Default mobile used 412 × 823, 150 ms RTT, 1,638.4 Kbps, and 4× CPU. Re-running today measures the current deployment. Use the saved baseline to inspect the earlier release.

## Earlier local Core Web Vitals assessment

On 1 January 2027, I compared the homepage at commit [`cb3dbef`](https://github.com/harshtayde68-cyber/My_Portfolio/commit/cb3dbef1279a427ad4f8b64c0baf595b404c5373) with the first optimization at `87712c5`. These local results predate the production assessment above. Each column shows the median of three cold mobile Lighthouse navigations to `http://127.0.0.1:8000/`. The medians use the raw values before rounding.

| Metric | Before | After |
| --- | ---: | ---: |
| Lighthouse performance | 75/100 | 98/100 |
| Largest Contentful Paint (LCP) | 13.43 s | 2.33 s |
| Interaction to Next Paint (INP), field | Unavailable | Unavailable |
| Cumulative Layout Shift (CLS) | 0.058 | 0.000 |
| First Contentful Paint (FCP) | 1.05 s | 1.05 s |
| Total Blocking Time (TBT) | 0 ms | 0 ms |
| Speed Index | 1.05 s | 1.05 s |
| Total transfer during navigation | 2,869 KiB | 459 KiB |

Download and open the [baseline HTML report](reports/lighthouse/before-2.report.html) and [final HTML report](reports/lighthouse/final-2.report.html) in a browser. Both show the run with the median LCP. [All six JSON reports](reports/lighthouse/) include the settings, individual timings, screenshots, and network requests. Firebase Hosting excludes this evidence from deployment.

### Findings and changes

- **Portrait and illustration.** The portrait was the LCP element in every run. The browser downloaded a 1,857,808-byte PNG even on mobile. Responsive WebP sources now serve a 66,902-byte portrait at the audited screen size and retain a larger option for denser screens. The decorative knot has a smaller 720 px option. At that stage, the portrait had high priority while the knot and calendar fetch used low priority.
- **Certificate previews.** Chrome fetched all three full-size images during the baseline despite native lazy loading. The cards now offer 720 px WebP previews. Each dialog uses the full-resolution image and keeps the original download link.
- **Mobile layout.** Delaying the project module reproduced a header height change from 100 px to 65 px. A small script in the head now sets the compact layout before first paint. With scripts disabled the navigation stays expanded. The three imported modules also preload together so the browser can discover them without waiting for nested imports.
- **Responsiveness.** FCP and Speed Index stayed within 1 ms of their baseline medians. TBT was zero in every run. The main bottleneck was image delivery. Existing animations, scroll handlers, CSS, font preload, lazy loading, and image dimensions remain in place.

The first final trace ended while the external calendar request was pending. It completed in the next two runs and in a separate live browser test. The local calendar snapshot remains available during a refresh.

### Lab results and field data

Lighthouse simulated a mobile page load on a local server. Real visitors use different devices, networks, caches, and interaction patterns. A [field assessment](https://web.dev/articles/vitals) evaluates LCP, INP, and CLS at the 75th percentile of actual visits. The local score alone cannot establish a field pass.

[TBT](https://web.dev/articles/tbt) is a lab diagnostic that adds up the portions of main-thread tasks beyond 50 ms during the measurement window after FCP. [INP](https://web.dev/articles/inp) measures how long clicks, taps, and keyboard interactions take to produce the next paint. A navigation audit has no suitable interaction sample. Zero TBT cannot establish an INP value.

The public PageSpeed Insights API returned HTTP 429 during the field lookup. No verified field INP was available for comparison. After deployment, check the production URL in [PageSpeed Insights](https://pagespeed.web.dev/) for mobile Chrome UX Report data. Check whether the result covers the page or the whole origin and whether the reporting period includes the updated site.

### Reproduce the audit

1. Use Chrome, Python 3, and Node.js with npm. The recorded versions were Chrome 159.0.8154.113, Node 26.14.0, and Lighthouse 13.9.1. These two historical revisions ran directly from source.
2. From the repository root, run `git worktree add --detach ../portfolio-baseline cb3dbef`. Serve that directory with `python3 -m http.server 8000 --bind 127.0.0.1 --directory ../portfolio-baseline`.
3. In a second terminal at the repository root, run the following commands. They write fresh evidence outside the existing reports.

```sh
phase=before
mkdir -p "../portfolio-audits/$phase"
for run in 1 2 3; do
  npx --yes lighthouse@13.9.1 http://127.0.0.1:8000/ \
    --only-categories=performance --form-factor=mobile \
    --throttling-method=simulate --chrome-flags="--headless" \
    --output=json --output=html --output-path="../portfolio-audits/$phase/run-$run" --quiet
done
```

4. Stop the baseline server with **Ctrl+C**. Run `git worktree add --detach ../portfolio-first-pass 87712c5` and serve it with `python3 -m http.server 8000 --bind 127.0.0.1 --directory ../portfolio-first-pass`. Repeat the block with `phase=final`.
5. Confirm both sets use a 412 × 823 viewport, 1.75 device scale, 150 ms simulated RTT, 1,638.4 Kbps throughput, and 4× CPU slowdown. Compare the middle of the three values for each metric separately. Run-to-run variation is expected.

### Browser verification

Chrome checks covered all six cards, all 39 link destinations, mobile navigation, keyboard controls, hover effects, reduced motion, certificate dialogs, email copy and fallback, and the calendar. The layout and text matched the baseline at 390, 575, 768, and 1440 px. All four modules passed syntax checks and loaded without console errors.

## Preview and deploy

The [Firebase Hosting configuration](firebase.json) serves only the generated `dist/` directory. Use Node.js 22 or later, npm, and the Firebase CLI. The default project in [.firebaserc](.firebaserc) is `harsh-tayde`.

Run these commands from the repository root and open the URL printed by the emulator.

```sh
npm ci
npm run build
firebase emulators:start --only hosting
```

The build regenerates `dist/` from source. Make edits outside that directory. Check the homepage, `/robots.txt`, `/sitemap.xml`, and a missing path in the emulator.

Before opening a pull request, check the mobile menu, keyboard navigation, project links, and certificate previews. The [GitHub Actions workflow](.github/workflows/firebase-hosting-pull-request.yml) creates a preview for branches in this repository and skips forks.

**Production deployment is manual.** A maintainer signed in to the Firebase CLI with access to `harsh-tayde` can publish with `firebase deploy --only hosting --project harsh-tayde`. The predeploy hook runs the build again.
