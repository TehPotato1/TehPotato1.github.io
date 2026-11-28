/* ==========================================================================
   CONTENT.JS: ALL OF YOUR PERSONAL INFORMATION LIVES HERE
   ==========================================================================

   This is the main file you edit. Everything on the website (your name,
   jobs, projects, links) is pulled from this one file. You never need to
   touch the HTML to change what the site says.

   HOW TO EDIT
   - Replace anything inside [square brackets] with your own text.
     Anything still in [brackets] shows up with a yellow highlight on the
     site, so you can see what you haven't filled in yet.
   - Keep the quotes "like this" around text.
   - Keep the comma after each item. A missing comma is the most common
     reason the page goes blank. If that happens, press F12 in your
     browser, open the "Console" tab, and it tells you which line is wrong.
   - To ADD an entry (a job, project, etc.), copy one whole { ... } block,
     paste it below the last one, and edit it.
   - To REMOVE an entry, delete its whole { ... } block (including the comma).
   - To HIDE a whole section, remove its name from the "sections" list below.

   When everything is filled in, set showPlaceholderHints to false.
   ========================================================================== */

window.SITE = {

  /* ---- Turn the yellow "fill this in" highlights on or off ---------------- */
  showPlaceholderHints: true,

  /* ---- Which sections appear, and in what order ---------------------------
     Remove a name to hide that section. Reorder names to reorder the page
     (and the navigation menu). Available names:
     "about", "experience", "education", "projects", "skills",
     "achievements", "resume", "contact"                                       */
  sections: [
    "about",
    "experience",
    "education",
    "projects",
    "skills",
    "achievements",
    "resume",
    "contact",
  ],

  /* ---- Top of the page ----------------------------------------------------- */
  profile: {
    // Your name is split in two so it can be set over two big lines.
    firstName: "[First]",
    lastName: "[Last name]",
    role: "[Your role or professional title]",
    // One or two sentences: what you do and who you do it for.
    statement:
      "[A one- or two-sentence summary of what you do, the kind of work you care about, and who you do it for.]",
    location: "[City, State]",
    // e.g. "Open to new roles", "Not currently looking". Leave "" to hide.
    status: "[Your current availability]",
    // Optional photo: put the image in assets/images/ and write its path,
    // e.g. "assets/images/portrait.jpg". Leave "" for no photo.
    photo: "",
    photoAlt: "[Short description of your photo]",
  },

  /* ---- About me ------------------------------------------------------------
     Each item in the list is a paragraph. Add or remove as many as you like. */
  about: [
    "[Introduce yourself in a few sentences. What do you do today, and how did you get here?]",
    "[What are you best at? What kind of problems do you like working on?]",
    "[Optional: something about you outside work: interests, values, or what you're learning now.]",
  ],

  /* ---- Experience (newest first) -------------------------------------------
     Copy a { ... } block to add another job. "highlights" is a list of
     bullet points; leave it as [] for none. "link" is optional.            */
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
      highlights: [
        "[A specific thing you did or achieved]",
      ],
      link: "",
    },
  ],

  /* ---- Education (newest first) -------------------------------------------- */
  education: [
    {
      degree: "[Degree or program, e.g. B.S. in ...]",
      school: "[School or university]",
      location: "[City, State]",
      start: "[Start year]",
      end: "[End year]",
      details: "[Optional: honors, focus area, thesis, or relevant activities. Leave \"\" to hide.]",
    },
  ],

  /* ---- Projects ------------------------------------------------------------
     "image" is optional: put a picture in assets/images/ and write its path.
     "link" is where the project title points (a website, GitHub repo, PDF).
     "tags" is a short list of tools, topics, or skills used.               */
  projects: [
    {
      title: "[Project name]",
      year: "[Year]",
      description:
        "[Two or three sentences: what the project is, what you did, and the result.]",
      tags: ["[Tool or topic]", "[Tool or topic]", "[Tool or topic]"],
      link: "",
      linkLabel: "View project",
      image: "",
      imageAlt: "",
    },
    {
      title: "[Project name]",
      year: "[Year]",
      description:
        "[Two or three sentences: what the project is, what you did, and the result.]",
      tags: ["[Tool or topic]", "[Tool or topic]"],
      link: "",
      linkLabel: "View project",
      image: "",
      imageAlt: "",
    },
    {
      title: "[Project name]",
      year: "[Year]",
      description:
        "[Two or three sentences: what the project is, what you did, and the result.]",
      tags: ["[Tool or topic]"],
      link: "",
      linkLabel: "View project",
      image: "",
      imageAlt: "",
    },
  ],

  /* ---- Skills --------------------------------------------------------------
     Group your skills however makes sense for your field. Add or remove
     groups freely.                                                          */
  skills: [
    { group: "[Skill group, e.g. Core expertise]", items: ["[Skill]", "[Skill]", "[Skill]", "[Skill]"] },
    { group: "[Skill group, e.g. Tools]", items: ["[Skill]", "[Skill]", "[Skill]"] },
    { group: "[Skill group, e.g. Languages]", items: ["[Skill]", "[Skill]"] },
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
      description: "[Optional one-line description. Leave \"\" to hide.]",
      link: "",
    },
  ],

  /* ---- Résumé --------------------------------------------------------------
     Replace assets/resume/resume.pdf with your own PDF (keep the same file
     name, or change "file" below to match the new name).                   */
  resume: {
    file: "assets/resume/resume.pdf",
    updated: "[Month Year]",
    summary:
      "[One sentence inviting people to download your résumé, e.g. what it covers.]",
  },

  /* ---- Contact -------------------------------------------------------------
     Only add contact details you're comfortable making public.
     Leave phone as "" to hide it (recommended).                            */
  contact: {
    intro: "[A sentence about what you'd like people to contact you about.]",
    email: "you@example.com",
    phone: "",
  },

  /* ---- Professional and social links ---------------------------------------
     Shown in the Contact section and the footer. Delete any you don't use;
     add more by copying a line. Links must start with https://             */
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/your-profile" },
    { label: "GitHub", url: "https://github.com/your-username" },
    // { label: "Google Scholar", url: "https://scholar.google.com/..." },
    // { label: "ORCID", url: "https://orcid.org/..." },
  ],
};
