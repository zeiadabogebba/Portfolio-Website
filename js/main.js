/* =====================================================================
   main.js: homepage (index.html). Depends on projects-data.js + ui.js.
   ===================================================================== */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

/* ================= Project cards (from PROJECTS) ================= */
(function () {
  // big two-column layout for featured client work; image side alternates
  const featuredHTML = (p, i) => {
    const flip = i % 2 === 1;
    const fit = p.card.imagePos === 'center' ? 'object-center' : 'object-top';
    const facts = p.stats.slice(0, 3).map((s) => `
      <div>
        <dd class="text-2xl sm:text-3xl font-extrabold text-white tabular-nums tracking-tight leading-none">${esc(s.value)}</dd>
        <dt class="text-sm text-slate-400 mt-2">${esc(s.label)}</dt>
      </div>`).join('');
    return `
      <article class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <a href="project.html?id=${encodeURIComponent(p.id)}" class="group relative block lg:col-span-7 reveal ${flip ? 'wipe-flip lg:order-last' : ''}" aria-label="${esc(p.title)}: view project">
          <span class="absolute ${flip ? '-right-3 sm:-right-5' : '-left-3 sm:-left-5'} -bottom-3 sm:-bottom-5 w-3/5 h-3/4 rounded-2xl bg-accent" aria-hidden="true"></span>
          <span class="wipe relative block rounded-2xl overflow-hidden border border-white/10 bg-surface-sunken shadow-[0_30px_60px_-24px_rgba(2,4,10,0.9)]">
            <img src="${esc(p.hero)}" alt="${esc(p.title)}: home page" loading="lazy" decoding="async" class="w-full aspect-[16/10] object-contain object-center transition-transform duration-700 group-hover:scale-[1.02]" />
          </span>
        </a>
        <div class="lg:col-span-5">
          <p class="text-sm font-medium text-slate-400 mb-3">${esc(p.card.kicker)}</p>
          <h3 class="text-4xl sm:text-5xl font-extrabold text-white tracking-[-0.035em] leading-none mb-4">${esc(p.title)}</h3>
          <p class="text-lg text-slate-300 leading-relaxed mb-8 max-w-[40ch]">${esc(p.tagline)}</p>
          <dl class="grid grid-cols-3 gap-4 py-6 mb-8 border-y border-surface-line">${facts}</dl>
          <div class="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a class="press inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-surface text-sm font-bold hover:bg-accent-bright transition-colors" href="project.html?id=${encodeURIComponent(p.id)}">
              View project
              <span class="material-symbols-outlined text-[17px]" aria-hidden="true">arrow_forward</span>
            </a>
            ${p.live ? `<a class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white transition-colors" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Visit live site<span class="material-symbols-outlined text-[16px] text-slate-500" aria-hidden="true">open_in_new</span></a>` : ''}
          </div>
        </div>
      </article>`;
  };

  const gridFeatureCardHTML = (p) => {
    const c = p.card;
    const preview = p.hero
      ? `<img src="${esc(p.hero)}" alt="" loading="lazy" decoding="async" draggable="false" class="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.03]" />`
      : `<div class="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(232,166,64,0.12),transparent_60%)]">
           <span class="text-2xl font-bold text-white/80 tracking-tight px-6 text-center">${esc(p.title)}</span>
         </div>`;

    return `
      <article class="flex">
        <a href="project.html?id=${encodeURIComponent(p.id)}" data-grid-card draggable="false" class="spot relative overflow-hidden w-full p-6 flex flex-col hover:bg-surface-hover/60 transition-colors group">
          <div class="relative z-10 h-40 rounded-lg bg-surface-sunken overflow-hidden border border-surface-line/80 mb-5">${preview}</div>
          <div class="relative z-10 flex flex-col flex-1">
            <p class="text-xs font-medium text-slate-400 mb-2">${esc(c.kicker)}${c.badge ? ` <span class="text-slate-200">· ${esc(c.badge)}</span>` : ''}</p>
            <h4 class="text-lg font-bold text-white leading-snug mb-2">${esc(p.title)}</h4>
            <p class="text-sm text-slate-300 leading-relaxed mb-4">${esc(c.summary)}</p>
            <p class="font-mono text-xs text-slate-400 flex flex-wrap gap-x-3 gap-y-1 mb-5">${c.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</p>
            <span class="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent group-hover:text-accent-bright">
              View project
              <span class="material-symbols-outlined text-[17px] transition-transform group-hover:translate-x-1" aria-hidden="true">arrow_forward</span>
            </span>
          </div>
        </a>
      </article>`;
  };

  const workFeatured = document.getElementById('work-featured');
  const workMore = document.getElementById('work-more');
  if (workFeatured) workFeatured.innerHTML = PROJECTS.filter((p) => p.work && p.featured).map(featuredHTML).join('');
  if (workMore) workMore.innerHTML = PROJECTS.filter((p) => p.work && !p.featured && p.card).map(gridFeatureCardHTML).join('');

  // Inject SVG GridPattern overlay (adapted from GridFeatureCards) into all [data-grid-card] elements
  (function initGridPatterns() {
    const cards = document.querySelectorAll('[data-grid-card]');
    cards.forEach((el, idx) => {
      const patternId = `td-grid-pat-${idx}`;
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
  })();

  // personal and course projects: 3D Tumble Deck on the left, synced overview on the right
  const deckRoot = document.getElementById('proj-tumble-deck');
  const otherProjects = PROJECTS.filter((p) => p.card && !p.work);
  if (deckRoot && otherProjects.length) {
    initTumbleDeck({
      root: deckRoot,
      projects: otherProjects,
      aspect: 1.78,
      scrollPerCard: 240,
      depth: 5,
      prevBtn: document.getElementById('proj-prev'),
      nextBtn: document.getElementById('proj-next'),
      onActiveChange: (p, index, total) => {
        const counterEl = document.getElementById('proj-counter');
        const bodyEl = document.getElementById('proj-detail-body');
        const kickerEl = document.getElementById('proj-kicker');
        const titleEl = document.getElementById('proj-title');
        const overviewEl = document.getElementById('proj-overview');
        const tagsEl = document.getElementById('proj-tags');
        const linkEl = document.getElementById('proj-link');
        const githubEl = document.getElementById('proj-github');
        const liveEl = document.getElementById('proj-live');

        if (counterEl) {
          counterEl.textContent = `${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
        }

        const applyContent = () => {
          if (kickerEl) {
            kickerEl.innerHTML = `${esc(p.card.kicker)}${p.card.badge ? ` <span class="text-slate-200">· ${esc(p.card.badge)}</span>` : ''}`;
          }
          if (titleEl) titleEl.textContent = p.title;
          if (overviewEl) overviewEl.textContent = p.card.summary || (p.overview && p.overview[0]) || '';
          if (tagsEl) tagsEl.innerHTML = p.card.tags.map((t) => `<span>${esc(t)}</span>`).join('');
          if (linkEl) linkEl.href = `project.html?id=${encodeURIComponent(p.id)}`;
          if (liveEl) {
            if (p.live) {
              liveEl.href = p.live;
              liveEl.classList.remove('hidden');
            } else {
              liveEl.classList.add('hidden');
            }
          }
          if (githubEl) {
            if (p.github) {
              githubEl.href = p.github;
              githubEl.classList.remove('hidden');
            } else {
              githubEl.classList.add('hidden');
            }
          }
        };

        if (!bodyEl || bodyEl.dataset.currentId === undefined) {
          if (bodyEl) bodyEl.dataset.currentId = p.id;
          applyContent();
          return;
        }
        if (bodyEl.dataset.currentId === p.id) return;
        bodyEl.dataset.currentId = p.id;
        bodyEl.classList.add('swapping');
        clearTimeout(bodyEl._swapTimer);
        bodyEl._swapTimer = setTimeout(() => {
          applyContent();
          bodyEl.classList.remove('swapping');
        }, 120);
      },
    });
  }

  function initTumbleDeck({ root, projects, aspect = 1.78, scrollPerCard = 240, depth = 5, prevBtn, nextBtn, onActiveChange }) {
    const n = projects.length;
    const pool = n ? depth + 5 : 0;
    const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
    const wrap = (k, len) => (len ? ((k % len) + len) % len : 0);

    const fallAngle = (t) => {
      const u = clamp01(t);
      const land = 0.78;
      if (u <= land) {
        const k = u / land;
        return -90 * k * k * k;
      }
      const k = (u - land) / (1 - land);
      return -90 + 6 * Math.sin(Math.PI * k) * (1 - k);
    };

    const deckAdvance = (pos) => {
      const i = Math.floor(pos);
      const f = pos - i;
      const k = clamp01((f - 0.28) / 0.6);
      return i + k * k * (3 - 2 * k);
    };

    const cardPose = (k, pos) => {
      const t = pos - k;
      if (t >= 1) return { angle: -90, z: 0, lift: 0, opacity: 0, flat: true };
      if (t > 0) {
        const opacity = t > 0.78 ? clamp01(1 - (t - 0.78) / 0.22) : 1;
        return { angle: fallAngle(t), z: 0, lift: 0, opacity, flat: false };
      }
      const rel = k - deckAdvance(pos);
      const opacity = clamp01(depth + 1 - rel);
      return { angle: 0, z: -Math.max(rel, 0), lift: 0, opacity, flat: false };
    };

    root.classList.add('td-root');
    root.setAttribute('role', 'region');
    root.setAttribute('aria-roledescription', 'carousel');
    root.setAttribute('aria-label', 'Other projects showcase');
    root.tabIndex = 0;

    const scene = document.createElement('div');
    scene.className = 'td-scene';
    root.innerHTML = '';
    root.appendChild(scene);

    const liveNote = document.createElement('span');
    liveNote.className = 'sr-only';
    liveNote.setAttribute('aria-live', 'polite');
    liveNote.textContent = `${n} projects. Scroll, drag or press the arrow keys to flip through them. Click a card or press Enter to open it.`;
    root.appendChild(liveNote);

    const cardEls = [];
    const imgEls = [];
    const fallbackEls = [];
    const slotK = [];

    for (let j = 0; j < pool; j++) {
      const card = document.createElement('div');
      card.className = 'td-card';

      const img = document.createElement('img');
      img.alt = '';
      img.width = 720;
      img.height = Math.round(720 / aspect);
      img.draggable = false;
      img.decoding = 'async';

      const fallback = document.createElement('div');
      fallback.className = 'td-card-fallback hidden';

      card.appendChild(img);
      card.appendChild(fallback);
      scene.appendChild(card);
      cardEls.push(card);
      imgEls.push(img);
      fallbackEls.push(fallback);
      slotK.push(NaN);
    }

    const state = { pos: 0 };
    const geo = { h: 200, gap: 44 };
    let lastActiveIdx = -1;

    const notifyActive = (pos) => {
      const idx = wrap(Math.round(pos), n);
      if (idx !== lastActiveIdx) {
        lastActiveIdx = idx;
        onActiveChange?.(projects[idx], idx, n);
      }
    };

    const paint = () => {
      const { pos } = state;
      const { gap } = geo;
      const base = Math.floor(pos) - 2;
      for (let j = 0; j < pool; j++) {
        const el = cardEls[j];
        const img = imgEls[j];
        const fb = fallbackEls[j];
        const k = base + wrap(j - base, pool);
        if (slotK[j] !== k) {
          slotK[j] = k;
          const proj = projects[wrap(k, n)];
          if (proj.hero) {
            img.src = proj.hero;
            img.alt = proj.title;
            const pos = proj.card.imagePos;
            img.style.objectPosition = pos === 'center' ? '50% 50%' : !pos || pos === 'top' ? '50% 0%' : pos;
            img.style.objectFit = proj.card.deckFit || '';
            img.classList.remove('hidden');
            fb.classList.add('hidden');
          } else {
            img.removeAttribute('src');
            img.classList.add('hidden');
            fb.innerHTML = `<span class="text-xs font-mono text-accent mb-2">${esc(proj.card.kicker)}</span><span class="text-xl sm:text-2xl font-bold text-white tracking-tight">${esc(proj.title)}</span>`;
            fb.classList.remove('hidden');
          }
        }
        const p = cardPose(k, pos);
        el.style.transform = `translate3d(0, ${-p.lift}px, ${p.z * gap}px) rotateX(${p.angle}deg)`;
        el.style.opacity = String(p.opacity);
        el.style.visibility = p.opacity > 0 ? 'visible' : 'hidden';
        const shade = p.flat ? 0.06 : (-p.angle / 90) * 0.06;
        el.style.setProperty('--td-shade', String(shade));
      }
    };

    const fit = () => {
      const W0 = root.clientWidth;
      const H0 = root.clientHeight;
      const wFrac = W0 < 420 ? 0.96 : 0.95;
      const h = Math.max(80, Math.min((W0 * wFrac) / aspect, H0 * 0.62, 620));
      const w = h * aspect;
      const top = H0 / 2 - 0.48 * h;
      geo.h = h;
      geo.gap = 0.24 * h;
      scene.style.perspective = `${6 * h}px`;
      scene.style.perspectiveOrigin = `50% ${top - 1.66 * h}px`;
      root.style.setProperty('--td-w', `${w}px`);
      root.style.setProperty('--td-h', `${h}px`);
      root.style.setProperty('--td-top', `${top}px`);
      paint();
    };

    fit();
    if ('ResizeObserver' in window) {
      new ResizeObserver(fit).observe(root);
    } else {
      window.addEventListener('resize', fit);
    }

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasGsap = typeof window.gsap !== 'undefined' && window.gsap.ticker;
    let target = state.pos;
    let running = false;
    let rafId = 0;
    let lastTime = 0;
    let idle;
    let acc = 0;

    const stepFrame = (dt) => {
      state.pos += (target - state.pos) * (1 - Math.exp(-dt * 9));
      if (Math.abs(target - state.pos) < 2e-3) {
        state.pos = target;
        stopLoop();
      }
      paint();
    };

    const onGsapTick = () => {
      const dt = window.gsap.ticker.deltaRatio(60) / 60;
      stepFrame(dt);
    };

    const onRafTick = (now) => {
      if (!running) return;
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;
      stepFrame(dt);
      if (running) rafId = requestAnimationFrame(onRafTick);
    };

    const startLoop = () => {
      if (running) return;
      running = true;
      if (hasGsap) {
        window.gsap.ticker.add(onGsapTick);
      } else {
        lastTime = 0;
        rafId = requestAnimationFrame(onRafTick);
      }
    };

    const stopLoop = () => {
      running = false;
      if (hasGsap) {
        window.gsap.ticker.remove(onGsapTick);
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const push = (to) => {
      target = Math.max(Math.round(state.pos) - 3, Math.min(Math.round(state.pos) + 3, to));
      notifyActive(target);
      if (reduce) {
        state.pos = target;
        paint();
      } else {
        startLoop();
      }
    };

    const settle = (bias = 0) =>
      push(bias > 0 ? Math.floor(target + 0.7) : bias < 0 ? Math.ceil(target - 0.7) : Math.round(target));

    const step = (dir) => push(Math.round(target) + dir);

    root.addEventListener('wheel', (e) => {
      e.preventDefault();
      const scale = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? root.clientHeight : 1;
      const d = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * scale;
      if (reduce) {
        acc += d;
        while (Math.abs(acc) >= scrollPerCard) {
          const dir = Math.sign(acc);
          acc -= dir * scrollPerCard;
          push(target + dir);
        }
        return;
      }
      push(target + d / scrollPerCard);
      clearTimeout(idle);
      idle = setTimeout(() => settle(Math.sign(d)), 140);
    }, { passive: false });

    let drag = null;
    let dragged = false;
    root.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      drag = { id: e.pointerId, y: e.clientY, travel: 0, last: 0 };
      dragged = false;
      clearTimeout(idle);
    });
    root.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dy = drag.y - e.clientY;
      drag.y = e.clientY;
      drag.travel += Math.abs(dy);
      if (dy) drag.last = Math.sign(dy);
      if (drag.travel > 6 && !dragged) {
        dragged = true;
        root.setPointerCapture(e.pointerId);
      }
      if (dragged && !reduce) push(target + dy / (geo.h * 1.1));
    });
    const onUp = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (dragged) {
        if (reduce) push(Math.round(target) + (drag.last || 0));
        else settle(drag.last);
      }
      drag = null;
    };
    root.addEventListener('pointerup', onUp);
    root.addEventListener('pointercancel', onUp);

    const openProject = (proj) => {
      if (proj) window.location.href = `project.html?id=${encodeURIComponent(proj.id)}`;
    };

    // a tap/click on a card opens that project; a drag only flips the deck
    root.addEventListener('click', (e) => {
      if (dragged) return;
      const card = e.target.closest('.td-card');
      const j = card ? cardEls.indexOf(card) : -1;
      if (j >= 0 && !Number.isNaN(slotK[j])) openProject(projects[wrap(slotK[j], n)]);
      else step(1);
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        openProject(projects[wrap(Math.round(target), n)]);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        step(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        step(-1);
      }
    });

    if (prevBtn) prevBtn.addEventListener('click', () => step(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => step(1));

    notifyActive(0);
    paint();
  }
})();

/* ================= Active nav link ================= */
(function () {
  const links = [...document.querySelectorAll('.nav-link')];
  const ids = [...new Set(links.map((l) => l.getAttribute('href').slice(1)))];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
  if (!('IntersectionObserver' in window)) return;
  // a section counts as current while it crosses a band just above the viewport middle
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => {
        const on = l.getAttribute('href') === '#' + e.target.id;
        l.classList.toggle('active', on);
        if (on) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  sections.forEach((s) => io.observe(s));
})();

/* ================= Mobile menu ================= */
(function () {
  const btn = document.getElementById('menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  menu.querySelectorAll('a').forEach((a, i) => a.style.setProperty('--i', i));
  const setOpen = (open) => {
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  btn.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (menu.classList.contains('open') && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
})();

/* ================= Team Lanyard Rail (Certifications) ================= */
(function () {
  const container = document.getElementById('cert-lanyard-rails');
  if (!container) return;

  const CERTS = [
    {
      issuer: 'NVIDIA',
      title: 'NVIDIA-Certified Associate: Generative AI LLMs',
      date: 'Dec 2026',
      details: 'Proctored NVIDIA certification exam covering LLM foundations, data preparation, deployment and monitoring, and evaluation and responsible AI. Valid through Dec 2028. Credential ID: 204492236.',
      imgs: ['assets/certs/nvidia-genai-llms.webp'],
      captions: ['NVIDIA-Certified Associate: Generative AI LLMs'],
    },
    {
      issuer: 'NASA Space Apps Cairo',
      title: 'Space Apps Hackathon: Galactic Problem Solver',
      date: 'Nov 2026',
      details: 'Awarded for building and presenting a working solution under hackathon deadlines at the 2026 NASA Space Apps Challenge in Cairo.',
      imgs: ['assets/certs/nasa-space-apps.webp'],
      captions: ['NASA Space Apps Cairo: Galactic Problem Solver, 2026 NASA Space Apps Challenge'],
    },
    {
      issuer: 'MIU and Red Hat',
      title: 'Red Hat Administration (RH124 and DO188)',
      date: 'Nov 2026',
      details: 'Continuing Education Center track covering Red Hat Enterprise Linux administration and containerized application workflows.',
      imgs: ['assets/certs/miu-redhat.webp'],
      captions: ['MIU Continuing Education Center: Red Hat Administration (RH124 and DO188)'],
    },
    {
      issuer: 'Red Hat Academy',
      title: 'OpenShift Development I: Containers with Podman (DO188)',
      date: 'Nov 2026',
      details: 'Red Hat DO188 v4.18: building, running, networking, and troubleshooting Linux containers with Podman and OpenShift.',
      imgs: ['assets/certs/redhat-do188.webp'],
      captions: ['Red Hat: OpenShift Development I, Introduction to Containers with Podman (DO188), version 4.18'],
    },
    {
      issuer: 'Red Hat Academy',
      title: 'System Administration I (RH124)',
      date: 'Nov 2026',
      details: 'Red Hat RH124 v10: essential RHEL command-line administration, permissions, systemd services, storage, and networking.',
      imgs: ['assets/certs/redhat-rh124.webp'],
      captions: ['Red Hat: System Administration I (RH124), version 10'],
    },
    {
      issuer: 'MIU and Huawei',
      title: 'HCIA-AI course, Continuing Education Center',
      date: 'May 2026',
      details: 'University track delivered with Huawei covering Python for AI, machine learning algorithms, and neural network fundamentals.',
      imgs: ['assets/certs/miu-hcia.webp'],
      captions: ['MIU and Huawei, Continuing Education Center: HCIA-AI'],
    },
    {
      issuer: 'PathLine Training Academy',
      title: 'Web Development, Levels 0, 1 and 2 (3 certificates)',
      date: 'Feb–May 2026',
      details: 'Three-level full-stack web development program covering HTML/CSS, JavaScript, backend APIs, and database-driven apps.',
      imgs: ['assets/certs/pathline-l0.webp', 'assets/certs/pathline-l1.webp', 'assets/certs/pathline-l2.webp'],
      captions: [
        'PathLine Academy: Web Development Level 0',
        'PathLine Academy: Web Development Level 1',
        'PathLine Academy: Web Development Level 2',
      ],
    },
    {
      issuer: 'AWS Academy',
      title: 'Generative AI Foundations',
      date: 'Apr 2026',
      details: 'Foundation models, prompt engineering, retrieval-augmented generation (RAG), and responsible deployment on AWS.',
      imgs: ['assets/certs/aws-genai.webp'],
      captions: ['AWS Academy: Generative AI Foundations'],
    },
    {
      issuer: 'AWS Academy',
      title: 'Machine Learning Foundations',
      date: 'Apr 2026',
      details: 'Supervised and unsupervised learning pipelines, feature engineering, model evaluation, and managed ML services on AWS.',
      imgs: ['assets/certs/aws-ml.webp'],
      captions: ['AWS Academy: Machine Learning Foundations'],
    },
    {
      issuer: 'NVIDIA Deep Learning Institute',
      title: 'Fundamentals of Deep Learning',
      date: 'Feb 2026',
      details: 'Hands-on training in CNNs, transfer learning, data augmentation, and training deep neural networks. Credential ID: 1tO0Ys3ITkGJkXM3sgBKrQ.',
      imgs: ['assets/certs/nvidia.webp'],
      captions: ['NVIDIA Deep Learning Institute: Fundamentals of Deep Learning'],
    },
    {
      issuer: 'Huawei Certified',
      title: 'HCIA-AI V4.0',
      date: 'Feb 2026',
      details: 'Official Huawei certification in AI architecture, MindSpore basics, machine learning, and deep learning. Credential ID: ICT20260222010123.',
      imgs: ['assets/certs/hcia.webp'],
      captions: ['Huawei: HCIA-AI V4.0'],
    },
    {
      issuer: 'Misr International University',
      title: 'Digital Logic Design: best project of the semester',
      date: 'Oct 2025',
      details: 'Recognized for AQUAMIND, an Arduino-based automated water-tank level controller and logic system.',
      imgs: ['assets/certs/dld.webp'],
      captions: ['MIU: Digital Logic Design, best project of the semester'],
    },
    {
      issuer: 'The United Bank of Egypt',
      title: 'Internship certificate, IT team',
      date: 'Jul 2025',
      details: 'Summer IT internship supporting core banking systems, infrastructure operations, and enterprise technical support.',
      imgs: ['assets/certs/ub-internship.webp'],
      captions: ['The United Bank of Egypt: internship certificate, IT team'],
    },
  ];

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // four badges per rail on wider screens; two on phones so every badge hangs from a rail and stays in view
  const perRail = window.matchMedia('(min-width: 768px)').matches ? 4 : 2;
  const rows = [];
  for (let i = 0; i < CERTS.length; i += perRail) rows.push(CERTS.slice(i, i + perRail));
  const allRails = [];

  rows.forEach((group) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'lanyard-row';

    const barEl = document.createElement('div');
    barEl.className = 'lanyard-rail-bar';
    barEl.setAttribute('aria-hidden', 'true');
    rowEl.appendChild(barEl);

    const trackEl = document.createElement('div');
    trackEl.className = 'lanyard-rail-track';
    rowEl.appendChild(trackEl);
    container.appendChild(rowEl);

    const badges = [];

    group.forEach((cert) => {
      const slot = document.createElement('div');
      slot.className = 'lanyard-slot';

      const clip = document.createElement('div');
      clip.className = 'lanyard-clip';
      clip.setAttribute('aria-hidden', 'true');

      const cord = document.createElement('div');
      cord.className = 'lanyard-cord';
      cord.setAttribute('aria-hidden', 'true');

      const rig = document.createElement('div');
      rig.className = 'lanyard-rig';

      const card = document.createElement('div');
      card.className = 'lanyard-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-pressed', 'false');
      card.setAttribute('aria-label', `${cert.title} by ${cert.issuer}. Click to flip.`);

      card.innerHTML = `
        <div class="lanyard-face lanyard-front">
          <div class="lanyard-hole" aria-hidden="true"></div>
          <div class="lanyard-thumb">
            <img src="${esc(cert.imgs[0])}" alt="${esc(cert.title)}" loading="lazy" decoding="async" draggable="false" />
          </div>
          <p class="font-mono text-[10px] uppercase tracking-wider text-accent truncate mb-1">${esc(cert.issuer)}</p>
          <h3 class="text-[13px] font-bold text-white leading-snug line-clamp-2">${esc(cert.title)}</h3>
          <div class="mt-auto pt-2.5 flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] text-slate-400 tabular-nums truncate">${esc(cert.date)}</span>
            <button type="button" class="lanyard-view-btn shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-surface-line bg-surface text-[11px] font-semibold text-slate-200 hover:border-accent/60 hover:text-accent transition-colors">
              <span class="material-symbols-outlined text-[13px]" aria-hidden="true">zoom_in</span>
              View
            </button>
          </div>
        </div>
        <div class="lanyard-face lanyard-back">
          <div class="lanyard-hole" aria-hidden="true"></div>
          <p class="font-mono text-[10px] uppercase tracking-wider text-accent truncate mb-1">${esc(cert.issuer)}</p>
          <h3 class="text-[13px] font-bold text-white leading-snug mb-2">${esc(cert.title)}</h3>
          <p class="text-[12px] text-slate-300 leading-relaxed mb-3 overflow-hidden">${esc(cert.details)}</p>
          <div class="mt-auto pt-2 border-t border-surface-line/80 flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] text-slate-400 tabular-nums truncate">${esc(cert.date)}</span>
            <button type="button" class="lanyard-view-btn shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-accent text-surface text-[11px] font-bold hover:bg-accent-bright transition-colors">
              <span class="material-symbols-outlined text-[13px]" aria-hidden="true">zoom_in</span>
              View${cert.imgs.length > 1 ? ` (${cert.imgs.length})` : ''}
            </button>
          </div>
        </div>`;

      rig.appendChild(card);
      slot.appendChild(clip);
      slot.appendChild(cord);
      slot.appendChild(rig);
      trackEl.appendChild(slot);

      const state = {
        rig,
        cord,
        card,
        x: 0,
        vx: 0,
        y: 0,
        vy: 0,
        angle: 0,
        vAngle: 0,
        dragging: false,
      };
      badges.push(state);

      card.querySelectorAll('.lanyard-view-btn').forEach((viewBtn) => {
        viewBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
        viewBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const items = cert.imgs.map((src, i) => ({
            src,
            caption: cert.captions[i] || cert.captions[0] || cert.title,
          }));
          Lightbox.open(items, 0);
        });
      });

      const toggleFlip = () => {
        const flipped = card.classList.toggle('is-flipped');
        card.setAttribute('aria-pressed', String(flipped));
      };

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFlip();
        }
      });

      if (!reduce) {
        rig.addEventListener('pointerenter', (e) => {
          if (state.dragging) return;
          const r = rig.getBoundingClientRect();
          const side = e.clientX < r.left + r.width / 2 ? 1 : -1;
          state.vAngle += side * 26;
          wakeLoop();
        });

        let startX = 0;
        let startY = 0;
        let lastX = 0;
        let travel = 0;
        let pid = null;

        rig.addEventListener('pointerdown', (e) => {
          if (e.button !== 0) return;
          pid = e.pointerId;
          state.dragging = true;
          startX = e.clientX - state.x;
          startY = e.clientY - state.y;
          lastX = e.clientX;
          travel = 0;
          rig.setPointerCapture(pid);
          wakeLoop();
        });

        rig.addEventListener('pointermove', (e) => {
          if (!state.dragging || e.pointerId !== pid) return;
          const nx = Math.max(-64, Math.min(64, e.clientX - startX));
          const ny = Math.max(-10, Math.min(48, e.clientY - startY));
          const dx = e.clientX - lastX;
          lastX = e.clientX;
          travel += Math.abs(dx) + Math.abs(ny - state.y);
          state.x = nx;
          state.y = ny;
          state.vAngle += dx * 0.45;
        });

        const endDrag = (e) => {
          if (!state.dragging || e.pointerId !== pid) return;
          state.dragging = false;
          try { rig.releasePointerCapture(pid); } catch {}
          if (travel < 6) toggleFlip();
          wakeLoop();
        };

        rig.addEventListener('pointerup', endDrag);
        rig.addEventListener('pointercancel', endDrag);
      } else {
        card.addEventListener('click', toggleFlip);
      }
    });

    allRails.push(badges);
  });

  if (reduce) return;

  let rafId = 0;
  let running = false;

  function wakeLoop() {
    if (running) return;
    running = true;
    rafId = requestAnimationFrame(tick);
  }

  function tick() {
    let active = false;
    const dt = 1 / 60;

    allRails.forEach((badges) => {
      // Neighbor collision nudging along the rail
      for (let i = 0; i < badges.length - 1; i++) {
        const a = badges[i];
        const b = badges[i + 1];
        const gap = b.x - a.x + 14;
        if (gap < 0) {
          const push = -gap * 0.35;
          if (!a.dragging) { a.vx -= push * 18; a.vAngle -= push * 3.5; }
          if (!b.dragging) { b.vx += push * 18; b.vAngle += push * 3.5; }
        }
      }

      badges.forEach((b) => {
        if (!b.dragging) {
          // Spring back to rail anchor (x=0, y=0, angle=0)
          const ax = -b.x * 160 - b.vx * 14;
          const ay = -b.y * 190 - b.vy * 15;
          const aa = -b.angle * 95 - b.vAngle * 7.5 - b.vx * 0.35;
          b.vx += ax * dt;
          b.vy += ay * dt;
          b.vAngle += aa * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.angle += b.vAngle * dt;
        } else {
          // Gentle pendulum damping while held
          const aa = -b.angle * 60 - b.vAngle * 8;
          b.vAngle += aa * dt;
          b.angle += b.vAngle * dt;
        }

        const moving =
          b.dragging ||
          Math.abs(b.x) > 0.05 ||
          Math.abs(b.y) > 0.05 ||
          Math.abs(b.angle) > 0.05 ||
          Math.abs(b.vx) > 0.1 ||
          Math.abs(b.vy) > 0.1 ||
          Math.abs(b.vAngle) > 0.1;

        if (moving) active = true;
        else {
          b.x = 0; b.y = 0; b.angle = 0;
          b.vx = 0; b.vy = 0; b.vAngle = 0;
        }

        b.rig.style.transform = `translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) rotate(${b.angle.toFixed(2)}deg)`;
        const cordLen = Math.hypot(b.x, 30 + b.y);
        const cordAngle = Math.atan2(-b.x, 30 + b.y) * (180 / Math.PI);
        b.cord.style.transform = `rotate(${cordAngle.toFixed(2)}deg) scaleY(${(cordLen / 30).toFixed(3)})`;
      });
    });

    if (active) rafId = requestAnimationFrame(tick);
    else running = false;
  }
})();

/* ================= Copy email ================= */
(function () {
  const btn = document.getElementById('copy-email');
  const label = document.getElementById('copy-label');
  const status = document.getElementById('copy-status');
  if (!btn) return;
  // crossfade the label: fade out, swap text, fade back in
  const swap = (text) => {
    label.classList.add('swapping');
    setTimeout(() => { label.textContent = text; label.classList.remove('swapping'); }, 150);
  };
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.email);
      swap('Copied');
      status.textContent = 'Email address copied to clipboard';
      btn.classList.add('border-accent');
      setTimeout(() => {
        swap('Copy address');
        status.textContent = '';
        btn.classList.remove('border-accent');
      }, 2500);
    } catch { window.location.href = 'mailto:' + btn.dataset.email; }
  });
})();

/* ================= Experience timeline: light each marker as the rail reaches it ================= */
(function () {
  const items = [...document.querySelectorAll('.timeline-item')];
  if (!items.length) return;
  const drawn = !reduceMotion && window.CSS && CSS.supports('animation-timeline: view()');
  if (!drawn || !('IntersectionObserver' in window)) {
    items.forEach((i) => i.classList.add('lit'));
    return;
  }
  // a marker is lit once its row's top has passed the middle of the screen
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle('lit', e.boundingClientRect.top < window.innerHeight / 2));
  }, { rootMargin: '-50% 0px -50% 0px' });
  items.forEach((i) => io.observe(i));
})();

/* ================= Spotlight hover: track the cursor inside .spot cards ================= */
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest && e.target.closest('.spot');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ================= Orbiting Skills ================= */
(function () {
  const stage = document.getElementById('orbiting-skills');
  if (!stage) return;

  const INNER_SKILLS = [
    {
      name: 'JavaScript',
      label: 'JS',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h18v18H3V3zm10.5 13.7c0 1.4-.8 2.2-2.1 2.2-.9 0-1.6-.4-2-1.1l1.1-.7c.2.4.5.6.9.6.4 0 .7-.2.7-.8v-4.2h1.4v4zm4.8.2c0 1.3-.9 2-2.3 2-1.2 0-2-.5-2.4-1.3l1.1-.7c.3.5.7.8 1.3.8.5 0 .9-.2.9-.6 0-.4-.3-.6-1-.9l-.4-.2c-1-.4-1.6-1-1.6-2 0-1.1.9-1.9 2.2-1.9.9 0 1.6.3 2.1 1l-1.1.7c-.2-.4-.5-.6-.9-.6-.4 0-.7.2-.7.6 0 .4.2.5.9.8l.4.2c1.2.5 1.5 1 1.5 2.1z"/></svg>',
    },
    {
      name: 'Node.js',
      label: 'Node',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3.5 7v10L12 22l8.5-5V7L12 2z"/><path d="M9.5 15.5V9.5l5 5V9.5"/></svg>',
    },
    {
      name: 'Express',
      label: 'Ex',
      icon: null,
    },
    {
      name: 'MongoDB',
      label: 'Mongo',
      icon: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.3 2.2c-.2-.3-.4-.3-.6 0C10.5 4.2 6.8 8.3 6.8 13.4c0 3.7 2.2 6.4 4.6 7.4v1.5h1.2v-1.5c2.4-1 4.6-3.7 4.6-7.4 0-5.1-3.7-9.2-4.9-11.2zm-.3 17.3c-.4-.3-.6-.7-.6-1.2V9.5c0-.3.3-.5.6-.5s.6.2.6.5v8.8c0 .5-.2.9-.6 1.2z"/></svg>',
    },
    {
      name: 'MySQL',
      label: 'MySQL',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="7.5" ry="3"/><path d="M4.5 5.5v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V5.5"/><path d="M4.5 12v6.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V12"/></svg>',
    },
  ];

  const OUTER_SKILLS = [
    {
      name: 'HTML & CSS',
      label: 'HTML',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3z"/><path d="M8.5 8h7l-.4 4H9l.2 2.5 2.8.8 2.8-.8.2-1.5"/></svg>',
    },
    {
      name: 'Git',
      label: 'Git',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="8" r="2.2"/><circle cx="6" cy="18" r="2.2"/><path d="M6 8.2v7.6"/><path d="M18 10.2c0 3.5-12 1.8-12 5.6"/></svg>',
    },
    {
      name: 'PWAs & Web Push',
      label: 'PWA',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    },
    {
      name: 'PostgreSQL',
      label: 'PG',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10c0-3.3 2.2-6 5-6s5 2.7 5 6c0 2.6-1 4.5-2 5.8-.4.5-.6 1.2-.6 2.2 0 1.1-.6 2-1.4 2-.8 0-1.2-.7-1.2-1.6v-2.2"/><path d="M7 10c-1.8 0-3 1.3-3 3s1.2 3 3 3"/><path d="M17 10c1.8 0 3 1.3 3 3s-1.2 3-3 3"/><circle cx="10.2" cy="9.5" r=".7" fill="currentColor"/><circle cx="13.8" cy="9.5" r=".7" fill="currentColor"/></svg>',
    },
    {
      name: 'PHP & Laravel',
      label: 'PHP',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7v10l5 3 6-3.5V10l5-3-5-3-6 3.5"/><path d="M9 14l6-3.5"/><path d="M9 20v-6.5"/></svg>',
    },
    {
      name: 'Java',
      label: 'Java',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a3 3 0 0 1 0 6h-1"/><path d="M5 8h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V8z"/><path d="M8 2s1 1.5 0 3"/><path d="M12 2s1 1.5 0 3"/></svg>',
    },
    {
      name: 'C++',
      label: 'C++',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 3.5 7v10L12 22l8.5-5V7L12 2z"/><path d="M10.5 14.5a3 3 0 1 1 0-5"/><path d="M13.5 12h3"/><path d="M15 10.5v3"/></svg>',
    },
    {
      name: 'Linux & RHEL',
      label: 'RHEL',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>',
    },
  ];

  stage.innerHTML = `
    <div class="orbit-ring orbit-ring-outer" aria-hidden="true"></div>
    <div class="orbit-ring orbit-ring-inner" aria-hidden="true"></div>
    <div class="orbit-center">
      <span id="orbit-center-tag" class="font-mono text-xs font-bold text-accent">&lt;ZA/&gt;</span>
      <span id="orbit-center-name" class="text-[11px] font-medium text-slate-300 leading-tight mt-0.5">Core Stack</span>
    </div>
    <div class="orbit-track orbit-track-inner"></div>
    <div class="orbit-track orbit-track-outer"></div>
  `;

  const centerTag = stage.querySelector('#orbit-center-tag');
  const centerName = stage.querySelector('#orbit-center-name');
  const innerTrack = stage.querySelector('.orbit-track-inner');
  const outerTrack = stage.querySelector('.orbit-track-outer');

  const mountRing = (track, list, radiusPct) => {
    list.forEach((skill, i) => {
      const deg = (360 / list.length) * i - 90;
      const rad = (deg * Math.PI) / 180;
      const x = 50 + radiusPct * Math.cos(rad);
      const y = 50 + radiusPct * Math.sin(rad);

      const item = document.createElement('div');
      item.className = 'orbit-item';
      item.style.left = `${x.toFixed(2)}%`;
      item.style.top = `${y.toFixed(2)}%`;

      const badge = document.createElement('button');
      badge.type = 'button';
      badge.className = 'orbit-badge';
      badge.innerHTML = skill.icon || esc(skill.label);
      badge.setAttribute('aria-label', skill.name);
      badge.title = skill.name;

      const show = () => {
        if (centerTag) centerTag.textContent = skill.label;
        if (centerName) centerName.textContent = skill.name;
      };
      const reset = () => {
        if (centerTag) centerTag.textContent = '<ZA/>';
        if (centerName) centerName.textContent = 'Core Stack';
      };

      badge.addEventListener('mouseenter', show);
      badge.addEventListener('focus', show);
      badge.addEventListener('mouseleave', reset);
      badge.addEventListener('blur', reset);

      item.appendChild(badge);
      track.appendChild(item);
    });
  };

  mountRing(innerTrack, INNER_SKILLS, 28);
  mountRing(outerTrack, OUTER_SKILLS, 46);
})();

initReveal();
