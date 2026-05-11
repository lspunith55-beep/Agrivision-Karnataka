// script.js

// ===============================
// MOBILE NAVBAR
// ===============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if(menuBtn){

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

}

// ===============================
// TYPING EFFECT
// ===============================

const typing = document.getElementById("typing");

const texts = [

  "AI Crop Analysis System",
  "Smart Logistics Optimization",
  "Farmer Profit Intelligence",
  "Real-Time Market Intelligence",
  "Sustainable Agriculture Ecosystem"

];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

  if(!typing) return;

  let currentText = texts[textIndex];

  if(isDeleting){

    typing.innerHTML =
    currentText.substring(0, charIndex--);

  }

  else{

    typing.innerHTML =
    currentText.substring(0, charIndex++);

  }

  let speed = isDeleting ? 50 : 90;

  if(!isDeleting && charIndex === currentText.length){

    speed = 1800;
    isDeleting = true;

  }

  else if(isDeleting && charIndex === 0){

    isDeleting = false;
    textIndex = (textIndex + 1) % texts.length;
    speed = 400;

  }

  setTimeout(typeEffect, speed);

}

typeEffect();

// ===============================
// ANIMATED COUNTERS
// ===============================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      const counter = entry.target;

      const target =
      +counter.getAttribute("data-target");

      let count = 0;

      const updateCounter = () => {

        const increment = target / 100;

        if(count < target){

          count += increment;

          counter.innerText =
          Math.ceil(count);

          requestAnimationFrame(updateCounter);

        }

        else{

          counter.innerText = target;

        }

      };

      updateCounter();

      counterObserver.unobserve(counter);

    }

  });

},{
  threshold:0.5
});

counters.forEach(counter => {
  counterObserver.observe(counter);
});

// ===============================
// SCROLL ANIMATION
// ===============================

const animatedCards = document.querySelectorAll(

  ".stat-card, .glass-card, .workflow-card, .feature-card, .sustain-card"

);

const scrollObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.style.opacity = "1";

      entry.target.style.transform =
      "translateY(0px)";

    }

  });

},{
  threshold:0.15
});

animatedCards.forEach(card => {

  card.style.opacity = "0";

  card.style.transform =
  "translateY(50px)";

  card.style.transition =
  "all 1s ease";

  scrollObserver.observe(card);

});

// ===============================
// NAVBAR BACKGROUND ON SCROLL
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    navbar.style.background =
    "rgba(0,0,0,0.75)";

    navbar.style.backdropFilter =
    "blur(14px)";

  }

  else{

    navbar.style.background =
    "rgba(255,255,255,0.08)";

  }

});

// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

const buttons = document.querySelectorAll(

  ".primary-btn, .secondary-btn"

);

buttons.forEach(button => {

  button.addEventListener("mouseenter", () => {

    button.style.boxShadow =
    "0 0 30px rgba(76,175,80,0.6)";

  });

  button.addEventListener("mouseleave", () => {

    button.style.boxShadow =
    "none";

  });

});

// ===============================
// FLOATING GLOW EFFECT
// ===============================

window.addEventListener("mousemove", (e) => {

  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  document.body.style.backgroundPosition =
  `${x * 10}px ${y * 10}px`;

});

// ===============================
// HERO PARALLAX EFFECT
// ===============================

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

  let offset = window.pageYOffset;

  if(hero){

    hero.style.backgroundPositionY =
    offset * 0.5 + "px";

  }

});

// ===============================
// SECTION HOVER GLOW
// ===============================

const cards = document.querySelectorAll(

  ".feature-card, .stat-card, .workflow-card"

);

cards.forEach(card => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background =
    `
    radial-gradient(
      circle at ${x}px ${y}px,
      rgba(255,255,255,0.16),
      rgba(255,255,255,0.08)
    )
    `;

  });

  card.addEventListener("mouseleave", () => {

    card.style.background =
    "rgba(255,255,255,0.08)";

  });

});

// ===============================
// PAGE LOAD ANIMATION
// ===============================

window.addEventListener("load", () => {

  document.body.style.opacity = "1";

});

document.body.style.opacity = "0";
document.body.style.transition = "1s";

// ===============================
// FUTURE AI PLACEHOLDER
// ===============================

console.log(

  "🌾 AgriVision Karnataka Loaded Successfully"

);