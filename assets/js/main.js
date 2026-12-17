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

// 2. Desktop mega-menu — add body class overlay on hover, remove on leave
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    document.body.classList.add('is-mega-open');
  });
  // Mouse leaving the entire nav-item (including mega-menu child) → remove overlay
  item.addEventListener('mouseleave', (e) => {
    // If relatedTarget is still inside this nav-item (e.g., child mega-menu), don't remove
    if (item.contains(e.relatedTarget)) return;
    document.body.classList.remove('is-mega-open');
  });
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
   Products Sidebar — Hover Popover + Smooth Scroll + Scrollspy
   ============================================ */
(function () {
  var sidebar = document.querySelector('[data-prod-sidebar]');
  if (!sidebar) return;

  // 1. MOBILE: click-to-toggle open (popover always hidden by default on desktop via CSS)
  var isMobile = function () { return window.innerWidth <= 968; };
  sidebar.querySelectorAll('[data-popover]').forEach(function (item) {
    // Mobile click toggles open class
    var link = item.querySelector('.prod-sidebar-link');
    link.addEventListener('click', function (e) {
      if (!isMobile()) return;
      e.preventDefault();
      var wasOpen = item.classList.contains('open');
      // close all
      sidebar.querySelectorAll('[data-popover]').forEach(function (x) { x.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  // 2. DESKTOP: position popover so it doesn't overflow right edge
  function clampPopover(item) {
    var pop = item.querySelector('.prod-popover');
    if (!pop || isMobile()) return;
    var rect = pop.getBoundingClientRect();
    if (rect.right > window.innerWidth - 16) {
      pop.style.left = 'auto';
      pop.style.right = '100%';
      pop.style.transform = 'translateX(8px)';
      pop.style.borderLeft = 'none';
      pop.style.borderRight = '1px solid #e5e7eb';
      var arr = pop.querySelector('::before');
      // Can't style pseudo via JS — skip arrow reverse, visual acceptable
    } else {
      pop.style.left = '';
      pop.style.right = '';
      pop.style.transform = '';
      pop.style.borderLeft = '';
      pop.style.borderRight = '';
    }
  }
  sidebar.querySelectorAll('[data-popover]').forEach(function (item) {
    item.addEventListener('mouseenter', function () { clampPopover(item); });
  });

  // 3. Smooth scroll for all [data-scroll] links (both sidebar + popover-overview)
  document.querySelectorAll('[data-scroll]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('data-scroll');
      if (!targetId) return;
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        var y = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  // 4. Scrollspy — highlight active sidebar trigger based on visible article
  var articles = document.querySelectorAll('.prod-content article[id]');
  var triggers = sidebar.querySelectorAll('.prod-sidebar-link[data-scroll]');

  function setActiveScroll(id) {
    triggers.forEach(function (t) { t.style.borderLeftColor = ''; t.style.color = ''; });
    if (!id) return;
    var match = sidebar.querySelector('.prod-sidebar-link[data-scroll="' + id + '"]');
    if (match) {
      match.style.borderLeftColor = 'var(--brand-red)';
      match.style.color = 'var(--brand-red)';
    }
  }

  if (articles.length && triggers.length && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      var vis = entries.filter(function (e) { return e.isIntersecting; });
      if (!vis.length) return;
      vis.sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      setActiveScroll(vis[0].target.id);
    }, { threshold: [0.15, 0.4], rootMargin: '-80px 0px -50% 0px' });
    articles.forEach(function (a) { obs.observe(a); });
    if (window.location.hash) {
      setTimeout(function () { setActiveScroll(window.location.hash.substring(1)); }, 300);
    }
  }
})();

/* ============================================
   Product Detail Page — dynamic content from URL params
   ============================================ */
(function () {
  var params = new URLSearchParams(window.location.search);
  if (!params.get('m')) return;
  var label = params.get('label') || params.get('m');
  var img = params.get('img');
  var pdf = params.get('pdf');

  // Update title
  var h1 = document.querySelector('.product-detail h1, main h1');
  if (h1) h1.textContent = label;
  document.title = label + ' — Datasheet | Nucsen';

  // Update breadcrumb last item
  var bc = document.querySelector('.breadcrumb span:last-child, .breadcrumb a:last-child');
  if (bc) bc.textContent = label;

  // Replace hero image
  if (img) {
    var imgs = document.querySelectorAll('.product-detail img, main img.hero-img, .product-images img');
    imgs.forEach(function (imgEl) { imgEl.src = img; imgEl.alt = label; });
  }

  // Replace PDF buttons
  if (pdf) {
    document.querySelectorAll('a[href$="_en.pdf"], a.btn-outline[href]').forEach(function (btn) {
      if (btn.textContent.match(/[Dd]ownload/)) {
        btn.href = pdf;
      }
    });
  }
})();
