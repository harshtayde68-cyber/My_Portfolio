# Harsh Tayde’s portfolio

[Visit the portfolio](https://harsh-tayde.web.app/) · [GitHub](https://github.com/harshtayde68-cyber) · [LinkedIn](https://www.linkedin.com/in/harsh-tayde-b351b2410/) · [Email](mailto:harshtayde68@gmail.com)

I’m Harsh, a computer science student specializing in AI and machine learning at Bosscoder School of Technology in Bengaluru. This is where I share my frontend projects, hackathon work, and Java exercises.

I built this single-page site with **HTML, CSS, and vanilla JavaScript**. It includes a light and dark theme, certificate previews, a GitHub contribution calendar, and a [resume](https://drive.google.com/file/d/1jcMf4xMLlh7_-cY1rIJ27qsX27y_AaXW/view?usp=sharing).

[![Portfolio homepage with Harsh’s introduction and portrait framed by a silver torus knot](.github/portfolio-preview.jpg)](https://harsh-tayde.web.app/)

## Run locally

Use Git, Python 3, and a browser with ES module support. If you already have the repository open, run just the last command from its root.

```sh
git clone https://github.com/harshtayde68-cyber/My_Portfolio.git
cd My_Portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [127.0.0.1:8000](http://127.0.0.1:8000/). Use HTTP because browsers can block module imports from `file://` URLs. Refresh after editing a file. Press **Ctrl+C** in the terminal to stop the server.

## Where things live

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Page sections, metadata, the resume link, and the project card template |
| [src/css/](src/css/) | Layout, themes, animation, and responsive styles |
| [src/js/](src/js/) | Browser modules for project data, rendering, interactions, and utilities |
| [assets/](assets/) | Hero images, project previews, certificates, fonts, icons, and the calendar fallback |
| [scripts/build.mjs](scripts/build.mjs) | Production build with esbuild |
| [docs/](docs/) | Development notes, performance analysis, and the original portrait |
| [reports/](reports/) | Lighthouse reports grouped by environment and audit screenshots |
| [firebase.json](firebase.json) | Hosting directory, cache headers, and the build hook |

## Update the portfolio

- **Projects** — Edit the array in [projects.js](src/js/projects.js). The grid follows the array order. Put screenshots in [assets/projects/](assets/projects/) and use paths relative to `index.html`. Copy Java Lab for a code preview or LogMind AI for an image, demo, and contribution note.
- **Resume** — In [index.html](index.html), find **View resume** under `#about` and replace the Google Drive URL. Update the resume link above and check that a signed-out visitor can open it.
- **Certificates** — Add the originals and previews to [assets/certificates/](assets/certificates/). Copy a `.certificate` card in Achievements and update the title, link, image dimensions, `src`, and `srcset`.
- **Portrait** — Export the [original](docs/images/portrait-original.png) at 640 and 1087 pixels wide in AVIF and WebP for [assets/hero/](assets/hero/). The [social preview](assets/harsh-tayde.jpg) is a separate image.
- **Design** — Edit the color variables and layout rules in [style.css](src/css/style.css). Check both themes and reduced motion.
- **Contact** — Update the visible address, accessible label, Gmail recipient, and `mailto:` link in `#contact`, plus the email link above.

The [development guide](docs/development.md) explains how the ES modules work together, how the calendar refreshes, and how to test changes on desktop and mobile.

## Selected projects

| Project and source | What it does | Demo |
| --- | --- | --- |
| [LogMind AI](https://github.com/harshtayde68-cyber/LogMind-Ai) | Groups related incidents and matches them with past solutions. I built the dashboard and log upload interface for the hackathon prototype. | [Open LogMind](https://logmind-ai.web.app/) |
| [TravelMate](https://github.com/harshtayde68-cyber/TravelMate) | Combines destination discovery, local guides, and an AI trip planner in our team’s Tripzy app. | [Open Tripzy](https://tripzy-travelmate.onrender.com/) |
| [FIZZL Tilt Board](https://github.com/harshtayde68-cyber/FIZZL-Tilt_Board) | Lets you guide a marble through 20 mazes with phone tilt, a gamepad, or a keyboard. | [Play FIZZL](https://board12-five.vercel.app/) |
| [Aster](https://github.com/harshtayde68-cyber/Aster) | Visualizes a fictional digital asset portfolio with interactive charts. | — |
| [StudentPay](https://github.com/harshtayde68-cyber/StudentPay-_Student_expense_tracker) | Tracks purchases, monthly budgets, and weekly spending. | [Open StudentPay](https://studentpay-2326.web.app/) |
| [Java Lab](https://github.com/harshtayde68-cyber/JAVA_LAB) | Collects Java exercises on stacks, string reversal, and balanced brackets. | — |

## Build and preview

Use Node.js 22 or later and npm. Run these commands from the repository root.

```sh
npm ci
npm run build
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open [127.0.0.1:8080](http://127.0.0.1:8080/). The build recreates `dist/`, inlines the CSS, bundles the JavaScript, and adds content hashes to files under `static/`. Edit the source files and rebuild to see changes in this preview.

## Firebase Hosting

The [pull request workflow](.github/workflows/firebase-hosting-pull-request.yml) creates previews for branches in this repository. It skips forks. To check Firebase routing and cache headers locally, install the Firebase CLI and run `firebase emulators:start --only hosting` after building.

**Production deployment is manual.** A maintainer signed in to Firebase with access to [the configured project](.firebaserc) can run `firebase deploy --only hosting --project harsh-tayde`. The predeploy hook rebuilds the site. Firebase serves only `dist/`.

## Performance

The January 2027 production audits recorded Lighthouse scores of 100 across all four categories on desktop and mobile. See the [performance report](docs/performance.md) for the tested releases, timing data, original reports, and commands to repeat the audits.
