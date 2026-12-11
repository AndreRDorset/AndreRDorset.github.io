(function () {
  'use strict';

  const nav = document.querySelector('.site-nav-shell');
  if (!nav) return;

  const toggle = nav.querySelector('.site-nav-toggle');
  const menu = nav.querySelector('.site-nav-menu');
  if (!toggle || !menu) return;

  function setOpen(isOpen) {
    nav.classList.toggle('site-nav-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setOpen(false); });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('site-nav-open')) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (event) {
    if (event.matches) setOpen(false);
  });
})();
