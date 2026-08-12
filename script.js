// Usman Electrican — shared behaviour
document.addEventListener('DOMContentLoaded', () => {

  /* Sticky nav shadow/blur */
  const nav = document.querySelector('.nav');
  const onScroll = () => {
    if (window.scrollY > 24) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
    backTop && backTop.classList.toggle('show', window.scrollY > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile nav toggle */
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  const overlay = document.querySelector('.nav-overlay');
  const closeMenu = () => { links.classList.remove('open'); overlay.classList.remove('open'); };
  if (toggle) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      overlay.classList.toggle('open');
    });
    overlay.addEventListener('click', closeMenu);
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* Animated counters */
  const counters = document.querySelectorAll('.num[data-count]');
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.querySelector('.suffix');
      const suffixText = suffix ? suffix.outerHTML : '';
      const decimals = el.dataset.count.includes('.') ? 1 : 0;
      const dur = 1600;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = (target * eased).toFixed(decimals);
        el.innerHTML = val + suffixText;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      countIO.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => countIO.observe(el));

  /* Gallery lightbox */
  const gModal = document.querySelector('.g-modal');
  if (gModal) {
    const gImg = gModal.querySelector('img');
    document.querySelectorAll('.g-item img').forEach(img => {
      img.addEventListener('click', () => {
        gImg.src = img.src.replace(/w=\d+/, 'w=1600');
        gImg.alt = img.alt;
        gModal.classList.add('open');
      });
    });
    gModal.addEventListener('click', (e) => {
      if (e.target === gModal || e.target.closest('.g-modal-close')) gModal.classList.remove('open');
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') gModal.classList.remove('open'); });
  }

  /* Contact form — client-side only */
  const form = document.querySelector('.contact-form');
  if (form) {
    const success = document.querySelector('.form-success');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      success.classList.add('show');
      form.reset();
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* Back to top */
  var backTop = document.querySelector('.back-top');
  if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Footer year */
  const yearEl = document.querySelector('.year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
