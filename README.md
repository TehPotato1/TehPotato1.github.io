# Personal portfolio website

A portfolio site with an editorial look inspired by the original Squarespace
design: classical Marcellus headings, PT Serif text, white and soft-grey
sections broken up by deep petrol-blue bands, and big photos.

It's built with plain **HTML, CSS and JavaScript**, split into small
commented files so you can see how each part works. There's no build step and
nothing to install: edit, save, push, and the site updates.

---

## Quick start: the files you'll actually edit

| What you want to change | File |
| --- | --- |
| **Everything the site says**: name, jobs, projects, skills, links | `content.js` |
| Your photo and project pictures | put them in `assets/images/`, then write the file names in `content.js` |
| Your résumé | replace `assets/resume/resume.pdf` |
| Colors, fonts, sizes | `assets/css/settings.css` |
| How the site shows up in Google and in shared links | `index.html` (lines marked `EDIT ME`) |

**Yellow highlights:** while you preview the site on your own computer,
anything you haven't filled in yet (text in `[brackets]`) is highlighted, and
a box in the corner counts what's left. The highlights **never** appear on the
live website.

---

## Where and how the site is hosted

- **Host:** GitHub Pages, free hosting from GitHub.
- **Repository:** `github.com/TehPotato1/TehPotato1.github.io`
- **Publishing:** whatever is on the **`main`** branch is live. Every time
  you push to `main`, GitHub republishes the site within a minute or two.
- **Web address:** `www.sterilecompoundingconsultants.com`, set by the
  `CNAME` file. (The site also answers at `tehpotato1.github.io`, which
  redirects there.)
- **Domain registration:** Squarespace Domains (formerly Google Domains),
  paid through **July 25, 2027**. The DNS records live in your Squarespace
  account under **Domains → sterilecompoundingconsultants.com → DNS**:
  - `www` → CNAME → `tehpotato1.github.io`
  - `@` → A records `185.199.108.153`, `185.199.109.153`,
    `185.199.110.153`, `185.199.111.153` (GitHub Pages)
- **Supabase / databases:** none. Nothing in this site, its history, or the
  domain's DNS is connected to Supabase or any other backend. There are no
  API keys or passwords anywhere in the project.

### Changing to a new domain name

1. **Buy the domain** (e.g. `yourname.com`, about $10–20 a year) from any
   registrar: Squarespace Domains (where your current one is), Cloudflare,
   Porkbun, Namecheap, etc.
2. **Add these DNS records** at that registrar:
   - Type `A`, host `@`, values `185.199.108.153`, `185.199.109.153`,
     `185.199.110.153`, `185.199.111.153` (four separate records)
   - Type `CNAME`, host `www`, value `tehpotato1.github.io`
3. **Tell the site its new address:** open the `CNAME` file, replace the
   address with `www.yourname.com`, then commit and push.
4. On GitHub: repository → **Settings → Pages**. Check that the custom
   domain shows the new address, wait for the green check, and tick
   **Enforce HTTPS** (the certificate can take up to an hour).
5. Update the address in `index.html` (`canonical` and `og:` lines),
   `robots.txt`, and `sitemap.xml`.

To use the free `tehpotato1.github.io` address instead, delete the `CNAME`
file and remove the custom domain in **Settings → Pages**. You can let
`sterilecompoundingconsultants.com` expire, or keep pointing it here.

---

## How the project is organized

```
TehPotato1.github.io/
├── content.js                ← ALL your information. Start here.
├── index.html                ← Page skeleton + Google/SEO settings
├── 404.html                  ← "Page not found" page
├── assets/
│   ├── css/
│   │   ├── settings.css      ← Colors, fonts, sizes (the design control panel)
│   │   ├── base.css          ← Text defaults + the light/tint/bold section themes
│   │   ├── layout.css        ← Header, menu, hero, section spacing, footer
│   │   └── components.css    ← Buttons, job entries, project cards, contact form…
│   ├── js/
│   │   ├── helpers.js        ← Shared tools the section files use
│   │   ├── sections/         ← One file per section ("components")
│   │   │   ├── hero.js           top of the page
│   │   │   ├── about.js
│   │   │   ├── experience.js
│   │   │   ├── education.js
│   │   │   ├── projects.js
│   │   │   ├── skills.js
│   │   │   ├── achievements.js
│   │   │   ├── resume.js
│   │   │   └── contact.js
│   │   └── app.js            ← Puts everything together (runs last)
│   ├── fonts/                ← Marcellus + PT Serif (free licenses included)
│   ├── images/               ← Photos, project images, icon, link-preview image
│   └── resume/resume.pdf     ← Your résumé (replace it)
├── CNAME                     ← The web address
├── robots.txt, sitemap.xml   ← Help search engines find the site
└── .nojekyll                 ← Tells GitHub to publish the files as they are
```

### How it works, in plain words

1. The browser loads `index.html`, which is mostly empty.
2. It loads `content.js`: your information, stored in `window.SITE`.
3. It loads each file in `assets/js/sections/`. Each one knows how to turn
   one part of your content into page elements (like a component in
   React or Vue).
4. `app.js` runs last: it walks through the `sections` list in `content.js`,
   asks each section file to build itself, and adds the menu and footer.
5. The CSS files style everything. Section colors come from the `theme` you
   pick in `content.js` (`"light"`, `"tint"` or `"bold"`).

Every file starts with a comment explaining what it does, and the code is
commented throughout.

---

## Running the site on your computer

**Quickest:** double-click `index.html`. After editing, save and refresh the
browser (F5).

**Best (auto-refresh):** in VS Code, open the **Extensions** panel (four
squares icon on the left), install **Live Server** by Ritwick Dey, then
click **Go Live** in the bottom-right corner. The site opens and refreshes
every time you save.

---

## Editing your information

Open `content.js`. Every part has a comment explaining it.

- Replace everything in **[square brackets]**.
- Keep the **quotes** around text and the **comma** after each item.
- **If the page goes blank or shows "content couldn't be loaded":** there's
  a typo in `content.js`, usually a missing comma or quote. Press **F12 →
  Console** to see the line number.

### Add a job, project, certification, etc.

Copy one whole `{ ... },` block in that list, paste it below, and edit it:

```js
{
  title: "Inventory dashboard",
  year: "2026",
  description: "What it is, what you did, and the result.",
  tags: ["Excel", "Data analysis"],
  image: "assets/images/inventory.jpg",   // or "" for no image
  imageAlt: "Screenshot of the dashboard",
  link: "https://…",                      // or "" for no link
  linkLabel: "View project",
},
```

### Add your photo and images

1. Put the image in `assets/images/`. JPG or WebP, ideally under ~300 KB.
   Portrait (tall) for your photo; landscape (wide, 3:2) for projects.
2. Write its path in `content.js`, e.g. `photo: "assets/images/me.jpg"`.
3. Fill in the matching `photoAlt` / `imageAlt`: a short description for
   screen readers and Google.

### Contact form (optional)

GitHub Pages can't send email by itself, so the form uses **Formspree**
(it has a free plan): sign up at formspree.io, create a form, copy
its address (like `https://formspree.io/f/abcdwxyz`) into
`contact.formEndpoint` in `content.js`. The form appears automatically.

---

## Adding, removing or reordering sections

In `content.js`, edit the `sections` list:

```js
sections: [
  { name: "about", theme: "light" },
  { name: "projects", theme: "bold" },
  …
],
```

- **Reorder** lines to reorder the page and menu.
- **Delete** a line to hide that section.
- **theme** sets its background: `"light"` (white), `"tint"` (soft grey),
  `"bold"` (dark petrol blue).
- **Rename a heading:** change `title:` at the top of that section's file in
  `assets/js/sections/`. Change `navLabel:` for the menu wording.

**Make a brand-new section** (e.g. "Publications"):

1. Copy `assets/js/sections/about.js` to `publications.js` and change
   `Portfolio.sections.about` to `Portfolio.sections.publications`, plus the
   title and what `render` builds.
2. Add `<script src="assets/js/sections/publications.js" defer></script>` in
   `index.html`, before the `app.js` line.
3. Add `publications: [ … ]` to `content.js` and
   `{ name: "publications", theme: "light" }` to the `sections` list.

---

## Customizing the design

Open `assets/css/settings.css`, the control panel:

- **Colors:** `--white`, `--tint`, `--ink`, `--accent` (links), and the
  `--bold-…` colors for the dark sections.
- **Fonts:** `--font-heading` and `--font-body` (instructions in the file).
- **Sizes:** `--size-hero` (your name), `--size-h2` (section headings), etc.
- **Spacing:** `--section-space`, `--page-width`.

Site icon: `assets/images/favicon.svg`. Open it and change the letter `P`.
Link-preview image: replace `assets/images/social-preview.png` (1200×630).

---

## Saving and publishing changes with GitHub Desktop

1. Edit and save in VS Code. Check it in the browser.
2. Open **GitHub Desktop**. Changed files appear on the left.
3. Make sure **Current branch** says `main`.
4. Bottom-left: type a short summary (e.g. "Add my projects") → click
   **Commit to main**.
5. Click **Push origin** (top bar). The live site updates in 1–2 minutes.
   Refresh with Ctrl+F5 if you still see the old version.

To undo a published change: GitHub Desktop → **History** → right-click the
commit → **Revert changes in commit** → **Push origin**.

---

## Good habits

- **This repository is public:** anyone can read every file. Never add
  passwords, API keys, your home address, or ID numbers.
- Only list contact details you're comfortable being public.
- Keep images small so the site stays fast.
