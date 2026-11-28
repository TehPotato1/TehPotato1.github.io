/* ==========================================================================
   SECTION: ACHIEVEMENTS AND CERTIFICATIONS

   Shows: each item from the "achievements" list in content.js, with the
   year on the left. Uses the same layout as Experience.
   ========================================================================== */

Portfolio.sections.achievements = {
  title: "Achievements and certifications",
  navLabel: "Achievements",
  layout: "split",

  render(site, P) {
    const { h, has } = P;
    return h(
      "ol",
      { class: "entries" },
      (site.achievements || []).map((item) =>
        h(
          "li",
          { class: "entry" },
          h("p", { class: "entry__when" }, item.year || ""),
          h(
            "div",
            { class: "entry__main" },
            h("h3", { class: "entry__title" }, item.title),
            has(item.issuer) ? h("p", { class: "entry__org" }, item.issuer) : null,
            has(item.description) ? h("p", { class: "entry__summary" }, item.description) : null,
            has(item.link) ? h("p", { class: "entry__link" }, P.link(item.link, "View credential", { class: "text-link" })) : null
          )
        )
      )
    );
  },
};
