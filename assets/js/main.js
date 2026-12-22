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
// 6. Industry news carousel — static cards, automatic horizontal rotation
(function () {
  var root = document.querySelector('[data-news-carousel]');
  if (!root) return;

  var viewport = root.querySelector('[data-news-viewport]');
  var track = root.querySelector('.news-track');
  var items = Array.prototype.slice.call(root.querySelectorAll('.news-slide'));
  var prev = root.querySelector('[data-news-prev]');
  var next = root.querySelector('[data-news-next]');
  var status = root.querySelector('[data-news-status]');
  if (!viewport || !track || items.length < 2) return;

  var index = 0;
  var timer = null;
  var scrollFrame = null;
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function metrics() {
    var gap = parseFloat(window.getComputedStyle(track).gap) || 0;
    var step = items[0].getBoundingClientRect().width + gap;
    var visible = Math.max(1, Math.floor((viewport.clientWidth + gap) / step));
    return { step: step, last: Math.max(0, items.length - visible) };
  }

  function updateStatus() {
    if (status) status.textContent = String(index + 1).padStart(2, '0') + ' / ' + items.length;
  }

  function goTo(nextIndex, animate) {
    var m = metrics();
    index = Math.max(0, Math.min(nextIndex, m.last));
    viewport.scrollTo({
      left: index * m.step,
      behavior: animate && !motionQuery.matches ? 'smooth' : 'auto'
    });
    updateStatus();
  }

  function showNext() {
    var m = metrics();
    goTo(index >= m.last ? 0 : index + 1, true);
  }

  function showPrevious() {
    var m = metrics();
    goTo(index <= 0 ? m.last : index - 1, true);
  }

  function stopAuto() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  function startAuto() {
    stopAuto();
    if (!motionQuery.matches && !document.hidden) {
      timer = window.setInterval(showNext, 4500);
    }
  }

  if (prev) prev.addEventListener('click', function () { showPrevious(); startAuto(); });
  if (next) next.addEventListener('click', function () { showNext(); startAuto(); });

  root.addEventListener('mouseenter', stopAuto);
  root.addEventListener('mouseleave', startAuto);
  root.addEventListener('focusin', stopAuto);
  root.addEventListener('focusout', function (e) {
    if (!root.contains(e.relatedTarget)) startAuto();
  });
  viewport.addEventListener('touchstart', stopAuto, { passive: true });
  viewport.addEventListener('touchend', startAuto, { passive: true });

  viewport.addEventListener('scroll', function () {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(function () {
      var m = metrics();
      index = Math.max(0, Math.min(Math.round(viewport.scrollLeft / m.step), m.last));
      updateStatus();
      scrollFrame = null;
    });
  });

  window.addEventListener('resize', function () { goTo(index, false); });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAuto(); else startAuto();
  });
  if (motionQuery.addEventListener) motionQuery.addEventListener('change', startAuto);
  else motionQuery.addListener(startAuto);

  goTo(0, false);
  startAuto();
})();

/* ============================================
   Products Sidebar — Click-to-Expand Tree Menu
   ============================================ */
(function () {
  var sidebar = document.querySelector('[data-prod-sidebar]');
  if (!sidebar) return;

  var popoverItems = sidebar.querySelectorAll('[data-popover]');

  // Each item: click the link → toggle .open class → panel expands/contracts
  popoverItems.forEach(function (item) {
    var link = item.querySelector('.prod-sidebar-link');
    if (!link) return;

    link.addEventListener('click', function (e) {
      e.preventDefault();
      var isOpen = item.classList.contains('open');
      // Close all siblings (accordion)
      popoverItems.forEach(function (x) { x.classList.remove('open'); });
      // Toggle this one
      if (!isOpen) item.classList.add('open');
    });
  });

  // Smooth scroll for [data-scroll] links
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

  // Scrollspy: highlight active sidebar trigger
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
  var model = params.get('m');
  var label = decodeURIComponent(params.get('label') || model);
  var img = decodeURIComponent(params.get('img') || '');
  var pdf = decodeURIComponent(params.get('pdf') || '');

  // Update h1 — use id if present, else fallback
  var h1 = document.getElementById('pdTitle') || document.querySelector('main h1');
  if (h1) h1.textContent = label;
  document.title = label + ' | Nucsen';

  // Update breadcrumb
  var bc = document.getElementById('pdBreadcrumb');
  if (bc) bc.textContent = model;

  // Replace hero image
  if (img) {
    var mainImg = document.getElementById('pdMainImg');
    if (mainImg) { mainImg.src = img; mainImg.alt = label; }
    // Also update the 4 thumbnail images
    document.querySelectorAll('.product-images img, .grid-cols-4 img, .border.rounded-sm img').forEach(function (el) {
      el.src = img; el.alt = label;
    });
  }

  // Replace PDF button
  if (pdf) {
    var pb = document.getElementById('pdPdfBtn');
    if (pb) { pb.href = pdf; }
    else {
      document.querySelectorAll('a.btn-outline').forEach(function (btn) {
        if (btn.textContent.match(/[Dd]ownload/) || btn.href.match(/\.pdf$/)) btn.href = pdf;
      });
    }
  }
})();

/* ============ Footer runtime loader ============
   全站 footer 统一从 footer-partial.html 加载。
   以后只需改 assets/js/footer-partial.html 这一个文件，
   所有页面下次加载自动同步。
   JS 关闭或 fetch 失败时，保留 HTML 里写死的 footer 作为 fallback。 */
(function () {
  var self = document.currentScript;
  var base = 'assets/js/';
  if (self && self.src) { base = self.src.replace(/main\.js(\?.*)?$/, ''); }
  var url = base + 'footer-partial.html';
  fetch(url)
    .then(function (r) { return r.ok ? r.text() : ''; })
    .then(function (html) {
      if (!html) return;
      if (window.location.pathname.indexOf('/solutions/') !== -1) {
        html = html.replace(/(href|src)="(?!https?:|#|\/|mailto:|tel:|\.\.\/)([^"]*)"/g, '$1="../$2"');
      }
      var existing = document.querySelector('footer.site-footer');
      if (existing) { existing.outerHTML = html; }
    })
    .catch(function () { /* silent fallback */ });
})();

/* ============ Language Switcher (Google Translate) ============
   1. Inject Google Translate widget DIV
   2. Click on dropdown item → translate page
   3. Remember choice in localStorage → auto-restore on next visit
   4. Hide Google's default toolbar (we use our own dropdown) */
(function () {
  // Inject the hidden Google Translate container
  var placeholder = document.createElement('div');
  placeholder.id = 'google_translate_element';
  placeholder.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;';
  document.body.appendChild(placeholder);

  // Load Google Translate script (only once)
  var existingScript = document.querySelector('script[src*="translate.google.com/translate_a/element.js"]');
  if (!existingScript) {
    var gtScript = document.createElement('script');
    gtScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    gtScript.async = true;
    document.head.appendChild(gtScript);
  }

  // Callback Google will call when widget is ready
  window.googleTranslateElementInit = function () {
    if (!window.google || !window.google.translate) return;
    new window.google.translate.TranslateElement(
      { pageLanguage: 'en', autoDisplay: false },
      'google_translate_element'
    );

    // Auto-restore saved language
    var saved = localStorage.getItem('nucsen_lang');
    if (saved && saved !== 'en') {
      applyLanguage(saved);
    }
  };

  // Actual language switching
  function applyLanguage(langCode) {
    if (!window.google || !window.google.translate) {
      // Not ready yet — queue and retry
      setTimeout(function () { applyLanguage(langCode); }, 300);
      return;
    }
    var combo = document.querySelector('#google_translate_element select');
    if (combo) {
      combo.value = langCode;
      // Fire change event to trigger translation
      var evt = new Event('change', { bubbles: true });
      combo.dispatchEvent(evt);
      combo.dispatchEvent(new Event('input', { bubbles: true }));
    }
    // Update visible label in the button
    var label = document.getElementById('currentLang');
    var fullNames = {
      'en': 'English', 'zh-CN': '简体中文', 'th': 'ไทย', 'id': 'Bahasa Indonesia',
      'ms': 'Bahasa Melayu', 'vi': 'Tiếng Việt', 'es': 'Español', 'pt': 'Português',
      'de': 'Deutsch', 'fr': 'Français', 'hi': 'हिन्दी'
    };
    if (label) label.textContent = fullNames[langCode] || langCode;
    localStorage.setItem('nucsen_lang', langCode);
  }

  // Bind click to every dropdown item
  document.addEventListener('click', function (e) {
    var item = e.target.closest('a[data-lang]');
    if (!item) return;
    e.preventDefault();
    var langCode = item.getAttribute('data-lang');
    if (langCode === 'en') {
      // English = reset to original (Google stores original as 'en')
      applyLanguage('en');
    } else {
      applyLanguage(langCode);
    }
  });

  // Hide Google's top bar — it has a fixed position that looks ugly
  var hideGoogleBar = function () {
    var style = document.createElement('style');
    style.textContent = '.goog-te-banner-frame{display:none!important} body{top:0!important} #goog-gt-tt{display:none!important}';
    document.head.appendChild(style);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideGoogleBar);
  } else {
    hideGoogleBar();
  }
})();


/* ============ CARD HOVER SOUND (WebAudio, no audio files) ============
   Short synth blip on hovering a homepage product-category card.
   Pitch rises per card (pentatonic-ish scale). Browsers require one
   user gesture before audio can start; before that, hover stays silent. */
(function () {
  var ctx = null;
  var unlocked = false;
  var muted = false; /* no toggle UI anymore; kept for the blip guard below */
  var NOTES = [523.25, 587.33, 659.25, 783.99, 880.00, 987.77, 1046.5, 1174.7, 1318.5, 1568.0, 1760.0, 2093.0];

  function ensureCtx() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; return; }
    }
    if (ctx && ctx.state === 'suspended') { ctx.resume().catch(function () {}); }
  }
  document.addEventListener('pointerdown', function () { ensureCtx(); unlocked = true; }, { passive: true });
  document.addEventListener('keydown', function () { ensureCtx(); unlocked = true; }, { passive: true });

  function blip(i) {
    if (muted || !ctx || !unlocked || ctx.state !== 'running') return;
    try {
      var t = ctx.currentTime;
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(NOTES[i % NOTES.length], t);
      o.frequency.exponentialRampToValueAtTime(NOTES[i % NOTES.length] * 1.6, t + 0.09);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.10, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g); g.connect(ctx.destination);
      o.start(t); o.stop(t + 0.24);
    } catch (e) {}
  }

  var cards = document.querySelectorAll('.prod-cat-card');
  cards.forEach(function (card, i) {
    card.addEventListener('mouseenter', function () { ensureCtx(); blip(i); });
  });
})();