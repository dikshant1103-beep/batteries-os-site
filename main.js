/* Batteries OS — landing page GSAP animations */

document.addEventListener('DOMContentLoaded', () => {
  if (!window.gsap) {
    console.warn('GSAP failed to load; falling back to static layout.');
    document.querySelectorAll('.reveal, .reveal-l, .reveal-r')
      .forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  if (window.ScrollToPlugin) gsap.registerPlugin(ScrollToPlugin);

  /* ───────────────────────────── HERO ───────────────────────────── */
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.nav', { y: -60, opacity: 0, duration: 0.6 })
    .from('.hero-eyebrow', { y: 24, opacity: 0, duration: 0.6 }, '-=0.2')
    .from('.hero-title .word', {
      y: 80, opacity: 0, duration: 1.1,
      stagger: 0.18, ease: 'expo.out',
    }, '-=0.2')
    .from('.hero-sub', { y: 20, opacity: 0, duration: 0.8 }, '-=0.6')
    .from('.hero-cta .cta', {
      y: 16, opacity: 0, duration: 0.5, stagger: 0.1,
    }, '-=0.4')
    .from('.hero-meta .meta', {
      y: 14, opacity: 0, duration: 0.5, stagger: 0.08,
    }, '-=0.3');

  /* Mockup stack: fade in + nudge into final tilt */
  gsap.from('.mock-back',  { x: -80, y:  40, opacity: 0, rotate: -10, duration: 1.0, ease: 'power3.out', delay: 0.5 });
  gsap.from('.mock-mid',   { x:  60, y:  60, opacity: 0, rotate:  8,  duration: 1.0, ease: 'power3.out', delay: 0.7 });
  gsap.from('.mock-front', { x: -40, y:  90, opacity: 0, rotate: -8,  duration: 1.0, ease: 'power3.out', delay: 0.9 });

  /* Subtle hover parallax on the mock stack */
  const mockStack = document.querySelector('.hero-mocks');
  if (mockStack && window.matchMedia('(pointer:fine)').matches) {
    const mocks = mockStack.querySelectorAll('.mock');
    mockStack.addEventListener('mousemove', e => {
      const r = mockStack.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width  - 0.5;
      const cy = (e.clientY - r.top)  / r.height - 0.5;
      mocks.forEach((m, i) => {
        const depth = (i + 1) * 6;
        m.style.transform = m.style.transform.replace(/translate3d\([^)]+\)\s*/g, '')
          + ` translate3d(${-cx * depth}px, ${-cy * depth}px, 0)`;
      });
    });
    mockStack.addEventListener('mouseleave', () => {
      mocks.forEach(m => {
        m.style.transform = m.style.transform.replace(/translate3d\([^)]+\)\s*/g, '');
      });
    });
  }

  /* Background orbs drift on scroll */
  gsap.to('.orb-1', { y: 200, scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.orb-2', { y:-300, scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.orb-3', { y: 120, scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom top', scrub: true } });

  /* ─────────────────── SECTION HEADERS ─────────────────── */
  gsap.utils.toArray('.section-head').forEach(head => {
    gsap.from(head, {
      scrollTrigger: { trigger: head, start: 'top 80%' },
      y: 40, opacity: 0, duration: 0.8, ease: 'power3.out',
    });
  });

  /* ─────────────────── PROBLEM CARDS ─────────────────── */
  gsap.from('.cards-3 .card', {
    scrollTrigger: { trigger: '.cards-3', start: 'top 75%' },
    y: 60, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
  });

  /* ─────────────────── SOLUTION LAYERS ─────────────────── */
  gsap.from('.layers .layer, .layers .arrow', {
    scrollTrigger: { trigger: '.layers', start: 'top 80%' },
    scale: 0.85, opacity: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(1.6)',
  });

  /* ─────────────────── SCREENSHOT SHOWCASE ─────────────────── */
  gsap.utils.toArray('.show-card').forEach((card, i) => {
    gsap.from(card, {
      scrollTrigger: { trigger: card, start: 'top 80%' },
      y: 80, opacity: 0, scale: 0.96,
      duration: 1.0, ease: 'expo.out',
    });
    // Stagger inner Mock-UI animations to give each section life
    gsap.from(card.querySelectorAll('.kpi-card, .fleet-table tr, .prow, .form-card, .log-card, .hm-row, .th-table tr, .mini-chart'), {
      scrollTrigger: { trigger: card, start: 'top 70%' },
      y: 20, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out',
    });
  });

  /* ─────────────────── PHASE C CARDS + BARS ─────────────────── */
  gsap.from('.phase-c-card', {
    scrollTrigger: { trigger: '.phase-c-grid', start: 'top 75%' },
    y: 60, opacity: 0, duration: 0.9, stagger: 0.2, ease: 'power3.out',
  });
  gsap.utils.toArray('.r-bar').forEach(bar => {
    const finalW = bar.style.width;
    bar.style.width = '0%';
    gsap.to(bar, {
      scrollTrigger: { trigger: bar, start: 'top 90%' },
      width: finalW, duration: 1.0, ease: 'power3.out',
    });
  });

  /* Hero mockup mini bars also animate widths */
  gsap.utils.toArray('.bar-row .bar').forEach(bar => {
    const finalW = bar.style.width;
    bar.style.width = '0%';
    gsap.to(bar, {
      delay: 1.4,
      width: finalW, duration: 1.2, ease: 'power3.out',
    });
  });

  /* ─────────────────── FEATURES GRID ─────────────────── */
  gsap.from('.feat-grid .feat', {
    scrollTrigger: { trigger: '.feat-grid', start: 'top 80%' },
    y: 40, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
  });

  /* ─────────────────── PRICING ─────────────────── */
  gsap.from('.price-grid .price', {
    scrollTrigger: { trigger: '.price-grid', start: 'top 80%' },
    y: 60, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
  });

  /* ─────────────────── ANIMATED COUNTERS ─────────────────── */
  gsap.utils.toArray('.stat strong').forEach(el => {
    const finalVal = +el.dataset.count;
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          v: finalVal,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(obj.v); },
        });
      },
    });
  });
  gsap.from('.stat', {
    scrollTrigger: { trigger: '.stats-grid', start: 'top 80%' },
    y: 30, opacity: 0, duration: 0.6, stagger: 0.06,
  });

  /* ─────────────────── CONTACT ─────────────────── */
  gsap.from('.contact-block > *', {
    scrollTrigger: { trigger: '.contact-block', start: 'top 80%' },
    y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
  });

  /* ─────────────────── BG GRID PARALLAX ─────────────────── */
  gsap.to('.bg-grid', {
    backgroundPositionY: '+=160',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom top', scrub: 0.8 },
  });

  /* ─────────────────── SMOOTH NAV LINK FOCUS ─────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        gsap.to(window, {
          duration: 0.9,
          ease: 'power3.inOut',
          scrollTo: { y: target, offsetY: 70 },
        });
      }
    });
  });
});
