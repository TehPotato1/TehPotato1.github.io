/* ==========================================================================
   SECTION: SKILLS

   Shows: your skill groups side by side, each with a list of skills.
   Content: the "skills" list in content.js.
   Styles: "5. SKILLS" in assets/css/components.css.
   ========================================================================== */

Portfolio.sections.skills = {
  title: "Skills",
  navLabel: "Skills",
  layout: "split",

  render(site, P) {
    const { h } = P;
    return h(
      "div",
      { class: "skills" },
      (site.skills || []).map((group) =>
        h(
          "div",
          { class: "skill-group" },
          h("h3", { class: "skill-group__title" }, group.group),
          h("ul", null, (group.items || []).map((skill) => h("li", null, skill)))
        )
      )
    );
  },
};
