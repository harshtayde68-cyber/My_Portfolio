# Harsh Tayde — Portfolio

A personal portfolio website for Harsh Tayde, a B.Tech Computer Science (AI/ML) student at Bosscoder School of Technology in Bengaluru.

Built with plain HTML, CSS, and JavaScript. No frameworks, build steps, or dependencies required.

Web Page link :-  https://harsh-tayde.web.app/#
## Sections

- **Hero** with an interactive network animation
- **Projects:** LogMind AI and TravelMate
- **Skills:** Development, Design, and Current Focus
- **About**
- **Education**

## Features

- Headline that slides in line by line on page load.
- Sections and cards that fade in as you scroll, with staggered delays.
- Scroll progress bar and a header that blurs when scrolling.
- Navigation that highlights the section you are reading.
- Interactive hero network canvas with drifting nodes connected to each other and your cursor.
- Animated LogMind dashboard with counting numbers and rising bars, including anomaly indicators.
- Animated TravelMate map with drawing routes and pulsing pins.
- Cards with cursor-following spotlight effects and gentle 3D tilt.
- Magnetic buttons, animated link underlines, and smooth open/close project details panels.
- Responsive layout for desktop, tablet, and mobile.

## Accessibility

- Skip-to-content link and visible keyboard focus.
- Decorative graphics hidden from screen readers.
- Headline maintains a single readable label.
- Respects `prefers-reduced-motion`: animations are disabled and content is shown in its final state.
- Pointer effects only run on devices with a fine pointer.

## Tech Stack

| Area | Details |
|---|---|
| Markup | Semantic HTML5 |
| Styling | CSS custom properties, Grid, Flexbox, individual `translate` / `scale` properties |
| Scripting | Vanilla JavaScript: IntersectionObserver, ResizeObserver, Canvas 2D, Web Animations API |
| Fonts | DM Sans, Space Grotesk, and IBM Plex Mono from Google Fonts |

## Project Structure

```text
My_Portfolio/
├── index.html    Page content and structure
├── style.css     Design tokens, layout, hover effects and animations
├── main.js       Scroll reveals, canvas animation, counters, tilt and interactions
└── README.md
```

Keep the project files in the same folder because `index.html` loads `style.css` and `main.js` using relative paths.

## Run Locally

1. Download or clone the project folder.
2. Open `index.html` in a browser.
3. Alternatively, use the Live Server extension in VS Code and click **Go Live**.

An internet connection is needed initially to load Google Fonts. Without it, the page falls back to system fonts.

## Customization

**Content:** Edit the text directly in `index.html`. Each section is marked with a comment.

**Colors:** The color palette is defined at the top of `style.css`.

```css
:root {
  --bg: #090b13;   /* Page background */
  --a: #7c8cff;    /* Primary accent */
  --b: #4fd1c5;    /* Secondary accent */
}
```

**GitHub Links:** The profile link (https://github.com/harshtayde68-cyber) appears in the Hero, About section, and footer. Project cards currently have "View on GitHub" links pointing to the profile. You can change each card's `href` to link to its own repository.

**Dashboard Chart:** In `main.js`, the `anomalyIndexes` array controls which bars are highlighted.

**Network Animation:** In `main.js`, `LINK_DISTANCE` and `MOUSE_DISTANCE` control how far nodes connect.

## Browser Support

Supports current versions of Chrome, Edge, Firefox, and Safari.

Individual transform properties (`translate`, `scale`) require Chrome 104+, Firefox 72+, or Safari 14.1+.

## Deploy with GitHub Pages

1. Push the project files to a GitHub repository.
2. Open the repository's **Settings**, then **Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your `main` branch and the root folder.
5. Click **Save**.

After deployment, your website will be available at:

`https://<username>.github.io/<repository>/`

## About the Project Mockups

The LogMind dashboard and TravelMate map shown in the project cards are illustrations built with HTML and CSS, not screenshots of the real applications.

- **LogMind AI:** A hackathon prototype for surfacing actionable incidents in large volumes of application logs. Harsh built the dashboard and log-upload interface. Backend, database, and Gemini integration are planned.
- **TravelMate:** A travel project built during a 24-hour hackathon with a team that included two backend developers.

## Author

**Harsh Tayde**

B.Tech Computer Science (AI/ML)  
Expected Graduation: 2030

GitHub: [harshtayde68-cyber](https://github.com/harshtayde68-cyber)