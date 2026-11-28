/* ==========================================================================
   HELPERS.JS: small shared tools that every section file uses.

   You don't need to edit this file. It's here so the section files can
   stay short and readable. Everything is stored on one shared object,
   window.Portfolio, which the other files read from:

     Portfolio.h(...)        build an HTML element
     Portfolio.link(...)     build a safe link
     Portfolio.has(value)    "is this filled in?"
     Portfolio.range(a, b)   "2021 – 2024"
     Portfolio.sections      where each section file registers itself
   ========================================================================== */

window.Portfolio = window.Portfolio || { sections: {} };

(function (P) {
  "use strict";

  const site = window.SITE || {};

  /* ---- Placeholder highlighting ---------------------------------------------
     Highlights only appear when you open the site on your own computer
     (double-clicking index.html, or VS Code's Live Server), never on the
     live website.                                                          */
  const isLocal =
    location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]", ""].includes(location.hostname);
  P.hints = site.showPlaceholderHints !== false && isLocal;

  // What counts as "not filled in yet": text in [brackets], plus the example
  // email address and links that come with the template.
  P.PLACEHOLDER = /\[[^\]]+\]|example\.com|your-profile|your-username/;
  P.isPlaceholder = (str) => typeof str === "string" && P.PLACEHOLDER.test(str);

  /* ---- h(): builds an HTML element -----------------------------------------
     Example:  h("p", { class: "intro" }, "Hello ", h("strong", null, "world"))
     makes     <p class="intro">Hello <strong>world</strong></p>

     Text is always added as plain text, never as HTML, so nothing typed in
     content.js can break the page or sneak in code.                       */
  P.h = function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs || {})) {
      if (value === false || value === null || value === undefined) continue;
      if (key === "class") el.className = value;
      else el.setAttribute(key, value === true ? "" : value);
    }
    for (const child of children.flat()) {
      if (child === null || child === undefined || child === false || child === "") continue;
      el.append(typeof child === "string" ? P.text(child) : child);
    }
    return el;
  };

  /* ---- text(): plain text, with [placeholders] highlighted when enabled --- */
  P.text = function text(str) {
    if (!P.hints || !P.isPlaceholder(str)) return document.createTextNode(str);
    const mark = (s) => {
      const m = document.createElement("mark");
      m.className = "ph";
      m.textContent = s;
      return m;
    };
    // Example email/links with no brackets: highlight the whole thing.
    if (!/\[[^\]]+\]/.test(str)) return mark(str);
    const frag = document.createDocumentFragment();
    str.split(/(\[[^\]]+\])/).forEach((part) => {
      if (part) frag.append(/^\[[^\]]+\]$/.test(part) ? mark(part) : document.createTextNode(part));
    });
    return frag;
  };

  /* ---- Links -----------------------------------------------------------------
     safeUrl() only allows web, email, phone and same-site links.
     link() makes external links open in a new tab and tells screen readers. */
  P.safeUrl = function safeUrl(url) {
    if (typeof url !== "string" || !url.trim()) return "";
    const u = url.trim();
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) return u; // e.g. assets/resume/resume.pdf
    return "";
  };

  P.link = function link(url, label, attrs = {}) {
    const href = P.safeUrl(url);
    if (!href) return P.h("span", null, label);
    const external = /^https?:/i.test(href) && !(location.host && href.includes(location.host));
    return P.h(
      "a",
      { href, ...(external ? { target: "_blank", rel: "noopener noreferrer" } : {}), ...attrs },
      label,
      external ? P.h("span", { class: "visually-hidden" }, " (opens in a new tab)") : null
    );
  };

  /* ---- Little conveniences -------------------------------------------------- */
  P.has = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value));
  P.range = (start, end) => [start, end].filter(Boolean).join(" – ");

  // Counts the [placeholders] still left anywhere in content.js
  P.countPlaceholders = function count(value) {
    if (typeof value === "string") return (value.match(new RegExp(P.PLACEHOLDER.source, "g")) || []).length;
    if (Array.isArray(value)) return value.reduce((n, v) => n + count(v), 0);
    if (value && typeof value === "object") return Object.values(value).reduce((n, v) => n + count(v), 0);
    return 0;
  };
})(window.Portfolio);
