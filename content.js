/* ==========================================================================
   CONTENT.JS: ALL OF YOUR PERSONAL INFORMATION LIVES HERE
   ==========================================================================

   This is the main file you edit. Everything the website says (your name,
   jobs, projects, links) comes from this one file. You never need to touch
   the HTML to change the words on the site.

   HOW TO EDIT
   - Replace anything inside [square brackets] with your own text.
     While you preview the site on your own computer, anything still in
     [brackets] gets a yellow highlight, so you can see what's left.
     (The highlight never shows on the live website.)
   - Keep the quotes "like this" around text.
   - Keep the comma after each item. A missing comma is the most common
     reason the page goes blank. If that happens, the page tells you, and
     pressing F12 → "Console" shows the exact line number.
   - To ADD an entry (a job, project, etc.), copy one whole { ... }, block,
     paste it below the last one, and edit it.
   - To REMOVE an entry, delete its whole { ... }, block.
   - To HIDE a whole section, delete its line from the "sections" list.
   ========================================================================== */

window.SITE = {

  /* ---- Yellow "fill this in" highlights (only on your own computer) ------ */
  showPlaceholderHints: true,

  /* ---- Which sections appear, their order, and their background ----------
     Reorder the lines to reorder the page (the menu follows automatically).
     Delete a line to hide that section.
     theme options:
       "light" = white background
       "tint"  = soft grey background
       "bold"  = dark background with light text                            */
  sections: [
    { name: "about", theme: "light" },
    { name: "experience", theme: "tint" },
    { name: "education", theme: "light" },
    { name: "projects", theme: "bold" },
    { name: "skills", theme: "light" },
    { name: "achievements", theme: "tint" },
    { name: "resume", theme: "light" },
    { name: "contact", theme: "bold" },
  ],

  /* ---- Top of the page ----------------------------------------------------- */
  profile: {
    name: "[Your Name]",
    role: "[Your role or professional title]",
    // One or two sentences: what you do and who you do it for.
    statement:
      "[A one- or two-sentence introduction: what you do, the kind of work you care about, and who you do it for.]",
    location: "[City, State]",
    // e.g. "Open to new opportunities". Leave "" to hide it.
    status: "[Your current availability]",
    // Your photo: put an image in assets/images/ and write its file name
    // here, e.g. "assets/images/me.jpg". A tall (portrait) photo works best.
    photo: "assets/images/placeholder-portrait.svg",
    photoAlt: "[Short description of your photo]",
  },

  /* ---- About me ------------------------------------------------------------
     Each item in the list is one paragraph. Add or remove as many as you like. */
  about: [
    "[Introduce yourself in a few sentences. What do you do today, and how did you get here?]",
    "[What are you best at? What kind of problems do you like working on?]",
    "[Optional: something about you outside work: interests, values, or what you're learning now.]",
  ],

  /* ---- Experience (newest first) -------------------------------------------
     "highlights" are bullet points; use [] for none. "link" is optional.   */
  experience: [
    {
      role: "[Job title]",
      organization: "[Company or organization]",
      location: "[City, State or Remote]",
      start: "[Start year]",
      end: "Present",
      summary: "[One sentence on what the role involves.]",
      highlights: [
        "[A specific thing you did or achieved]",
        "[Another accomplishment, ideally with a measurable result]",
      ],
      link: "",
    },
    {
      role: "[Previous job title]",
      organization: "[Company or organization]",
      location: "[City, State]",
      start: "[Start year]",
      end: "[End year]",
      summary: "[One sentence on what the role involved.]",
      highlights: ["[A specific thing you did or achieved]"],
      link: "",
    },
  ],

  /* ---- Education (newest first) -------------------------------------------- */
  education: [
    {
      degree: "[Degree or program]",
      school: "[School or university]",
      location: "[City, State]",
      start: "[Start year]",
      end: "[End year]",
      details: "[Optional: honors, focus area, or activities. Use \"\" to hide.]",
    },
  ],

  /* ---- Projects ------------------------------------------------------------
     image: put a picture in assets/images/ and write its path (a wide,
            landscape image works best). Use "" for no image.
     link:  where the project points (website, GitHub, PDF). "" for none.  */
  projects: [
    {
      title: "[Project name]",
      year: "[Year]",
      description: "[Two or three sentences: what the project is, what you did, and the result.]",
      tags: ["[Tool or topic]", "[Tool or topic]", "[Tool or topic]"],
      image: "assets/images/placeholder-project.svg",
      imageAlt: "",
      link: "",
      linkLabel: "View project",
    },
    {
      title: "[Project name]",
      year: "[Year]",
      description: "[Two or three sentences: what the project is, what you did, and the result.]",
      tags: ["[Tool or topic]", "[Tool or topic]"],
      image: "assets/images/placeholder-project.svg",
      imageAlt: "",
      link: "",
      linkLabel: "View project",
    },
    {
      title: "[Project name]",
      year: "[Year]",
      description: "[Two or three sentences: what the project is, what you did, and the result.]",
      tags: ["[Tool or topic]"],
      image: "assets/images/placeholder-project.svg",
      imageAlt: "",
      link: "",
      linkLabel: "View project",
    },
    {
      title: "[Project name]",
      year: "[Year]",
      description: "[Two or three sentences: what the project is, what you did, and the result.]",
      tags: ["[Tool or topic]"],
      image: "assets/images/placeholder-project.svg",
      imageAlt: "",
      link: "",
      linkLabel: "View project",
    },
  ],

  /* ---- Skills: group them however makes sense for your field --------------- */
  skills: [
    { group: "[Skill group]", items: ["[Skill]", "[Skill]", "[Skill]", "[Skill]"] },
    { group: "[Skill group]", items: ["[Skill]", "[Skill]", "[Skill]"] },
    { group: "[Skill group]", items: ["[Skill]", "[Skill]"] },
  ],

  /* ---- Achievements and certifications (newest first) ----------------------
     "link" is optional, e.g. a credential verification page.               */
  achievements: [
    {
      title: "[Certification or award name]",
      issuer: "[Issuing organization]",
      year: "[Year]",
      description: "",
      link: "",
    },
    {
      title: "[Certification or award name]",
      issuer: "[Issuing organization]",
      year: "[Year]",
      description: "[Optional one-line description. Use \"\" to hide.]",
      link: "",
    },
  ],

  /* ---- Résumé --------------------------------------------------------------
     Replace assets/resume/resume.pdf with your own PDF (same file name).   */
  resume: {
    file: "assets/resume/resume.pdf",
    updated: "[Month Year]",
    summary: "[One sentence inviting people to download your résumé.]",
  },

  /* ---- Contact -------------------------------------------------------------
     Only list contact details you're happy to make public.
     formEndpoint: optional. To get a contact form that emails you, make a
     free form at https://formspree.io, then paste its address here, e.g.
     "https://formspree.io/f/abcdwxyz". Leave "" to hide the form.         */
  contact: {
    heading: "Let’s talk",
    intro: "[A sentence about what you'd like people to contact you about.]",
    email: "you@example.com",
    phone: "",
    formEndpoint: "",
  },

  /* ---- Professional and social links ---------------------------------------
     Shown in the Contact section and the footer. Links must start with
     https:// . Delete any you don't use; copy a line to add more.         */
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" },
    { label: "GitHub", url: "https://github.com/your-username" },
  ],
};
