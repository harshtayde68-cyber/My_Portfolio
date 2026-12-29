# Harsh Tayde’s portfolio

[Visit the portfolio](https://harsh-tayde.web.app/) · [GitHub](https://github.com/harshtayde68-cyber) · [LinkedIn](https://www.linkedin.com/in/harsh-tayde-b351b2410/) · [Email](mailto:harshtayde68@gmail.com)

I’m Harsh, a computer science student specializing in AI and machine learning at Bosscoder School of Technology in Bengaluru. This is where I share my frontend projects, hackathon work, and Java exercises.

I built the portfolio with **HTML, CSS, and vanilla JavaScript**. It runs directly from the repository with no package installation or build step.

[![Portfolio homepage with Harsh’s introduction and portrait framed by a silver torus knot](.github/portfolio-preview.jpg)](https://harsh-tayde.web.app/)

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

Use Git and Python 3. If you already have the repository open, run just the last command.

```sh
git clone https://github.com/harshtayde68-cyber/My_Portfolio.git
cd My_Portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [127.0.0.1:8000](http://127.0.0.1:8000/). Refresh the browser after editing a file. Press **Ctrl+C** in the terminal to stop the server.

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
| Add a project | Copy a `.project-grid` article in [index.html](index.html). Update its image, alt text, tags, and links. Link the preview to the demo if available, otherwise to the repository. |
| Add a certificate | Place the preview and original in [assets/certificates](assets/certificates/). Copy a `.certificate` card and update its title, image source, and original file link. |
| Replace the portrait | The homepage uses [profile image1.png](profile%20image1.png). Social sharing uses [assets/harsh-tayde.jpg](assets/harsh-tayde.jpg). |
| Adjust the design | Edit the color and spacing variables in [style.css](style.css). The `depth` class adds the raised surface and tilt. The `reveal` class adds the scroll entrance. |
| Change the email | Update the visible address, accessible label, Gmail recipient, and `mailto:` link in `#contact`. Update the email link at the top of this README too. |

## Preview and deploy

The [Firebase Hosting configuration](firebase.json) serves the repository root. Keep private files outside it. The default project in [.firebaserc](.firebaserc) is `harsh-tayde`.

To test Hosting locally, run `firebase emulators:start --only hosting` with the Firebase CLI and open the URL it prints.

Before opening a pull request, check the mobile menu, keyboard navigation, project links, and certificate previews. The [GitHub Actions workflow](.github/workflows/firebase-hosting-pull-request.yml) creates a preview for branches in this repository and skips forks.

**Production deployment is manual.** A maintainer signed in to the Firebase CLI with access to `harsh-tayde` can publish the local files with `firebase deploy --only hosting`.
