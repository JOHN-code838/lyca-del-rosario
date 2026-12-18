/* ==========================================================================
   Portfolio Script — Lyca Cavs Del Rosario
   Vanilla JavaScript · No frameworks
   ========================================================================== */

(function () {
  'use strict';

  // ------------------------------------------------------------------
  // 1. Current year in footer copyright
  // ------------------------------------------------------------------
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ------------------------------------------------------------------
  // 1b. Hero photo enhancement
  // ------------------------------------------------------------------
  const heroPhoto = document.querySelector('.hero__photo');
  const heroSkeleton = document.querySelector('.hero__photo-skeleton');
  const heroWrapper = document.querySelector('.hero__photo-wrapper');

  if (heroPhoto && heroSkeleton && heroWrapper) {
    // Handle successful load
    const onLoad = () => {
      heroPhoto.classList.add('loaded');
      heroSkeleton.classList.add('hidden');
      heroWrapper.classList.remove('has-error');
    };

    // Handle load error
    const onError = () => {
      heroPhoto.classList.add('error');
      heroSkeleton.classList.add('hidden');
      heroWrapper.classList.add('has-error');
    };

    // If image is already cached/complete
    if (heroPhoto.complete) {
      if (heroPhoto.naturalWidth > 0) {
        onLoad();
      } else {
        onError();
      }
    } else {
      heroPhoto.addEventListener('load', onLoad, { once: true });
      heroPhoto.addEventListener('error', onError, { once: true });
    }
  }

  // ------------------------------------------------------------------
  // 2. Mobile navigation toggle
  // ------------------------------------------------------------------
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');
  const navLinks = document.querySelectorAll('.nav__link');
  const header = document.getElementById('header');
  const navBackdrop = document.querySelector('.nav__backdrop');

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('open');
      navBackdrop.classList.remove('visible');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      document.body.style.width = '';
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('open');
      navBackdrop.classList.toggle('visible', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
      document.body.style.width = isOpen ? '100%' : '';
    });

    // Close mobile menu when a navigation link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close menu on backdrop click
    navBackdrop.addEventListener('click', closeMenu);

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // ------------------------------------------------------------------
  // 3. Navbar effects on scroll
  // ------------------------------------------------------------------
  const updateHeader = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ------------------------------------------------------------------
  // 4. Highlight active nav link based on scroll position
  // ------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');

  const highlightSection = () => {
    const scrollY = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav__link[href="#${id}"]`);

      if (scrollY >= top && scrollY < bottom && link) {
        document.querySelectorAll('.nav__link').forEach((l) =>
          l.classList.remove('active')
        );
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', highlightSection, { passive: true });
  highlightSection();

  // ------------------------------------------------------------------
  // 5. Reveal elements on scroll (Intersection Observer)
  // ------------------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
  });

  // ------------------------------------------------------------------
  // 6. Contact form submission (opens default mail client)
  // ------------------------------------------------------------------
  const contactForm = document.querySelector('.form');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');

      const subject = encodeURIComponent(
        `Portfolio inquiry from ${name}`
      );
      const body = encodeURIComponent(
        `From: ${name} (${email})\n\nMessage:\n${message}`
      );

      const mailtoUrl = `mailto:lycacavite@gmail.com?subject=${subject}&body=${body}`;

      window.location.href = mailtoUrl;
    });
  }

  // ------------------------------------------------------------------
  // 7. Achievement category filters
  // ------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.filter-btn');
  const achievementCards = document.querySelectorAll('.achievement-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active button
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter cards
      achievementCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          // Re-trigger reveal animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ------------------------------------------------------------------
  // 8. Achievement lightbox (full image view)
  // ------------------------------------------------------------------
  const lightbox = document.getElementById('certificate-lightbox');
  const lightboxImage = lightbox?.querySelector('.lightbox__image');
  const lightboxClose = lightbox?.querySelector('.lightbox__close');
  const lightboxBackdrop = lightbox?.querySelector('.lightbox__backdrop');
  const zoomButtons = document.querySelectorAll('.achievement__zoom');
  let lastFocusedElement = null;

  const openLightbox = (src, alt, triggerElement) => {
    if (!lightbox || !lightboxImage) return;
    lastFocusedElement = triggerElement || document.activeElement;
    lightboxImage.src = src;
    lightboxImage.alt = alt;
    lightbox.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.removeAttribute('open');
    lightboxImage.removeAttribute('src');
    lightboxImage.alt = '';
    document.body.style.overflow = '';
    if (lastFocusedElement) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  zoomButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.fullsrc;
      const alt = btn.getAttribute('aria-label')?.replace('View full certificate', '').trim() || 'Achievement';
      openLightbox(src, alt, btn);
    });
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxBackdrop?.addEventListener('click', closeLightbox);

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.hasAttribute('open')) {
      closeLightbox();
    }
  });
})();
