/* ============================================
   Nucsen — Main JS
   Sticky header · Mobile nav · Smooth reveal
   ============================================ */

(function () {
  'use strict';

  // ----- Sticky Header Shadow -----
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ----- Mobile Menu Toggle -----
  const toggle = document.querySelector('[data-nav-toggle]');
  const menu = document.querySelector('[data-nav-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      const expanded = menu.classList.contains('open');
      toggle.setAttribute('aria-expanded', String(expanded));
    });
    // close on link click (mobile)
    menu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ----- Active Nav Highlight -----
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = (link.getAttribute('href') || '').toLowerCase();
    if (href === path) link.classList.add('active');
  });

  // ----- Reveal on Scroll (IntersectionObserver) -----
  const revealEls = document.querySelectorAll('.fade-up');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ----- Inquiry form: purely static (no backend) -----
  const form = document.querySelector('[data-inquiry-form]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Sending…';
      btn.disabled = true;
      // Simulate submission — replace with real endpoint later
      setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-outline');
        form.reset();
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.add('btn-primary');
          btn.classList.remove('btn-outline');
          btn.disabled = false;
        }, 2200);
      }, 900);
    });
  }

})();
