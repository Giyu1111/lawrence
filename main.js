document.addEventListener("DOMContentLoaded", function() {
  // Modal handling from about.js and resume.js combined
  const modal = document.getElementById("resumeModal");
  const openBtn = document.getElementById("openResume");
  const closeBtn = document.querySelector(".close");
  const resumeModal = document.getElementById("resumeModal");
  const resumeBtn = document.getElementById("resumeBtn");
  const aboutModal = document.getElementById("aboutModal");
  const aboutBtn = document.getElementById("aboutBtn");
  const closeBtns = document.querySelectorAll(".close");





  // Animations from animations.js
  const animatedElements = document.querySelectorAll('.animate-on-scroll');
  function checkVisibility() {
    animatedElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      if (rect.top < windowHeight - 100) {
        el.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', checkVisibility);
  checkVisibility();

  const clickableElements = document.querySelectorAll('.animate-on-click');
  clickableElements.forEach(el => {
    el.addEventListener('click', function() {
      this.classList.add('clicked');
      setTimeout(() => {
        this.classList.remove('clicked');
      }, 300);
    });
  });

  // Navigation and portfolio from portfolio.js
  const menu = document.getElementById('menu');
  const nav = document.querySelector('.nav');
  if (menu) {
    menu.addEventListener('click', () => {
      nav.classList.toggle('active');
    });
  }

  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
    });
  });

  const projects = [
    {
      title: "BUS TICKETTING SYSTEM",
    },
    {
      title: "cATIGBIAN TRYCYCLE RESERVATION SYSTEM",
    },
    {
      title: "Login Form System",
      description: "A secure login and registration form with validation."
    },
    {
      title: "sIMPLE PORTFOLIO WEBSITE",
    },
  ];

  const boxes = document.querySelectorAll(".portfolio-box");
  boxes.forEach((box, index) => {
    if (projects[index]) {
      const overlay = document.createElement("div");
      overlay.classList.add("overlay");
      overlay.innerHTML = `
        <h3>${projects[index].title}</h3>
        <p>${projects[index].description}</p>
      `;
      box.appendChild(overlay);
    }
  });
});
