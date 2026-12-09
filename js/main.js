/**
 * Shared layout chrome, navigation, mobile drawer, footer, and project card helpers.
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function getCurrentPage() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    return path.toLowerCase();
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const current = getCurrentPage();
    const navItems = [
      { href: "work.html", label: "Work" },
      { href: "skills.html", label: "Skills" },
      { href: "about.html", label: "About" },
      { href: "contact.html", label: "Contact" }
    ];

    const linksHtml = navItems
      .map((item) => {
        const active = current === item.href ? " is-active" : "";
        const ariaCurrent = current === item.href ? ' aria-current="page"' : "";
        return `<li><a class="nav-link${active}" href="${item.href}"${ariaCurrent}>${item.label}</a></li>`;
      })
      .join("");

    const mobileLinksHtml = [
      { href: "index.html", label: "Home Studio" },
      ...navItems
    ]
      .map((item) => {
        const active = current === item.href ? " is-active" : "";
        return `<a class="nav-link${active}" href="${item.href}">${item.label}</a>`;
      })
      .join("");

    const isInner = current !== "index.html" && current !== "";
    const backBtnHtml = isInner
      ? `
        <a class="header-back-btn" id="header-back-btn" href="index.html" aria-label="Back to Studio Room" title="Back to Room">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span class="header-back-label">Back to Room</span>
        </a>
      `
      : "";

    mount.innerHTML = `
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header class="site-header" role="banner">
        <div class="container header-inner">
          <div class="header-left">
            ${backBtnHtml}
            <a class="brand-badge" href="index.html" aria-label="${data.profile.name} — Back to Home">
              <canvas class="brand-avatar-canvas" id="brand-avatar-canvas" width="16" height="16" aria-hidden="true"></canvas>
              <span class="brand-meta">
                <span class="brand-logo-row">
                  <span class="brand-pk">${data.profile.initials}</span>
                  <span class="brand-name">${data.profile.name}</span>
                </span>
                <span class="brand-role">${data.profile.role} · ${data.profile.countryCode}</span>
              </span>
            </a>
          </div>

          <nav class="nav-wrap" aria-label="Primary navigation">
            <ul class="nav-links">${linksHtml}</ul>
            <a class="btn btn-primary btn-sm" href="${data.profile.resumeUrl}" download="Praneet_K_Resume.pdf">
              Resume
              <span aria-hidden="true">↓</span>
            </a>
          </nav>

          <button
            class="mobile-menu-btn"
            id="mobile-menu-btn"
            type="button"
            aria-label="Open navigation menu"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>
      <nav class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation">
        ${mobileLinksHtml}
        <a class="btn btn-primary" href="${data.profile.resumeUrl}" download="Praneet_K_Resume.pdf" style="margin-top:8px;">
          Download Resume (PDF) ↓
        </a>
      </nav>
    `;

    const backBtn = document.getElementById("header-back-btn");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        try {
          window.sessionStorage.setItem("skipIntroOnce", "1");
        } catch {}
      });
    }

    const avatarCanvas = document.getElementById("brand-avatar-canvas");
    if (avatarCanvas && typeof window.drawPixelAvatar === "function") {
      window.drawPixelAvatar(avatarCanvas);
    }

    const menuBtn = document.getElementById("mobile-menu-btn");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      });

      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const year = new Date().getFullYear();

    mount.innerHTML = `
      <footer class="site-footer" role="contentinfo">
        <div class="container footer-inner">
          <div>
            <strong style="color:var(--text-primary);">${data.profile.name}</strong>
            <span> (praneet-44) · ${data.profile.role} · © ${year}</span>
          </div>
          <div class="footer-links">
            <a href="mailto:${data.profile.email}">${data.profile.email}</a>
            <a href="${data.profile.github}" target="_blank" rel="noopener noreferrer">GitHub (Praneet-44)</a>
            <a href="https://github.com/Praneet-44/Praneet_portfolio" target="_blank" rel="noopener noreferrer">Praneet_portfolio</a>
            <a href="${data.profile.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="${data.profile.resumeUrl}" download="Praneet_K_Resume.pdf">Resume</a>
          </div>
        </div>
      </footer>
    `;
  }

  /**
   * Shared Project Card builder for both Selected Work (index.html) and work.html.
   */
  window.createProjectCardHTML = function (project, compact) {
    const mediaHtml = project.image
      ? `<img src="${project.image}" alt="${project.name} preview screenshot" loading="lazy">`
      : `
        <div class="project-placeholder" aria-label="Project image placeholder for ${project.name}">
          <div class="project-placeholder-frame">IMG</div>
          <div class="project-placeholder-label">Screenshot slot · ${project.imagePlaceholderNote}</div>
        </div>
      `;

    const descHtml = project.description
      ? `<p class="project-desc">${project.description}</p>`
      : compact
      ? ""
      : `<p class="project-desc-empty">Project summary &amp; media slot ready — update in js/content.js.</p>`;

    const stackChips = project.techStack
      .map((tech) => `<span class="chip">${tech}</span>`)
      .join("");

    const liveLink = project.liveUrl
      ? `<a class="project-ext-link" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
      : "";
    const repoLink = project.githubUrl
      ? `<a class="project-ext-link" href="${project.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
      : "";

    const linksFooter =
      liveLink || repoLink
        ? `<div class="project-links"><span>Links</span><div class="project-link-group">${liveLink}${repoLink}</div></div>`
        : compact
        ? ""
        : `<div class="project-links"><span>Demo &amp; repo links pending</span><a class="project-ext-link" href="contact.html">Request Walkthrough →</a></div>`;

    return `
      <article class="project-card">
        <div class="project-media">
          <span class="project-index-badge">${project.index}</span>
          ${mediaHtml}
        </div>
        <div class="project-body">
          <h3 class="project-title">${project.name}</h3>
          ${descHtml}
          <div class="chip-list" aria-label="Tech stack">${stackChips}</div>
          ${linksFooter}
        </div>
      </article>
    `;
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
  });
})();
