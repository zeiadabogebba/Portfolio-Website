/* =====================================================================
   ui.js — shared building blocks used by both pages:
   scroll reveal and a media lightbox.
   ===================================================================== */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ================= Reveal on scroll =================
   Children of a [data-stagger] container cascade in 50ms apart. */
function initReveal(root = document) {
  root.querySelectorAll('[data-stagger]').forEach((group) => {
    [...group.children].filter((c) => c.classList.contains('reveal'))
      .forEach((c, i) => c.style.setProperty('--i', i % 8));
  });
  const els = root.querySelectorAll('.reveal:not(.visible)');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  els.forEach((el) => io.observe(el));
}

/* ================= Lightbox =================
   Lightbox.open([{ src, caption }], startIndex) — images and videos. */
const Lightbox = (function () {
  const isVideo = (src) => /\.(mp4|webm|mov|ogg)$/i.test(src || '');
  let items = [], idx = 0, lastFocus = null, built = false;
  let lb, img, video, caption, counter, prevBtn, nextBtn, closeBtn;

  function build() {
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Media viewer');
    lb.innerHTML = `
      <button type="button" class="lb-close" aria-label="Close viewer"><span class="material-symbols-outlined" aria-hidden="true">close</span></button>
      <button type="button" class="lb-arrow lb-prev" aria-label="Previous"><span class="material-symbols-outlined" aria-hidden="true">chevron_left</span></button>
      <figure class="lb-figure">
        <img class="lb-media" alt="" />
        <video class="lb-media hidden" muted loop playsinline controls></video>
        <figcaption class="lb-caption"></figcaption>
      </figure>
      <button type="button" class="lb-arrow lb-next" aria-label="Next"><span class="material-symbols-outlined" aria-hidden="true">chevron_right</span></button>
      <p class="lb-counter"></p>`;
    document.body.appendChild(lb);
    img = lb.querySelector('img');
    video = lb.querySelector('video');
    caption = lb.querySelector('.lb-caption');
    counter = lb.querySelector('.lb-counter');
    prevBtn = lb.querySelector('.lb-prev');
    nextBtn = lb.querySelector('.lb-next');
    closeBtn = lb.querySelector('.lb-close');

    prevBtn.addEventListener('click', () => show(idx - 1));
    nextBtn.addEventListener('click', () => show(idx + 1));
    closeBtn.addEventListener('click', close);
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb-figure')) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft' && items.length > 1) show(idx - 1);
      if (e.key === 'ArrowRight' && items.length > 1) show(idx + 1);
      if (e.key === 'Tab') trapFocus(e);
    });
    built = true;
  }

  function trapFocus(e) {
    const f = [...lb.querySelectorAll('button, video[controls]')].filter((el) => !el.hidden && !el.classList.contains('hidden'));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function show(i) {
    idx = (i + items.length) % items.length;
    const { src, caption: cap = '' } = items[idx];
    if (isVideo(src)) {
      img.classList.add('hidden');
      img.removeAttribute('src');
      video.src = src;
      video.classList.remove('hidden');
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
      video.removeAttribute('src');
      video.classList.add('hidden');
      img.src = src;
      img.alt = cap || 'Enlarged image';
      img.classList.remove('hidden');
    }
    caption.textContent = cap;
    caption.hidden = !cap;
    const multi = items.length > 1;
    prevBtn.hidden = !multi;
    nextBtn.hidden = !multi;
    counter.hidden = !multi;
    counter.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  }

  function open(list, start = 0) {
    if (!built) build();
    items = list;
    lastFocus = document.activeElement;
    show(start);
    void lb.offsetWidth; // commit the closed state so the first open transitions
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus({ preventScroll: true });
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    video.pause();
    lastFocus?.focus({ preventScroll: true });
  }

  return { open };
})();
