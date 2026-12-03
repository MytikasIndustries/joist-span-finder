// Mytikas Steel site: small behaviours only. The pages work without it.
(() => {
  // Staging ribbon everywhere except the live address.
  if (location.hostname !== 'mytikassteel.com') {
    const r = document.getElementById('staging');
    if (r) r.hidden = false;
    document.documentElement.classList.add('is-staging');
  }

  // Phone menu.
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'CLOSE' : 'MENU';
    });
  }

  // Films play on click, with sound, from the poster.
  document.querySelectorAll('[data-film]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const frame = btn.closest('.frame');
      const v = document.createElement('video');
      v.src = btn.dataset.film;
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      v.setAttribute('preload', 'auto');
      frame.replaceChildren(v);
      v.play().catch(() => {});
    });
  });

  // Muted loops pause when the viewer prefers less motion.
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('video[autoplay]').forEach((v) => v.pause());
  }
})();
