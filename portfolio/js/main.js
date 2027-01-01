/* ==========================================================================
   Keval Thummar — Portfolio Interactions & Accessible Modal
   Uses shared verified project data from js/projects-data.js.
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PROJECTS = window.PORTFOLIO_PROJECTS || {};

  /* --------------------------------------------------------------------------
     Dynamic Copyright Year
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* --------------------------------------------------------------------------
     Sticky Header Scroll State
     -------------------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const updateHeaderState = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* --------------------------------------------------------------------------
     Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  const navBackdrop = document.getElementById('navBackdrop');

  const setNavOpen = (open) => {
    if (!navToggle || !siteNav || !navBackdrop) return;
    navToggle.setAttribute('aria-expanded', String(open));
    siteNav.classList.toggle('is-open', open);
    navBackdrop.hidden = !open;
    document.body.classList.toggle('nav-open', open);
  };

  if (navToggle && siteNav && navBackdrop) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setNavOpen(!isOpen);
    });

    navBackdrop.addEventListener('click', () => setNavOpen(false));

    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setNavOpen(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 900) setNavOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Spy Active Navigation Highlight
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length && navLinks.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }

  /* --------------------------------------------------------------------------
     Gentle Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach((el, idx) => {
      if (!el.closest('.hero')) {
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'))
          : [];
        const localIdx = siblings.indexOf(el);
        if (localIdx > 0 && localIdx < 5) {
          el.style.transitionDelay = `${localIdx * 65}ms`;
        }
      } else {
        el.style.transitionDelay = `${Math.min(idx * 55, 260)}ms`;
      }
      revealObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     Project Category Filter
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  /* --------------------------------------------------------------------------
     Toast Utility & Copy Email Button (with inline "Copied!" confirmation)
     -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  };

  const copyBtn = document.getElementById('copyEmailBtn');
  let copyResetTimer = null;
  if (copyBtn) {
    const labelSpan = copyBtn.querySelector('span');
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || '';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      if (labelSpan) labelSpan.textContent = 'Copied!';
      copyBtn.classList.add('is-copied');
      showToast('Email copied to clipboard');
      window.clearTimeout(copyResetTimer);
      copyResetTimer = window.setTimeout(() => {
        if (labelSpan) labelSpan.textContent = 'Copy';
        copyBtn.classList.remove('is-copied');
      }, 2200);
    });
  }

  /* --------------------------------------------------------------------------
     Back to Top
     -------------------------------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* --------------------------------------------------------------------------
     Accessible Project Case Study Modal + Thumbnail Gallery
     -------------------------------------------------------------------------- */
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const modalClose = document.getElementById('modalClose');
  let lastTrigger = null;
  let activeGallery = [];
  let galleryIdx = 0;

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const updateGalleryView = () => {
    const imgEl = modalContent.querySelector('#galleryImage');
    const capEl = modalContent.querySelector('#galleryCaption');
    const cntEl = modalContent.querySelector('#galleryCounter');
    const thumbBtns = modalContent.querySelectorAll('[data-modal-thumb]');
    if (!imgEl || !activeGallery.length) return;

    const item = activeGallery[galleryIdx];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    imgEl.classList.toggle('is-contain', Boolean(item.contain));
    if (capEl) capEl.textContent = item.caption;
    if (cntEl) cntEl.textContent = `${galleryIdx + 1} / ${activeGallery.length}`;
    thumbBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === galleryIdx));
  };

  const renderProjectModal = (project) => {
    const toolsHtml = project.tools.map((t) => `<li>${escapeHtml(t)}</li>`).join('');

    let mediaHtml = '';
    if (project.isPending) {
      activeGallery = [];
      mediaHtml = `
        <div class="modal-pending-box">
          <span class="modal-pending-badge">Preview Pending</span>
          <p>${escapeHtml(project.pendingMessage)}</p>
        </div>
      `;
    } else if (project.gallery && project.gallery.length) {
      activeGallery = project.gallery;
      galleryIdx = 0;
      const showControls = activeGallery.length > 1;
      const thumbsHtml = showControls
        ? `<div class="gallery-thumbs">
            ${activeGallery
              .map(
                (g, i) => `
              <button
                type="button"
                class="gallery-thumb ${i === 0 ? 'is-active' : ''}"
                data-modal-thumb="${i}"
                aria-label="View screenshot ${i + 1}: ${escapeHtml(g.caption)}"
              >
                <img src="${escapeHtml(g.src)}" alt="" class="${g.contain ? 'is-contain-thumb' : ''}" />
              </button>
            `
              )
              .join('')}
          </div>`
        : '';

      mediaHtml = `
        <div class="modal-gallery" aria-label="Project screenshots">
          <div class="gallery-stage">
            <img id="galleryImage" src="${escapeHtml(activeGallery[0].src)}" alt="${escapeHtml(activeGallery[0].alt)}" />
            ${
              showControls
                ? `
              <button type="button" class="gallery-nav prev" data-gallery-step="-1" aria-label="Previous screenshot">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6"></path>
                </svg>
              </button>
              <button type="button" class="gallery-nav next" data-gallery-step="1" aria-label="Next screenshot">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </button>
            `
                : ''
            }
          </div>
          <div class="gallery-caption-bar">
            <span id="galleryCaption">${escapeHtml(activeGallery[0].caption)}</span>
            <span class="gallery-counter" id="galleryCounter">1 / ${activeGallery.length}</span>
          </div>
          ${thumbsHtml}
        </div>
      `;
    }

    let bodyBlocks = '';
    if (project.isPending) {
      bodyBlocks = `
        <div class="modal-grid">
          <div class="modal-block">
            <h4>Overview</h4>
            <p id="modalOverview">${escapeHtml(project.overview)}</p>
          </div>
          <div class="modal-block">
            <h4>Ready to Add</h4>
            <ul class="modal-list">
              ${project.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </div>
      `;
    } else {
      bodyBlocks = `
        <div class="modal-grid">
          <div class="modal-block">
            <h4>Project Overview</h4>
            <p id="modalOverview">${escapeHtml(project.overview)}</p>
          </div>
          <div class="modal-block">
            <h4>Project Goal</h4>
            <p>${escapeHtml(project.goal)}</p>
          </div>
          <div class="modal-block full">
            <h4>Confirmed Features (From Source Files)</h4>
            <ul class="modal-list">
              ${project.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
            </ul>
          </div>
          ${
            project.database
              ? `
            <div class="modal-block full">
              <h4>Architecture &amp; Database</h4>
              <p>${escapeHtml(project.database)}</p>
              ${project.setupNote ? `<div class="modal-code-note">${escapeHtml(project.setupNote)}</div>` : ''}
            </div>
          `
              : ''
          }
        </div>
      `;
    }

    modalContent.innerHTML = `
      <p class="modal-eyebrow">
        <span>${escapeHtml(project.index)}</span>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(project.category)}</span>
      </p>
      <h3 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h3>
      <ul class="modal-tags" aria-label="Tools and technologies">${toolsHtml}</ul>
      ${mediaHtml}
      ${bodyBlocks}
      <div class="modal-actions-bar">
        <a href="./project.html?id=${encodeURIComponent(project.id)}" class="btn btn-primary btn-sm">
          <span>Open Full Case Study Page</span>
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M5 12h14"></path>
            <path d="m12 5 7 7-7 7"></path>
          </svg>
        </a>
        <button type="button" class="btn btn-ghost btn-sm" data-close-modal>Close</button>
      </div>
    `;
  };

  const openModal = (projectId, trigger) => {
    const project = PROJECTS[projectId];
    if (!project || !modal || !modalContent) return;
    lastTrigger = trigger || null;
    renderProjectModal(project);
    modal.hidden = false;
    document.body.classList.add('modal-open');
    modalContent.scrollTop = 0;
    window.requestAnimationFrame(() => modalClose?.focus());
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    activeGallery = [];
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
    lastTrigger = null;
  };

  document.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.projectId, btn));
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-modal]')) {
        closeModal();
        return;
      }
      const stepBtn = e.target.closest('[data-gallery-step]');
      if (stepBtn && activeGallery.length > 1) {
        const step = Number(stepBtn.dataset.galleryStep);
        galleryIdx = (galleryIdx + step + activeGallery.length) % activeGallery.length;
        updateGalleryView();
        return;
      }
      const thumbBtn = e.target.closest('[data-modal-thumb]');
      if (thumbBtn && activeGallery.length > 1) {
        galleryIdx = Number(thumbBtn.dataset.modalThumb);
        updateGalleryView();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;

      if (e.key === 'Escape') {
        closeModal();
        return;
      }

      if (activeGallery.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        const step = e.key === 'ArrowRight' ? 1 : -1;
        galleryIdx = (galleryIdx + step + activeGallery.length) % activeGallery.length;
        updateGalleryView();
        return;
      }

      if (e.key === 'Tab') {
        const focusable = modal.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
})();
