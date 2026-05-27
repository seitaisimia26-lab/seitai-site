/* ===========================
   整体シーミア - メインJS
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===========================
  // ハンバーガーメニュー
  // ===========================
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.nav--mobile');
  const overlay   = document.querySelector('.nav-overlay');
  const closeBtn  = document.querySelector('.nav__close');

  function openNav() {
    hamburger.classList.add('is-open');
    mobileNav.classList.add('is-open');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeNav() {
    hamburger.classList.remove('is-open');
    mobileNav.classList.remove('is-open');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  }

  if (hamburger) hamburger.addEventListener('click', openNav);
  if (closeBtn)  closeBtn.addEventListener('click', closeNav);
  if (overlay)   overlay.addEventListener('click', closeNav);

  // Escキーで閉じる
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });

  // ===========================
  // アクティブなナビアイテム
  // ===========================
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__item a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentFile || (currentFile === '' && href === 'index.html')) {
      link.classList.add('is-active');
    }
  });

  // ===========================
  // スクロールアニメーション
  // ===========================
  const animateEls = document.querySelectorAll('.animate-on-scroll');
  if (animateEls.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    animateEls.forEach(el => observer.observe(el));
  }

  // ===========================
  // ヒーロースライドショー
  // ===========================
  const slides = document.querySelectorAll('.hero__slide');
  const dots   = document.querySelectorAll('.hero__dot');
  if (slides.length > 0) {
    let current = 0;

    function goTo(index) {
      slides[current].classList.remove('hero__slide--active');
      dots[current].classList.remove('hero__dot--active');
      current = index;
      slides[current].classList.add('hero__slide--active');
      dots[current].classList.add('hero__dot--active');
    }

    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    setInterval(() => goTo((current + 1) % slides.length), 4000);
  }

  // ===========================
  // ヘッダースクロール挙動
  // ===========================
  const header = document.querySelector('.header');
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const current = window.scrollY;
      if (current > 80) {
        header.style.boxShadow = '0 2px 16px rgba(0,0,0,0.10)';
      } else {
        header.style.boxShadow = 'none';
      }
      lastScroll = current;
    }, { passive: true });
  }

});
