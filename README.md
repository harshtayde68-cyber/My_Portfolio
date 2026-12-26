# Harsh Tayde’s portfolio

A static developer portfolio for Harsh Tayde, a B.Tech CSE (AI/ML) student at Bosscoder School of Technology in Bengaluru. [Visit the portfolio](https://harsh-tayde.web.app/).

## Run locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/`. To test with Firebase Hosting, run `firebase emulators:start --only hosting` and use the address printed by the CLI. The site has no build step or package dependencies.

## Structure

- `index.html` contains the accessible page content, section anchors, project descriptions, repository links, and verified demos.
- `style.css` defines the layout, design tokens, reusable card and button styles, and responsive and reduced-motion rules.
- `main.js` handles the mobile menu, section indicator, scroll progress, reveal effects, pointer interaction, and Bengaluru clock.
- `assets/` contains optimized project screenshots, the portrait, the rendered torus knot, the dated GitHub contribution calendar, and the locally hosted Space Grotesk font with its license.

## Content maintenance

Project previews were captured from the applications. The Java Lab preview uses an excerpt from the repository. The GitHub calendar is a local snapshot from the [public contribution calendar](https://github.com/users/harshtayde68-cyber/contributions). When refreshing it, update the total, date, alternative text, and SVG together. The profile link always leads to current activity.

Firebase Hosting serves the repository root using `firebase.json` and the project alias in `.firebaserc`. The existing pull-request workflow creates Hosting previews for same-repository pull requests.
