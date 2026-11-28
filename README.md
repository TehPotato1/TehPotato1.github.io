# Portfolio website

Plain HTML, CSS and JavaScript, hosted for free on GitHub Pages.
Everything you push to the `main` branch goes live at
www.sterilecompoundingconsultants.com within a minute or two.

> Tip: in VS Code, press **Ctrl+Shift+V** to read this file nicely formatted.

## The files

| File | What it is |
| --- | --- |
| `index.html` | The whole page: every word, link, and image is written here |
| `assets/css/style.css` | How everything looks: colors, fonts, spacing, layout |
| `assets/js/main.js` | What moves or reacts: menu, animations, contact form |
| `assets/images/` | Your photo, project images, the tab icon |
| `assets/fonts/` | The two fonts (Marcellus and PT Serif), stored locally |
| `404.html` | The "page not found" page |
| `CNAME` | Tells GitHub which web address the site uses |
| `robots.txt`, `sitemap.xml` | Help Google find and list the site |
| `.nojekyll` | Tells GitHub to publish the files as-is |

The three files that matter are **HTML** (what's on the page), **CSS**
(what it looks like), and **JS** (what it does). This is how most simple
websites are built.

---

## Filling in your info

Open `index.html` and replace everything in `[square brackets]`.
Press **Ctrl+F** and search for `[` to jump between them.

- **Your photo:** put it in `assets/images/` (e.g. `me.jpg`), then change
  `src="assets/images/placeholder-portrait.svg"` to `src="assets/images/me.jpg"`.
  Fill in the `alt="..."` with a short description of the photo.
- **Projects:** each project is one `<article class="project">...</article>`
  block. Copy a whole block to add one, delete a block to remove one. Change
  `href="#"` to the real link, or delete that link.
- **Contact form:** find `action="https://formsubmit.co/you@example.com"` and
  put your real email address there (and in the `mailto:` link above it).
  The first time someone sends a message, FormSubmit emails you a link to
  activate the form. Click it once, and every message after that arrives in
  your inbox.
- **Socials:** change the `href` links in the `<ul class="socials">` list.
  Delete any you don't use.
- **The `<head>`** at the top: update the `<title>` and `description`.
  That's what shows in Google and in browser tabs.

---

## How the code works

### index.html: the content and structure

HTML is made of **tags** like `<p>` (paragraph), `<h1>` (big heading),
`<a>` (link), and `<img>` (image). Tags can have **attributes** like
`class="..."` (a name CSS uses to style it) or `href="..."` (where a link
goes).

From top to bottom:

1. **`<head>`**: information about the page that isn't shown on it: the
   title, the description for Google, the tab icon, and which CSS and JS
   files to load. The one-line `<script>` adds a `js` class to the page so
   the CSS knows animations are allowed to run.
2. **`<header>`**: the bar at the top with your name, the menu links, and
   the "Menu" button that appears on phones.
3. **`<section class="hero">`**: the first thing people see: your name, a
   tagline, an intro, two buttons, and your photo.
4. **`<section id="about">`**: paragraphs about you plus three quick facts.
5. **`<section id="projects">`**: one `<article>` per project.
6. **`<section id="skills">`**: three lists.
7. **`<section id="contact">`**: your email, social links, and the form.
8. **`<footer>`**: the bottom bar, plus the round "back to top" button.

Two attributes connect the HTML to the JavaScript:

- `data-reveal`: this element fades up into view when you scroll to it.
  Add it to anything you want animated, or remove it to stop that.
- `data-split`: the big name heading slides in letter by letter.

The `id="about"` on a section and the `href="#about"` on a menu link are
how clicking a menu link scrolls to that section.

### style.css: the look

CSS picks elements (by tag or class) and sets how they look:

```css
.hero__title {            /* elements with class="hero__title" */
  font-size: 9rem;         /* how big */
}
```

The file is in labeled parts:

- **Fonts**: loads the two font files.
- **Settings**: lines starting with `--` are variables. `--accent` is the
  teal color, `--bold-bg` is the dark blue, `--size-hero` is how big your
  name is. Change one there and it updates everywhere it's used.
- **Base**: default text, links, and headings.
- **Buttons**: the two button styles (`.button` outlined,
  `.button--solid` filled).
- **Header**: the top bar, including the full-screen menu on phones (inside
  `@media (max-width: ...)`, which means "only on small screens").
- **Hero, Sections, About, Projects, Skills, Contact, Footer**: one part per
  area of the page. `.section--tint` gives the light grey background and
  `.section--bold` gives the dark blue one. Swap these classes in
  `index.html` to change a section's color.
- **Animations**: what the animated states look like. For example,
  `[data-reveal]` starts invisible and slightly lower, and `.is-visible`
  (added by JavaScript) makes it fully visible.
- **prefers-reduced-motion**: turns animations off for people who've asked
  their device for less motion.

`display: grid` and `display: flex` are what put things side by side (like
the photo next to the intro, or projects in two columns).

### main.js: what moves

At the top, it grabs the elements it needs (`document.querySelector`
finds an element on the page). Then each function does one job, and the
list at the bottom runs them all:

- **`splitTitle()`**: splits your name into one `<span>` per letter, each
  with a number (`--i`). CSS uses that number to delay each letter a little
  more than the last, so the name slides in left to right. Screen readers
  still read the full name, because of the `aria-label`.
- **`setupMenu()`**: on phones, opens and closes the menu when the button
  is pressed, when a link is chosen, or when Escape is pressed.
- **`setupHeaderOnScroll()`**: hides the top bar when you scroll down, and
  brings it back when you scroll up, by adding or removing `is-hidden`.
- **`setupActiveNav()`** and **`moveIndicator()`**: watch which section is
  in the middle of the screen (an `IntersectionObserver` tells you when
  elements enter or leave the screen), highlight that menu link, and slide
  the teal underline under it.
- **`setupReveal()`**: watches every `data-reveal` element and adds
  `is-visible` when it scrolls into view. Things that appear together get
  small delays, so they come in one after another.
- **`setupParallax()`**: moves your photo slightly slower than the page as
  you scroll, for a sense of depth.
- **`setupContactForm()`**: sends the form in the background (`fetch`), so
  visitors stay on your page. It shows "Sending", then a thank-you or an
  error message. If the email in the form is still `example.com`, it tells
  you the form isn't set up yet.
- **`setupBackToTop()`**: shows the round arrow button once you've
  scrolled past the top section.
- **`setYear()`**: keeps the © year in the footer current.

The last lines add `is-loaded` to the page a moment after it opens, which
starts the name animation.

If JavaScript is turned off, everything still shows, just without
animations, and the form still works (it opens FormSubmit's page instead).

---

## Previewing on your computer

Double-click `index.html`, or in VS Code install the **Live Server**
extension and click **Go Live** (bottom-right). That version refreshes
every time you save.

## Publishing changes (GitHub Desktop)

1. Save your files in VS Code.
2. In GitHub Desktop, check that the current branch is `main`.
3. Type a short summary (e.g. "Add my projects") and click **Commit to main**.
4. Click **Push origin**. The live site updates in a minute or two
   (Ctrl+F5 to refresh if you still see the old one).

This repository is public, so don't put passwords or private info in any file.
