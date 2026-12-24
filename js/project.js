/* =====================================================================
   project.js: renders a project detail page from PROJECTS data, based on
   the ?id= query parameter. Depends on projects-data.js + ui.js.
   ===================================================================== */
(function () {
  const root = document.getElementById('project-root');
  const id = new URLSearchParams(location.search).get('id');
  const index = PROJECTS.findIndex((p) => p.id === id);

  if (index === -1) {
    location.replace('index.html#projects');
    return;
  }

  const p = PROJECTS[index];
  // prev/next cycle within the same group (client work vs. personal/course projects)
  const group = PROJECTS.filter((q) => !!q.work === !!p.work);
  const gi = group.indexOf(p);
  const prev = group[(gi - 1 + group.length) % group.length];
  const next = group[(gi + 1) % group.length];

  document.title = `${p.title} | Zeiad Abogebba`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', p.tagline);

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const isVideo = (src) => /\.(mp4|webm|mov|ogg)$/i.test(src || '');
  const [courseName, courseContext] = p.course.split(' · ');
  const h2 = 'text-3xl sm:text-4xl font-extrabold text-white tracking-[-0.03em]';

  /* ---------- hero: meta line + actions ---------- */
  const meta = [p.badge, p.badge2].filter(Boolean)
    .map((b) => `<span>${esc(b)}</span>`)
    .join('<span class="hidden sm:inline text-slate-600" aria-hidden="true">/</span>');

  const btnSecondary = 'press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-surface-raised border border-surface-line hover:border-accent/50 hover:bg-surface-hover text-white text-sm font-semibold transition-colors';
  const actions = [
    p.live && `
      <a class="press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-accent hover:bg-accent-bright text-surface text-sm font-bold transition-colors shadow-[0_8px_24px_-10px_rgba(232,166,64,0.55)]" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">
        Visit live site
        <span class="material-symbols-outlined text-[17px]" aria-hidden="true">open_in_new</span>
      </a>`,
    // repos: several repositories, each with its own label; otherwise one github link
    ...(p.repos && p.repos.length ? p.repos.map((r) => `
      <a class="${btnSecondary}" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
        <span class="material-symbols-outlined text-[17px] text-accent" aria-hidden="true">code</span>
        ${esc(r.label)}
      </a>`) : [p.github && `
      <a class="${btnSecondary}" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer">
        <span class="material-symbols-outlined text-[17px] text-accent" aria-hidden="true">code</span>
        Source on GitHub
      </a>`]),
    p.paper && `
      <a class="${btnSecondary}" href="${esc(p.paper)}" target="_blank" rel="noopener">
        <span class="material-symbols-outlined text-[17px] text-accent" aria-hidden="true">description</span>
        Read the paper
      </a>`,
  ].filter(Boolean).join('');

  // github: null = no public repo by design; '' = repo not public yet
  const repoNote = p.work ? ''
    : p.github === null ? '<p class="text-sm text-slate-400">This project has no code repository.</p>'
    : !p.github ? '<p class="text-sm text-slate-400">The repository isn\'t public yet.</p>' : '';

  /* ---------- details panel ---------- */
  const status = p.live ? 'Live'
    : p.github ? 'Source on GitHub'
    : p.work ? 'Client project'
    : 'Coursework';
  const details = [
    ['Context', courseName],
    courseContext && ['Scope', courseContext],
    ['Status', status],
    p.stack.length && ['Main stack', p.stack.slice(0, 3).join(', ')],
  ].filter(Boolean);

  const detailsPanel = `
    <aside data-grid-card class="lg:col-span-5 w-full relative overflow-hidden rounded-xl border border-dashed border-surface-line bg-surface-raised/30 p-6" aria-label="Project details">
      <dl class="relative z-10 divide-y divide-dashed divide-surface-line text-sm">
        ${details.map(([k, v]) => `
          <div class="flex justify-between items-baseline gap-6 py-3 first:pt-0 last:pb-0">
            <dt class="text-slate-400 shrink-0">${esc(k)}</dt>
            <dd class="text-white font-medium text-right">${esc(v)}</dd>
          </div>`).join('')}
      </dl>
    </aside>`;

  /* ---------- hero image ---------- */
  const heroBlock = p.hero ? `
    <button type="button" class="hero-media w-full text-left rounded-xl border border-surface-line bg-surface-sunken overflow-hidden group reveal" aria-label="Open the main image full size">
      <div class="wipe w-full aspect-[16/9] overflow-hidden">
        <img src="${esc(p.hero)}" alt="${esc(p.title)}: main screenshot" fetchpriority="high" class="w-full h-full object-contain object-center transition-transform duration-700 group-hover:scale-[1.01]" />
      </div>
    </button>` : '';

  /* ---------- stats ---------- */
  const statCols = { 1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4' };
  const statsBlock = p.stats.length ? `
    <dl class="grid grid-cols-2 ${statCols[Math.min(p.stats.length, 4)]} divide-x divide-y md:divide-y-0 divide-dashed divide-surface-line border border-dashed border-surface-line rounded-xl overflow-hidden bg-surface-raised/30">
      ${p.stats.map((s) => `
        <div data-grid-card class="relative overflow-hidden p-6 flex flex-col-reverse justify-end gap-1.5">
          <dt class="relative z-10 text-sm text-slate-400 mt-1.5">${esc(s.label)}</dt>
          <dd class="relative z-10 text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.04em] tabular-nums leading-none">${esc(s.value)}</dd>
        </div>`).join('')}
    </dl>` : '';

  /* ---------- gallery (stacked card deck on the left, title + explanation on the right) ---------- */
  const galleryBlock = p.gallery.length ? `
    <section class="flex flex-col gap-8 scroll-mt-8" id="gallery" aria-labelledby="gallery-title">
      <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <h2 id="gallery-title" class="${h2}">Screenshots</h2>
        <span class="text-sm text-slate-400">Drag or flick the top card, or click to view full size.</span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <!-- Left: Stacked Card Deck -->
        <div class="lg:col-span-7 pr-3 pb-3">
          <div id="gallery-deck" class="deck-stage" role="region" aria-roledescription="carousel" aria-label="Project screenshots" tabindex="0"></div>
        </div>

        <!-- Right: Title & Deeper Explanation -->
        <div class="lg:col-span-5 flex flex-col justify-center">
          <div class="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-surface-line">
            <span id="gallery-counter" class="font-mono text-xs text-slate-400 tabular-nums">01 / ${String(p.gallery.length).padStart(2, '0')}</span>
            ${p.gallery.length > 1 ? `
              <div class="flex items-center gap-2 shrink-0">
                <button type="button" id="gallery-prev" aria-label="Previous screenshot" class="press w-10 h-10 rounded-lg border border-surface-line bg-surface-raised text-slate-300 hover:text-white hover:border-accent/60 flex items-center justify-center transition-colors">
                  <span class="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_left</span>
                </button>
                <button type="button" id="gallery-next" aria-label="Next screenshot" class="press w-10 h-10 rounded-lg border border-surface-line bg-surface-raised text-slate-300 hover:text-white hover:border-accent/60 flex items-center justify-center transition-colors">
                  <span class="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_right</span>
                </button>
              </div>` : ''}
          </div>

          <div id="gallery-detail" aria-live="polite">
            <p id="gallery-media-type" class="font-mono text-xs uppercase tracking-[0.16em] text-accent mb-2"></p>
            <h3 id="gallery-caption-title" class="text-2xl sm:text-3xl font-extrabold text-white tracking-[-0.025em] leading-snug mb-3"></h3>
            <p id="gallery-caption-desc" class="text-[15px] sm:text-base text-slate-300 leading-relaxed mb-7"></p>
            <button type="button" id="gallery-zoom" class="press inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-surface-line bg-surface-raised text-white text-sm font-semibold hover:border-accent/60 hover:bg-surface-hover transition-colors">
              <span class="material-symbols-outlined text-[17px] text-accent" aria-hidden="true">zoom_in</span>
              Open full size
            </button>
          </div>
        </div>
      </div>
    </section>` : '';

  /* ---------- dashed card grid (How it works, Behind the scenes) ---------- */
  // A card with a `short` line shows only that line and opens to the full text;
  // cards without one show the full text as before.
  const cardGrid = (cards) => `
      <div class="grid grid-cols-1 md:grid-cols-2 divide-x divide-y divide-dashed divide-surface-line border border-dashed border-surface-line rounded-xl overflow-hidden bg-surface-raised/30">
        ${cards.map((h) => h.short ? `
          <article data-grid-card class="relative overflow-hidden">
            <details class="xcard relative z-10">
              <summary class="flex items-start justify-between gap-4 p-6">
                <span class="flex flex-col gap-1.5">
                  <span class="text-lg font-bold text-white leading-snug">${esc(h.title)}</span>
                  <span class="text-[15px] text-slate-300 leading-relaxed">${esc(h.short)}</span>
                </span>
                <span class="xcard-chev material-symbols-outlined text-[22px] text-slate-500 shrink-0 mt-0.5" aria-hidden="true">expand_more</span>
              </summary>
              <p class="xcard-body px-6 pb-6 -mt-2 text-[15px] text-slate-400 leading-relaxed">${esc(h.text)}</p>
            </details>
          </article>` : `
          <article data-grid-card class="relative overflow-hidden p-6">
            <h3 class="relative z-10 text-lg font-bold text-white mb-2.5 leading-snug">${esc(h.title)}</h3>
            <p class="relative z-10 text-[15px] text-slate-400 leading-relaxed">${esc(h.text)}</p>
          </article>`).join('')}
      </div>`;
  const expandHint = (cards) => cards.some((c) => c.short)
    ? '<p class="text-sm text-slate-400">Open any card for the details.</p>' : '';

  /* ---------- story: numbered steps, full text one click away ---------- */
  const story = p.story || [];
  const beats = p.storyBeats || [];
  const storyBlock = !story.length && !beats.length ? '' : `
    <section class="flex flex-col gap-8" id="story" aria-labelledby="story-title">
      <h2 id="story-title" class="${h2}">The story</h2>
      ${beats.length ? `
        <ol class="story-steps grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 border-t border-dashed border-surface-line pt-6">
          ${beats.map((b) => `
            <li>
              <h3 class="text-base font-bold text-white mb-1.5">${esc(b.label)}</h3>
              <p class="text-[15px] text-slate-400 leading-relaxed">${esc(b.text)}</p>
            </li>`).join('')}
        </ol>
        ${story.length ? `
          <details class="xcard">
            <summary class="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              Read the full story
              <span class="xcard-chev material-symbols-outlined text-[18px]" aria-hidden="true">expand_more</span>
            </summary>
            <div class="xcard-body flex flex-col gap-4 mt-5 text-base sm:text-[17px] text-slate-300 leading-[1.75] max-w-[68ch]">
              ${story.map((t) => `<p>${esc(t)}</p>`).join('')}
            </div>
          </details>` : ''}` : `
        <div class="flex flex-col gap-4 text-base sm:text-[17px] text-slate-300 leading-[1.75] max-w-[68ch]">
          ${story.map((t) => `<p>${esc(t)}</p>`).join('')}
        </div>`}
    </section>`;

  /* ---------- jump bar, for long pages ---------- */
  const bts = p.behindTheScenes || [];
  const jumps = [
    p.overview.length && ['overview', 'Overview'],
    storyBlock && ['story', 'The story'],
    p.highlights.length && ['how-it-works', 'How it works'],
    bts.length && ['behind-the-scenes', 'Behind the scenes'],
    p.features.length && ['features', 'Features'],
    p.gallery.length && ['gallery', 'Gallery'],
  ].filter(Boolean);
  const jumpBar = (bts.length || p.gallery.length) ? `
    <nav aria-label="On this page" class="-mt-4 md:-mt-8">
      <ul class="flex flex-wrap gap-2">
        ${jumps.map(([id, label]) => `
          <li><a href="#${id}" class="press inline-flex px-3 py-1.5 rounded-md border border-surface-line bg-surface-raised text-sm font-medium text-slate-300 hover:text-white hover:border-accent/60 transition-colors">${esc(label)}</a></li>`).join('')}
      </ul>
    </nav>` : '';

  /* ---------- page ---------- */
  root.innerHTML = `
    <!-- Hero + details -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div class="lg:col-span-7 flex flex-col gap-5 intro">
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] text-white leading-[0.95]">${esc(p.title)}</h1>
        <p class="text-lg sm:text-xl text-slate-300 max-w-[52ch] leading-relaxed">${esc(p.tagline)}</p>
        ${meta ? `<p class="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-2.5 gap-y-1 text-sm font-medium text-slate-300">${meta}</p>` : ''}
        ${actions ? `<div class="flex flex-wrap items-center gap-3 pt-2">${actions}</div>` : ''}
        ${repoNote}
      </div>
      ${detailsPanel}
    </div>

    ${heroBlock}
    ${statsBlock}
    ${jumpBar}

    <section class="flex flex-col gap-5 scroll-mt-8" id="overview" aria-labelledby="overview-title">
      <h2 id="overview-title" class="${h2}">Overview</h2>
      <div class="flex flex-col gap-4 text-base sm:text-[17px] text-slate-300 leading-[1.75] max-w-[68ch]">
        ${p.overview.map((t) => `<p>${esc(t)}</p>`).join('')}
      </div>
    </section>

    ${storyBlock}

    <section class="flex flex-col gap-8 scroll-mt-8" id="how-it-works" aria-labelledby="how-title">
      <div class="flex flex-col gap-2">
        <h2 id="how-title" class="${h2}">How it works</h2>
        ${expandHint(p.highlights)}
      </div>
      ${cardGrid(p.highlights)}
    </section>

    ${bts.length ? `
    <section class="flex flex-col gap-8 scroll-mt-8" id="behind-the-scenes" aria-labelledby="bts-title">
      <div class="flex flex-col gap-2">
        <h2 id="bts-title" class="${h2}">Behind the scenes</h2>
        <p class="text-[15px] text-slate-400 max-w-[60ch]">The work around the code: hosting, domain, Google services, search and email.</p>
      </div>
      ${cardGrid(bts)}
    </section>` : ''}

    <section class="grid grid-cols-1 lg:grid-cols-12 gap-12 scroll-mt-8" id="features">
      <div class="lg:col-span-7 flex flex-col gap-5" aria-labelledby="features-title">
        <h2 id="features-title" class="${h2}">Features</h2>
        <ul class="tick-list ${p.features.length > 10 ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-8' : 'flex flex-col'} gap-3 text-[15px] text-slate-300 leading-relaxed">
          ${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}
        </ul>
      </div>
      <div class="lg:col-span-5 flex flex-col gap-5" aria-labelledby="stack-title">
        <h2 id="stack-title" class="${h2}">Built with</h2>
        <ul class="flex flex-wrap gap-2">
          ${p.stack.map((s) => `<li class="font-mono text-xs text-slate-300 px-2.5 py-1.5 rounded-md bg-surface-raised border border-surface-line">${esc(s)}</li>`).join('')}
        </ul>
      </div>
    </section>

    ${galleryBlock}

    <!-- Prev / next -->
    <nav class="w-full border-t border-surface-line pt-8" aria-label="More projects">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <a class="flex flex-col gap-1 text-left group" href="project.html?id=${encodeURIComponent(prev.id)}">
          <span class="inline-flex items-center gap-1 text-sm text-slate-400"><span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_back</span>Previous</span>
          <span class="text-base font-bold text-white group-hover:text-accent transition-colors">${esc(prev.title)}</span>
        </a>
        <a class="flex flex-col gap-1 text-left sm:text-right group sm:items-end" href="project.html?id=${encodeURIComponent(next.id)}">
          <span class="inline-flex items-center gap-1 text-sm text-slate-400">Next<span class="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_forward</span></span>
          <span class="text-base font-bold text-white group-hover:text-accent transition-colors">${esc(next.title)}</span>
        </a>
      </div>
    </nav>
  `;

  // some entries don't fill every section yet: drop the empty ones
  if (!p.overview.length) root.querySelector('[aria-labelledby="overview-title"]')?.remove();
  if (!p.highlights.length) root.querySelector('#how-it-works')?.remove();
  if (!p.features.length) root.querySelector('[aria-labelledby="features-title"]')?.remove();
  if (!p.stack.length) root.querySelector('[aria-labelledby="stack-title"]')?.remove();
  if (p.work) {
    const back = document.getElementById('back-link');
    if (back) back.setAttribute('href', 'index.html#work');
  }

  /* ---------- behaviour ---------- */
  const items = p.gallery.map((g) => ({ src: g.src, caption: g.caption }));
  root.querySelector('.hero-media')?.addEventListener('click', () =>
    Lightbox.open([{ src: p.hero, caption: p.title }], 0));

  const deckEl = document.getElementById('gallery-deck');
  if (deckEl && p.gallery.length) {
    const total = p.gallery.length;
    let activeIdx = 0;

    const counterEl = document.getElementById('gallery-counter');
    const typeEl = document.getElementById('gallery-media-type');
    const titleEl = document.getElementById('gallery-caption-title');
    const descEl = document.getElementById('gallery-caption-desc');
    const zoomBtn = document.getElementById('gallery-zoom');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');

    const presets = [
      { x: 0, y: 0, r: 0, s: 1, o: 1 },
      { x: 14, y: 10, r: 2.4, s: 0.96, o: 0.92 },
      { x: 26, y: 18, r: 4.5, s: 0.92, o: 0.78 },
      { x: 36, y: 24, r: 6.2, s: 0.88, o: 0.5 },
    ];

    const cardEls = p.gallery.map((g, i) => {
      const card = document.createElement('div');
      card.className = 'deck-card';
      card.dataset.index = String(i);
      card.innerHTML = isVideo(g.src)
        ? `<video src="${esc(g.src)}" muted loop playsinline preload="metadata" class="w-full h-full object-contain"></video>`
        : `<img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" decoding="async" draggable="false" />`;
      deckEl.appendChild(card);
      return card;
    });

    const syncDetail = () => {
      const g = p.gallery[activeIdx];
      const video = isVideo(g.src);
      if (counterEl) {
        counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      }
      if (typeEl) {
        typeEl.textContent = video ? 'Demo clip' : `Screen ${activeIdx + 1} of ${total}`;
      }
      if (titleEl) {
        titleEl.textContent = g.title || g.caption;
      }
      if (descEl) {
        const fallback = p.overview[0] || p.tagline;
        descEl.textContent = g.description || `${g.caption} — part of ${p.title}. ${fallback}`;
      }
    };

    const layoutDeck = () => {
      cardEls.forEach((card, i) => {
        const offset = (i - activeIdx + total) % total;
        const pStyle = presets[Math.min(offset, presets.length - 1)];
        const hidden = offset > 3;
        card.classList.toggle('is-top', offset === 0);
        card.style.zIndex = String(total - offset);
        card.style.opacity = hidden ? '0' : String(pStyle.o);
        card.style.pointerEvents = offset === 0 ? 'auto' : 'none';
        card.style.transform = `translate3d(${pStyle.x}px, ${pStyle.y}px, 0) rotate(${pStyle.r}deg) scale(${pStyle.s})`;

        const vid = card.querySelector('video');
        if (vid) {
          if (offset === 0 && !reduceMotion) vid.play().catch(() => {});
          else vid.pause();
        }
      });
      syncDetail();
    };

    const stepDeck = (dir) => {
      if (total <= 1) return;
      activeIdx = (activeIdx + dir + total) % total;
      layoutDeck();
    };

    prevBtn?.addEventListener('click', () => stepDeck(-1));
    nextBtn?.addEventListener('click', () => stepDeck(1));
    zoomBtn?.addEventListener('click', () => Lightbox.open(items, activeIdx));
    deckEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); stepDeck(1); }
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); stepDeck(-1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); Lightbox.open(items, activeIdx); }
    });

    // Drag / flick the top card in any direction
    let drag = null;
    deckEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      const topCard = cardEls[activeIdx];
      drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, dx: 0, dy: 0, card: topCard };
      topCard.classList.add('is-dragging');
      deckEl.setPointerCapture(e.pointerId);
    });
    deckEl.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = e.clientX - drag.sx;
      drag.dy = e.clientY - drag.sy;
      const rot = drag.dx * 0.06;
      drag.card.style.transform = `translate3d(${drag.dx}px, ${drag.dy}px, 0) rotate(${rot}deg)`;
    });
    const endDrag = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { dx, dy, card } = drag;
      drag = null;
      card.classList.remove('is-dragging');
      try { deckEl.releasePointerCapture(e.pointerId); } catch {}
      const dist = Math.hypot(dx, dy);
      if (dist < 6) {
        Lightbox.open(items, activeIdx);
        layoutDeck();
        return;
      }
      if (dist > 70 && total > 1) {
        const dir = dx < 0 ? 1 : -1;
        // Fling out briefly, then cycle to the bottom of the stack
        card.style.opacity = '0';
        card.style.transform = `translate3d(${dx * 2.2}px, ${dy * 2.2}px, 0) rotate(${dx * 0.12}deg)`;
        setTimeout(() => stepDeck(dir), 160);
      } else {
        layoutDeck();
      }
    };
    deckEl.addEventListener('pointerup', endDrag);
    deckEl.addEventListener('pointercancel', endDrag);

    layoutDeck();
  }

  root.querySelectorAll('[data-grid-card]').forEach((el, idx) => {
    const patternId = `proj-grid-pat-${idx}`;
    const width = 20;
    const height = 20;
    const x = -12;
    const y = 4;
    const squares = Array.from({ length: 5 }, () => [
      Math.floor(Math.random() * 4) + 7,
      Math.floor(Math.random() * 6) + 1,
    ]);
    const rects = squares
      .map(([sx, sy]) => `<rect stroke-width="0" width="${width + 1}" height="${height + 1}" x="${sx * width}" y="${sy * height}" />`)
      .join('');

    const bg = document.createElement('div');
    bg.className = 'grid-card-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = `
      <div class="grid-card-grad">
        <svg aria-hidden="true" class="grid-card-svg">
          <defs>
            <pattern id="${patternId}" width="${width}" height="${height}" patternUnits="userSpaceOnUse" x="${x}" y="${y}">
              <path d="M.5 ${height}V.5H${width}" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" stroke-width="0" fill="url(#${patternId})" />
          <svg x="${x}" y="${y}" class="overflow-visible">${rects}</svg>
        </svg>
      </div>`;
    el.prepend(bg);
  });

  initReveal(root);
})();
