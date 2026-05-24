// LOADER

window.addEventListener("load", () => {
  document.querySelector(".loader").classList.add("hide");
});

// TYPING EFFECT

const typingText = [
  "Next.js Developer",
  "React.js Expert",
  "Node.js Engineer",
  "TypeScript Enthusiast"
];

let typingIndex = 0;
let charIndex = 0;
let deleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {
  const current = typingText[typingIndex];

  if (!deleting) {
    typingElement.textContent = current.substring(0, charIndex++);
  } else {
    typingElement.textContent = current.substring(0, charIndex--);
  }

  if (charIndex === current.length + 1) {
    deleting = true;

    setTimeout(typeEffect, 1000);
    return;
  }

  if (charIndex === 0) {
    deleting = false;
    typingIndex = (typingIndex + 1) % typingText.length;
  }

  setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();

// SCROLL REVEAL

const reveals = document.querySelectorAll(".reveal");

function revealElements() {
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealElements);
revealElements();

// SKILL BARS

const bars = document.querySelectorAll(".progress-bar");

function animateBars() {
  bars.forEach((bar) => {
    const top = bar.getBoundingClientRect().top;

    if (top < window.innerHeight - 50) {
      bar.style.width = bar.dataset.width;
    }
  });
}

window.addEventListener("scroll", animateBars);

// COUNTERS

const counters = document.querySelectorAll(".counter");

let started = false;

function startCounters() {
  if (started) return;

  counters.forEach(counter => {
    let count = 0;
    const target = +counter.dataset.target;

    const update = () => {
      count += target / 60;

      if (count < target) {
        counter.innerText = Math.floor(count);
        requestAnimationFrame(update);
      } else {
        counter.innerText = target + "+";
      }
    };

    update();
  });

  started = true;
}

window.addEventListener("scroll", () => {
  const about = document.querySelector("#about");

  if (
    window.scrollY >
    about.offsetTop - 400
  ) {
    startCounters();
  }
});

// CUSTOM CURSOR

const cursor = document.querySelector(".cursor");
const dot = document.querySelector(".cursor-dot");

window.addEventListener("mousemove", (e) => {
  cursor.style.transform =
    `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;

  dot.style.transform =
    `translate(${e.clientX}px, ${e.clientY}px)`;
});

// SCROLL PROGRESS

const progress = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {
  const total =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progressHeight =
    (window.scrollY / total) * 100;

  progress.style.width = `${progressHeight}%`;
});

// NAV ACTIVE

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (
      link.getAttribute("href") === `#${current}`
    ) {
      link.classList.add("active");
    }
  });
});

// MOBILE MENU

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// BACK TO TOP

document
  .querySelector(".back-to-top")
  .addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

// TESTIMONIAL SLIDER

const testimonials =
  document.querySelectorAll(".testimonial");

let currentTestimonial = 0;

setInterval(() => {
  testimonials[currentTestimonial].classList.remove("active");

  currentTestimonial =
    (currentTestimonial + 1) % testimonials.length;

  testimonials[currentTestimonial].classList.add("active");

}, 4000);

// COPY EMAIL

const email = document.getElementById("email-copy");

email.addEventListener("click", () => {
  navigator.clipboard.writeText(email.innerText);

  email.innerText = "Copied!";
  
  setTimeout(() => {
    email.innerText = "your@email.com";
  }, 2000);
});

// TILT EFFECT

const tiltCards = document.querySelectorAll(".tilt");

tiltCards.forEach(card => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 12;
    const rotateX = ((y / rect.height) - 0.5) * -12;

    card.style.transform =
      `perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0)";
  });

});

// PARTICLES

const particles = document.getElementById("particles");

for (let i = 0; i < 40; i++) {

  const particle = document.createElement("span");

  particle.style.position = "absolute";
  particle.style.width = "4px";
  particle.style.height = "4px";
  particle.style.background = "rgba(255,255,255,0.3)";
  particle.style.borderRadius = "50%";

  particle.style.left = Math.random() * 100 + "%";
  particle.style.top = Math.random() * 100 + "%";

  particle.style.animation =
    `float ${5 + Math.random() * 10}s linear infinite`;

  particles.appendChild(particle);
}

// RIPPLE EFFECT

document.querySelectorAll(".btn").forEach(btn => {

  btn.addEventListener("click", function(e) {

    const circle = document.createElement("span");

    const diameter = Math.max(
      this.clientWidth,
      this.clientHeight
    );

    circle.style.width = circle.style.height =
      `${diameter}px`;

    circle.style.left =
      `${e.clientX - this.offsetLeft - diameter / 2}px`;

    circle.style.top =
      `${e.clientY - this.offsetTop - diameter / 2}px`;

    circle.classList.add("ripple");

    this.appendChild(circle);

    setTimeout(() => circle.remove(), 600);
  });

});