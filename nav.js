/* Whole Healing v2 — single-button menu overlay */
(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.nav-menu-btn');
    var overlay = document.querySelector('.menu-overlay');
    var closeBtn = overlay ? overlay.querySelector('.menu-close') : null;
    if (!btn || !overlay) return;

    function setOpen(open) {
      overlay.classList.toggle('open', open);
      overlay.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    btn.addEventListener('click', function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) setOpen(false);
    });
  });
})();
