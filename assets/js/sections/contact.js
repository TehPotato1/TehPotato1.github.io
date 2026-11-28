/* ==========================================================================
   SECTION: CONTACT

   Shows: an introduction, your email (large), optional phone, your
   professional links, and an optional contact form.
   Content: "contact" and "links" in content.js.
   Styles: "7. CONTACT" in assets/css/components.css.

   About the form: a website like this has no server of its own, so the
   form sends messages through a free service (Formspree). It only appears
   once you paste your Formspree address into contact.formEndpoint.
   ========================================================================== */

Portfolio.sections.contact = {
  title: "Contact",
  navLabel: "Contact",
  layout: "full",

  render(site, P) {
    const { h, has } = P;
    const contact = site.contact || {};
    const endpoint = P.safeUrl(contact.formEndpoint);
    const formOk = /^https:/i.test(endpoint);

    // Left column: words, email, phone, links
    const info = h(
      "div",
      { class: "contact__info" },
      has(contact.intro) ? h("p", { class: "contact__intro" }, contact.intro) : null,
      has(contact.email) ? h("a", { class: "contact__email", href: "mailto:" + contact.email }, contact.email) : null,
      has(contact.phone) ? h("p", { class: "contact__phone" }, h("a", { href: "tel:" + contact.phone.replace(/[^\d+]/g, "") }, contact.phone)) : null,
      has(site.links)
        ? h("ul", { class: "contact__links", "aria-label": "Professional and social links" }, site.links.map((l) => h("li", null, P.link(l.url, l.label))))
        : null
    );

    // Right column: the form (only if an endpoint is set)
    const field = (id, label, input) => h("div", null, h("label", { for: id }, label), input);
    const form = formOk
      ? h(
          "form",
          { class: "contact-form", action: endpoint, method: "POST" },
          field("cf-name", "Name", h("input", { id: "cf-name", name: "name", type: "text", autocomplete: "name", required: true })),
          field("cf-email", "Email", h("input", { id: "cf-email", name: "email", type: "email", autocomplete: "email", required: true })),
          field("cf-message", "Message", h("textarea", { id: "cf-message", name: "message", required: true })),
          h("button", { class: "button button--solid", type: "submit" }, "Send message")
        )
      : null;

    return h("div", { class: "contact" + (form ? " contact--with-form" : "") }, info, form);
  },
};
