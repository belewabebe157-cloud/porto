/* ============================================================
   abebaw.core — content data & renderers
   All copy is sourced from Portfolio_DATA.md.
   Rendering data-driven lists here removes markup duplication.
   ============================================================ */

const PORTFOLIO = {
  stats: [
    { n: '10+', l: 'Years Experience', svg: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
    { n: '60+', l: 'Projects Delivered', svg: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>' },
    { n: '30+', l: 'Happy Clients', svg: '<circle cx="9" cy="7" r="4"/><path d="M17 11a4 4 0 100-8"/><path d="M1 21v-2a4 4 0 014-4h4a4 4 0 014 4v2M17 21v-2a4 4 0 00-3-3.87"/>' },
    { n: '15+', l: 'Certifications', svg: '<circle cx="12" cy="8" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/>' },
  ],

  /* Skill pillar cards — exactly as in abebaw_portfolio.html */
  traits: [
    { title: 'Problem Solver', desc: 'Tackling complex challenges with smart digital solutions.',
      svg: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2 0-2.8-.8-.7-2.2-.7-3 .8zM12 15l-3-3 8-8c1.5-1.5 4-1.5 4 0v2c0 3-2 6-5 7l-4 2z"/><path d="M9 12H4s.5-3 2-4 5 0 5 0M12 15v5s3-.5 4-2 0-5 0-5"/>' },
    { title: 'Innovation Driven', desc: 'Engineering intelligent solutions that create real value.',
      svg: '<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.5.4.8 1 .8 1.7V17h6.4v-.6c0-.7.3-1.3.8-1.7A7 7 0 0012 2z"/>' },
    { title: 'Clean & Scalable', desc: 'Writing maintainable code that grows with your business.',
      svg: '<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>' },
    { title: 'Client Focused', desc: 'Collaborating closely to deliver results that exceed expectations.',
      svg: '<circle cx="9" cy="7" r="4"/><path d="M17 11a4 4 0 100-8"/><path d="M1 21v-2a4 4 0 014-4h4a4 4 0 014 4v2M17 21v-2a4 4 0 00-3-3.87"/>' },
  ],

  /* Technology tiles — sourced from design reference */
  tech: [
    { name: 'Python',
      color: '#3776AB',
      svg: '<path d="M12 2c-3 0-5 1-5 3v2h5v1H5c-2 0-3 2-3 5s1 5 3 5h2v-3c0-2 2-3 4-3h4c1.5 0 3-1.5 3-3V5c0-2-3-3-6-3zM9 4a1 1 0 110 2 1 1 0 010-2z" fill="currentColor" stroke="none"/><path d="M12 22c3 0 5-1 5-3v-2h-5v-1h7c2 0 3-2 3-5s-1-5-3-5h-2v3c0 2-2 3-4 3H9c-1.5 0-3 1.5-3 3v3c0 2 3 3 6 3zM15 20a1 1 0 110-2 1 1 0 010 2z" fill="currentColor" stroke="none" opacity="0.6"/>' },
    { name: 'TypeScript',
      color: '#3178C6',
      svg: '<rect x="2" y="2" width="20" height="20" rx="3" fill="currentColor" stroke="none"/><text x="5.5" y="17" font-size="11" font-weight="800" fill="#fff" font-family="Arial,sans-serif">TS</text>' },
    { name: 'React',
      color: '#61DAFB',
      svg: '<circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><g fill="none" stroke="currentColor" stroke-width="1.3"><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></g>' },
    { name: 'Node.js',
      color: '#339933',
      svg: '<path d="M12 2l8.5 4.9v9.8L12 22l-8.5-5.3V6.9L12 2z" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="6" y="15.5" font-size="8" font-weight="700" fill="currentColor" font-family="Arial,sans-serif">JS</text>' },
    { name: 'Next.js',
      color: 'var(--text)',
      svg: '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8.5 8.5v7M8.5 8.5l7 8.5M15.5 8.5v7" fill="none" stroke="currentColor" stroke-width="1.5"/>' },
    { name: 'AWS',
      color: '#FF9900',
      svg: '<text x="1" y="14" font-size="10" font-weight="800" fill="currentColor" font-family="Arial,sans-serif">aws</text><path d="M3 18.5c3.5 2.2 12.5 2.5 18-1M17.5 17l2.8.3-1.1 2.4" fill="none" stroke="currentColor" stroke-width="1.3"/>' },
    { name: 'Docker',
      color: '#2496ED',
      svg: '<g fill="currentColor" stroke="none"><rect x="2" y="10" width="3.2" height="2.8" rx="0.4"/><rect x="6" y="10" width="3.2" height="2.8" rx="0.4"/><rect x="10" y="10" width="3.2" height="2.8" rx="0.4"/><rect x="6" y="6.5" width="3.2" height="2.8" rx="0.4"/><rect x="10" y="6.5" width="3.2" height="2.8" rx="0.4"/><rect x="14" y="10" width="3.2" height="2.8" rx="0.4"/></g><path d="M2 13.3c0 4 3.2 7 8 7 6.2 0 10.2-3.3 11.2-7.3-1-.5-2.4-.3-2.4-.3s-.5-1.8-2.1-2.7c0 0-1.5 1.7-1.5 3.3H2z" fill="none" stroke="currentColor" stroke-width="1.2"/>' },
    { name: 'PostgreSQL',
      color: '#4169E1',
      svg: '<path d="M12 3c-4.4 0-8 2.8-8 7.2 0 3 1.8 6 4.2 7.6.4-1 1.2-2.6 1-4-1.4-.7-2-2-1.6-3.4.4 1 1.5 1.5 2.6 1 1.8-.8 1.4-3 2.3-3.8 1.2-1 3.2.3 3.4 2 .2 1.4-.5 2.5-1.4 3-.3 1.4.2 2.8 1 3.7 2-1.7 3.5-4.5 3.5-6.5C20 6 16.4 3 12 3z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M14 17.5c-.5 1.2-1 2-2 2.5" fill="none" stroke="currentColor" stroke-width="1.3"/>' },
  ],

  /* Work history. First entry is current; the rest are placeholder
     entries — replace with real employment history when available. */
  experience: [
    { role: 'Full-Stack Software Architect & Creative Developer', org: 'FREELANCE / INDEPENDENT',
      period: '2023 — PRESENT', status: 'ACTIVE',
      desc: 'Design and develop scalable digital products for businesses and organizations, with a focus on product quality, system reliability, and modern user experience.',
      tags: ['Enterprise-Grade Architecture', 'Responsive Web & Mobile Apps', 'AI-Powered Business Platforms',
        'Secure FinTech Systems', 'CMS Platforms', 'Interactive Portfolio Websites',
        'Modern UI/UX Systems', 'AI Voice Assistants', 'Branding & Motion Design',
        'Performance & Accessibility'] },
    { role: 'Software Engineer', org: 'COMPANY NAME · PLACEHOLDER',
      period: '2021 — 2023', status: null,
      desc: 'Placeholder entry — add a summary of the role, responsibilities, and impact delivered during this position.',
      tags: ['Web Applications', 'API Development', 'Team Collaboration'] },
    { role: 'Junior Developer', org: 'COMPANY NAME · PLACEHOLDER',
      period: '2019 — 2021', status: null,
      desc: 'Placeholder entry — add a summary of the role, responsibilities, and impact delivered during this position.',
      tags: ['Frontend Development', 'UI Implementation', 'Bug Fixing'] },
  ],

  projects: [
    { title: 'AI Medical Consultation Platform',
      desc: 'AI-powered healthcare platform with intelligent consultation, AI-assisted diagnostics, real-time communication, patient monitoring, and interactive healthcare services.',
      tags: ['AI', 'HEALTHCARE', 'REAL-TIME'],
      svg: '<path d="M12 21s-7-4.6-9.5-9C.9 8.7 2.7 5 6.5 5c2 0 3.4 1 4.2 2.3l1.3 2 1.3-2C14.1 6 15.5 5 17.5 5c3.8 0 5.6 3.7 4 7-2.5 4.4-9.5 9-9.5 9z" fill="none"/><path d="M7 12h3l1.5-3 2 5 1.5-2h2"/>' },
    { title: 'Smart Stock & Inventory Management System',
      desc: 'Complete inventory management platform featuring inventory tracking, sales management, stock monitoring, reporting dashboards, and business analytics.',
      tags: ['SAAS', 'ANALYTICS', 'DASHBOARDS'],
      svg: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>' },
    { title: 'Digital Legacy Platform',
      desc: 'Digital storytelling and preservation platform with AI-assisted content creation, family history management, digital archives, memorial services, and secure asset management.',
      tags: ['AI CONTENT', 'ARCHIVES', 'SECURITY'],
      svg: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>' },
    { title: 'FinTech & Digital Platform Solutions',
      desc: 'Secure financial technology systems including payment workflows, digital financial services, user management, business dashboards, and administrative portals.',
      tags: ['FINTECH', 'PAYMENTS', 'SECURITY'],
      svg: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>' },
  ],

  journey: [
    { title: 'Foundation', desc: 'Strong foundation in computer science & mathematics.',
      svg: '<path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M6 10v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>' },
    { title: 'Specialization', desc: 'Advanced studies in software systems & engineering at KTH.',
      svg: '<circle cx="9" cy="7" r="4"/><path d="M17 11a4 4 0 100-8"/><path d="M1 21v-2a4 4 0 014-4h4a4 4 0 014 4v2M17 21v-2a4 4 0 00-3-3.87"/>' },
    { title: 'Innovation', desc: 'Research-driven mindset focused on real-world problem solving.',
      svg: '<path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.5.4.8 1 .8 1.7V17h6.4v-.6c0-.7.3-1.3.8-1.7A7 7 0 0012 2z"/>' },
    { title: 'Growth', desc: 'Continuous learning and staying ahead of technology trends.',
      svg: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>' },
  ],

  certs: [
    { name: 'AWS CERTIFIED', sub: 'SOLUTIONS ASSOCIATE',
      color: '#FF9900',
      svg: '<text x="0" y="15" font-size="10" font-weight="800" fill="currentColor" font-family="Arial,sans-serif">aws</text><path d="M2 18.5c3.5 2.2 13 2.5 18-1M17.5 17l2.5.3-1.1 2.3" fill="none" stroke="currentColor" stroke-width="1.2"/>' },
    { name: 'MICROSOFT CERTIFIED', sub: 'SOLUTIONS ARCHITECT',
      color: '#0078D4',
      svg: '<g fill="currentColor" stroke="none"><rect x="2" y="2" width="9" height="9"/><rect x="13" y="2" width="9" height="9"/><rect x="2" y="13" width="9" height="9"/><rect x="13" y="13" width="9" height="9"/></g>' },
    { name: 'GOOGLE CLOUD', sub: 'PROFESSIONAL ARCHITECT',
      color: '#EA4335',
      svg: '<path d="M15.5 9.5h-1L13 7.3a3.5 3.5 0 00-5.5 1 4.5 4.5 0 00.5 8.7H15.5a3.5 3.5 0 000-7z" fill="none" stroke="currentColor" stroke-width="1.5"/>' },
    { name: 'META BLUEPRINT', sub: 'SYSTEM ENGINEER',
      color: '#0866FF',
      svg: '<path d="M5.5 15c-1.8 0-3-1.5-3-3.7S3.9 7 5.6 7c1.7 0 2.8 1.4 4.4 3.8C11.6 8.4 12.7 7 14.4 7c1.7 0 3.1 2 3.1 4.3S16.3 15 14.5 15c-1.8 0-3-1.5-4.5-3.8C8.5 13.5 7.3 15 5.5 15z" fill="none" stroke="currentColor" stroke-width="1.5"/>' },
    { name: 'DOCKER CERTIFIED', sub: 'ASSOCIATE DEVELOPER',
      color: '#2496ED',
      svg: '<g fill="currentColor" stroke="none"><rect x="2" y="10" width="3.2" height="2.8" rx="0.4"/><rect x="6" y="10" width="3.2" height="2.8" rx="0.4"/><rect x="10" y="10" width="3.2" height="2.8" rx="0.4"/><rect x="6" y="6.5" width="3.2" height="2.8" rx="0.4"/><rect x="10" y="6.5" width="3.2" height="2.8" rx="0.4"/><rect x="14" y="10" width="3.2" height="2.8" rx="0.4"/></g><path d="M2 13.3c0 4 3.2 7 8 7 6.2 0 10.2-3.3 11.2-7.3-1-.5-2.4-.3-2.4-.3s-.5-1.8-2.1-2.7c0 0-1.5 1.7-1.5 3.3H2z" fill="none" stroke="currentColor" stroke-width="1.1"/>' },
    { name: 'IBM SKILLSBUILD', sub: 'ADVANCED ENTERPRISE',
      color: '#BE95FF',
      svg: '<g fill="currentColor" stroke="none"><rect x="2" y="3" width="20" height="2.2"/><rect x="2" y="7.9" width="20" height="2.2"/><rect x="2" y="12.8" width="20" height="2.2"/><rect x="2" y="17.7" width="20" height="2.2"/></g>' },
  ],

  trusted: [
    { name: 'ERICSSON', svg: '<g fill="none" stroke="currentColor" stroke-width="2"><line x1="2" y1="8" x2="14" y2="6"/><line x1="2" y1="13" x2="14" y2="11"/><line x1="2" y1="18" x2="14" y2="16"/></g>' },
    { name: 'FLEETX', svg: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 12l3 3 5-6" fill="none" stroke="currentColor" stroke-width="2"/>' },
    { name: 'CASTLE', svg: '<rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>' },
    { name: 'VOLVO', svg: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><line x1="17.5" y1="6.5" x2="21" y2="3" stroke="currentColor" stroke-width="2"/>' },
    { name: 'ETHIO TELECOM', svg: '<path d="M4 5l16 14M20 5L4 19" stroke="currentColor" stroke-width="2" fill="none"/>' },
  ],

  contacts: [
    { label: 'abebaw@abebaw.core', href: 'mailto:abebaw@abebaw.core',
      svg: '<path d="M3 6h18v12H3z"/><path d="M3 7l9 6 9-6"/>' },
    { label: 'abebaw.core', href: 'https://abebaw.core', external: true,
      svg: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c3 3 3 17 0 20-3-3-3-17 0-20z"/>' },
    { label: 'linkedin.com/in/abebawcore', href: 'https://linkedin.com/in/abebawcore', external: true,
      svg: '<path d="M6.5 8.5h.01M6 10.5v7M10 17.5v-4.2c0-1.6 1-2.6 2.3-2.6 1.3 0 2.2 1 2.2 2.6v4.2M10 10.5v7"/>' },
    { label: 'github.com/abebawcore', href: 'https://github.com/abebawcore', external: true,
      svg: '<path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5A3.9 3.9 0 017 8.7a3.6 3.6 0 01.1-2.7s.9-.3 2.8 1a9.4 9.4 0 015 0c1.9-1.3 2.8-1 2.8-1a3.6 3.6 0 01.1 2.7 3.9 3.9 0 011 2.8c0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z"/>' },
    { label: 'ETHIOPIA', href: null,
      svg: '<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>' },
  ],
};

/* ---------- renderers ---------- */

function svgIcon(inner, stroke = true) {
  return `<svg viewBox="0 0 24 24" ${stroke ? 'fill="none" stroke="currentColor" stroke-width="2"' : ''} aria-hidden="true">${inner}</svg>`;
}

function renderContent() {
  // HUD coordinate matrix (5×5 dots).
  const dotsEl = document.getElementById('hudDots');
  dotsEl.innerHTML = '<i></i>'.repeat(25);

  const statsEl = document.getElementById('statsPanel');
  statsEl.innerHTML = PORTFOLIO.stats.map((s) => `
    <div class="stat">${svgIcon(s.svg)}
      <div class="stat__body"><div class="n">${s.n}</div><div class="l">${s.l}</div></div>
    </div>`).join('');

  const traitsEl = document.getElementById('traitGrid');
  traitsEl.innerHTML = PORTFOLIO.traits.map((t) => `
    <div class="trait-card" data-hover-lift>
      <div class="trait-card__icon">${svgIcon(t.svg)}</div>
      <div class="trait-card__title">${t.title}</div>
      <div class="trait-card__desc">${t.desc}</div>
    </div>`).join('');

  const techEl = document.getElementById('techRow');
  techEl.innerHTML = PORTFOLIO.tech.map((t) => `
    <div class="tech-item" data-hover-lift>
      <div class="tech-item__icon" style="color:${t.color}"><svg viewBox="0 0 24 24" aria-hidden="true">${t.svg}</svg></div>
      <div class="tech-item__label">${t.name}</div>
    </div>`).join('');

  const experienceEl = document.getElementById('experienceList');
  experienceEl.innerHTML = PORTFOLIO.experience.map((e) => `
    <article class="panel panel--tint experience" data-reveal>
      <header class="experience__header">
        <div>
          <h4 class="experience__role">${e.role}</h4>
          <p class="experience__org">${e.org}${e.period ? ` &bull; ${e.period}` : ''}</p>
        </div>
        ${e.status ? `<span class="pill">${e.status}</span>` : ''}
      </header>
      <p class="section__desc">${e.desc}</p>
      <ul class="experience__tags">${e.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
    </article>`).join('');

  const projectsEl = document.getElementById('projectGrid');
  projectsEl.innerHTML = PORTFOLIO.projects.map((p, i) => `
    <a class="project-row" href="#contact" data-cursor="View" tabindex="0">
      <span class="project-row__num">/${String(i + 1).padStart(2, '0')}</span>
      <div class="project-row__body">
        <h4 class="project-row__title">${p.title}</h4>
        <p class="project-row__desc">${p.desc}</p>
      </div>
      <span class="project-row__tags">${p.tags.join(' · ')}</span>
      <span class="project-row__arrow" aria-hidden="true">→</span>
    </a>`).join('');

  const journeyEl = document.getElementById('journeyRow');
  journeyEl.innerHTML = PORTFOLIO.journey.map((j) => `
    <div class="j-item">
      <div class="j-item__icon">${svgIcon(j.svg)}</div>
      <div class="j-item__title">${j.title}</div>
      <div class="j-item__desc">${j.desc}</div>
    </div>`).join('');

  const certEl = document.getElementById('certRow');
  certEl.innerHTML = PORTFOLIO.certs.map((c) => `
    <div class="cert-card" data-hover-lift>
      <div class="cert-card__icon" style="color:${c.color}">
        <svg viewBox="0 0 24 24" width="36" height="36" aria-hidden="true">${c.svg}</svg>
      </div>
      <div class="cert-card__name">${c.name}</div>
      <div class="cert-card__sub mono">${c.sub}</div>
    </div>`).join('');

  const trustEl = document.getElementById('trustRow');
  trustEl.innerHTML = PORTFOLIO.trusted.map((t) => `
    <div class="tname"><svg viewBox="0 0 24 24" aria-hidden="true">${t.svg}</svg><span>${t.name}</span></div>`).join('');

  const contactsEl = document.getElementById('contactLinks');
  if (contactsEl) {
    contactsEl.innerHTML = PORTFOLIO.contacts.map((c) => {
      const attrs = c.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      const inner = `${svgIcon(c.svg)}<span>${c.label}</span>`;
      return c.href
        ? `<a class="contact-link" href="${c.href}"${attrs} data-reveal data-magnetic>${inner}</a>`
        : `<span class="contact-link" data-reveal>${inner}</span>`;
    }).join('');
  }
}
