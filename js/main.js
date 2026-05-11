// /js/main.js

document.addEventListener('DOMContentLoaded', () => {

  // 1. Scroll Reveal (Intersection Observer)
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const revealOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // 2. Sticky Header
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    });
  }

  // 3. Lightbox functionality
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTriggers = document.querySelectorAll('[data-lightbox]');
  const lightboxClose = document.getElementById('lightbox-close');

  if (lightbox && lightboxImg) {
    lightboxTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const src = trigger.getAttribute('href') || trigger.dataset.src;
        if (src) {
          lightboxImg.src = src;
          lightbox.classList.add('is-open');
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('is-open');
      });
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('is-open');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
        lightbox.classList.remove('is-open');
      }
    });
  }

  // 4. Sticky Cart Bar (Intersection Observer on Main Add to Cart)
  const mainCartBtn = document.getElementById('main-add-to-cart');
  const stickyCartBar = document.getElementById('sticky-cart-bar');

  if (mainCartBtn && stickyCartBar) {
    const cartObserverOptions = {
      root: null,
      threshold: 0
    };

    const cartObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
          stickyCartBar.classList.add('is-active');
          stickyCartBar.setAttribute('aria-hidden', 'false');
        } else {
          stickyCartBar.classList.remove('is-active');
          stickyCartBar.setAttribute('aria-hidden', 'true');
        }
      });
    }, cartObserverOptions);

    cartObserver.observe(mainCartBtn);
  }

  // 5. Material Swatches Selection
  const swatches = document.querySelectorAll('.swatch');
  swatches.forEach(swatch => {
    swatch.addEventListener('click', () => {
      const group = swatch.closest('.swatch-grid');
      if (group) {
        group.querySelectorAll('.swatch').forEach(s => {
          s.classList.remove('is-selected');
          s.setAttribute('aria-checked', 'false');
        });
        swatch.classList.add('is-selected');
        swatch.setAttribute('aria-checked', 'true');
      }
    });
  });

  // 6. Language Toggle (RTL)
  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', (e) => {
      e.preventDefault();
      const html = document.documentElement;
      if (html.getAttribute('dir') === 'rtl') {
        html.setAttribute('dir', 'ltr');
        html.lang = 'en';
      } else {
        html.setAttribute('dir', 'rtl');
        html.lang = 'ar';
      }
    });
  }
// 7. Quick View Panel
  const quickViewBtns = document.querySelectorAll('.js-quick-view');
  const quickViewPanel = document.getElementById('quick-view-panel');
  const quickViewClose = document.getElementById('quick-view-close');
  const quickViewOverlay = document.getElementById('quick-view-close-overlay');
  const quickViewBody = document.getElementById('quick-view-body');

  if (quickViewBtns && quickViewPanel) {
    quickViewBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation(); // prevent card click
        // Mocking population of panel
        if(quickViewBody) {
          quickViewBody.innerHTML = `
            <h2 class="product-info__title mt-8">Malak Walnut Dining Table</h2>
            <div class="product-price__main mb-4">EGP 24,500</div>
            <p class="product-info__tagline mb-6">A solid walnut table built for meals that last for hours.</p>
            <div class="product-actions mb-6">
              <button class="btn btn--primary product-actions__main-btn w-full">Add to Cart</button>
            </div>
            <a href="product.html" class="btn btn--outline w-full text-center">View Full Details</a>
          `;
        }
        quickViewPanel.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    const closePanel = () => {
      quickViewPanel.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    if (quickViewClose) quickViewClose.addEventListener('click', closePanel);
    if (quickViewOverlay) quickViewOverlay.addEventListener('click', closePanel);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && quickViewPanel.classList.contains('is-open')) closePanel();
    });
  }

  // Quick View functionality (from previous step, verifying it's fully present)

});
