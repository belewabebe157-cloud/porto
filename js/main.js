/* ============================================================
   abebaw.core — bootstrap
   Init order: content render → theme → interactions → motion.
   Reduced-motion users get full static content immediately.
   ============================================================ */

window.PREFERS_REDUCED_MOTION =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.addEventListener('DOMContentLoaded', () => {
  renderContent();        // js/data.js
  ThemeController.init(); // js/theme.js

  // ScrollTrigger is registered once here — animations.js and interactions.js
  // rely on this registration and must NOT call registerPlugin themselves.
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  if (window.PREFERS_REDUCED_MOTION || !window.gsap) {
    document.getElementById('preloader')?.remove();
    document.body.classList.remove('is-loading');
    if (window.gsap && window.ScrollTrigger) {
      Interactions.init();
    }
    return;
  }

  Interactions.init();  // js/interactions.js
  Animations.init();    // js/animations.js
});
