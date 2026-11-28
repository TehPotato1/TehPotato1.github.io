// Grab the parts of the page we need
const header = document.querySelector(".header");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");
const revealItems = document.querySelectorAll(".reveal");
const backToTop = document.querySelector(".back-to-top");
const heroTitle = document.querySelector(".hero-title");
const form = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");


// 1. Split the big name into letters so each one can slide in
const name = heroTitle.textContent;
heroTitle.textContent = "";
heroTitle.setAttribute("aria-label", name);

for (let i = 0; i < name.length; i++) {
  const letter = document.createElement("span");
  letter.classList.add("letter");
  letter.setAttribute("aria-hidden", "true");

  if (name[i] === " ") {
    letter.innerHTML = "&nbsp;";
  } else {
    letter.textContent = name[i];
  }

  letter.style.animationDelay = i * 0.04 + "s";
  heroTitle.appendChild(letter);
}


// 2. Open and close the menu on phones
menuButton.addEventListener("click", function () {
  nav.classList.toggle("open");

  if (nav.classList.contains("open")) {
    menuButton.textContent = "Close";
    menuButton.setAttribute("aria-expanded", "true");
  } else {
    menuButton.textContent = "Menu";
    menuButton.setAttribute("aria-expanded", "false");
  }
});

// Close the menu after clicking a link
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    nav.classList.remove("open");
    menuButton.textContent = "Menu";
    menuButton.setAttribute("aria-expanded", "false");
  });
});


// 3. Hide things at first so they can fade in later
revealItems.forEach(function (item) {
  item.classList.add("hidden");
});


// 4. Everything that happens when you scroll
let lastScroll = 0;

function onScroll() {
  const scroll = window.scrollY;

  // Add a line under the header once you scroll
  if (scroll > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  // Hide the header when scrolling down, show it when scrolling up
  if (scroll > lastScroll && scroll > 400 && !nav.classList.contains("open")) {
    header.classList.add("hide");
  } else {
    header.classList.remove("hide");
  }
  lastScroll = scroll;

  // Fade in items when they come onto the screen
  revealItems.forEach(function (item) {
    const itemTop = item.getBoundingClientRect().top;
    if (itemTop < window.innerHeight - 80) {
      item.classList.remove("hidden");
    }
  });

  // Underline the menu link for the section you're looking at
  let currentSection = "";
  sections.forEach(function (section) {
    if (scroll >= section.offsetTop - 200) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });

  // Show the back to top button after scrolling down a bit
  if (scroll > 600) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
}

window.addEventListener("scroll", onScroll);
onScroll();


// 5. Send the contact form without leaving the page
form.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (form.action.includes("example.com")) {
    formStatus.textContent = "This form isn't set up yet. Put your email in the form in index.html.";
    return;
  }

  const button = form.querySelector("button");
  button.textContent = "Sending...";

  const message = {
    name: document.querySelector("#name").value,
    email: document.querySelector("#email").value,
    message: document.querySelector("#message").value,
    _subject: "New message from your portfolio",
  };

  // formsubmit.co/your@email.com becomes formsubmit.co/ajax/your@email.com
  const url = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(message),
    });

    if (response.ok) {
      formStatus.textContent = "Thanks! Your message was sent.";
      form.reset();
    } else {
      formStatus.textContent = "Something went wrong. Please try emailing me instead.";
    }
  } catch (error) {
    formStatus.textContent = "Something went wrong. Please try emailing me instead.";
  }

  button.textContent = "Send message";
});


// 6. Put the current year in the footer
document.querySelector("#year").textContent = new Date().getFullYear();
