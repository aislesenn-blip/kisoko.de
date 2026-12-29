document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     0. LIVE STORE URLS (paste your links here once approved)
     ======================================================================== */
  const STORE_LINKS = {
    appStore: '',
    playStore: '',
  };

  /* ========================================================================
     1. HEADER LOGO TYPING EFFECT ("KISOKO")
     ======================================================================== */
  const headerBrandText = document.querySelector('.site-header .brand-logo span');
  if (headerBrandText) {
    const word = headerBrandText.textContent.trim();
    headerBrandText.textContent = '';

    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    headerBrandText.parentElement.appendChild(cursor);

    let index = 0;
    const typeNext = () => {
      if (index < word.length) {
        headerBrandText.textContent += word.charAt(index);
        index += 1;
        setTimeout(typeNext, 100);
      } else {
        setTimeout(() => {
          cursor.classList.add('is-done');
          setTimeout(() => cursor.remove(), 400);
        }, 700);
      }
    };

    setTimeout(typeNext, 200);
  }

  /* ========================================================================
     2. HAIRLINE SCROLL PROGRESS BAR
     ======================================================================== */
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    siteHeader.appendChild(progressBar);

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ========================================================================
     3. BIDIRECTIONAL FADE-IN & FADE-OUT ON SCROLL
     ======================================================================== */
  const revealSelectors = [
    '.strip-item',
    '.section-header',
    '.usecase-card',
    '.step-card',
    '.manifesto-quote',
    '.meta-block',
    '.waitlist-info',
    '.waitlist-form-wrap',
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(', '));

  revealElements.forEach((el) => {
    el.classList.add('reveal-item');

    const parent = el.parentElement;
    if (
      parent &&
      (parent.classList.contains('strip-grid') ||
        parent.classList.contains('usecase-grid') ||
        parent.classList.contains('steps-grid') ||
        parent.classList.contains('manifesto-meta'))
    ) {
      const siblings = Array.from(parent.children);
      const pos = siblings.indexOf(el);
      el.style.transitionDelay = `${pos * 75}ms`;
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          } else {
            entry.target.classList.remove('is-visible');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     4. MOBILE DRAWER NAVIGATION
     ======================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const drawerClose = document.getElementById('drawerClose');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (menuToggle && drawerClose && mobileDrawer) {
    const drawerLinks = mobileDrawer.querySelectorAll('a');

    function openDrawer() {
      mobileDrawer.classList.add('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'false');
      menuToggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      menuToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', openDrawer);
    drawerClose.addEventListener('click', closeDrawer);
    drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ========================================================================
     5. APP STORE / GOOGLE PLAY BUTTONS & CLEAN MODAL
     ======================================================================== */
  const storeModal = document.getElementById('storeModal');
  const storeModalTitle = document.getElementById('storeModalTitle');
  const storeModalClose = document.getElementById('storeModalClose');

  document.querySelectorAll('[data-store]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const storeKey = el.getAttribute('data-store');
      const liveUrl = STORE_LINKS[storeKey];
      if (liveUrl && liveUrl.startsWith('http')) {
        window.open(liveUrl, '_blank', 'noopener,noreferrer');
        return;
      }
      if (storeModal) {
        e.preventDefault();
        if (storeModalTitle) {
          storeModalTitle.textContent =
            storeKey === 'playStore'
              ? 'Kisoko on Google Play Store'
              : 'Kisoko on Apple App Store';
        }
        storeModal.classList.add('is-open');
      }
    });
  });

  if (storeModal && storeModalClose) {
    storeModalClose.addEventListener('click', () => storeModal.classList.remove('is-open'));
    storeModal.addEventListener('click', (e) => {
      if (e.target === storeModal) storeModal.classList.remove('is-open');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && storeModal.classList.contains('is-open')) {
        storeModal.classList.remove('is-open');
      }
    });
  }
});
