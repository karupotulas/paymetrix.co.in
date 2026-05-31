/* ============================================================
   PAYMETRIX Main JavaScript
   Description: Mobile nav, scroll animations, counter, smooth scroll
   No external dependencies — pure vanilla JS
   ============================================================ */

(function () {
  'use strict';

  // === MOBILE NAV TOGGLE ===
  function initMobileNav() {
    const toggle = document.querySelector('.pm-navbar__toggle');
    const mobileMenu = document.querySelector('.pm-navbar__mobile-menu');

    if (!toggle || !mobileMenu) return;

    toggle.addEventListener('click', function () {
      const isOpen = mobileMenu.classList.contains('pm-navbar__mobile-menu--open');

      if (isOpen) {
        mobileMenu.classList.remove('pm-navbar__mobile-menu--open');
        toggle.classList.remove('pm-navbar__toggle--open');
        toggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileMenu.classList.add('pm-navbar__mobile-menu--open');
        toggle.classList.add('pm-navbar__toggle--open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });

    // Close menu when a link is clicked
    const mobileLinks = mobileMenu.querySelectorAll('.pm-navbar__mobile-link');
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        mobileMenu.classList.remove('pm-navbar__mobile-menu--open');
        toggle.classList.remove('pm-navbar__toggle--open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // === NAVBAR SCROLL EFFECT ===
  function initNavbarScroll() {
    const navbar = document.querySelector('.pm-navbar');
    if (!navbar) return;

    var lastScroll = 0;

    window.addEventListener('scroll', function () {
      var currentScroll = window.pageYOffset;

      if (currentScroll > 50) {
        navbar.classList.add('pm-navbar--scrolled');
      } else {
        navbar.classList.remove('pm-navbar--scrolled');
      }

      lastScroll = currentScroll;
    }, { passive: true });
  }

  // === SCROLL ANIMATIONS (IntersectionObserver) ===
  function initScrollAnimations() {
    var animatedElements = document.querySelectorAll('.pm-animate');

    if (!animatedElements.length) return;

    if (!('IntersectionObserver' in window)) {
      // Fallback: show all elements immediately
      animatedElements.forEach(function (el) {
        el.classList.add('pm-animate-in');
      });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('pm-animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // === COUNTER ANIMATION ===
  function initCounters() {
    var counters = document.querySelectorAll('[data-counter]');

    if (!counters.length) return;

    function animateCounter(el) {
      var target = parseFloat(el.getAttribute('data-counter'));
      var suffix = el.getAttribute('data-counter-suffix') || '';
      var prefix = el.getAttribute('data-counter-prefix') || '';
      var duration = 2000; // ms
      var startTime = null;
      var startValue = 0;

      function easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
      }

      function update(timestamp) {
        if (!startTime) startTime = timestamp;
        var elapsed = timestamp - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var easedProgress = easeOutQuart(progress);
        var currentValue = startValue + (target - startValue) * easedProgress;

        // Format: show decimals only if target has them
        if (target % 1 !== 0) {
          el.textContent = prefix + currentValue.toFixed(2) + suffix;
        } else {
          el.textContent = prefix + Math.floor(currentValue).toLocaleString() + suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        }
      }

      requestAnimationFrame(update);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });

    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  // === SMOOTH SCROLL FOR ANCHOR LINKS ===
  function initSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]');

    links.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;

        var targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        e.preventDefault();

        var navbarHeight = 72;
        var targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      });
    });
  }

  // === INITIALIZE ALL ===
  function init() {
    initMobileNav();
    initNavbarScroll();
    initScrollAnimations();
    initCounters();
    initSmoothScroll();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
