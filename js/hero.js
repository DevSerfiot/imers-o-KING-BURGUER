// ============================================
// Hero Promo Animation — Slide In
// ============================================

const initHeroPromoAnimation = () => {
  const heroPromo = document.querySelector('.hero-promo');
  if (!heroPromo) return;

  const content = heroPromo.querySelector('.hero-promo-content');
  const image = heroPromo.querySelector('.hero-promo-image');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        content.classList.add('slide-in');
        image.classList.add('slide-in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(heroPromo);
};

document.addEventListener('DOMContentLoaded', initHeroPromoAnimation);