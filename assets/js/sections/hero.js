/* ==========================================================================
   SECTION: HERO (the top of the page)

   Shows: your name (large), role, short introduction, quick facts,
   two buttons, and your photo.
   Content comes from the "profile" part of content.js.

   Layout (on a wide screen):
     ┌─────────────────────────────────────────────┐
     │  YOUR NAME                                  │
     ├──────────────────────────┬──────────────────┤
     │  Role                    │                  │
     │  Introduction            │      Photo       │
     │  Location · Status       │                  │
     │  [Get in touch] [Résumé] │                  │
     └──────────────────────────┴──────────────────┘
   Styles for this section are under "2. HERO" in assets/css/layout.css.
   ========================================================================== */

Portfolio.hero = {
  render(site, P) {
    const { h, has } = P;
    const profile = site.profile || {};
    const sectionNames = site.sections.map((s) => s.name);

    // Quick facts under the introduction. Add or remove rows here.
    const facts = [
      ["Based in", profile.location],
      ["Availability", profile.status],
    ].filter(([, value]) => has(value));

    // The two buttons. They only appear if their section exists.
    const buttons = [];
    if (sectionNames.includes("contact")) {
      buttons.push(h("a", { class: "button button--solid", href: "#contact" }, "Get in touch"));
    }
    if (sectionNames.includes("resume") && site.resume && has(site.resume.file)) {
      buttons.push(h("a", { class: "button", href: P.safeUrl(site.resume.file), download: true }, "Download résumé"));
    }

    return h(
      "section",
      { class: "hero theme-light", "aria-labelledby": "hero-name" },
      // Your name. The extra <span>s let it slide up when the page loads.
      h("h1", { class: "hero__name", id: "hero-name" }, h("span", { class: "hero__name-mask" }, h("span", null, profile.name || ""))),
      h(
        "div",
        { class: "hero__grid" },
        h(
          "div",
          { class: "hero__text" },
          has(profile.role) ? h("p", { class: "hero__role" }, profile.role) : null,
          has(profile.statement) ? h("p", { class: "hero__statement" }, profile.statement) : null,
          facts.length ? h("dl", { class: "hero__facts" }, facts.map(([label, value]) => h("div", null, h("dt", null, label), h("dd", null, value)))) : null,
          buttons.length ? h("div", { class: "hero__actions" }, buttons) : null
        ),
        has(profile.photo)
          ? h("img", {
              class: "hero__photo",
              src: P.safeUrl(profile.photo),
              alt: profile.photoAlt || profile.name || "",
              width: 800,
              height: 1000,
              fetchpriority: "high",
            })
          : null
      )
    );
  },
};
