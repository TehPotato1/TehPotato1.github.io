# Personal portfolio website

A fast, simple portfolio template. It's plain HTML, CSS and JavaScript:
no frameworks, no build step, nothing to install. All of your personal
information lives in **one file**: `content.js`.

---

## Quick start: the 3 files you'll actually edit

| What you want to change | File |
| --- | --- |
| Your name, jobs, projects, skills, links: **everything the site says** | `content.js` |
| Your résumé PDF | `assets/resume/resume.pdf` (replace it with yours) |
| How you appear in Google and in shared-link previews | `index.html` (lines marked `EDIT ME`) |

Optional: colors and fonts are set at the top of `assets/css/styles.css`.

---

## Where and how the site is hosted

- **Host:** GitHub Pages, free static hosting from GitHub.
- **Repository:** `TehPotato1/TehPotato1.github.io` on GitHub.
- **What gets published:** whatever is on the **`main`** branch. GitHub
  republishes the site automatically, usually within a minute or two of
  each push. There are no GitHub Actions or build scripts involved.
- **Domain:** the `CNAME` file holds the web address the site is served
  at. It currently says `www.sterilecompoundingconsultants.com`.
- **DNS** for that domain is managed in Google Cloud DNS
  (name servers `ns-cloud-a1…a4.googledomains.com`):
  - `www` → CNAME → `tehpotato1.github.io`
  - bare domain → A records `185.199.108.153`, `185.199.109.153`,
    `185.199.110.153`, `185.199.111.153` (GitHub Pages)
- **No database or backend.** There is no Supabase (or any other
  service) in this project or its history, and no API keys or passwords.

> ⚠️ **Important about the domain.** The live site at
> www.sterilecompoundingconsultants.com is currently the *Sterile Compounding
> Consultants* business site. The portfolio was built on a separate branch
> (`portfolio-redesign`), so **nothing has changed on the live site.**
> If you merge this branch into `main` with the `CNAME` file unchanged, the
> portfolio **replaces** the business site at that address.
>
> - To keep that address: leave `CNAME` as it is.
> - To use a different domain: buy one, put it in `CNAME`, and point its DNS
>   at GitHub as shown above.
> - To use the free address `https://tehpotato1.github.io` instead: delete
>   `CNAME` and remove the custom domain under GitHub → repository →
>   **Settings → Pages**.
>
> The old business site is saved on the branch **`backup/consulting-site`**
> (and in the full Git history), so it can always be restored.

---

## How the project is structured

```
TehPotato1.github.io/
├── content.js            ← ALL your information. Edit this.
├── index.html            ← Page skeleton + Google/SEO settings
├── 404.html              ← "Page not found" page
├── assets/
│   ├── css/styles.css    ← Colors, fonts, layout (settings at the top)
│   ├── js/main.js        ← Turns content.js into the page (rarely edited)
│   ├── fonts/            ← The site's font (Schibsted Grotesk, free license)
│   ├── images/           ← Your photos, project images, site icon
│   └── resume/resume.pdf ← Your résumé (replace this file)
├── CNAME                 ← The web address (see warning above)
├── robots.txt            ← Lets search engines index the site
├── sitemap.xml           ← Page list for search engines
├── .nojekyll             ← Tells GitHub to publish the files as they are
└── .vscode/              ← Suggests the "Live Server" VS Code extension
```

### Technologies

- **HTML** for structure, **CSS** for design, **plain JavaScript** to fill
  the page from `content.js`. No frameworks, nothing to install, no build step.
- **Font:** Schibsted Grotesk, stored in the project (no Google Fonts).
- Automatic **dark mode** (follows the visitor's device setting).
- Accessible: keyboard navigable, screen-reader labels, respects
  "reduce motion". Lighthouse scores 100 for Accessibility, SEO and Best
  Practices.

---

## How to run the website on your computer

**Easiest:** double-click `index.html`. It opens in your browser. After
editing, save the file and refresh the browser (F5).

**Better (auto-refresh):**
1. Open the folder in VS Code (in GitHub Desktop: **Repository → Open in
   Visual Studio Code**).
2. VS Code will offer to install the recommended **Live Server** extension.
   Click **Install**.
3. Click **Go Live** in the bottom-right corner of VS Code. The site opens
   in your browser and refreshes every time you save.

---

## How to edit your personal information

Open `content.js`. Every section has a comment explaining it.

- Replace everything in **[square brackets]**. Anything still in brackets
  shows with a **yellow highlight** on the site, and a box in the corner
  counts how many are left.
- Keep the **quotes** around text and the **comma** after each item.
- When you're done, change `showPlaceholderHints: true` to `false`.

**If the page goes blank after an edit:** there's a typo in `content.js`
(usually a missing comma or quote). The page shows a message saying so.
Press **F12 → Console** in your browser to see the exact line number.

### Add a job, project, certification, etc.

Copy one whole `{ ... },` block in that section, paste it right below,
and edit the text. Example for a project:

```js
{
  title: "Inventory dashboard",
  year: "2026",
  description: "What it is, what you did, and the result.",
  tags: ["Excel", "Data analysis"],
  link: "https://…",          // or "" for no link
  linkLabel: "View project",
  image: "assets/images/inventory.jpg",   // or "" for no image
  imageAlt: "Screenshot of the dashboard",
},
```

### Add images

1. Put the image file in `assets/images/` (JPG or WebP for photos, under
   ~300 KB, about 1200px wide is plenty).
2. Write its path in `content.js`, e.g. `image: "assets/images/inventory.jpg"`.
3. Always fill in the matching `imageAlt` with a short description (used
   by screen readers and Google).

For your own photo, use `photo` / `photoAlt` in the `profile` section.

### Replace the résumé

Save your résumé as a PDF named `resume.pdf` and replace the file in
`assets/resume/`. Then update `updated: "Month Year"` in `content.js`.

### Search engines and link previews

In `index.html`, update the lines marked `EDIT ME` (title, description,
your web address). Also change the address in `robots.txt` and
`sitemap.xml`. Replace `assets/images/social-preview.png` (1200×630) with
your own image if you like. It's what appears when the link is shared.

---

## How to add, remove or reorder sections

In `content.js`, find the `sections:` list near the top:

```js
sections: ["about", "experience", "education", "projects",
           "skills", "achievements", "resume", "contact"],
```

- **Remove** a name to hide that section (and its menu link).
- **Reorder** the names to reorder the page and the menu.
- **Rename** a section heading: edit `SECTION_TITLES` near the top of
  `assets/js/main.js`.
- **Brand-new kind of section:** add its data to `content.js`, a title to
  `SECTION_TITLES`, and a function with the same name inside `renderers` in
  `main.js` (copy the `about` one as a starting point).

---

## How to customize the design

Open `assets/css/styles.css`. The **Design settings** block at the very
top controls everything:

- `--color-bg`, `--color-ink`, `--color-accent`, …: the color palette
  (light mode). Dark-mode colors are near the bottom of the file.
- `--font-sans`: the font. To use a different font, put its `.woff2` file in
  `assets/fonts/` and update the `@font-face` block below the settings.
- `--text-hero`: the size of your name at the top.
- `--page-max`, `--section-gap`: page width and space between sections.

The site icon (browser tab) is `assets/images/favicon.svg`. Open it in VS
Code and change the letter `P` to your initial.

---

## How to save and publish updates with GitHub Desktop

1. **Edit and save** your files in VS Code. Check them in the browser.
2. Open **GitHub Desktop**. Your changed files appear on the left.
3. Make sure the **Current branch** (top bar) is the one you mean to use:
   - `portfolio-redesign`: work in progress, **not** live.
   - `main`: **this is the live website.**
4. Bottom-left: type a short summary (e.g. "Add my projects") and click
   **Commit to [branch]**.
5. Click **Push origin** (top bar) to upload to GitHub.

### Making the portfolio live (when you're ready)

Read the domain warning near the top of this file first. Then:

1. In GitHub Desktop, switch **Current branch** to `main`.
2. **Branch → Merge into current branch…** → choose `portfolio-redesign`
   → **Merge**.
3. Click **Push origin**. GitHub Pages publishes it within a few minutes.

**To bring the old business site back later:** in GitHub Desktop switch to
`backup/consulting-site`, then **Repository → Show in Explorer** and copy
all the files (not the hidden `.git` folder) somewhere safe. Switch back
to `main`, delete the portfolio files, paste the old ones in, then commit
and push.

---

## Good habits

- Never put passwords, API keys, your home address, or ID numbers in any
  file here. **This repository is public**: anyone can read every file.
- Only list a phone number or email you're comfortable being public.
- Keep images small (under ~300 KB each) so the site stays fast.
