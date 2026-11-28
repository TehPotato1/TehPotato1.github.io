/* ==========================================================================
   SECTION: PROJECTS

   Shows: a grid of project cards (two per row on wide screens), each with
   an image, title, year, description, tags, and an optional link.
   Content: the "projects" list in content.js.
   Styles: "4. PROJECTS" in assets/css/components.css.
   ========================================================================== */

Portfolio.sections.projects = {
  title: "Selected projects",
  navLabel: "Projects",
  layout: "full",      // "full" = heading on top, content uses the full width

  render(site, P) {
    const { h, has } = P;
    return h(
      "ul",
      { class: "projects" },
      (site.projects || []).map((project) => {
        const href = P.safeUrl(project.link);

        // The image. If the project has a link, the image is clickable too.
        let media = null;
        if (has(project.image)) {
          const img = h("img", {
            class: "project__image",
            src: P.safeUrl(project.image),
            alt: project.imageAlt || "",
            loading: "lazy",
            decoding: "async",
            width: 900,
            height: 600,
          });
          media = href
            ? h("a", { class: "project__media", href, tabindex: "-1", "aria-hidden": "true", ...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {}) }, img)
            : h("div", { class: "project__media" }, img);
        }

        return h(
          "li",
          { class: "project" },
          media,
          h(
            "div",
            { class: "project__heading" },
            h("h3", { class: "project__title" }, href ? P.link(href, project.title) : project.title),
            has(project.year) ? h("p", { class: "project__year" }, project.year) : null
          ),
          has(project.description) ? h("p", { class: "project__desc" }, project.description) : null,
          has(project.tags) ? h("ul", { class: "tags", "aria-label": "Tools and topics" }, project.tags.map((tag) => h("li", null, tag))) : null,
          href ? h("p", { class: "project__more" }, P.link(href, project.linkLabel || "View project", { class: "text-link" })) : null
        );
      })
    );
  },
};
