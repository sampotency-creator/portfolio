/* ==========================================================================
   Sampotency Okoh portfolio
   Navigation, scroll reveal, project case studies, small conveniences.
   No dependencies.
   ========================================================================== */

(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- header */

  var header = doc.querySelector('.site-header');
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------- mobile menu */

  var toggle = doc.getElementById('menu-toggle');
  var menu = doc.getElementById('mobile-menu');

  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.hidden = !open;
    doc.body.classList.toggle('is-locked', open);
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080) setMenu(false);
    });
  }

  /* ------------------------------------------------------- active nav link */

  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav__link'));
  var navMap = {};
  navLinks.forEach(function (link) {
    var id = (link.getAttribute('href') || '').replace('#', '');
    if (id) navMap[id] = link;
  });

  var watched = ['home', 'about', 'skills', 'projects', 'experience', 'contact']
    .map(function (id) { return doc.getElementById(id); })
    .filter(Boolean);

  function markActive(id) {
    navLinks.forEach(function (link) {
      var isActive = link === navMap[id];
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && watched.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) markActive(entry.target.id);
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    watched.forEach(function (section) { spy.observe(section); });
  }

  /* ------------------------------------------------------- scroll reveal */

  var revealItems = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));

  if (!('IntersectionObserver' in window) || reduceMotion) {
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  } else {
    var revealer = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    revealItems.forEach(function (item) { revealer.observe(item); });
  }

  /* ----------------------------------------------------- project dialogs */

  var openButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-dialog]'));

  openButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var dialog = doc.getElementById(button.getAttribute('data-dialog'));
      if (!dialog || typeof dialog.showModal !== 'function') return;
      dialog.showModal();
      doc.body.classList.add('is-locked');
    });
  });

  Array.prototype.slice.call(doc.querySelectorAll('dialog.dialog')).forEach(function (dialog) {
    dialog.addEventListener('close', function () {
      doc.body.classList.remove('is-locked');
    });

    // Click on the backdrop (outside the inner panel) closes the dialog.
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });
  });

  /* --------------------------------------------------------- copy email */

  var copyButton = doc.getElementById('copy-email');
  var toast = doc.getElementById('toast');
  var toastTimer;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    window.requestAnimationFrame(function () { toast.classList.add('is-visible'); });
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-visible');
      window.setTimeout(function () { toast.hidden = true; }, 250);
    }, 2600);
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var email = copyButton.getAttribute('data-email') || '';
      var done = function () { showToast('Email address copied'); };
      var failed = function () { showToast('Copy failed. The address is ' + email); };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, failed);
        return;
      }

      var field = doc.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      doc.body.appendChild(field);
      field.select();
      try {
        doc.execCommand('copy');
        done();
      } catch (error) {
        failed();
      }
      doc.body.removeChild(field);
    });
  }

  /* -------------------------------------------------------------- year */

  var year = doc.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
