/* ============================================================
   PORTFOLIO - GSAP ANIMATIONS
   Handles all GSAP + ScrollTrigger animations:
   page transitions, hero reveal, reveals, stagger, counters,
   parallax, progress bars, floating elements
   ============================================================ */

// Wait for the DOM and all scripts to be fully loaded
window.addEventListener('load', () => {
  // Register the ScrollTrigger plugin with GSAP
  gsap.registerPlugin(ScrollTrigger);
});

/* Utility: only run animations on non-reduced-motion devices */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==================== PAGE TRANSITION (ENTER) ==================== */
// Animate the page transition overlay sliding up on page load
function pageEnter() {
  const transition = document.querySelector('.page-transition');
  if (!transition) return;

  const tl = gsap.timeline();
  tl.to(transition, {
    yPercent: 100,
    duration: 0.8,
    ease: 'power4.inOut',
  })
    .to('.transition-logo', { opacity: 1, duration: 0.3, y: 0 }, 0)
    .to('.transition-logo', { opacity: 0, duration: 0.3, y: -20 }, 0.2);
}

/* ==================== NAVBAR ENTRANCE ==================== */
function navbarEntrance() {
  const navbar = document.getElementById('navbar');
  if (!navbar || prefersReducedMotion) return;

  gsap.fromTo(
    navbar,
    { y: -80, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.3 }
  );
}

/* ==================== HERO PAGE-LOAD ANIMATION ==================== */
function heroEntrance() {
  const heroTitle = document.querySelector('.hero-title');
  if (!heroTitle || prefersReducedMotion) return;

  // Timeline for the hero entrance
  const tl = gsap.timeline({ delay: 0.4 });

  // Text reveal: each line slides up from clipped container
  tl.to('.hero-title .line-inner', {
    y: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power4.out',
  })
    .fromTo(
      '.hero-badge, .hero-role, .hero-desc, .hero-cta, .social-links',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo(
      '.hero-visual',
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.6'
    );
}

// Set initial hidden states for hero title lines
// (handled in CSS via .line overflow hidden, JS sets y position)
function initHeroHidden() {
  const lines = document.querySelectorAll('.hero-title .line-inner');
  gsap.set(lines, { y: '110%' });
}

/* ==================== FLOATING SHAPES PARALLAX ==================== */
function floatingParallax() {
  // Move floating shapes on scroll (parallax effect)
  document.querySelectorAll('.floating-shape').forEach((shape) => {
    const speed = parseFloat(shape.dataset.speed) || 0.05;
    gsap.to(shape, {
      y: () => `-${window.innerHeight * speed}`,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}

/* ==================== REVEAL-UP ANIMATIONS ==================== */
// Generic fade-up reveal for elements with .reveal-up class.
// Cards that live inside a grid are handled by staggerGrid() to avoid
// double-animating them, so we skip those here.
const GRID_SELECTORS = ['.skills-grid', '.projects-grid', '.services-grid', '.philosophy-grid', '.interests-grid'];

function revealUp() {
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    // Determine if this element is a card inside one of the handled grids
    const isGridCard = GRID_SELECTORS.some(function (sel) {
      return el.closest(sel);
    });
    if (isGridCard) return;

    gsap.fromTo(
      el,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });
}

/* ==================== REVEAL-ITEM (page header) ==================== */
function revealItems() {
  gsap.utils.toArray('.reveal-item').forEach((el) => {
    gsap.fromTo(
      el,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      }
    );
  });
}

/* ==================== STAGGER GRID CARDS ==================== */
// Stagger animation for cards inside a grid (one by one)
function staggerGrid() {
  const grids = [
    '.skills-grid',
    '.projects-grid',
    '.services-grid',
    '.philosophy-grid',
    '.interests-grid',
  ];

  grids.forEach((selector) => {
    const grid = document.querySelector(selector);
    if (!grid) return;

    const cards = grid.querySelectorAll('.reveal-up');
    if (!cards.length) return;

    gsap.fromTo(
      cards,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: grid,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });
}

/* ==================== SKILL PROGRESS BARS ==================== */
// Animate skill progress bars when they enter the viewport
function progressBars() {
  gsap.utils.toArray('.progress-bar').forEach((bar) => {
    const target = bar.dataset.progress;

    gsap.to(bar, {
      width: target + '%',
      duration: 1.4,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: bar,
        start: 'top 90%',
        once: true,
      },
    });
  });
}

/* ==================== NUMBER COUNTER ==================== */
// Animate statistic numbers counting up when section enters viewport
function counterAnimation() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  gsap.utils.toArray(statNumbers).forEach((num) => {
    const target = parseInt(num.dataset.target, 10);
    const suffix = num.dataset.suffix || '';

    const obj = { value: 0 };

    gsap.to(obj, {
      value: target,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: num,
        start: 'top 85%',
        once: true,
      },
      onUpdate: () => {
        num.textContent = Math.round(obj.value) + suffix;
      },
    });
  });
}

/* ==================== HERO IMAGE FLOATING ==================== */
// Gentle floating animation for the hero avatar image
function avatarFloat() {
  const frame = document.querySelector('.image-frame');
  if (!frame || prefersReducedMotion) return;

  gsap.to(frame, {
    y: -14,
    duration: 3,
    yoyo: true,
    repeat: -1,
    ease: 'sine.inOut',
  });
}

/* ==================== TIMELINE STAGGER (About page) ==================== */
function timelineAnimation() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  gsap.fromTo(
    items,
    { x: -40, opacity: 0 },
    {
      x: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 85%',
        once: true,
      },
    }
  );
}

/* ==================== BUTTON HOVER (parallax glow) ==================== */
// Add subtle hover scale via GSAP for interactive buttons
function buttonHover() {
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      gsap.to(btn, { scale: 1.03, duration: 0.3 });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { scale: 1, duration: 0.3 });
    });
  });
}

/* ==================== INITIALIZE ALL ANIMATIONS ==================== */
function initAnimations() {
  initHeroHidden();
  pageEnter();
  navbarEntrance();
  heroEntrance();
  floatingParallax();
  revealUp();
  revealItems();
  staggerGrid();
  progressBars();
  counterAnimation();
  avatarFloat();
  timelineAnimation();
  buttonHover();
}

document.addEventListener('DOMContentLoaded', initAnimations);

/* ==================== PAGE TRANSITION (EXIT) ==================== */
// Intercept internal navigation links to play an exit transition
function initPageTransitions() {
  const transition = document.querySelector('.page-transition');
  if (!transition) return;

  // Only apply to same-site links (not external / hash-only)
  const internalLinks = document.querySelectorAll('a[href]');
  internalLinks.forEach((link) => {
    const href = link.getAttribute('href');
    // Skip external links, hash links, and contact/CTA buttons that are anchors
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      return;
    }

    link.addEventListener('click', (e) => {
      // Skip if modifier keys pressed (open in new tab)
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      e.preventDefault();
      const target = href;

      // Play exit animation then navigate
      const tl = gsap.timeline();
      tl.to('.transition-logo', { opacity: 1, duration: 0.3, y: 0 })
        .to(transition, {
          yPercent: 0,
          duration: 0.6,
          ease: 'power4.inOut',
        })
        .call(() => {
          window.location.href = target;
        });
    });
  });
}

// Initialize page transitions after the reveal-up animations are set
initPageTransitions();
