/* ==========================================================================
   SECTION: EXPERIENCE

   Shows: each job from the "experience" list in content.js, newest first,
   with dates on the left and details on the right.
   Styles: "3. ENTRIES" in assets/css/components.css.
   ========================================================================== */

Portfolio.sections.experience = {
  title: "Experience",
  navLabel: "Experience",
  layout: "split",

  render(site, P) {
    const { h, has } = P;
    return h(
      "ol",
      { class: "entries" },
      (site.experience || []).map((job) =>
        h(
          "li",
          { class: "entry" },
          h("p", { class: "entry__when" }, P.range(job.start, job.end)),
          h(
            "div",
            { class: "entry__main" },
            h("h3", { class: "entry__title" }, job.role),
            h(
              "p",
              { class: "entry__org" },
              has(job.link) ? P.link(job.link, job.organization) : job.organization,
              has(job.location) ? h("span", { class: "entry__org-place" }, job.location) : null
            ),
            has(job.summary) ? h("p", { class: "entry__summary" }, job.summary) : null,
            has(job.highlights) ? h("ul", { class: "entry__list" }, job.highlights.map((item) => h("li", null, item))) : null
          )
        )
      )
    );
  },
};
