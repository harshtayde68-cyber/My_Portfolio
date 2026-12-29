(() => {
  'use strict';

  const root = document.documentElement;
  const header = document.querySelector('.header');
  const nav = document.querySelector('#navigation');
  const toggle = document.querySelector('.menu-toggle');
  const progress = document.querySelector('.progress');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 740px)');
  const links = [...nav.querySelectorAll('a'), document.querySelector('.nav-cta')];
  const destinations = links.map((link) => document.querySelector(link.hash));
  root.classList.add('enhanced');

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
        image.src = card.querySelector('img').src;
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
    progress.style.transform = `scaleX(${range > 0 ? Math.max(0, Math.min(1, scrollY / range)) : 0})`;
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
        surface.style.setProperty('--pointer-x', Math.max(0, Math.min(1, x)));
        surface.style.setProperty('--pointer-y', Math.max(0, Math.min(1, y)));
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
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  function updateClock() {
    clock.textContent = formatter.format(new Date()) + ' IST';
  }
  updateClock();
  setInterval(updateClock, 15000);

  const calendar = document.querySelector('.calendar');
  const profile = document.querySelector('.github-copy a').pathname.slice(1);
  const feed = `https://github-contributions-api.jogruber.de/v4/${profile}?y=last`;

  function renderCalendar(days) {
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
    const image = calendar.querySelector('img');
    image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    image.alt = `GitHub contribution calendar for the year ending ${ending}.`;
    calendar.querySelector('strong').textContent = `${total} contribution${total === 1 ? '' : 's'}`;
    calendar.querySelector('span').textContent = `Year ending ${ending}`;
  }

  async function refreshCalendar() {
    try {
      const response = await fetch(feed, { signal: AbortSignal.timeout(10000) });
      if (response.ok) renderCalendar((await response.json()).contributions);
    } catch {
      // Keep the dated snapshot or the last successful refresh.
    }
  }
  refreshCalendar();
  setInterval(refreshCalendar, 60 * 60 * 1000);
})();
