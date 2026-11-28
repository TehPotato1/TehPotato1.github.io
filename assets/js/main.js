const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navLinks = [...document.querySelectorAll(".nav__link")];
const indicator = document.querySelector(".nav__indicator");

function splitTitle() {
  const title = document.querySelector("[data-split]");
  if (!title || reduceMotion) return;

  const text = title.textContent.trim();
  title.setAttribute("aria-label", text);
  title.textContent = "";

  let i = 0;
  text.split(" ").forEach((word, index) => {
    const wordSpan = document.createElement("span");
    wordSpan.className = "word";
    wordSpan.setAttribute("aria-hidden", "true");

    for (const letter of word) {
      const charSpan = document.createElement("span");
      charSpan.className = "char";
      charSpan.textContent = letter;
      charSpan.style.setProperty("--i", i++);
      wordSpan.append(charSpan);
    }

    if (index > 0) title.append(" ");
    title.append(wordSpan);
  });
}

function setupMenu() {
  const setOpen = (open) => {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.querySelector(".menu-toggle__text").textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("menu-open", open);
  };

  menuToggle.addEventListener("click", () => {
    setOpen(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
      setOpen(false);
      menuToggle.focus();
    }
  });

  window.matchMedia("(min-width: 48em)").addEventListener("change", () => setOpen(false));
}

function setupHeaderOnScroll() {
  let lastY = window.scrollY;

  const update = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);

    const goingDown = y > lastY;
    const menuOpen = document.body.classList.contains("menu-open");
    header.classList.toggle("is-hidden", goingDown && y > 400 && !menuOpen);

    lastY = y;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function moveIndicator(link) {
  if (!link) {
    nav.style.setProperty("--indicator-opacity", 0);
    return;
  }
  nav.style.setProperty("--indicator-x", `${link.offsetLeft}px`);
  nav.style.setProperty("--indicator-width", `${link.offsetWidth}px`);
  nav.style.setProperty("--indicator-opacity", 1);
}

function setupActiveNav() {
  const sections = navLinks
    .map((link) => document.querySelector(link.hash))
    .filter(Boolean);

  const setActive = (id) => {
    let activeLink = null;
    navLinks.forEach((link) => {
      const isActive = link.hash === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
        activeLink = link;
      } else {
        link.removeAttribute("aria-current");
      }
    });
    moveIndicator(activeLink);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((section) => observer.observe(section));

  const hero = document.querySelector(".hero");
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) setActive(null);
  }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);

  window.addEventListener("resize", () => moveIndicator(navLinks.find((l) => l.classList.contains("is-active"))));
}

function setupReveal() {
  const items = document.querySelectorAll("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  document.querySelectorAll(".hero [data-reveal]").forEach((item, index) => {
    item.style.setProperty("--delay", `${450 + index * 120}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      const appearing = entries.filter((entry) => entry.isIntersecting);
      appearing.forEach((entry, index) => {
        const item = entry.target;
        if (!item.closest(".hero")) item.style.setProperty("--delay", `${index * 90}ms`);
        item.classList.add("is-visible");
        observer.unobserve(item);
      });
    },
    { rootMargin: "0px 0px -10% 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

function setupParallax() {
  const image = document.querySelector("[data-parallax]");
  if (!image || reduceMotion) return;

  let ticking = false;
  const update = () => {
    const rect = image.parentElement.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      const progress = rect.top / window.innerHeight;
      image.style.setProperty("--parallax", `${progress * -4}%`);
    }
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
}

function setupContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  const status = form.querySelector(".contact-form__status");
  const label = form.querySelector(".button__label");

  const showStatus = (message, type) => {
    status.textContent = message;
    status.className = `contact-form__status ${type ? `is-${type}` : ""}`;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (form.action.includes("example.com")) {
      showStatus("This form isn't connected yet. Put your email address in the form's action in index.html.", "error");
      return;
    }

    form.classList.add("is-sending");
    label.textContent = "Sending";
    showStatus("");

    try {
      const response = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok || String(result.success) !== "true") throw new Error(result.message);

      form.reset();
      showStatus("Thanks! Your message was sent. I'll get back to you soon.", "success");
    } catch (error) {
      const email = form.action.split("/").pop();
      showStatus(`Something went wrong sending that. You can email me directly at ${email}.`, "error");
    } finally {
      form.classList.remove("is-sending");
      label.textContent = "Send message";
    }
  });
}

function setupBackToTop() {
  const button = document.querySelector(".to-top");
  const hero = document.querySelector(".hero");
  new IntersectionObserver(([entry]) => {
    button.classList.toggle("is-visible", !entry.isIntersecting);
  }).observe(hero);
}

function setYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

splitTitle();
setupMenu();
setupHeaderOnScroll();
setupActiveNav();
setupReveal();
setupParallax();
setupContactForm();
setupBackToTop();
setYear();

requestAnimationFrame(() => {
  requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
});
