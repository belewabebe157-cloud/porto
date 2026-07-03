/* ============================================================
   abebaw.core — GSAP animation layer
   Preloader → hero intro → scroll-triggered reveals,
   marquee, parallax, magnetic buttons, custom cursor.
   ============================================================ */

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- helpers ---------- */

/** Split element text into per-character spans (accessible: keeps aria-label). */
function splitChars(el) {
  const text = el.textContent;
  el.setAttribute("aria-label", text);
  el.textContent = "";
  const frag = document.createDocumentFragment();
  [...text].forEach((ch) => {
    const span = document.createElement("span");
    span.textContent = ch === " " ? "\u00A0" : ch;
    span.style.display = "inline-block";
    span.setAttribute("aria-hidden", "true");
    frag.appendChild(span);
  });
  el.appendChild(frag);
  return el.querySelectorAll("span");
}

/* ============ REDUCED MOTION: bail out gracefully ============ */
if (prefersReducedMotion) {
  document.getElementById("preloader")?.remove();
  document.body.classList.remove("is-loading");
} else {
  initSite();
}

function initSite() {
  document.body.classList.add("is-loading");

  /* ============ PRELOADER ============ */
  const counterEl = document.getElementById("loaderCount");
  const barEl = document.getElementById("loaderBar");
  const progress = { value: 0 };

  const introTl = gsap.timeline({
    onComplete: () => {
      document.getElementById("preloader")?.remove();
      document.body.classList.remove("is-loading");
      ScrollTrigger.refresh();
    },
  });

  introTl
    // landing lines rise in
    .to(".preloader__line > span", {
      y: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power4.out",
    })
    // counter 0 → 100 with progress bar
    .to(progress, {
      value: 100,
      duration: 1.8,
      ease: "power2.inOut",
      onUpdate: () => {
        counterEl.textContent = Math.round(progress.value);
        barEl.style.width = progress.value + "%";
      },
    }, "-=0.4")
    // landing content exits
    .to(".preloader__inner", {
      yPercent: -20,
      autoAlpha: 0,
      duration: 0.6,
      ease: "power3.in",
    })
    // curtain wipe
    .to(".preloader__curtain", {
      scaleY: 1,
      duration: 0.55,
      ease: "power4.inOut",
    }, "-=0.25")
    .to("#preloader", {
      yPercent: -100,
      duration: 0.8,
      ease: "power4.inOut",
    })
    // hero intro chained after the curtain lifts
    .add(heroIntro(), "-=0.45");

  /* ============ HERO INTRO ============ */
  function heroIntro() {
    const tl = gsap.timeline();
    const kickerChars = splitChars(document.querySelector(".hero__kicker"));

    tl.from(kickerChars, {
      yPercent: 120,
      autoAlpha: 0,
      duration: 0.5,
      stagger: 0.02,
      ease: "power3.out",
    })
      .from(".hero__word", {
        yPercent: 115,
        duration: 1.1,
        stagger: 0.14,
        ease: "power4.out",
      }, "-=0.3")
      .from(".hero__desc, .hero__row .btn", {
        y: 30,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      }, "-=0.6")
      .from(".hero__footer", {
        autoAlpha: 0,
        y: 16,
        duration: 0.7,
        ease: "power2.out",
      }, "-=0.5")
      .from(".nav", {
        yPercent: -100,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.out",
      }, "-=0.6");
    return tl;
  }

  /* ============ HERO PARALLAX / EXIT ON SCROLL ============ */
  gsap.to(".hero__content", {
    yPercent: -12,
    autoAlpha: 0.25,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  gsap.to(".hero__glow--1", {
    yPercent: 30, xPercent: -10, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
  });

  // scroll indicator pulse
  gsap.fromTo(".hero__scroll-line i",
    { xPercent: -260 },
    { xPercent: 260, duration: 1.6, ease: "power1.inOut", repeat: -1 });

  gsap.to(".hero__avail .dot", {
    opacity: 0.25, duration: 0.9, ease: "power1.inOut", yoyo: true, repeat: -1,
  });

  /* ============ MARQUEE (seamless, scroll-direction aware) ============ */
  const track = document.getElementById("marqueeTrack");
  track.innerHTML += track.innerHTML; // duplicate for seamless loop
  const marqueeTween = gsap.to(track, {
    xPercent: -50,
    duration: 22,
    ease: "none",
    repeat: -1,
  });
  ScrollTrigger.create({
    trigger: ".marquee",
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      gsap.to(marqueeTween, { timeScale: self.direction, duration: 0.4, overwrite: true });
    },
  });

  /* ============ SECTION TITLE + LINE REVEALS ============ */
  document.querySelectorAll(".reveal-lines").forEach((el) => {
    gsap.from(el, {
      yPercent: 40,
      autoAlpha: 0,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  document.querySelectorAll(".reveal-fade").forEach((el) => {
    gsap.from(el, {
      y: 40,
      autoAlpha: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });

  document.querySelectorAll(".reveal-chars").forEach((el) => {
    const chars = splitChars(el);
    gsap.from(chars, {
      yPercent: 120,
      autoAlpha: 0,
      duration: 0.5,
      stagger: 0.02,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });

  // section head divider draw (index fades, border line scales in via clip)
  document.querySelectorAll(".section__index").forEach((el) => {
    gsap.from(el, {
      autoAlpha: 0,
      x: -16,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%" },
    });
  });

  /* ============ SKILL CARDS STAGGER ============ */
  gsap.from(".skill-card", {
    y: 60,
    autoAlpha: 0,
    duration: 0.8,
    stagger: 0.08,
    ease: "power3.out",
    scrollTrigger: { trigger: ".skills__grid", start: "top 85%" },
  });

  /* ============ PROJECT ROWS ============ */
  document.querySelectorAll(".project").forEach((row) => {
    gsap.from(row, {
      y: 70,
      autoAlpha: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: row, start: "top 90%" },
    });
  });

  /* ============ EXPERIENCE TAGS ============ */
  gsap.from(".experience__tags li", {
    y: 24,
    autoAlpha: 0,
    duration: 0.5,
    stagger: 0.05,
    ease: "power2.out",
    scrollTrigger: { trigger: ".experience__tags", start: "top 92%" },
  });

  /* ============ CONTACT BIG TYPE ============ */
  gsap.from(".contact__line > span", {
    yPercent: 115,
    duration: 1.1,
    stagger: 0.15,
    ease: "power4.out",
    scrollTrigger: { trigger: ".contact", start: "top 75%" },
  });

  gsap.from(".contact__links .btn", {
    y: 30,
    autoAlpha: 0,
    duration: 0.7,
    stagger: 0.1,
    ease: "power3.out",
    scrollTrigger: { trigger: ".contact__links", start: "top 92%" },
  });

  /* ============ CUSTOM CURSOR ============ */
  const cursor = document.getElementById("cursor");
  const cursorDot = document.getElementById("cursorDot");
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
    const xDot = gsap.quickTo(cursorDot, "x", { duration: 0.1, ease: "power3" });
    const yDot = gsap.quickTo(cursorDot, "y", { duration: 0.1, ease: "power3" });

    gsap.set([cursor, cursorDot], { xPercent: -50, yPercent: -50 });

    window.addEventListener("mousemove", (e) => {
      xTo(e.clientX); yTo(e.clientY);
      xDot(e.clientX); yDot(e.clientY);
    });

    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursor.classList.add("is-label");
        cursor.textContent = el.dataset.cursor;
      });
      el.addEventListener("mouseleave", () => {
        cursor.classList.remove("is-label");
        cursor.textContent = "";
      });
    });
  }

  /* ============ MAGNETIC ELEMENTS ============ */
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const strength = 0.35;
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: relX * strength, y: relY * strength, duration: 0.4, ease: "power3.out" });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    });
  });

  /* ============ MOBILE MENU ============ */
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  let menuOpen = false;

  const menuTl = gsap.timeline({ paused: true })
    .set(menu, { visibility: "visible" })
    .to(menu, { clipPath: "inset(0 0 0% 0)", duration: 0.6, ease: "power4.inOut" })
    .from(".menu__link", {
      yPercent: 60, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: "power3.out",
    }, "-=0.2")
    .from(".menu__meta", { autoAlpha: 0, y: 16, duration: 0.4 }, "-=0.3");

  function toggleMenu(force) {
    menuOpen = typeof force === "boolean" ? force : !menuOpen;
    burger.classList.toggle("is-open", menuOpen);
    burger.setAttribute("aria-expanded", String(menuOpen));
    menu.setAttribute("aria-hidden", String(!menuOpen));
    menuOpen ? menuTl.timeScale(1).play() : menuTl.timeScale(1.4).reverse();
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }

  burger.addEventListener("click", () => toggleMenu());
  document.querySelectorAll(".menu__link").forEach((link) =>
    link.addEventListener("click", () => toggleMenu(false)));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOpen) toggleMenu(false);
  });
}
