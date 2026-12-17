/* =============== Nucsen — JS =============== */

// 1. Mobile nav
document.addEventListener('click', e => {
  const toggle = e.target.closest('[data-nav-toggle]');
  if (toggle) {
    const menu = document.querySelector('[data-nav-menu]');
    menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', menu.classList.contains('open'));
  }
});

// 2. Desktop mega-menu — add body class overlay on hover
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    document.body.classList.add('is-mega-open');
  });
});
document.addEventListener('click', e => {
  if (!e.target.closest('.nav-item')) {
    document.body.classList.remove('is-mega-open');
  }
});

// 3. Scroll reveal (fade-up)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// 4. Inquiry form — simulated submit
const form = document.querySelector('[data-inquiry-form]');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      form.innerHTML = `
        <div class="text-center py-8 border border-brand-line rounded-sm bg-brand-soft">
          <div class="text-3xl mb-3">✅</div>
          <h3 class="font-bold text-brand-dark mb-2">Thank You, ${data.name || data.company || 'Friend'}!</h3>
          <p class="text-brand-mid text-sm mb-4">Your inquiry has been received. Our team will reply to <strong>${data.email}</strong> within 24 hours.</p>
          <p class="text-xs text-brand-muted">This is a demo form — no data was actually sent.</p>
        </div>`;
    }, 900);
  });
}

// 5. Hero carousel (simple auto-advance)
const slides = document.querySelectorAll('.hero-slide');
const prevBtn = document.querySelector('.carousel-prev');
const nextBtn = document.querySelector('.carousel-next');
if (slides.length > 1) {
  let idx = 0;
  const show = n => {
    slides.forEach(s => { s.style.position = 'absolute'; s.style.opacity = '0'; });
    slides[n].style.position = 'relative'; slides[n].style.opacity = '1'; idx = n;
  };
  show(0);
  nextBtn?.addEventListener('click', () => show((idx + 1) % slides.length));
  prevBtn?.addEventListener('click', () => show((idx - 1 + slides.length) % slides.length));
  setInterval(() => show((idx + 1) % slides.length), 6000);
}
/* ============================================
   Products Sidebar — Collapse + Scrollspy + Smooth Scroll
   ============================================ */
(function () {
  var sidebar = document.querySelector('[data-prod-sidebar]');
  if (!sidebar) return;

  // 1. Collapse / Expand groups
  sidebar.querySelectorAll('[data-group-toggle]').forEach(function (hdr) {
    hdr.addEventListener('click', function () {
      var group = hdr.closest('[data-group]');
      group.classList.toggle('collapsed');
    });
  });

  // 2. Smooth scroll + highlight on click
  sidebar.querySelectorAll('[data-scroll]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('data-scroll');
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        var y = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // 3. Scrollspy — highlight sidebar item matching visible section
  var articles = document.querySelectorAll('.prod-content article[id]');
  var allLinks = sidebar.querySelectorAll('[data-scroll]');
  var subItems = sidebar.querySelectorAll('.prod-sub-item');

  function setActive(id) {
    // Clear all
    allLinks.forEach(function (l) { l.classList.remove('active'); });
    subItems.forEach(function (l) { l.classList.remove('active'); });
    if (!id) return;

    // Highlight matching group link
    var match = sidebar.querySelector('[data-scroll="' + id + '"]');
    if (match) {
      match.classList.add('active');
      // Auto-expand its group
      var group = match.closest('[data-group]');
      if (group) group.classList.remove('collapsed');
      // Scroll sidebar to visible
      var sbRect = sidebar.getBoundingClientRect();
      var lRect = match.getBoundingClientRect();
      if (lRect.top < sbRect.top + 20 || lRect.bottom > sbRect.bottom - 20) {
        sidebar.scrollTop += lRect.top - sbRect.top - sidebar.clientHeight / 3;
      }
    }
  }

  // IntersectionObserver for scrollspy
  var observer = new IntersectionObserver(function (entries) {
    // Pick the one with most visible ratio
    var visible = entries.filter(function (e) { return e.isIntersecting; });
    if (visible.length === 0) return;
    visible.sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
    setActive(visible[0].target.id);
  }, { threshold: [0.2, 0.5], rootMargin: '-80px 0px -40% 0px' });

  articles.forEach(function (a) { observer.observe(a); });

  // Initial highlight on hash load
  if (window.location.hash) {
    var h = window.location.hash.substring(1);
    setTimeout(function () { setActive(h); }, 400);
  }
})();
