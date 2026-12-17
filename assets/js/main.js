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