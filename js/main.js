// ============================================
// Mobile Menu Toggle
// ============================================

const initMobileMenu = () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.navbar-menu');

  if (!menuToggle || !menu) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', isOpen);

    // Previne scroll do body quando menu aberto
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Fecha menu ao clicar em link
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menu.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
};

// ============================================
// Typewriter Effect
// ============================================

const initTypewriter = () => {
  const typewriterElement = document.querySelector('.typewriter');
  if (!typewriterElement) return;

  const text = typewriterElement.textContent;
  typewriterElement.textContent = '';
  typewriterElement.classList.add('blinking');

  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      typewriterElement.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 50);
    } else {
      typewriterElement.classList.remove('blinking');
    }
  };

  // Start typing after a delay
  setTimeout(typeWriter, 1000);
};

// ============================================
// Carousel Functionality
// ============================================

const initCarousel = () => {
  const track = document.querySelector('.carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const indicators = document.querySelectorAll('.indicator');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle('active', i === index);
    });
  };

  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  };

  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
  };

  const goToSlide = (index) => {
    currentIndex = index;
    showSlide(currentIndex);
  };

  // Event listeners
  nextBtn.addEventListener('click', nextSlide);
  prevBtn.addEventListener('click', prevSlide);

  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => goToSlide(index));
  });

  // Auto-play (optional)
  setInterval(nextSlide, 5000);
};

// ============================================
// Carousel Scroll Animation
// ============================================

const initCarouselScrollAnimation = () => {
  const carouselContainer = document.querySelector('.carousel-container');
  if (!carouselContainer) return;

  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -80px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        // Remove a classe para reanimarquando voltar
        entry.target.classList.remove('is-visible');
      }
    });
  }, observerOptions);

  observer.observe(carouselContainer);
};

// ============================================
// Menu Filters
// ============================================

const initMenuFilters = () => {
  const filterButtons = document.querySelectorAll('.filter-pill');
  const menuCards = document.querySelectorAll('.menu-card');

  if (filterButtons.length === 0 || menuCards.length === 0) return;

  const filterCards = (filter) => {
    menuCards.forEach((card) => {
      const category = card.dataset.category;
      if (filter === 'todos' || category === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  };

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');
      // Filter cards
      const filter = button.dataset.filter;
      filterCards(filter);
    });
  });
};

// ============================================
// Menu Reveal on Scroll
// ============================================
const initMenuReveal = () => {
  const menuSection = document.querySelector('.menu');
  if (!menuSection) return;

  const menuCards = menuSection.querySelectorAll('.menu-card');
  let isInView = false;

  menuCards.forEach((card, index) => {
    card.style.setProperty('--menu-stagger-index', index);
  });

  const revealSection = () => {
    if (isInView) return;
    isInView = true;

    // Reinicia a animacao para tocar novamente ao reentrar na viewport.
    menuSection.classList.remove('is-visible');
    void menuSection.offsetWidth;
    menuSection.classList.add('is-visible');
  };

  const resetSection = () => {
    if (!isInView) return;
    isInView = false;
    menuSection.classList.remove('is-visible');
  };

  const isSectionInView = () => {
    const rect = menuSection.getBoundingClientRect();
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= viewHeight * 0.82 && rect.bottom >= viewHeight * 0.22;
  };

  const checkSectionOnScroll = () => {
    if (isSectionInView()) {
      revealSection();
    } else {
      resetSection();
    }
  };

  // Estado inicial: oculto ate entrar na viewport.
  menuSection.classList.add('menu-prep');
  menuSection.classList.remove('is-visible');

  if (!('IntersectionObserver' in window)) {
    window.addEventListener('scroll', checkSectionOnScroll, { passive: true });
    window.addEventListener('resize', checkSectionOnScroll);
    checkSectionOnScroll();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealSection();
      } else {
        resetSection();
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -12% 0px' });

  observer.observe(menuSection);

  // Fallback complementar para casos de zoom/render onde observer atrasa.
  window.addEventListener('scroll', checkSectionOnScroll, { passive: true });
  window.addEventListener('resize', checkSectionOnScroll);
  checkSectionOnScroll();
};

// ============================================
// Inicialização — DOMContentLoaded
// ============================================


// ============================================
// Promotion Animations
// ============================================
const initPromotionAnimations = () => {
  const promotionContainer = document.querySelector('.promotion-container[data-animate]');
  if (!promotionContainer) return;

  const content = promotionContainer.querySelector('.promotion-content');
  const image = promotionContainer.querySelector('.promotion-image');
  const imageElement = image ? image.querySelector('img') : null;
  const btn = promotionContainer.querySelector('.btn-secondary[data-animate]');
  const title = promotionContainer.querySelector('.promotion-title[data-typewriter]');
  const desc = promotionContainer.querySelector('.promotion-description[data-typewriter-desc]');
  const price = promotionContainer.querySelector('.promotion-price[data-count]');
  const discount = promotionContainer.querySelector('.promotion-discount[data-count]');

  let isInView = false;
  let timers = [];
  let animFrames = [];
  let initialState = true;

  // Armazena texto original se não estiver armazenado
  if (title && !title.dataset.typeText) title.dataset.typeText = title.textContent;
  if (desc && !desc.dataset.typeText) desc.dataset.typeText = desc.textContent;

  const clearAllTimers = () => {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
    animFrames.forEach((id) => cancelAnimationFrame(id));
    animFrames = [];
  };

  const resetPromotionAnimation = () => {
    clearAllTimers();

    promotionContainer.classList.remove('is-visible', 'slide-in');
    promotionContainer.classList.add('promotion-prep');

    if (content) {
      content.classList.remove('slide-in');
      content.classList.add('promotion-content-prep');
    }

    if (image) {
      image.classList.remove('slide-in');
      image.classList.add('promotion-image-prep');
    }

    if (imageElement) {
      imageElement.classList.remove('image-pop-in');
    }

    if (btn) {
      btn.classList.remove('bounce-in');
      btn.classList.add('promotion-btn-prep');
    }

    // Restaura texto original
    if (title && title.dataset.typeText) {
      title.textContent = title.dataset.typeText;
    }
    if (desc && desc.dataset.typeText) {
      desc.textContent = desc.dataset.typeText;
    }

    // Restaura valores de preço
    if (price && price.dataset.count) {
      const priceValue = parseInt(price.dataset.count, 10);
      price.textContent = 'R$ ' + (priceValue / 100).toFixed(2).replace('.', ',');
    }
    if (discount && discount.dataset.count) {
      const discountValue = parseInt(discount.dataset.count, 10);
      discount.textContent = 'Antes R$ ' + (discountValue / 100).toFixed(2).replace('.', ',');
    }
  };

  const runPromotionAnimation = () => {
    clearAllTimers();
    void promotionContainer.offsetWidth;

    promotionContainer.classList.remove('promotion-prep');
    promotionContainer.classList.add('is-visible');

    if (content) {
      content.classList.remove('promotion-content-prep');
      content.classList.add('slide-in');
    }

    if (image) {
      image.classList.remove('promotion-image-prep');
      image.classList.add('slide-in');
    }

    if (imageElement) {
      void imageElement.offsetWidth;
      imageElement.classList.add('image-pop-in');
    }

    if (btn) {
      btn.classList.remove('promotion-btn-prep');
      btn.classList.add('bounce-in');
    }

    // Typewriter para título
    if (title && title.dataset.typeText) {
      const titleText = title.dataset.typeText;
      title.textContent = '';
      let i = 0;
      const typeTitle = () => {
        if (i < titleText.length) {
          title.textContent += titleText.charAt(i);
          i++;
          const id = setTimeout(typeTitle, 50);
          timers.push(id);
        }
      };
      typeTitle();
    }

    // Typewriter para descrição com delay
    if (desc && desc.dataset.typeText) {
      const descText = desc.dataset.typeText;
      const descDelay = setTimeout(() => {
        desc.textContent = '';
        let j = 0;
        const typeDesc = () => {
          if (j < descText.length) {
            desc.textContent += descText.charAt(j);
            j++;
            const id = setTimeout(typeDesc, 25);
            timers.push(id);
          }
        };
        typeDesc();
      }, 200);
      timers.push(descDelay);
    }

    // Contagem de preço
    if (price && price.dataset.count) {
      const priceValue = parseInt(price.dataset.count, 10);
      let startTime = null;
      const animatePrice = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / 1200, 1);
        const value = progress * priceValue;
        price.textContent = 'R$ ' + (value / 100).toFixed(2).replace('.', ',');
        if (progress < 1) {
          const id = requestAnimationFrame(animatePrice);
          animFrames.push(id);
        }
      };
      const id = requestAnimationFrame(animatePrice);
      animFrames.push(id);
    }

    // Contagem de desconto
    if (discount && discount.dataset.count) {
      const discountValue = parseInt(discount.dataset.count, 10);
      let startTime = null;
      const animateDiscount = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / 1200, 1);
        const value = progress * discountValue;
        discount.textContent = 'Antes R$ ' + (value / 100).toFixed(2).replace('.', ',');
        if (progress < 1) {
          const id = requestAnimationFrame(animateDiscount);
          animFrames.push(id);
        }
      };
      const id = requestAnimationFrame(animateDiscount);
      animFrames.push(id);
    }
  };

  // Estado inicial
  resetPromotionAnimation();

  // IntersectionObserver apenas
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!isInView) {
            isInView = true;
            runPromotionAnimation();
          }
        } else {
          if (isInView) {
            isInView = false;
            resetPromotionAnimation();
          }
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });

    observer.observe(promotionContainer);
  }
};

// ============================================
// Ingredients Reveal on Scroll
// ============================================
const initIngredientsReveal = () => {
  const ingredientsSection = document.querySelector('.ingredients[data-animate="ingredients-reveal"]');
  if (!ingredientsSection) return;

  const cards = ingredientsSection.querySelectorAll('.ingredient-item');
  let isInView = false;

  cards.forEach((card, index) => {
    card.style.setProperty('--stagger-index', index);
  });

  const revealSection = () => {
    if (isInView) return;
    isInView = true;

    // Reinicia a animacao para sempre tocar ao entrar novamente na viewport.
    ingredientsSection.classList.remove('is-visible');
    void ingredientsSection.offsetWidth;
    ingredientsSection.classList.add('is-visible');
  };

  const resetSection = () => {
    if (!isInView) return;
    isInView = false;
    ingredientsSection.classList.remove('is-visible');
  };

  const isSectionInView = () => {
    const rect = ingredientsSection.getBoundingClientRect();
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= viewHeight * 0.85 && rect.bottom >= viewHeight * 0.2;
  };

  const checkSectionOnScroll = () => {
    if (isSectionInView()) {
      revealSection();
    } else {
      resetSection();
    }
  };

  // Estado inicial: oculto ate entrar na viewport.
  ingredientsSection.classList.remove('is-visible');

  if (!('IntersectionObserver' in window)) {
    window.addEventListener('scroll', checkSectionOnScroll, { passive: true });
    window.addEventListener('resize', checkSectionOnScroll);
    checkSectionOnScroll();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealSection();
      } else {
        resetSection();
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -12% 0px' });

  observer.observe(ingredientsSection);

  // Fallback complementar para cenarios de browser/zoom onde observer demora a atualizar.
  window.addEventListener('scroll', checkSectionOnScroll, { passive: true });
  window.addEventListener('resize', checkSectionOnScroll);
  checkSectionOnScroll();
};

// ============================================
// Hmmm Reveal on Scroll
// ============================================
const initHmmmReveal = () => {
  const hmmmSection = document.querySelector('.hmmm');
  if (!hmmmSection) return;

  const description = hmmmSection.querySelector('.hmmm-description.typewriter');
  let isInView = false;
  let typingTimer = null;

  const stopTyping = () => {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
  };

  const resetTypewriter = () => {
    if (!description) return;
    stopTyping();

    if (!description.dataset.typeText) {
      description.dataset.typeText = description.textContent.trim();
    }

    description.textContent = '';
    description.classList.remove('blinking');
  };

  const runTypewriter = () => {
    if (!description) return;
    const text = description.dataset.typeText || description.textContent.trim();

    stopTyping();
    description.textContent = '';
    description.classList.add('blinking');

    let index = 0;
    const typeNext = () => {
      if (index < text.length) {
        description.textContent += text.charAt(index);
        index += 1;
        typingTimer = setTimeout(typeNext, 45);
        return;
      }

      description.classList.remove('blinking');
      typingTimer = null;
    };

    typingTimer = setTimeout(typeNext, 260);
  };

  const revealSection = () => {
    if (isInView) return;
    isInView = true;

    hmmmSection.classList.remove('is-visible');
    void hmmmSection.offsetWidth;
    hmmmSection.classList.add('is-visible');
    runTypewriter();
  };

  const resetSection = () => {
    if (!isInView) return;
    isInView = false;
    hmmmSection.classList.remove('is-visible');
    resetTypewriter();
  };

  const isSectionInView = () => {
    const rect = hmmmSection.getBoundingClientRect();
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= viewHeight * 0.82 && rect.bottom >= viewHeight * 0.22;
  };

  const checkSectionOnScroll = () => {
    if (isSectionInView()) {
      revealSection();
    } else {
      resetSection();
    }
  };

  hmmmSection.classList.remove('is-visible');
  resetTypewriter();

  if (!('IntersectionObserver' in window)) {
    window.addEventListener('scroll', checkSectionOnScroll, { passive: true });
    window.addEventListener('resize', checkSectionOnScroll);
    checkSectionOnScroll();
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealSection();
      } else {
        resetSection();
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

  observer.observe(hmmmSection);

  window.addEventListener('scroll', checkSectionOnScroll, { passive: true });
  window.addEventListener('resize', checkSectionOnScroll);
  checkSectionOnScroll();
};

// ============================================
// App Info Reveal + Floating + Typewriter
// ============================================
const initAppInfoAnimations = () => {
  const appSection = document.querySelector('.app-info');
  if (!appSection) return;

  const heading = appSection.querySelector('.app-info-content h2');
  const paragraph = appSection.querySelector('.app-info-content p');
  const typeElements = [heading, paragraph].filter(Boolean);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let isInView = false;
  let timers = [];

  const clearTimers = () => {
    timers.forEach((timerId) => clearTimeout(timerId));
    timers = [];
  };

  const setFullText = () => {
    typeElements.forEach((element) => {
      if (!element.dataset.fullText) {
        element.dataset.fullText = element.textContent.trim();
      }
      element.textContent = element.dataset.fullText;
      element.classList.remove('is-typing');
    });
  };

  const resetTypewriter = () => {
    clearTimers();

    typeElements.forEach((element) => {
      if (!element.dataset.fullText) {
        element.dataset.fullText = element.textContent.trim();
      }

      element.dataset.appType = 'true';
      element.textContent = '';
      element.classList.remove('is-typing');
    });
  };

  const typeText = (element, text, speed, delay = 0) => {
    let index = 0;

    const startId = setTimeout(() => {
      if (!isInView) return;

      element.classList.add('is-typing');

      const typeNext = () => {
        if (!isInView) {
          element.classList.remove('is-typing');
          return;
        }

        if (index < text.length) {
          element.textContent += text.charAt(index);
          index += 1;
          const nextId = setTimeout(typeNext, speed);
          timers.push(nextId);
          return;
        }

        element.classList.remove('is-typing');
      };

      typeNext();
    }, delay);

    timers.push(startId);
  };

  const runTypewriter = () => {
    if (prefersReducedMotion) {
      setFullText();
      return;
    }

    resetTypewriter();

    if (heading && heading.dataset.fullText) {
      typeText(heading, heading.dataset.fullText, 44, 120);
    }

    if (paragraph && paragraph.dataset.fullText) {
      const headingLength = heading?.dataset.fullText?.length || 0;
      const paragraphDelay = 220 + (headingLength * 28);
      typeText(paragraph, paragraph.dataset.fullText, 20, paragraphDelay);
    }
  };

  const revealSection = () => {
    if (isInView) return;
    isInView = true;

    appSection.classList.remove('is-visible');
    void appSection.offsetWidth;
    appSection.classList.add('is-visible');

    runTypewriter();
  };

  const resetSection = () => {
    if (!isInView) return;
    isInView = false;

    appSection.classList.remove('is-visible');

    if (prefersReducedMotion) {
      setFullText();
      return;
    }

    resetTypewriter();
  };

  const isSectionInView = () => {
    const rect = appSection.getBoundingClientRect();
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= viewHeight * 0.82 && rect.bottom >= viewHeight * 0.22;
  };

  const checkSectionOnScroll = () => {
    if (isSectionInView()) {
      revealSection();
    } else {
      resetSection();
    }
  };

  appSection.classList.add('app-info-prep');
  appSection.classList.remove('is-visible');

  if (prefersReducedMotion) {
    setFullText();
  } else {
    resetTypewriter();
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealSection();
        } else {
          resetSection();
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -10% 0px' });

    observer.observe(appSection);
  }

  window.addEventListener('scroll', checkSectionOnScroll, { passive: true });
  window.addEventListener('resize', checkSectionOnScroll);
  checkSectionOnScroll();
};

// ============================================
// Footer Reveal on Scroll
// ============================================
const initFooterReveal = () => {
  const footer = document.querySelector('.footer');
  if (!footer) return;

  let isInView = false;

  const revealFooter = () => {
    if (isInView) return;
    isInView = true;

    footer.classList.remove('is-visible');
    void footer.offsetWidth;
    footer.classList.add('is-visible');
  };

  const resetFooter = () => {
    if (!isInView) return;
    isInView = false;
    footer.classList.remove('is-visible');
  };

  const isFooterInView = () => {
    const rect = footer.getBoundingClientRect();
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= viewHeight * 0.9 && rect.bottom >= viewHeight * 0.15;
  };

  const checkFooterOnScroll = () => {
    if (isFooterInView()) {
      revealFooter();
    } else {
      resetFooter();
    }
  };

  footer.classList.add('is-prep');
  footer.classList.remove('is-visible');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealFooter();
        } else {
          resetFooter();
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    observer.observe(footer);
  }

  window.addEventListener('scroll', checkFooterOnScroll, { passive: true });
  window.addEventListener('resize', checkFooterOnScroll);
  checkFooterOnScroll();
};

// Typewriter effect
function typewriter(element, text, speed) {
  element.textContent = '';
  let i = 0;
  const type = () => {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  };
  type();
}

// Count up animation
function animateCount(element, start, end, duration, prefix = '') {
  let startTime = null;
  const decimals = 2;
  const animate = (timestamp) => {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const value = start + (end - start) * progress;
    element.textContent = prefix + (value / 100).toFixed(decimals).replace('.', ',');
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  };
  requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initCarousel();
  initCarouselScrollAnimation();
  initMenuFilters();
  initMenuReveal();

  // Protege a inicializacao caso essas funcoes nao existam neste arquivo.
  if (typeof initScrollMenuShrink === 'function') {
    initScrollMenuShrink();
  }

  if (typeof initHeroReveal === 'function') {
    initHeroReveal();
  }

  initPromotionAnimations();
  initIngredientsReveal();
  initHmmmReveal();
  initAppInfoAnimations();
  initFooterReveal();
});