/* ==========================================================================
   MAIN.JS: turns the information in content.js into the web page.

   You shouldn't need to edit this file to change your content (use
   content.js for that). Edit here only if you want to change how a
   section is laid out or add a brand-new kind of section. Each section
   has its own render function below, named after the section.
   ========================================================================== */

(function () {
  "use strict";

  const site = window.SITE;

  // If content.js has a typo (usually a missing comma or quote), the browser
  // can't read it and window.SITE is undefined. Show a helpful message instead
  // of a blank page.
  if (!site) {
    const main = document.getElementById("main");
    main.innerHTML =
      '<div class="load-error"><h1>The site content couldn’t be loaded</h1>' +
      "<p>There’s probably a typo in <code>content.js</code>, most often a missing comma or quotation mark. " +
      "Press F12, open the <strong>Console</strong> tab, and look for the red error: it names the line to fix.</p></div>";
    return;
  }

  /* ---- Section names, as shown in headings and the menu ------------------
     Change the wording here if you want different section titles.        */
  const SECTION_TITLES = {
    about: { heading: "About", nav: "About" },
    experience: { heading: "Experience", nav: "Experience" },
    education: { heading: "Education", nav: "Education" },
    projects: { heading: "Selected projects", nav: "Projects" },
    skills: { heading: "Skills", nav: "Skills" },
    achievements: { heading: "Achievements and certifications", nav: "Achievements" },
    resume: { heading: "Résumé", nav: "Résumé" },
    contact: { heading: "Contact", nav: "Contact" },
  };

  const profile = site.profile || {};
  const hints = site.showPlaceholderHints !== false;
  const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(" ");

  /* ======================================================================
     Small helpers
     ====================================================================== */

  // Text that still needs filling in: anything in [brackets], plus the
  // example email and links that ship with the template.
  const PLACEHOLDER_PATTERN = /\[[^\]]+\]|example\.com|your-profile|your-username/;
  const isPlaceholder = (str) => typeof str === "string" && PLACEHOLDER_PATTERN.test(str);

  // Builds an element: h("p", { class: "x" }, "text", childElement)
  // Text is always inserted as plain text, never as HTML, so nothing in
  // content.js can break the page or inject code.
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const [key, value] of Object.entries(attrs)) {
        if (value === false || value === null || value === undefined) continue;
        if (key === "class") el.className = value;
        else el.setAttribute(key, value === true ? "" : value);
      }
    }
    for (const child of children.flat()) {
      if (child === null || child === undefined || child === false || child === "") continue;
      el.append(typeof child === "string" ? text(child) : child);
    }
    return el;
  }

  // Plain text, with [placeholders] wrapped in a highlight when hints are on.
  function text(str) {
    if (!hints || !isPlaceholder(str)) return document.createTextNode(str);
    // Example email/links with no [brackets]: highlight the whole thing.
    if (!/\[[^\]]+\]/.test(str)) return h("mark", { class: "ph" }, document.createTextNode(str));
    const frag = document.createDocumentFragment();
    str.split(/(\[[^\]]+\])/).forEach((part) => {
      if (!part) return;
      frag.append(/^\[[^\]]+\]$/.test(part) ? h("mark", { class: "ph" }, document.createTextNode(part)) : document.createTextNode(part));
    });
    return frag;
  }

  // Only allow web, email, phone and same-site links.
  function safeUrl(url) {
    if (typeof url !== "string" || !url.trim()) return "";
    const u = url.trim();
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) return u; // relative path like assets/...
    return "";
  }

  const isExternal = (url) => /^https?:/i.test(url) && !url.includes(location.host || "\u0000");

  // A link. External links open in a new tab and say so to screen readers.
  function link(url, label, attrs = {}) {
    const href = safeUrl(url);
    if (!href) return h("span", attrs, label);
    const external = isExternal(href);
    return h(
      "a",
      { href, ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}), ...attrs },
      label,
      external ? h("span", { class: "visually-hidden" }, " (opens in a new tab)") : null
    );
  }

  const range = (start, end) => [start, end].filter(Boolean).join(" – ");
  const has = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value));

  /* ======================================================================
     Hero (top of the page)
     ====================================================================== */
  function renderHero(target) {
    const nameLine = (str) => h("span", { class: "hero__line" }, h("span", null, str));

    const facts = [
      ["Focus", profile.role],
      ["Based in", profile.location],
      ["Status", profile.status],
    ].filter(([, value]) => has(value));

    const actions = [];
    if (site.sections.includes("contact")) actions.push(h("a", { class: "button button--primary", href: "#contact" }, "Get in touch"));
    if (site.sections.includes("resume") && site.resume && site.resume.file) {
      actions.push(h("a", { class: "button", href: safeUrl(site.resume.file), download: true }, "Download résumé"));
    }

    target.append(
      h(
        "div",
        { class: "hero__inner" },
        h("h1", { class: "hero__name", id: "hero-name" }, nameLine(profile.firstName || ""), nameLine(profile.lastName || "")),
        h(
          "div",
          { class: "hero__detail" },
          has(profile.photo)
            ? h("img", { class: "hero__photo", src: safeUrl(profile.photo), alt: profile.photoAlt || fullName, width: 160, height: 200, decoding: "async" })
            : null,
          h("p", { class: "hero__statement" }, profile.statement || ""),
          facts.length ? h("dl", { class: "hero__facts" }, facts.map(([label, value]) => h("div", null, h("dt", null, label), h("dd", null, value)))) : null,
          actions.length ? h("div", { class: "hero__actions" }, actions) : null
        )
      )
    );
  }

  /* ======================================================================
     Sections: one function per section name
     ====================================================================== */
  const renderers = {
    about() {
      return h("div", { class: "prose" }, (site.about || []).map((p) => h("p", null, p)));
    },

    experience() {
      return h(
        "ol",
        { class: "entries" },
        (site.experience || []).map((job) =>
          h(
            "li",
            { class: "entry" },
            h("p", { class: "entry__when" }, range(job.start, job.end)),
            h(
              "div",
              { class: "entry__main" },
              h("h3", { class: "entry__title" }, job.role),
              h("p", { class: "entry__org" }, has(job.link) ? link(job.link, job.organization) : job.organization, has(job.location) ? h("span", { class: "entry__place" }, job.location) : null),
              has(job.summary) ? h("p", null, job.summary) : null,
              has(job.highlights) ? h("ul", { class: "entry__list" }, job.highlights.map((item) => h("li", null, item))) : null
            )
          )
        )
      );
    },

    education() {
      return h(
        "ol",
        { class: "entries" },
        (site.education || []).map((ed) =>
          h(
            "li",
            { class: "entry" },
            h("p", { class: "entry__when" }, range(ed.start, ed.end)),
            h(
              "div",
              { class: "entry__main" },
              h("h3", { class: "entry__title" }, ed.degree),
              h("p", { class: "entry__org" }, ed.school, has(ed.location) ? h("span", { class: "entry__place" }, ed.location) : null),
              has(ed.details) ? h("p", null, ed.details) : null
            )
          )
        )
      );
    },

    projects() {
      return h(
        "ul",
        { class: "projects" },
        (site.projects || []).map((p) =>
          h(
            "li",
            { class: "project" + (has(p.image) ? " project--with-image" : "") },
            h(
              "div",
              { class: "project__text" },
              h("h3", { class: "project__title" }, has(p.link) ? link(p.link, p.title) : p.title),
              has(p.year) ? h("p", { class: "project__year" }, p.year) : null,
              h("p", { class: "project__desc" }, p.description || ""),
              has(p.tags) ? h("ul", { class: "tags", "aria-label": "Tools and topics" }, p.tags.map((t) => h("li", null, t))) : null,
              has(p.link) ? h("p", { class: "project__more" }, link(p.link, p.linkLabel || "View project", { class: "text-link" })) : null
            ),
            has(p.image)
              ? h("img", { class: "project__image", src: safeUrl(p.image), alt: p.imageAlt || "", loading: "lazy", decoding: "async", width: 480, height: 320 })
              : null
          )
        )
      );
    },

    skills() {
      return h(
        "div",
        { class: "skills" },
        (site.skills || []).map((g) => h("div", { class: "skill-group" }, h("h3", { class: "skill-group__title" }, g.group), h("ul", null, (g.items || []).map((s) => h("li", null, s)))))
      );
    },

    achievements() {
      return h(
        "ol",
        { class: "entries entries--compact" },
        (site.achievements || []).map((a) =>
          h(
            "li",
            { class: "entry" },
            h("p", { class: "entry__when" }, a.year || ""),
            h(
              "div",
              { class: "entry__main" },
              h("h3", { class: "entry__title" }, a.title),
              has(a.issuer) ? h("p", { class: "entry__org" }, a.issuer) : null,
              has(a.description) ? h("p", null, a.description) : null,
              has(a.link) ? h("p", null, link(a.link, "View credential", { class: "text-link" })) : null
            )
          )
        )
      );
    },

    resume() {
      const r = site.resume || {};
      const file = safeUrl(r.file);
      return h(
        "div",
        { class: "resume" },
        has(r.summary) ? h("p", { class: "resume__summary" }, r.summary) : null,
        file
          ? h(
              "div",
              { class: "resume__actions" },
              h("a", { class: "button button--primary", href: file, download: true }, "Download résumé (PDF)"),
              h("a", { class: "button", href: file, target: "_blank", rel: "noopener" }, "Open in a new tab", h("span", { class: "visually-hidden" }, " (opens in a new tab)"))
            )
          : null,
        has(r.updated) ? h("p", { class: "resume__updated" }, "Last updated ", r.updated) : null
      );
    },

    contact() {
      const c = site.contact || {};
      return h(
        "div",
        { class: "contact" },
        has(c.intro) ? h("p", { class: "contact__intro" }, c.intro) : null,
        has(c.email) ? h("p", null, h("a", { class: "contact__email", href: "mailto:" + c.email }, c.email)) : null,
        has(c.phone) ? h("p", { class: "contact__phone" }, h("a", { href: "tel:" + c.phone.replace(/[^\d+]/g, "") }, c.phone)) : null,
        has(site.links) ? h("ul", { class: "contact__links", "aria-label": "Professional and social links" }, site.links.map((l) => h("li", null, link(l.url, l.label, { class: "text-link" })))) : null
      );
    },
  };

  function renderSections(target) {
    site.sections.forEach((name) => {
      const render = renderers[name];
      const titles = SECTION_TITLES[name];
      if (!render || !titles) {
        console.warn(`content.js: "${name}" in the sections list isn't a known section name.`);
        return;
      }
      const headingId = `${name}-title`;
      target.append(
        h(
          "section",
          { class: `section section--${name}`, id: name, "aria-labelledby": headingId },
          h("div", { class: "section__head" }, h("h2", { class: "section__title", id: headingId }, titles.heading)),
          h("div", { class: "section__body" }, render())
        )
      );
    });
  }

  /* ======================================================================
     Navigation, footer, placeholder banner
     ====================================================================== */
  function renderNav(target) {
    site.sections.forEach((name) => {
      if (!SECTION_TITLES[name]) return;
      target.append(h("li", null, h("a", { href: `#${name}`, class: "site-nav__link" }, SECTION_TITLES[name].nav)));
    });
  }

  function renderFooter(target) {
    target.append(
      h(
        "div",
        { class: "site-footer__inner" },
        h("p", null, `© ${new Date().getFullYear()} `, fullName),
        has(site.links) ? h("ul", { class: "site-footer__links", "aria-label": "Social links" }, site.links.map((l) => h("li", null, link(l.url, l.label)))) : null,
        h("p", null, h("a", { href: "#top" }, "Back to top"))
      )
    );
  }

  // Counts how many [placeholders] are left in content.js.
  function countPlaceholders(value) {
    if (typeof value === "string") return (value.match(new RegExp(PLACEHOLDER_PATTERN.source, "g")) || []).length;
    if (Array.isArray(value)) return value.reduce((n, v) => n + countPlaceholders(v), 0);
    if (value && typeof value === "object") return Object.values(value).reduce((n, v) => n + countPlaceholders(v), 0);
    return 0;
  }

  function renderPlaceholderBanner(target) {
    if (!hints) return;
    const count = countPlaceholders(site);
    if (!count) return;
    target.append(
      h(
        "p",
        null,
        h("strong", null, `${count} placeholder${count === 1 ? "" : "s"} left to fill in.`),
        " Edit ",
        h("code", null, "content.js"),
        ", then set ",
        h("code", null, "showPlaceholderHints"),
        " to ",
        h("code", null, "false"),
        "."
      ),
      h("button", { type: "button", class: "placeholder-banner__close" }, "Hide")
    );
    target.querySelector("button").addEventListener("click", () => {
      target.hidden = true;
    });
    target.hidden = false;
  }

  /* ---- Mobile menu: open/close, close on Escape or after choosing a link -- */
  function setupMenu() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("menu-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 60em)").addEventListener("change", () => setOpen(false));
  }

  /* ---- Highlight the menu item for the section currently on screen ------- */
  function setupActiveNav() {
    if (!("IntersectionObserver" in window)) return;
    const links = new Map([...document.querySelectorAll(".site-nav__link")].map((a) => [a.getAttribute("href").slice(1), a]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.removeAttribute("aria-current"));
          const active = links.get(entry.target.id);
          if (active) active.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll(".section").forEach((s) => observer.observe(s));
  }

  /* ======================================================================
     Build the page
     ====================================================================== */
  site.sections = Array.isArray(site.sections) ? site.sections : Object.keys(SECTION_TITLES);

  document.querySelectorAll('[data-fill="fullName"]').forEach((el) => {
    el.textContent = fullName || "Portfolio";
  });

  // Keep the browser tab title in step with content.js until you set a
  // custom one in index.html.
  if (document.title.includes("[Your Name]")) {
    document.title = [fullName, profile.role].filter(Boolean).join(" | ");
  }

  renderHero(document.querySelector('[data-render="hero"]'));
  renderSections(document.querySelector('[data-render="sections"]'));
  renderNav(document.querySelector('[data-render="nav"]'));
  renderFooter(document.querySelector('[data-render="footer"]'));
  renderPlaceholderBanner(document.querySelector('[data-render="placeholder-banner"]'));
  setupMenu();
  setupActiveNav();

  // If someone arrived with a #section in the address, jump there now that
  // the section exists.
  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView();
  }

  // Starts the one entrance animation (your name sliding up into place).
  requestAnimationFrame(() => document.documentElement.classList.add("is-ready"));
})();
