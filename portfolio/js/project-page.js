/* ==========================================================================
   Keval Thummar — Standalone Project Case Study Page Renderer
   Reads ?id=<projectId> and renders verified content from PORTFOLIO_PROJECTS.
   ========================================================================== */

(() => {
  'use strict';

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const root = document.getElementById('caseRoot');
  const projects = window.PORTFOLIO_PROJECTS || {};
  const order = window.PORTFOLIO_ORDER || Object.keys(projects);
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'advista';
  const project = projects[id];

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  if (!root) return;

  if (!project) {
    document.title = 'Project Not Found | Keval Thummar';
    root.innerHTML = `
      <div class="case-empty">
        <p class="section-label"><span class="label-index">404</span><span class="label-slash">/</span><span>NOT FOUND</span></p>
        <h1 class="case-title">Case study not found.</h1>
        <p class="case-subtitle">That project identifier does not exist in this portfolio.</p>
        <a href="./index.html#projects" class="btn btn-primary" style="margin-top: 1.5rem;">Return to Projects</a>
      </div>
    `;
    return;
  }

  document.title = `${project.shortTitle} — Case Study | Keval Thummar`;

  const idx = order.indexOf(id);
  const prevId = order[(idx - 1 + order.length) % order.length];
  const nextId = order[(idx + 1) % order.length];
  const prevProj = projects[prevId];
  const nextProj = projects[nextId];

  const toolsHtml = project.tools.map((t) => `<li>${escapeHtml(t)}</li>`).join('');

  let galleryHtml = '';
  if (project.isPending) {
    galleryHtml = `
      <div class="modal-pending-box case-pending">
        <span class="modal-pending-badge">Preview Pending</span>
        <p>${escapeHtml(project.pendingMessage)}</p>
      </div>
    `;
  } else if (project.gallery && project.gallery.length) {
    const thumbs = project.gallery
      .map(
        (g, i) => `
        <button
          type="button"
          class="gallery-thumb ${i === 0 ? 'is-active' : ''}"
          data-thumb-index="${i}"
          aria-label="Show screenshot ${i + 1}: ${escapeHtml(g.caption)}"
        >
          <img src="${escapeHtml(g.src)}" alt="" class="${g.contain ? 'is-contain-thumb' : ''}" />
        </button>
      `
      )
      .join('');

    galleryHtml = `
      <section class="case-gallery" aria-label="Project screenshot gallery">
        <div class="gallery-stage case-stage">
          <img id="caseMainImg" src="${escapeHtml(project.gallery[0].src)}" alt="${escapeHtml(project.gallery[0].alt)}" />
          ${
            project.gallery.length > 1
              ? `
            <button type="button" class="gallery-nav prev" data-step="-1" aria-label="Previous screenshot">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6"></path>
              </svg>
            </button>
            <button type="button" class="gallery-nav next" data-step="1" aria-label="Next screenshot">
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </button>
          `
              : ''
          }
        </div>
        <div class="gallery-caption-bar">
          <span id="caseImgCaption">${escapeHtml(project.gallery[0].caption)}</span>
          <span class="gallery-counter" id="caseImgCounter">1 / ${project.gallery.length}</span>
        </div>
        ${project.gallery.length > 1 ? `<div class="gallery-thumbs">${thumbs}</div>` : ''}
      </section>
    `;
  }

  const workflowHtml = project.workflowSteps
    ? `
      <section class="case-section">
        <h2 class="case-section-heading">Structure &amp; Workflow</h2>
        <div class="workflow-grid">
          ${project.workflowSteps
            .map(
              (w) => `
            <article class="workflow-card">
              <span class="workflow-step">${escapeHtml(w.step)}</span>
              <h3>${escapeHtml(w.title)}</h3>
              <p>${escapeHtml(w.text)}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </section>
    `
    : '';

  const featuresHtml = project.isPending
    ? `
      <section class="case-section">
        <div class="modal-grid">
          <div class="modal-block">
            <h4>Overview</h4>
            <p>${escapeHtml(project.overview)}</p>
          </div>
          <div class="modal-block">
            <h4>Assets Needed to Complete This Case Study</h4>
            <ul class="modal-list">
              ${project.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>
    `
    : `
      <section class="case-section">
        <div class="modal-grid">
          <div class="modal-block">
            <h4>Project Overview</h4>
            <p>${escapeHtml(project.overview)}</p>
          </div>
          <div class="modal-block">
            <h4>Project Goal</h4>
            <p>${escapeHtml(project.goal)}</p>
          </div>
          <div class="modal-block full">
            <h4>Confirmed Features (From Source Files)</h4>
            <ul class="modal-list case-feature-list">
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
      </section>
    `;

  root.innerHTML = `
    <header class="case-hero">
      <div class="case-breadcrumb">
        <a href="./index.html#projects">Projects</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(project.shortTitle)}</span>
      </div>
      <p class="section-label">
        <span class="label-index">${escapeHtml(project.index)}</span>
        <span class="label-slash" aria-hidden="true">/</span>
        <span>${escapeHtml(project.category)}</span>
      </p>
      <h1 class="case-title">${escapeHtml(project.title)}</h1>
      <p class="case-subtitle">${escapeHtml(project.subtitle)}</p>

      <div class="case-meta-row">
        <div class="case-meta-item">
          <span class="case-meta-label">Project Type</span>
          <span class="case-meta-value">${escapeHtml(project.roleNote)}</span>
        </div>
        ${
          project.geography
            ? `
          <div class="case-meta-item">
            <span class="case-meta-label">Scope</span>
            <span class="case-meta-value">${escapeHtml(project.geography)}</span>
          </div>
        `
            : ''
        }
        <div class="case-meta-item">
          <span class="case-meta-label">Tools &amp; Stack</span>
          <ul class="modal-tags" style="margin-top: 0.35rem;">${toolsHtml}</ul>
        </div>
      </div>
    </header>

    ${galleryHtml}
    ${workflowHtml}
    ${featuresHtml}

    <nav class="case-pager" aria-label="Adjacent projects">
      <a href="./project.html?id=${encodeURIComponent(prevId)}" class="pager-card prev">
        <span class="pager-label">&larr; Previous Project</span>
        <span class="pager-title">${escapeHtml(prevProj.shortTitle)}</span>
      </a>
      <a href="./project.html?id=${encodeURIComponent(nextId)}" class="pager-card next">
        <span class="pager-label">Next Project &rarr;</span>
        <span class="pager-title">${escapeHtml(nextProj.shortTitle)}</span>
      </a>
    </nav>
  `;

  // Wire gallery interactivity
  if (!project.isPending && project.gallery && project.gallery.length > 1) {
    let activeIdx = 0;
    const mainImg = document.getElementById('caseMainImg');
    const capEl = document.getElementById('caseImgCaption');
    const cntEl = document.getElementById('caseImgCounter');
    const thumbBtns = root.querySelectorAll('[data-thumb-index]');

    const renderSlide = (nextIdx) => {
      activeIdx = (nextIdx + project.gallery.length) % project.gallery.length;
      const item = project.gallery[activeIdx];
      if (mainImg) {
        mainImg.src = item.src;
        mainImg.alt = item.alt;
        mainImg.classList.toggle('is-contain', Boolean(item.contain));
      }
      if (capEl) capEl.textContent = item.caption;
      if (cntEl) cntEl.textContent = `${activeIdx + 1} / ${project.gallery.length}`;
      thumbBtns.forEach((btn, i) => btn.classList.toggle('is-active', i === activeIdx));
    };

    root.addEventListener('click', (e) => {
      const stepBtn = e.target.closest('[data-step]');
      if (stepBtn) {
        renderSlide(activeIdx + Number(stepBtn.dataset.step));
        return;
      }
      const thumb = e.target.closest('[data-thumb-index]');
      if (thumb) {
        renderSlide(Number(thumb.dataset.thumbIndex));
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') renderSlide(activeIdx + 1);
      if (e.key === 'ArrowLeft') renderSlide(activeIdx - 1);
    });
  }
})();
