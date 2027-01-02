import { renderCalendar, renderProjects } from './render.js';
import { clampUnit, formatLocalTime } from './utils.js';

function initTheme(root) {
  const button = document.querySelector('.theme-toggle');
  const icon = document.querySelector('link[rel="icon"]');
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function updateControls() {
    const light = root.dataset.theme === 'light';
    button.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    icon.href = light ? 'assets/icons/favicon-light.svg' : 'assets/icons/favicon.svg';
  }

  updateControls();
  button.hidden = false;
  button.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    themeColor.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    updateControls();
    try {
      localStorage.setItem('portfolio-theme', root.dataset.theme);
    } catch {
      // Switching still works for this page when storage is unavailable.
    }
  });
}

function init() {
  // Insert cards before registering scroll, reveal and pointer handlers.
  renderProjects();

  const root = document.documentElement;
  initTheme(root);
  const header = document.querySelector('.header');
  const nav = document.querySelector('#navigation');
  const toggle = document.querySelector('.menu-toggle');
  const progress = document.querySelector('.progress');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 740px)');
  const links = [...nav.querySelectorAll('a'), document.querySelector('.nav-cta')];
  const destinations = links.map((link) => document.querySelector(link.hash));

  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  toggle.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    setMenu(open);
    if (open) nav.querySelector('a').focus({ preventScroll: true });
  });
  header.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!header.contains(event.target)) setMenu(false);
  });
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  compact.addEventListener('change', () => setMenu(false));

  const address = document.querySelector('#email-address');
  const copyEmail = document.querySelector('#copy-email');
  const emailStatus = document.querySelector('#email-status');
  let statusTimer;
  copyEmail.hidden = false;
  copyEmail.addEventListener('click', async () => {
    clearTimeout(statusTimer);
    try {
      await navigator.clipboard.writeText(address.textContent);
      emailStatus.textContent = 'Copied!';
    } catch {
      window.getSelection().selectAllChildren(address);
      emailStatus.textContent = 'Copy the selected address manually.';
    }
    statusTimer = setTimeout(() => { emailStatus.textContent = ''; }, 5000);
  });

  // Keep the original file links usable without dialog support or on modified clicks.
  const viewer = document.querySelector('.certificate-viewer');
  if (viewer.showModal) {
    const image = viewer.querySelector('img');
    const title = viewer.querySelector('h2');
    const original = viewer.querySelector('a');
    for (const card of document.querySelectorAll('.certificate')) {
      card.setAttribute('aria-haspopup', 'dialog');
      card.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        title.textContent = card.querySelector('h4').textContent;
        image.alt = `Harsh Tayde’s certificate for ${title.textContent}`;
        // Use the full-resolution fallback, even when the card displays a thumbnail.
        const preview = card.querySelector('img');
        image.setAttribute('width', preview.getAttribute('width'));
        image.setAttribute('height', preview.getAttribute('height'));
        image.src = preview.src;
        original.href = card.href;
        viewer.showModal();
      });
    }
    viewer.querySelector('button').addEventListener('click', () => viewer.close());
    viewer.addEventListener('click', (event) => {
      if (event.target === viewer) viewer.close();
    });
  }

  // Keep the reading position accurate for long sections and direct hash links.
  let active = -1;
  let frame = 0;
  function updatePosition() {
    const threshold = header.offsetHeight + Math.min(innerHeight * 0.23, 160);
    const range = root.scrollHeight - innerHeight;
    let current = 0;
    destinations.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= threshold) current = index;
    });
    if (range > 0 && scrollY >= range - 2) current = destinations.length - 1;
    if (current !== active) {
      links.forEach((link, index) => {
        if (index === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      active = current;
    }
    progress.style.transform = `scaleX(${range > 0 ? clampUnit(scrollY / range) : 0})`;
    frame = 0;
  }
  function schedulePosition() {
    if (!frame) frame = requestAnimationFrame(updatePosition);
  }
  addEventListener('scroll', schedulePosition, { passive: true });
  addEventListener('resize', schedulePosition);
  new ResizeObserver(schedulePosition).observe(document.body);
  updatePosition();

  if (!motion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  }

  // Share one pointer position per frame between the tilt and the reflection.
  const canTilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  for (const surface of document.querySelectorAll('.hero-art, .depth')) {
    let pending = 0;
    function resetTilt() {
      cancelAnimationFrame(pending);
      pending = 0;
      surface.style.removeProperty('--pointer-x');
      surface.style.removeProperty('--pointer-y');
    }
    surface.addEventListener('pointermove', (event) => {
      if (!canTilt.matches || event.pointerType === 'touch') return;
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        const box = surface.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        surface.style.setProperty('--pointer-x', clampUnit(x));
        surface.style.setProperty('--pointer-y', clampUnit(y));
      });
    });
    surface.addEventListener('pointerleave', resetTilt);
    surface.addEventListener('pointercancel', resetTilt);
    canTilt.addEventListener('change', resetTilt);
  }

  // The browser moves the cursor. Only clicks need an animation.
  const ripple = document.querySelector('.cursor-ripple');
  document.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !canTilt.matches || compact.matches || viewer.open) return;
    ripple.style.translate = `${event.clientX}px ${event.clientY}px`;
    ripple.animate([
      { transform: 'translate(-50%, -50%) scale(0.25)', opacity: 1 },
      { transform: 'translate(-50%, -50%) scale(2)', opacity: 0 },
    ], { duration: 400, easing: 'ease-out' });
  });

  const clock = document.querySelector('#local-time');
  function updateClock() {
    clock.textContent = formatLocalTime(new Date());
  }
  updateClock();
  setInterval(updateClock, 15000);

  const profile = document.querySelector('.github-copy a').pathname.slice(1);
  const feed = `https://github-contributions-api.jogruber.de/v4/${profile}?y=last`;

  async function refreshCalendar() {
    try {
      const response = await fetch(feed, { priority: 'low', signal: AbortSignal.timeout(10000) });
      if (response.ok) renderCalendar((await response.json()).contributions);
    } catch {
      // Keep the dated snapshot or the last successful refresh.
    }
  }
  refreshCalendar();
  setInterval(refreshCalendar, 60 * 60 * 1000);
}

init();
