/* ============================================================
   abebaw.core — theme controller
   data-theme attribute switching + localStorage persistence +
   prefers-color-scheme default. Color transition animated
   with GSAP (no CSS transition keyframes).
   ============================================================ */

const ThemeController = (() => {
  const root = document.documentElement;
  const STORAGE_KEY = 'abebaw-theme';

  const ICONS = {
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    dark: '<path d="M20 14.5A8.5 8.5 0 119.5 4a7 7 0 1010.5 10.5z"/>',
  };

  function current() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function apply(theme, animate = false) {
    const icon = document.getElementById('themeIcon');

    const swap = () => {
      root.setAttribute('data-theme', theme);
      if (icon) icon.innerHTML = ICONS[theme];
    };

    if (animate && window.gsap && !window.PREFERS_REDUCED_MOTION) {
      // GSAP-driven color cross-fade: soften, swap tokens, restore.
      gsap.timeline()
        .to('body', { opacity: 0.55, duration: 0.18, ease: 'power2.in', onComplete: swap })
        .to('body', { opacity: 1, duration: 0.35, ease: 'power2.out' });
    } else {
      swap();
    }

    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* private mode */ }
  }

  function init() {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* private mode */ }

    const preferred = saved
      || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    apply(preferred, false);

    document.getElementById('themeToggle')
      .addEventListener('click', () => apply(current() === 'light' ? 'dark' : 'light', true));
  }

  return { init };
})();
