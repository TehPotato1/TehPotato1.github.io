/* ==========================================================================
   SECTION: RÉSUMÉ

   Shows: a short sentence, a download button, and an "open" button for the
   PDF named in content.js (resume.file).
   Styles: "6. RÉSUMÉ" in assets/css/components.css.
   ========================================================================== */

Portfolio.sections.resume = {
  title: "Résumé",
  navLabel: "Résumé",
  layout: "split",

  render(site, P) {
    const { h, has } = P;
    const resume = site.resume || {};
    const file = P.safeUrl(resume.file);
    return h(
      "div",
      { class: "resume" },
      has(resume.summary) ? h("p", { class: "resume__summary" }, resume.summary) : null,
      file
        ? h(
            "div",
            { class: "resume__actions" },
            h("a", { class: "button button--solid", href: file, download: true }, "Download résumé (PDF)"),
            h("a", { class: "button", href: file, target: "_blank", rel: "noopener" }, "Open in a new tab", h("span", { class: "visually-hidden" }, " (opens in a new tab)"))
          )
        : null,
      has(resume.updated) ? h("p", { class: "resume__updated" }, "Last updated ", resume.updated) : null
    );
  },
};
