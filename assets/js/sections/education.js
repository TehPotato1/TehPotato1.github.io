/* ==========================================================================
   SECTION: EDUCATION

   Shows: each entry from the "education" list in content.js.
   Uses the same layout as Experience ("3. ENTRIES" in components.css).
   ========================================================================== */

Portfolio.sections.education = {
  title: "Education",
  navLabel: "Education",
  layout: "split",

  render(site, P) {
    const { h, has } = P;
    return h(
      "ol",
      { class: "entries" },
      (site.education || []).map((ed) =>
        h(
          "li",
          { class: "entry" },
          h("p", { class: "entry__when" }, P.range(ed.start, ed.end)),
          h(
            "div",
            { class: "entry__main" },
            h("h3", { class: "entry__title" }, ed.degree),
            h("p", { class: "entry__org" }, ed.school, has(ed.location) ? h("span", { class: "entry__org-place" }, ed.location) : null),
            has(ed.details) ? h("p", { class: "entry__summary" }, ed.details) : null
          )
        )
      )
    );
  },
};
