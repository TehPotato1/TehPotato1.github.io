/* ==========================================================================
   APP.JS: puts the whole page together.

   Runs last. It reads your content (content.js), asks each section file in
   assets/js/sections/ to build its part, and adds the menu, footer, and
   small interactive touches.

   Order of events:
     1. Check that content.js loaded
     2. Build the hero, the sections, the menu, and the footer
     3. Set up the mobile menu and the "you are here" highlight in the menu
     4. Add search-engine information (structured data)
     5. Start the entrance animation
   ========================================================================== */

(function (P) {
  "use strict";

  const site = window.SITE;
  const $ = (selector) => document.querySelector(selector);

  /* ---- 1. Did content.js load? ---------------------------------------------
     If content.js has a typo (usually a missing comma or quote), the browser
     can't read it. Show a helpful message instead of a blank page.        */
  if (!site) {
    $("#main").innerHTML =
      '<div class="load-error"><h1>The site content couldn’t be loaded</h1>' +
      "<p>There’s probably a typo in <code>content.js</code>, most often a missing comma or quotation mark. " +
      "Press F12, open the <strong>Console</strong> tab, and look for the red error: it names the line to fix.</p></div>";
    return;
  }

  const { h, has } = P;
  const profile = site.profile || {};

  // Tidy up the sections list: accept "about" or { name: "about", theme: "tint" },
  // and skip names that don't have a section file.
  site.sections = (Array.isArray(site.sections) ? site.sections : [])
    .map((entry) => (typeof entry === "string" ? { name: entry } : entry))
    .filter((entry) => {
      if (P.sections[entry.name]) return true;
      console.warn(`content.js: there's no section called "${entry.name}". Check the spelling in the sections list.`);
      return false;
    });

  /* ---- 2. Build the page ---------------------------------------------------- */

  // Your name in the header
  document.querySelectorAll('[data-fill="name"]').forEach((el) => {
    el.textContent = profile.name || "Portfolio";
  });

  // Browser tab title follows content.js until you set your own in index.html
  if (document.title.includes("[Your Name]") && has(profile.name)) {
    document.title = [profile.name, profile.role].filter(Boolean).join(" | ");
  }

  // Hero
  $('[data-render="hero"]').replaceWith(Portfolio.hero.render(site, P));

  // Sections, in the order listed in content.js
  const sectionsTarget = $('[data-render="sections"]');
  site.sections.forEach(({ name, theme }) => {
    const def = P.sections[name];
    const title = (site[name] && !Array.isArray(site[name]) && site[name].heading) || def.title;
    const themeClass = "theme-" + (["light", "tint", "bold"].includes(theme) ? theme : "light");
    sectionsTarget.append(
      h(
        "section",
        {
          id: name,
          class: `section section--${name} section--${def.layout || "split"} ${themeClass}`,
          "aria-labelledby": `${name}-title`,
        },
        h(
          "div",
          { class: "section__inner" },
          h("h2", { class: "section__title", id: `${name}-title` }, title),
          h("div", { class: "section__body" }, def.render(site, P))
        )
      )
    );
  });
  sectionsTarget.replaceWith(...sectionsTarget.childNodes);

  // Menu links
  const navList = $('[data-render="nav"]');
  site.sections.forEach(({ name }) => {
    navList.append(h("li", null, h("a", { class: "site-nav__link", href: `#${name}` }, P.sections[name].navLabel)));
  });

  // Footer
  $('[data-render="footer"]').append(
    h(
      "div",
      { class: "site-footer__inner" },
      h("p", { class: "site-footer__name" }, profile.name || ""),
      has(site.links) ? h("ul", { class: "site-footer__links", "aria-label": "Social links" }, site.links.map((l) => h("li", null, P.link(l.url, l.label)))) : null,
      h("p", null, `© ${new Date().getFullYear()}`),
      h("p", null, h("a", { href: "#top" }, "Back to top"))
    )
  );

  // "N placeholders left" box (only on your own computer)
  const remaining = P.hints ? P.countPlaceholders(site) : 0;
  if (remaining) {
    const banner = $('[data-render="placeholder-banner"]');
    banner.append(
      h("p", null, h("strong", null, `${remaining} placeholder${remaining === 1 ? "" : "s"} left to fill in`), " in ", h("code", null, "content.js"), ". Only you can see this box."),
      h("button", { type: "button" }, "Hide")
    );
    banner.querySelector("button").addEventListener("click", () => (banner.hidden = true));
    banner.hidden = false;
  }

  /* ---- 3. Interactions ------------------------------------------------------ */

  // Mobile menu: open/close, close with Escape or after picking a link
  const menuButton = $(".menu-button");
  const setMenu = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.querySelector(".menu-button__label").textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("menu-open", open);
  };
  menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
  $("#site-nav").addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
      setMenu(false);
      menuButton.focus();
    }
  });
  window.matchMedia("(min-width: 56em)").addEventListener("change", () => setMenu(false));

  // Thin line under the header once you scroll
  const onScroll = () => document.documentElement.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Underline the menu item for the section you're currently looking at
  if ("IntersectionObserver" in window) {
    const links = new Map([...document.querySelectorAll(".site-nav__link")].map((a) => [a.hash.slice(1), a]));
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.removeAttribute("aria-current"));
          links.get(entry.target.id)?.setAttribute("aria-current", "true");
        }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll(".section").forEach((s) => observer.observe(s));
  }

  /* ---- 4. Search-engine information -----------------------------------------
     Tells Google this page is about a person (name, title, profiles).
     Skipped until your name is filled in.                                 */
  if (has(profile.name) && !P.isPlaceholder(profile.name)) {
    const data = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: profile.name,
      url: location.origin + location.pathname,
      ...(has(profile.role) && !P.isPlaceholder(profile.role) ? { jobTitle: profile.role } : {}),
      sameAs: (site.links || []).map((l) => l.url).filter((u) => /^https:/.test(u) && !P.isPlaceholder(u)),
    };
    document.head.append(h("script", { type: "application/ld+json" }, JSON.stringify(data)));
  }

  /* ---- 5. Finish ------------------------------------------------------------ */

  // If the address ends in #section, jump there now that it exists
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();

  // Start the entrance animation (see "6. ENTRANCE ANIMATION" in layout.css)
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("is-ready")));
})(window.Portfolio);
