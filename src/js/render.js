import { projects } from './projects.js';

function renderCode(preview, { filename, source }) {
  preview.querySelector('.file-tab').textContent = filename;
  const pre = preview.querySelector('pre');
  // Keep the Java preview's type and keyword colors without parsing code as HTML.
  const tokens = source.split(/(^Stack\b|\b(?:new|for|int)\b)/);
  for (const [index, text] of tokens.entries()) {
    if (index % 2 === 0) {
      pre.append(text);
    } else {
      const highlight = document.createElement(text === 'new' || text === 'for' ? 'b' : 'i');
      highlight.textContent = text;
      pre.append(highlight);
    }
  }
}

function createProjectCard(template, project) {
  const card = template.content.firstElementChild.cloneNode(true);
  const preview = card.querySelector('.preview');
  const repository = card.querySelector('.project-link');
  const demo = card.querySelector('.demo');

  repository.href = project.repository;
  repository.setAttribute('aria-label', `${project.title} repository on GitHub`);
  if (project.demo) {
    demo.href = project.demo;
    demo.setAttribute('aria-label', `${project.title} live demo`);
  } else {
    demo.remove();
  }

  const destination = project.demo ? demo : repository;
  preview.href = destination.href;
  preview.setAttribute('aria-label', `View ${destination.getAttribute('aria-label')}`);
  preview.classList.add(project.previewClass);
  if (project.image) {
    preview.querySelector('.code-window').remove();
    const image = preview.querySelector('img');
    if (project.image.small) {
      image.sizes = '(max-width: 575px) 76vw, min(38vw, 500px)';
      image.srcset = `${project.image.small} 560w, ${project.image.src} 1200w`;
    }
    image.src = project.image.src;
    image.alt = project.image.alt;
  } else {
    preview.querySelector('.screen').remove();
    renderCode(preview, project.code);
  }

  card.querySelector('.category').textContent = project.category;
  card.querySelector('h3').textContent = project.title;
  card.querySelector('h3 + p').textContent = project.description;
  const tags = card.querySelector('.tags');
  for (const technology of project.technologies) {
    const tag = document.createElement('li');
    tag.textContent = technology;
    tags.append(tag);
  }

  const details = card.querySelector('details');
  if (project.contribution) details.querySelector('p').textContent = project.contribution;
  else details.remove();
  return card;
}

export function renderProjects() {
  const grid = document.querySelector('.project-grid');
  const template = document.querySelector('#project-card');
  grid.replaceChildren(...projects.map((project) => createProjectCard(template, project)));
}

export function renderCalendar(days) {
  if (!Array.isArray(days) || days.length < 365 || days.length > 372) return;

  const colors = ['#23232d', '#44346a', '#7050a8', '#a87def', '#ceafff'];
  const paths = colors.map(() => '');
  const start = new Date(days[0].date);
  const offset = start.getUTCDay();
  let total = 0;

  // Keep Sunday at the top and leave partial weeks unfilled.
  for (const [index, { date, count, level }] of days.entries()) {
    if (
      Date.parse(date) !== start.getTime() + index * 86400000 ||
      !Number.isSafeInteger(count) || count < 0 ||
      !Number.isInteger(level) || level < 0 || level >= colors.length
    ) return;
    const cell = offset + index;
    paths[level] += `M${Math.floor(cell / 7) * 10} ${(cell % 7) * 10}h8v8h-8z `;
    total += count;
  }

  const width = Math.ceil((offset + days.length) / 7) * 10 - 2;
  const chart = paths.map((path, level) => `<path fill="${colors[level]}" d="${path.trim()}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 68">${chart}</svg>`;
  const ending = new Date(days.at(-1).date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
  const calendar = document.querySelector('.calendar');
  const image = calendar.querySelector('img');
  image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  image.alt = `GitHub contribution calendar for the year ending ${ending}.`;
  calendar.querySelector('strong').textContent = `${total} contribution${total === 1 ? '' : 's'}`;
  calendar.querySelector('span').textContent = `Year ending ${ending}`;
}
