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
