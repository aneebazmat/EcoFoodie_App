/* ============================================================
   EcoFoodie – Global JavaScript (main.js)
   Handles: Navbar scroll, mobile menu, cookie banner,
            scroll-reveal animations, active nav links
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────
   1. Navbar: Scroll Effect + Mobile Toggle
────────────────────────────────────────── */
(function initNavbar() {
  const navbar    = document.querySelector('.navbar');
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (!navbar) return;

  /* Scroll → add .scrolled class for solid background */
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  /* Mobile hamburger toggle */
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      // Prevent body scroll when menu is open
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    /* Close menu when any nav link is clicked */
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    /* Close menu on outside click */
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  /* Active nav link: compare href to current URL */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href') || '';
    const linkPage = href.split('/').pop();
    if (linkPage === currentPath || (currentPath === '' && linkPage === 'index.html')) {
      link.classList.add('active');
    }
  });
})();

/* ──────────────────────────────────────────
   2. GDPR Cookie Consent Banner
────────────────────────────────────────── */
(function initCookieBanner() {
  const STORAGE_KEY = 'ecofoodie_cookies_accepted';
  const banner      = document.getElementById('cookieBanner');
  if (!banner) return;

  /* Show banner only if consent not yet given */
  if (!localStorage.getItem(STORAGE_KEY)) {
    // Delay so page renders first
    setTimeout(() => banner.classList.remove('hidden'), 800);
  } else {
    banner.remove();
  }

  /* Accept button */
  const acceptBtn = document.getElementById('cookieAccept');
  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem(STORAGE_KEY, 'accepted');
      banner.classList.add('hidden');
    });
  }

  /* Decline button */
  const declineBtn = document.getElementById('cookieDecline');
  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      banner.classList.add('hidden');
    });
  }
})();

/* ──────────────────────────────────────────
   3. Scroll-Reveal Animation (IntersectionObserver)
────────────────────────────────────────── */
(function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length || !('IntersectionObserver' in window)) {
    // Fallback: make all visible immediately
    reveals.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
})();

/* ──────────────────────────────────────────
   4. Animated Number Counters
   Usage: <span class="counter" data-target="5000" data-suffix="t">0</span>
────────────────────────────────────────── */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const suffix   = el.dataset.suffix   || '';
  const prefix   = el.dataset.prefix   || '';
  const duration = parseInt(el.dataset.duration, 10) || 1800;
  const decimals = parseInt(el.dataset.decimals, 10) || 0;
  const start    = performance.now();

  const easeOutQuart = t => 1 - Math.pow(1 - t, 4);

  function update(timestamp) {
    const elapsed  = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const current  = target * easeOutQuart(progress);
    el.textContent = prefix + current.toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = prefix + target.toFixed(decimals) + suffix;
  }
  requestAnimationFrame(update);
}

(function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

/* ──────────────────────────────────────────
   5. Hero background Ken Burns effect
────────────────────────────────────────── */
(function initHeroBg() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;
  setTimeout(() => heroBg.classList.add('loaded'), 100);
})();

/* ──────────────────────────────────────────
   6. Smooth scroll for anchor links
────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ──────────────────────────────────────────
   7. Newsletter Form (footer)
────────────────────────────────────────── */
(function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const btn   = form.querySelector('button');
    if (!input || !input.value) return;
    btn.textContent = '✓ Subscribed!';
    btn.disabled = true;
    input.value = '';
    setTimeout(() => { btn.textContent = 'Subscribe'; btn.disabled = false; }, 3000);
  });
})();
