(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  root.classList.add('js-on');

  /* scroll progress bar and header state */
  const bar = document.createElement('div');
  bar.className = 'progress';
  document.body.prepend(bar);
  const header = $('.header');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = root.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      header.classList.toggle('scrolled', scrollY > 24);
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* headline: each line slides up from behind a mask */
  const h1 = $('h1'), gr = h1 && $('span', h1);
  if (h1 && gr) {
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    const m1 = document.createElement('span'), l1 = document.createElement('span'), m2 = document.createElement('span');
    m1.className = m2.className = 'mask';
    l1.className = 'line';
    m1.setAttribute('aria-hidden', 'true');
    m2.setAttribute('aria-hidden', 'true');
    l1.append(h1.firstChild);
    m1.append(l1);
    gr.classList.add('line', 'gr');
    m2.append(gr);
    h1.replaceChildren(m1, m2);
  }
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('loaded')));

  /* reveal on scroll, staggered by sibling position */
  const targets = '.hero-copy>:not(h1),.hero-art,.section-label,.section h2,.project,.skill-grid article,.about-grid>div>p,.education>div,.footer-inner';
  $$(targets).forEach(e => {
    e.dataset.reveal = '';
    e.style.setProperty('--d', [...e.parentNode.children].indexOf(e) * 90 + 'ms');
  });

  const countUp = el => {
    const raw = el.textContent.trim(), to = parseInt(raw.replace(/,/g, ''), 10);
    const pad = raw[0] === '0' ? raw.length : 0, comma = raw.includes(',');
    if (rm || isNaN(to)) return;
    const t0 = performance.now();
    (function f(t) {
      const p = Math.min((t - t0) / 1600, 1), v = Math.round(to * (1 - Math.pow(1 - p, 4)));
      el.textContent = comma ? v.toLocaleString('en-US') : String(v).padStart(pad, '0');
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  };

  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const e = en.target, d = parseInt(e.style.getPropertyValue('--d') || 0, 10);
    e.classList.add('is-in');
    io.unobserve(e);
    if (e.classList.contains('project')) $$('.mock-stats strong', e).forEach(countUp);
    setTimeout(() => { e.removeAttribute('data-reveal'); e.style.removeProperty('--d'); }, 1500 + d);
  }), { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
  $$('[data-reveal]').forEach(e => io.observe(e));

  /* dashboard mock: bars (a few flagged as anomalies) */
  $$('.bars').forEach(b => {
    for (let i = 0; i < 26; i++) {
      const bar = document.createElement('i');
      bar.style.setProperty('--h', 28 + Math.round(60 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45))));
      bar.style.setProperty('--i', i);
      if ([6, 15, 21].includes(i)) bar.className = 'hot';
      b.append(bar);
    }
  });

  /* network canvas */
  const cv = $('#network');
  if (cv) {
    const x = cv.getContext('2d'), art = cv.parentElement, m = { x: -999, y: -999 };
    let w, h, P = [], live = false, inView = false;
    const draw = move => {
      x.clearRect(0, 0, w, h);
      if (move) for (const p of P) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      x.lineWidth = 1;
      for (let i = 0; i < P.length; i++) {
        const a = P[i];
        for (let j = i + 1; j < P.length; j++) {
          const b = P[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 105) {
            x.strokeStyle = `rgba(124,140,255,${0.4 * (1 - d / 105)})`;
            x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke();
          }
        }
        const dm = Math.hypot(a.x - m.x, a.y - m.y);
        if (dm < 150) {
          x.strokeStyle = `rgba(79,209,197,${0.7 * (1 - dm / 150)})`;
          x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(m.x, m.y); x.stroke();
        }
        x.fillStyle = dm < 150 ? '#4fd1c5' : '#9aa7ff';
        x.beginPath(); x.arc(a.x, a.y, a.r, 0, 7); x.fill();
      }
    };
    const loop = () => { if (!live) return; draw(true); requestAnimationFrame(loop); };
    const sync = () => {
      const on = inView && !document.hidden && !rm;
      if (on && !live) { live = true; loop(); } else if (!on) live = false;
    };
    const size = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      P = Array.from({ length: Math.round(w * h / 7500) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: 1 + Math.random() * 1.6
      }));
      draw(false);
    };
    new ResizeObserver(size).observe(cv);
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }).observe(cv);
    document.addEventListener('visibilitychange', sync);
    art.addEventListener('pointermove', e => {
      const r = cv.getBoundingClientRect();
      m.x = e.clientX - r.left; m.y = e.clientY - r.top;
    });
    art.addEventListener('pointerleave', () => { m.x = m.y = -999; });
  }

  /* card spotlight and gentle tilt */
  const tilt = fine && !rm;
  $$('.project,.skill-grid article,.education>div,.hero-art').forEach(c => {
    const flat = c.matches('.education>div');
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.style.setProperty('--mx', px * 100 + '%');
      c.style.setProperty('--my', py * 100 + '%');
      if (tilt && !flat) c.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 6}deg) rotateY(${(px - 0.5) * 8}deg) translateY(-4px)`;
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });

  /* hero glow follows the pointer */
  const hero = $('.hero');
  if (hero && tilt) hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--gx', e.clientX - r.left + 'px');
    hero.style.setProperty('--gy', e.clientY - r.top + 'px');
  });

  /* magnetic buttons */
  if (tilt) $$('.button,.nav-cta').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  /* active nav link while scrolling */
  const links = $$('nav a');
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section').forEach(s => spy.observe(s));

  /* smooth open and close for project details */
  $$('details').forEach(d => {
    const s = $('summary', d);
    let anim;
    s.addEventListener('click', e => {
      if (rm) return;
      e.preventDefault();
      if (anim) anim.cancel();
      const open = d.open, cs = getComputedStyle(d), start = d.offsetHeight;
      const closed = s.offsetHeight + ['paddingTop', 'paddingBottom', 'borderTopWidth', 'borderBottomWidth'].reduce((n, k) => n + parseFloat(cs[k]), 0);
      if (!open) d.open = true;
      const end = open ? closed : d.offsetHeight;
      anim = d.animate({ height: [start + 'px', end + 'px'] }, { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
      anim.onfinish = () => { if (open) d.open = false; anim = null; };
    });
  });
})();
