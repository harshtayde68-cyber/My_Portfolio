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

  const art = document.querySelector('.hero-art');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  art.addEventListener('pointermove', (event) => {
    if (motion.matches || !finePointer.matches) return;
    const box = art.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    art.style.setProperty('--rx', `${-y * 13}deg`);
    art.style.setProperty('--ry', `${x * 17}deg`);
  });
  art.addEventListener('pointerleave', () => {
    art.style.removeProperty('--rx');
    art.style.removeProperty('--ry');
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
})();
