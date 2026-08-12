/* ============================================================
   PORTFOLIO - MAIN JAVASCRIPT
   Handles: Lenis smooth scroll, navbar, mobile menu,
   page transitions, active nav indicator, counters, typing effect
   ============================================================ */

/* ==================== INITIALIZE LENIS SMOOTH SCROLL ==================== */
// Lenis provides buttery smooth scrolling. We sync it with GSAP
// ScrollTrigger's ticker so all scroll-based animations stay in sync.
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
});

// Sync Lenis's scroll position with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

// Use GSAP's ticker to drive the Lenis raf loop.
// This keeps ScrollTrigger perfectly synchronized with Lenis.
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

// Disable Lenis's default lag smoothing since GSAP handles the ticker
gsap.ticker.lagSmoothing(0);

/* ==================== NAVBAR SCROLL EFFECT ==================== */
const navbar = document.getElementById('navbar');

// Add a 'scrolled' class to navbar when the page is scrolled down
function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Listen to scroll events (Lenis updates the native scroll position)
window.addEventListener('scroll', handleNavbarScroll);
handleNavbarScroll();

/* ==================== MOBILE HAMBURGER MENU ==================== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Toggle the mobile menu open/closed
function toggleMenu() {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}

hamburger.addEventListener('click', toggleMenu);

// Close the mobile menu when a nav link is clicked
navLinks.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    if (navLinks.classList.contains('open')) {
      toggleMenu();
    }
  });
});

/* ==================== ACTIVE NAV LINK + INDICATOR ==================== */
// Determine which nav link is active based on current page
document.addEventListener('DOMContentLoaded', () => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const indicator = document.getElementById('navIndicator');

  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // Position the active indicator under the active link (desktop only)
  function positionIndicator() {
    const activeLink = navLinks.querySelector('.nav-link.active');
    if (activeLink && window.innerWidth > 768) {
      const linkRect = activeLink.getBoundingClientRect();
      const navRect = navLinks.getBoundingClientRect();
      indicator.style.left = linkRect.left - navRect.left + 'px';
      indicator.style.width = linkRect.width + 'px';
    }
  }

  positionIndicator();
  window.addEventListener('resize', positionIndicator);
});

/* ==================== FOOTER YEAR ==================== */
// Automatically update the current year in the footer
document.getElementById('year').textContent = new Date().getFullYear();

/* ==================== TYPING EFFECT (HOME HERO) ==================== */
const typedText = document.getElementById('typedText');
if (typedText) {
  const roles = ['Frontend Developer', 'Full Stack Developer', 'UI Enthusiast'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  // Type and delete words in a loop
  function type() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedText.textContent = currentRole.substring(0, charIndex);

    let delay = isDeleting ? 50 : 120;

    if (!isDeleting && charIndex === currentRole.length) {
      delay = 1800; // pause at full word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }
  type();
}
