// ============================================================
//  TSUTSUMU - main.js
//  ・スクロールフェードイン
//  ・ヘッダースクロール追従
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- スクロール時フェードイン ----
  const fadeTargets = document.querySelectorAll(
    '.section-title, .section-desc, .about__text, .about__img, ' +
    '.service__item, .member__card, .benefit__item, .benefit__icons, ' +
    '.recruitment__item, .entry__text'
  );

  fadeTargets.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  fadeTargets.forEach(el => observer.observe(el));


  // ---- ヘッダー: スクロールでシャドウ追加 ----
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.style.boxShadow = '0 2px 16px rgba(0,0,0,0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  }, { passive: true });


  // ---- スムーズスクロール (ヘッダー高さ考慮) ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerH = document.querySelector('.site-header').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});
