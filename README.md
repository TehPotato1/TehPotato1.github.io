# My Portfolio

My personal portfolio website, made with HTML, CSS, and JavaScript.
It's hosted for free on GitHub Pages at www.sterilecompoundingconsultants.com.

## Files

- `index.html`: all the content on the page
- `style.css`: how the page looks
- `main.js`: the animations, menu, and contact form
- `assets/images/`: pictures (your photo, project images, the tab icon)
- `assets/fonts/`: the two fonts the site uses (Marcellus and PT Serif)
- `404.html`: the page people see if they go to a link that doesn't exist
- `CNAME`: tells GitHub what web address to use
- `robots.txt` and `sitemap.xml`: help Google find the site
- `.nojekyll`: tells GitHub to publish the files exactly as they are
- `.gitignore`: files that shouldn't be uploaded to GitHub

## Adding your info

Open `index.html` and replace everything in `[square brackets]`.
Tip: press Ctrl+F and search for `[` to find them all.

- **Your photo:** put your photo in `assets/images/`, then change
  `placeholder-portrait.svg` in `index.html` to your file's name.
- **Projects:** each project is a `<div class="project reveal">` block.
  Copy and paste a whole block to add one, or delete one to remove it.
  Put your links where it says `href="#"`.
- **Contact form:** replace both `you@example.com` with your email.
  The first time someone sends you a message, you'll get an email asking
  you to confirm. Click the link once, and after that every message goes
  to your inbox.

## How the code works

### index.html

The page is split into sections:

1. `<header>`: your name and the menu at the top
2. `<section id="home">`: your big name, intro, buttons, and photo
3. `<section id="about">`: about you
4. `<section id="projects">`: your projects
5. `<section id="skills">`: your skills
6. `<section id="contact">`: your email, socials, and the contact form
7. `<footer>`: the bar at the bottom

The menu links (like `href="#about"`) jump to the section with that `id`.

Anything with the class `reveal` fades in when you scroll to it.

### style.css

- **Fonts:** loads the font files.
- **`:root`:** the colors and fonts. Change a color here and it changes
  everywhere on the site.
- Then there's a part for each section of the page (Header, Home, About,
  Projects, Skills, Contact, Footer).
- **Animations:** `@keyframes slideUp` makes things slide up and fade in.
  The letters of your name and the top of the page use it.
- **Tablets and Phones:** the `@media` parts change the layout on smaller
  screens (smaller text, one column instead of two, and the menu button).

### main.js

1. **Split the name into letters:** puts each letter of your name in its
   own `<span>`, and gives each one a slightly longer delay so they slide
   in one after another.
2. **Menu on phones:** clicking "Menu" adds the class `open` to the nav,
   which shows it. Clicking a link closes it again.
3. **Hide things at first:** adds the class `hidden` to everything with
   `reveal`, so it can fade in later.
4. **Scrolling:** the `onScroll` function runs every time you scroll. It:
   - adds a line under the header
   - hides the header when you scroll down and shows it when you scroll up
   - removes `hidden` from things once they're on the screen (so they fade in)
   - underlines the menu link for the section you're on
   - shows the back to top button
5. **Contact form:** when the form is sent, it stops the page from
   reloading, sends the message to FormSubmit with `fetch`, and shows
   "Thanks!" or an error message.
6. **Year:** puts the current year in the footer.

## Seeing your changes

Double-click `index.html` to open it in your browser. After you change
something, save the file and refresh the page.

## Putting changes online (GitHub Desktop)

1. Save your files.
2. Open GitHub Desktop.
3. Type a short summary of what you changed, then click **Commit to main**.
4. Click **Push origin**.
5. Wait a minute or two, then refresh your website.
