# Harsh Tayde’s portfolio

A static developer portfolio for Harsh Tayde, a B.Tech CSE (AI/ML) student at Bosscoder School of Technology in Bengaluru. [Visit the portfolio](https://harsh-tayde.web.app/).

## Run locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/`. To test with Firebase Hosting, run `firebase emulators:start --only hosting` and use the address printed by the CLI. The site has no build step or package dependencies.

## Structure

- `index.html` contains the accessible page content, section anchors, project descriptions, repository links, and verified demos.
- `style.css` defines the layout, design tokens, card depth, button feedback, and responsive and reduced-motion rules.
- `main.js` handles the mobile menu, section indicator, scroll progress, reveal effects, pointer interaction, Bengaluru clock, and GitHub calendar.
- `assets/` contains optimized project screenshots, the portrait, the rendered torus knot, a fallback GitHub calendar, and the locally hosted Space Grotesk font with its license.

## Content maintenance

Add the `depth` class to a new card to give it the shared raised surface, pointer tilt, and reflection. Touchscreens and visitors who prefer reduced motion get the static surface without tilt. Keep the `reveal` class for the separate scroll entrance.

The desktop mouse cursor shows “View ↗” over linked previews. When changing a project URL, keep its preview link in sync with the live demo or, if no demo is available, the repository. The site uses the standard cursor for text, the certificate viewer, narrow screens, reduced motion, and forced colors.

Project previews were captured from the applications. The Java Lab preview uses an excerpt from the repository.

The GitHub calendar reads the username from the profile link and fetches the past year of activity from the third-party [GitHub Contributions API](https://github-contributions-api.jogruber.de/v4/harshtayde68-cyber?y=last) on page load and every hour while the page stays open. The chart, count, date, and alternative text update together. No token or scheduled deployment is needed. If the feed fails, the page keeps the last successful result or the dated fallback in `index.html` and `assets/github-activity.svg`.

Firebase Hosting serves the repository root using `firebase.json` and the project alias in `.firebaserc`. The existing pull-request workflow creates Hosting previews for same-repository pull requests.
