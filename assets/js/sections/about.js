/* ==========================================================================
   SECTION: ABOUT

   Shows: the paragraphs from the "about" list in content.js.
   The first paragraph is set slightly larger as an introduction.
   Styles: "2. ABOUT" in assets/css/components.css.
   ========================================================================== */

Portfolio.sections.about = {
  title: "About me",   // heading shown on the page
  navLabel: "About",   // word shown in the menu
  layout: "split",     // "split" = heading left, content right (wide screens)

  render(site, P) {
    return P.h("div", { class: "about" }, (site.about || []).map((paragraph) => P.h("p", null, paragraph)));
  },
};
