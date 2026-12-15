// Tabs: click or arrow keys switch the visible pane.
document.querySelectorAll('[data-tabs]').forEach(function (tabs) {
  var links = Array.prototype.slice.call(tabs.querySelectorAll('[role="tab"]'));

  function select(link) {
    links.forEach(function (l) {
      var on = l === link;
      l.classList.toggle('is-active', on);
      l.setAttribute('aria-selected', on ? 'true' : 'false');
      l.tabIndex = on ? 0 : -1;
      document.getElementById(l.getAttribute('aria-controls')).classList.toggle('is-active', on);
    });
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      select(link);
    });
    link.addEventListener('keydown', function (e) {
      var step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      var next = links[(i + step + links.length) % links.length];
      select(next);
      next.focus();
    });
  });
});

// Scroll reveal: sections fade and rise into view, staggered within each group.
// Skipped for reduced motion, and without JS nothing is ever hidden.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var selector = '.hf-section .hf-eyebrow, .hf-section .hf-h2, .hf-section .hf-body,' +
    ' .hf-game-card, .hf-soon-card, .hf-principle, .hf-email';
  var targets = Array.prototype.slice.call(document.querySelectorAll(selector));

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  targets.forEach(function (el) {
    var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
      return targets.indexOf(c) !== -1;
    });
    el.style.setProperty('--d', siblings.indexOf(el) * 110 + 'ms');
    el.classList.add('hf-reveal');
    observer.observe(el);
  });
})();

// Cards: a soft glow follows the cursor.
(function () {
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.querySelectorAll('.hf-game-card, .hf-principle, .hf-soon-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
})();
