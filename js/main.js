/**
 * ClearVision Eye Institute — Main JavaScript
 *
 * Features:
 *  1. Sticky navigation with transparent-to-solid transition
 *  2. Mobile navigation toggle (hamburger menu)
 *  3. Scroll reveal animations (fade-in sections as they enter viewport)
 *  4. Animated number counters in the trust bar
 *  5. Smooth scroll for anchor links
 *  6. Consultation form basic validation + success feedback
 */

'use strict';

/* ── 1. NAV: transparent on hero, solid after scroll ────────────────────── */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  function updateNav() {
    if (window.scrollY > 60) {
      nav.classList.add('nav--scrolled');
      nav.classList.remove('nav--transparent');
    } else {
      nav.classList.remove('nav--scrolled');
      nav.classList.add('nav--transparent');
    }
  }

  // Set initial state
  nav.classList.add('nav--transparent');
  updateNav();

  window.addEventListener('scroll', updateNav, { passive: true });
})();


/* ── 2. MOBILE NAV TOGGLE ────────────────────────────────────────────────── */
(function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const links  = document.getElementById('navLinks');
  if (!toggle || !links) return;

  toggle.addEventListener('click', function () {
    const isOpen = links.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.style.overflow = '';
    });
  });
})();


/* ── 3. SCROLL REVEAL ANIMATIONS ─────────────────────────────────────────── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate once only
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elements.forEach(function (el) {
    observer.observe(el);
  });
})();


/* ── 4. ANIMATED COUNTERS (trust bar stats) ──────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.count');
  if (!counters.length) return;

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800; // ms
    const stepTime = 16;   // ~60fps
    const steps    = duration / stepTime;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(function () {
      current += increment;
      if (current >= target) {
        el.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current).toLocaleString();
      }
    }, stepTime);
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(function (counter) {
    observer.observe(counter);
  });
})();


/* ── 5. SMOOTH SCROLL for anchor links ───────────────────────────────────── */
(function initSmoothScroll() {
  const NAV_HEIGHT = 70; // px — matches .nav height in CSS

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT;
      window.scrollTo({ top: top, behavior: 'smooth' });
    });
  });
})();


/* ── 6. CONSULTATION FORM — validation + success state ───────────────────── */
(function initForm() {
  const form = document.querySelector('.consult-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Clear previous errors
    form.querySelectorAll('.form-error').forEach(function (err) { err.remove(); });
    form.querySelectorAll('.form-group input, .form-group select').forEach(function (el) {
      el.style.borderColor = '';
    });

    // Validate required fields
    const required = form.querySelectorAll('[required]');
    let hasError = false;

    required.forEach(function (field) {
      if (!field.value.trim()) {
        field.style.borderColor = '#e53e3e';
        const err = document.createElement('p');
        err.className = 'form-error';
        err.textContent = 'This field is required.';
        err.style.cssText = 'color:#e53e3e;font-size:0.76rem;margin-top:4px;';
        field.parentNode.appendChild(err);
        hasError = true;
      }
    });

    // Basic email format check
    const email = form.querySelector('[type="email"]');
    if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.style.borderColor = '#e53e3e';
      const err = document.createElement('p');
      err.className = 'form-error';
      err.textContent = 'Please enter a valid email address.';
      err.style.cssText = 'color:#e53e3e;font-size:0.76rem;margin-top:4px;';
      email.parentNode.appendChild(err);
      hasError = true;
    }

    if (hasError) return;

    // ── SUCCESS STATE ──────────────────────────────────────────────────────
    // In production: replace this block with a real form submission
    // (fetch POST to your backend, FormSubmit, Netlify Forms, etc.)
    form.innerHTML = [
      '<div style="text-align:center;padding:40px 20px;">',
        '<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin:0 auto 20px;" aria-hidden="true">',
          '<circle cx="32" cy="32" r="30" stroke="#00879E" stroke-width="2"/>',
          '<path d="M20 32l9 9 16-16" stroke="#C9A03C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
        '</svg>',
        '<h3 style="color:#0D2B4E;font-family:\'Cormorant Garamond\',Georgia,serif;font-size:1.8rem;margin-bottom:12px;">',
          'Thank You!',
        '</h3>',
        '<p style="color:#5A6B7A;font-size:0.95rem;line-height:1.7;max-width:320px;margin:0 auto 20px;">',
          'We\'ve received your request and will contact you within 2 business hours to schedule your free consultation.',
        '</p>',
        '<p style="color:#0D2B4E;font-size:0.85rem;font-weight:600;">',
          '📞 Need to reach us now? Call <a href="tel:5550000000" style="color:#00879E;">(555) 000-0000</a>',
        '</p>',
      '</div>'
    ].join('');
  });
})();


/* ── ACTIVE NAV LINK highlighting on scroll ───────────────────────────────── */
(function initActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');
  if (!sections.length || !navLinks.length) return;

  const NAV_HEIGHT = 80;

  function updateActive() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - NAV_HEIGHT - 20;
      if (window.scrollY >= top) {
        current = '#' + section.getAttribute('id');
      }
    });

    navLinks.forEach(function (link) {
      link.style.color = link.getAttribute('href') === current
        ? 'var(--gold)'
        : '';
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
})();
