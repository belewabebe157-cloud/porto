/* ============================================================
   abebaw.core — GSAP animation layer
   Preloader → hero HUD intro → scroll-triggered reveals,
   continuous ambient motion, magnetic buttons, hover lifts.
   ============================================================ */

const Animations = (() => {

  /* ---------- helpers ---------- */

  function splitChars(el) {
    const text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    const frag = document.createDocumentFragment();
    [...text].forEach((ch) => {
      const span = document.createElement('span');
      span.textContent = ch === ' ' ? '\u00A0' : ch;
      span.style.display = 'inline-block';
      span.setAttribute('aria-hidden', 'true');
      frag.appendChild(span);
    });
    el.appendChild(frag);
    return el.querySelectorAll('span');
  }

  /* ---------- preloader ---------- */
  function preloader(onDone) {
    document.body.classList.add('is-loading');
    const counterEl = document.getElementById('loaderCount');
    const barEl = document.getElementById('loaderBar');
    const progress = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        document.getElementById('preloader')?.remove();
        document.body.classList.remove('is-loading');
        ScrollTrigger.refresh();
      },
    });

    tl.from('.preloader__mark', { scale: 0, rotate: -45, duration: 0.5, ease: 'back.out(1.8)' })
      .to('.preloader__line > span', { y: 0, duration: 0.7, stagger: 0.1, ease: 'power4.out' }, '-=0.2')
      .to(progress, {
        value: 100,
        duration: 1,
        ease: 'power2.inOut',
        onUpdate: () => {
          counterEl.textContent = Math.round(progress.value);
          barEl.style.width = progress.value + '%';
        },
      }, '-=0.3')
      .to('.preloader__inner', { yPercent: -20, autoAlpha: 0, duration: 0.5, ease: 'power3.in' })
      .to('.preloader__curtain', { scaleY: 1, duration: 0.5, ease: 'power4.inOut' }, '-=0.2')
      .to('#preloader', { yPercent: -100, duration: 0.7, ease: 'power4.inOut' })
      .add(onDone(), '-=0.4');

    return tl;
  }

  /* ---------- hero intro ---------- */
  function heroIntro() {
    const tl = gsap.timeline();
    const titleChars = [];
    document.querySelectorAll('.hero__title-part').forEach((part) => {
      titleChars.push(...splitChars(part));
    });

    tl.from('#siteHeader', { yPercent: -100, autoAlpha: 0, duration: 0.7, ease: 'power3.out' })
      .from('.portal-badges > *', { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, '-=0.4')
      .from('#heroDiamond', { scale: 0.6, rotation: 90, autoAlpha: 0, duration: 0.9, ease: 'power4.out' }, '-=0.3')
      .from('.hud-circuit path, .hud-circuit circle', { autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' }, '-=0.6')
      .from('.hud-dots i', { autoAlpha: 0, scale: 0, duration: 0.3, stagger: 0.008, ease: 'power2.out' }, '-=0.5')
      .from('#hudRadar', { autoAlpha: 0, scale: 0.7, duration: 0.6, ease: 'power3.out' }, '-=0.5')
      .from('.float-card--left', { x: -50, autoAlpha: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .from('.float-card--right', { x: 50, autoAlpha: 0, duration: 0.7, ease: 'power3.out' }, '<')
      .from('.scan-tag', { autoAlpha: 0, duration: 0.5 }, '-=0.3')
      .from(titleChars, { yPercent: 120, autoAlpha: 0, duration: 0.5, stagger: 0.03, ease: 'power3.out' }, '-=0.4')
      .from('.hero__tagline', { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, '-=0.3')
      .from('.stats .stat', { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, '-=0.4')
      .from('.hero__cta, .standby', { y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }, '-=0.3');
    return tl;
  }

  /* ---------- ambient continuous motion ---------- */
  function ambient() {
    // Radar — lightweight SVG rotation, GPU-composited via will-change in CSS.
    gsap.to('#hudRadar', {
      rotation: -360, duration: 35, ease: 'none', repeat: -1, transformOrigin: '50% 50%',
    });

    // Orbital rings — alternating directions.
    document.querySelectorAll('[data-orbit="cw"]').forEach((el) =>
      gsap.to(el, { rotation: 360, duration: 25, ease: 'none', repeat: -1 }));
    document.querySelectorAll('[data-orbit="ccw"]').forEach((el) =>
      gsap.to(el, { rotation: -360, duration: 35, ease: 'none', repeat: -1 }));

    // Diamond scanline — translate-only, stays on compositor thread.
    gsap.fromTo('#diamondScanline', { yPercent: -120 }, {
      yPercent: 320, duration: 4, ease: 'none', repeat: -1,
    });

    // Opacity pulses — compositor-only, no layout.
    gsap.to('.scan-tag__dot, .orbit__node--a', {
      opacity: 0.25, duration: 0.9, ease: 'power1.inOut', yoyo: true, repeat: -1,
    });
    gsap.to('.pill svg', { opacity: 0.35, duration: 1, ease: 'power1.inOut', yoyo: true, repeat: -1 });
    gsap.to('#scanStatusLabel', { opacity: 0.4, duration: 1, ease: 'power1.inOut', yoyo: true, repeat: -1 });

    // Glow drift — translate only (no filter change during scroll).
    gsap.to('.bg-glow', { yPercent: 8, duration: 6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  }

  /* ---------- scroll-triggered reveals ---------- */
  function scrollReveals() {
    // Collect elements that must NOT get a second animation from the panel loop.
    const revealEls = new Set();

    // Generic [data-reveal] elements (skip those inside #hero and .portal-badges).
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.closest('#hero') || el.closest('.portal-badges')) return;
      revealEls.add(el);
      gsap.from(el, {
        y: 36, autoAlpha: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    // Section markers draw in.
    document.querySelectorAll('.section__marker').forEach((el) => {
      gsap.from(el, {
        scaleY: 0, transformOrigin: 'top', duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    // Staggered card grids — batch them as single scroll triggers per container.
    const grids = [
      ['#traitGrid', '.trait-card'],
      ['#techRow', '.tech-item'],
      ['#journeyRow', '.j-item'],
      ['#certRow', '.cert-card'],
      ['#trustRow', '.tname'],
    ];
    grids.forEach(([container, item]) => {
      const items = document.querySelectorAll(`${container} ${item}`);
      if (!items.length) return;
      gsap.from(items, {
        y: 40, autoAlpha: 0, duration: 0.65, stagger: 0.06, ease: 'power3.out',
        scrollTrigger: { trigger: container, start: 'top 90%', once: true },
      });
    });

    // About orbit block.
    gsap.from('#aboutOrbit', {
      scale: 0.85, autoAlpha: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: '#about', start: 'top 88%', once: true },
    });

    // Panels: only animate those NOT already covered by [data-reveal].
    document.querySelectorAll('.panel').forEach((el) => {
      if (revealEls.has(el)) return;
      gsap.from(el, {
        y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    /* ---- Projects — row stagger (docs-style) ---- */
    document.querySelectorAll('.project-row').forEach((row) => {
      gsap.from(row, {
        y: 60, autoAlpha: 0, duration: 0.85, ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 90%', once: true },
      });
    });

    /* ---- Contact display — headline slide-up + button stagger ---- */
    gsap.from('.contact-display__line > span', {
      yPercent: 110, duration: 0.9, stagger: 0.12, ease: 'power4.out',
      scrollTrigger: { trigger: '.contact-display__title', start: 'top 82%', once: true },
    });
    gsap.from('.contact-display__links .btn-ghost-lime', {
      y: 20, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-display__links', start: 'top 92%', once: true },
    });

    // Footer fade.
    gsap.from('.site-footer > *', {
      y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: '.site-footer', start: 'top 96%', once: true },
    });
  }

  /* ---------- hover micro-interactions ---------- */
  function microInteractions() {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    // Card lift — kill any in-flight tween on the same element before starting.
    document.querySelectorAll('[data-hover-lift]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        gsap.killTweensOf(el, 'y');
        gsap.to(el, { y: -5, duration: 0.3, ease: 'power3.out' });
      });
      el.addEventListener('mouseleave', () => {
        gsap.killTweensOf(el, 'y');
        gsap.to(el, { y: 0, duration: 0.4, ease: 'power3.out' });
      });
    });

    // Magnetic buttons — throttled with requestAnimationFrame to prevent
    // spawning a new tween on every mousemove pixel.
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      const strength = 0.3;
      let rafId = null;
      let pendingX = 0;
      let pendingY = 0;

      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        pendingX = (e.clientX - rect.left - rect.width / 2) * strength;
        pendingY = (e.clientY - rect.top - rect.height / 2) * strength;
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          gsap.to(el, { x: pendingX, y: pendingY, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
          rafId = null;
        });
      });

      el.addEventListener('mouseleave', () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });
      });
    });

    // Portrait hover: release grayscale.
    const diamond = document.getElementById('heroDiamond');
    if (diamond) {
      const img = diamond.querySelector('img');
      diamond.addEventListener('mouseenter', () =>
        gsap.to(img, { filter: 'grayscale(0) contrast(1.1)', duration: 0.6, ease: 'power2.out' }));
      diamond.addEventListener('mouseleave', () =>
        gsap.to(img, { filter: 'grayscale(1) contrast(1.25)', duration: 0.6, ease: 'power2.out' }));
    }
  }

  /* ---------- init ---------- */
  function init() {
    preloader(heroIntro);
    ambient();
    scrollReveals();
    microInteractions();

    // Refresh once fonts + images have settled to fix stale ScrollTrigger
    // start-points. A single combined listener is enough — no double refresh.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh, { once: true });
    if (document.fonts?.ready) document.fonts.ready.then(refresh);
  }

  return { init };
})();
