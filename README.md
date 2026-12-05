<<<<<<< HEAD
Harsh Tayde — Portfolio

A personal portfolio website for Harsh Tayde, a B.Tech Computer Science (AI/ML) student at Bosscoder School of Technology in Bengaluru. It is built with plain HTML, CSS and JavaScript: no frameworks, no build step, no dependencies.

Sections
Hero with an interactive network animation
Projects: LogMind AI and TravelMate
Skills: development, design and current focus
About
Education
Features
Headline that slides in line by line on page load
Sections and cards that fade in as you scroll, with a staggered delay
Scroll progress bar and a header that blurs once you scroll
Navigation that highlights the section you are reading
Hero network canvas: drifting nodes that link to each other and to your cursor
Animated LogMind dashboard: counting numbers and rising bars, with a few bars flagged as anomalies
Animated TravelMate map: routes that draw themselves and pulsing pins
Cards with a cursor-following spotlight and a gentle 3D tilt
Magnetic buttons, animated link underlines and a smooth open/close "Project details" panel
Responsive layout for desktop, tablet and mobile
Accessibility
Skip-to-content link and visible keyboard focus
Decorative graphics are hidden from screen readers, and the headline keeps a single readable label
Respects prefers-reduced-motion: animations are switched off and content is shown in its final state
Pointer effects (tilt, magnetic buttons, cursor glow) only run on devices with a fine pointer
Tech stack
Area	Details
Markup	Semantic HTML5
Styling	CSS custom properties, Grid, Flexbox, individual translate / scale properties
Scripting	Vanilla JavaScript: IntersectionObserver, ResizeObserver, Canvas 2D, Web Animations API
Fonts	DM Sans, Space Grotesk and IBM Plex Mono from Google Fonts
Project structure
=======
# Harsh Tayde — Portfolio

A personal portfolio website for Harsh Tayde, a B.Tech Computer Science (AI/ML) student at Bosscoder School of Technology in Bengaluru. It is built with plain HTML, CSS and JavaScript: no frameworks, no build step, no dependencies.

## Sections

- **Hero** with an interactive network animation
- **Projects**: LogMind AI and TravelMate
- **Skills**: development, design and current focus
- **About**
- **Education**

## Features

- Headline that slides in line by line on page load
- Sections and cards that fade in as you scroll, with a staggered delay
- Scroll progress bar and a header that blurs once you scroll
- Navigation that highlights the section you are reading
- Hero network canvas: drifting nodes that link to each other and to your cursor
- Animated LogMind dashboard: counting numbers and rising bars, with a few bars flagged as anomalies
- Animated TravelMate map: routes that draw themselves and pulsing pins
- Cards with a cursor-following spotlight and a gentle 3D tilt
- Magnetic buttons, animated link underlines and a smooth open/close "Project details" panel
- Responsive layout for desktop, tablet and mobile

## Accessibility

- Skip-to-content link and visible keyboard focus
- Decorative graphics are hidden from screen readers, and the headline keeps a single readable label
- Respects `prefers-reduced-motion`: animations are switched off and content is shown in its final state
- Pointer effects (tilt, magnetic buttons, cursor glow) only run on devices with a fine pointer

## Tech stack

| Area | Details |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | CSS custom properties, Grid, Flexbox, individual `translate` / `scale` properties |
| Scripting | Vanilla JavaScript: IntersectionObserver, ResizeObserver, Canvas 2D, Web Animations API |
| Fonts | DM Sans, Space Grotesk and IBM Plex Mono from Google Fonts |

## Project structure

```
>>>>>>> a5b62de (Add Readme.md)
My_Portfolio/
├── index.html    Page content and structure
├── style.css     Design tokens, layout, hover effects and animations
├── main.js       Scroll reveals, canvas animation, counters, tilt and other interactions
└── README.md
<<<<<<< HEAD

Keep the three files in the same folder, because index.html loads style.css and main.js by relative path.

Run locally
Download or clone the project folder.
Open index.html in a browser, or use the Live Server extension in VS Code ("Go Live").

An internet connection is needed the first time so the Google Fonts load. Without it, the page falls back to system fonts.

Customise

Content. Edit the text directly in index.html. Each section is marked with a comment.

Colours. The palette lives at the top of style.css:

css
=======
```

Keep the three files in the same folder, because `index.html` loads `style.css` and `main.js` by relative path.

## Run locally

1. Download or clone the project folder.
2. Open `index.html` in a browser, or use the Live Server extension in VS Code ("Go Live").

An internet connection is needed the first time so the Google Fonts load. Without it, the page falls back to system fonts.

## Customise

**Content.** Edit the text directly in `index.html`. Each section is marked with a comment.

**Colours.** The palette lives at the top of `style.css`:

```css
>>>>>>> a5b62de (Add Readme.md)
:root {
  --bg: #090b13;   /* page background */
  --a:  #7c8cff;   /* primary accent */
  --b:  #4fd1c5;   /* secondary accent */
}
<<<<<<< HEAD

GitHub links. The profile link (https://github.com/harshtayde68-cyber) appears in the hero, the About section and the footer. Each project card also has a "View on GitHub" link that currently points to the profile. To link a card to its own repository, change that card's href (the comment above each link shows where).

Dashboard chart. In main.js, the anomalyIndexes array sets which bars are highlighted, and the loop count sets how many bars are drawn.

Network animation. In main.js, LINK_DISTANCE and MOUSE_DISTANCE control how far nodes connect, and the node count is derived from the size of the canvas.

Browser support

Current versions of Chrome, Edge, Firefox and Safari. The page uses individual transform properties (translate, scale), which need Chrome 104+, Firefox 72+ or Safari 14.1+.

Deploy with GitHub Pages
Push the project files to a GitHub repository.
Open the repository's Settings, then Pages.
Under Build and deployment, choose Deploy from a branch, select your main branch and the root folder, then save.
After a minute or two the site is available at https://<username>.github.io/<repository>/.
About the project mockups

The LogMind dashboard and the TravelMate map shown in the project cards are illustrations built with HTML and CSS, not screenshots of the real applications.

LogMind AI is a hackathon prototype for surfacing actionable incidents in large volumes of application logs. Harsh built the dashboard and log-upload interface. Backend, database and Gemini integration are planned.
TravelMate is a travel project built in a 24-hour hackathon with a team that included two backend developers.
Author

Harsh Tayde, B.Tech Computer Science (AI/ML), expected graduation 2030. GitHub: harshtayde68-cyber
=======
```

**GitHub links.** The profile link (https://github.com/harshtayde68-cyber) appears in the hero, the About section and the footer. Each project card also has a "View on GitHub" link that currently points to the profile. To link a card to its own repository, change that card's `href` (the comment above each link shows where).

**Dashboard chart.** In `main.js`, the `anomalyIndexes` array sets which bars are highlighted, and the loop count sets how many bars are drawn.

**Network animation.** In `main.js`, `LINK_DISTANCE` and `MOUSE_DISTANCE` control how far nodes connect, and the node count is derived from the size of the canvas.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari. The page uses individual transform properties (`translate`, `scale`), which need Chrome 104+, Firefox 72+ or Safari 14.1+.

## Deploy with GitHub Pages

1. Push the project files to a GitHub repository.
2. Open the repository's **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your main branch and the root folder, then save.
4. After a minute or two the site is available at `https://<username>.github.io/<repository>/`.

## About the project mockups

The LogMind dashboard and the TravelMate map shown in the project cards are illustrations built with HTML and CSS, not screenshots of the real applications.

- **LogMind AI** is a hackathon prototype for surfacing actionable incidents in large volumes of application logs. Harsh built the dashboard and log-upload interface. Backend, database and Gemini integration are planned.
- **TravelMate** is a travel project built in a 24-hour hackathon with a team that included two backend developers.

## Author

**Harsh Tayde**, B.Tech Computer Science (AI/ML), expected graduation 2030.
GitHub: [harshtayde68-cyber](https://github.com/harshtayde68-cyber)
>>>>>>> a5b62de (Add Readme.md)
