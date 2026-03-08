// ============================================
// Scroll Menu Shrink Animation
// ============================================

const initScrollMenuShrink = () => {
  const header = document.querySelector('.header');

  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) { // Pequeno threshold para evitar flickering
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
};
// ============================================
// Hero Reveal Animation on Scroll
// ============================================
const initHeroReveal = () => {
  const heroContainer = document.querySelector('.hero-container');
  if (!heroContainer) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        heroContainer.classList.add('is-visible');
      } else {
        heroContainer.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
  observer.observe(heroContainer);
};