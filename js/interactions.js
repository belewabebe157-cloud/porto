/* ============================================================
   abebaw.core — interactions
   Directories sidebar active state, identity scanner,
   handshake modal, and form transmission sequence.
   ============================================================ */

const Interactions = (() => {
  const rm = () => window.PREFERS_REDUCED_MOTION;

  /* ---------- directories sidebar active state ---------- */
  function initRail() {
    // Use onEnter / onEnterBack so the active link only updates when a
    // section's top edge crosses the centre of the viewport, not on both
    // enter AND leave (which caused rapid flickering on fast scrolls).
    document.querySelectorAll('[data-section]').forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActive(section.id),
        onEnterBack: () => setActive(section.id),
      });
    });

    function setActive(id) {
      document.querySelectorAll('.sidebar-link').forEach((l) => l.classList.remove('is-active'));
      const link = document.querySelector(`.sidebar-link[data-nav="${id}"]`);
      if (link) link.classList.add('is-active');
    }
  }

  /* ---------- identity scanner card ---------- */
  function initScanner() {
    const card = document.getElementById('scannerCard');
    const laser = document.getElementById('laserScanner');
    const label = document.getElementById('scanStatusLabel');
    let scanning = false;

    card.addEventListener('click', () => {
      if (scanning) return;
      scanning = true;
      card.classList.remove('is-verified');
      label.textContent = 'SCANNING...';

      if (rm()) {
        label.textContent = 'VERIFIED';
        card.classList.add('is-verified');
        scanning = false;
        return;
      }

      const h = card.offsetHeight;
      gsap.timeline({
        onComplete: () => {
          label.textContent = 'VERIFIED';
          card.classList.add('is-verified');
          gsap.fromTo(card, { scale: 0.96 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
          scanning = false;
        },
      })
        .set(laser, { opacity: 1, y: 0 })
        .to(laser, { y: h, duration: 0.6, ease: 'none', repeat: 3, yoyo: true })
        .to(laser, { opacity: 0, duration: 0.2 });
    });
  }

  /* ---------- handshake modal ---------- */
  function initModal() {
    const modal = document.getElementById('handshakeModal');
    const panel = modal.querySelector('.modal__panel');
    const backdrop = modal.querySelector('.modal__backdrop');
    const form = document.getElementById('handshakeForm');
    const result = document.getElementById('transmissionResult');
    const transmitBtn = document.getElementById('transmitBtn');
    const transmitBtnHTML = transmitBtn.innerHTML;
    let lastFocused = null;

    const tl = gsap.timeline({
      paused: true,
      onReverseComplete: () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
      },
    })
      .to(backdrop, { opacity: 1, duration: 0.25, ease: 'power2.out' })
      .fromTo(panel, { y: 28, scale: 0.96, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, duration: 0.4, ease: 'power3.out' }, '-=0.1');

    function open() {
      lastFocused = document.activeElement;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      form.hidden = false;
      result.hidden = true;
      form.reset();
      transmitBtn.disabled = false;
      transmitBtn.innerHTML = transmitBtnHTML;
      rm() ? tl.progress(1) : tl.timeScale(1).play(0);
      modal.querySelector('input').focus();
      document.body.style.overflow = 'hidden';
    }

    function close() {
      if (rm()) {
        tl.progress(0);
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
      } else {
        tl.timeScale(1.5).reverse();
      }
      document.body.style.overflow = '';
      if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll('[data-modal-open]').forEach((b) => b.addEventListener('click', open));
    document.querySelectorAll('[data-modal-close]').forEach((b) => b.addEventListener('click', close));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) close();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      transmitBtn.disabled = true;
      transmitBtn.innerHTML = 'TRANSMITTING PAYLOAD...';

      const showResult = () => {
        form.hidden = true;
        result.hidden = false;
        if (!rm()) {
          gsap.from(result.children, { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' });
          gsap.fromTo('.transmission-result__icon', { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(2)' });
        }
      };
      setTimeout(showResult, rm() ? 0 : 1400);
    });
  }

  function init() {
    initRail();
    initScanner();
    initModal();
  }

  return { init };
})();
