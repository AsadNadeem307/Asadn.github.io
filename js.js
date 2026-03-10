// Smooth Scroll for Navigation
document.querySelectorAll('header .link a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Typing Animation in Hero Section
const text = "Hi, Welcome! My name is Asad Nadeem Khokar and I am a Software Engineer.";
let i = 0;
function typingEffect() {
  if (i < text.length) {
    document.querySelector('.container h1').innerHTML = text.substring(0, i + 1) + "|";
    i++;
    setTimeout(typingEffect, 60);
  } else {
    document.querySelector('.container h1').innerHTML = text; // remove cursor after done
  }
}
typingEffect();

// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
  '.about, .courses, .services, .portfolio, .projects, .contact'
);

function revealOnScroll() {
  let windowHeight = window.innerHeight;
  revealElements.forEach(el => {
    let elementTop = el.getBoundingClientRect().top;
    let elementVisible = 120;
    if (elementTop < windowHeight - elementVisible) {
      el.classList.add('active');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // initial check

// Button Hover Glow
const buttons = document.querySelectorAll('.btns, .container a, .contact-card button');
buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.boxShadow = "0 0 20px greenyellow, 0 0 40px #fff";
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.boxShadow = "none";
  });
});
