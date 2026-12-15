// Page behaviour for the Hollowflare site.
// A classic (non-module) script so the site still works when opened straight from disk.
(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;

  // Tabs: click or arrow keys switch the visible pane.
  function initTabs(tabs) {
    const links = Array.from(tabs.querySelectorAll('[role="tab"]'));

    function select(link) {
      links.forEach((l) => {
        const on = l === link;
        l.classList.toggle('is-active', on);
        l.setAttribute('aria-selected', String(on));
        l.tabIndex = on ? 0 : -1;
        document.getElementById(l.getAttribute('aria-controls')).classList.toggle('is-active', on);
      });
    }

    links.forEach((link, i) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        select(link);
      });

      link.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = links[(i + step + links.length) % links.length];
        select(next);
        next.focus();
      });
    });
  }

  // Scroll reveal: sections fade and rise into view, staggered within each group.
  // Skipped for reduced motion, and without JS nothing is ever hidden.
  function initScrollReveal() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const selector = [
      '.hf-section .hf-eyebrow',
      '.hf-section .hf-h2',
      '.hf-section .hf-body',
      '.hf-game-card',
      '.hf-soon-card',
      '.hf-principle',
      '.hf-email',
    ].join(', ');
    const targets = Array.from(document.querySelectorAll(selector));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    targets.forEach((el) => {
      const siblings = Array.from(el.parentElement.children).filter((c) => targets.includes(c));
      el.style.setProperty('--d', `${siblings.indexOf(el) * 110}ms`);
      el.classList.add('hf-reveal');
      observer.observe(el);
    });
  }

  // Cards: a soft glow follows the cursor.
  function initCardGlow() {
    if (!canHover) return;

    document.querySelectorAll('.hf-game-card, .hf-principle, .hf-soon-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  document.querySelectorAll('[data-tabs]').forEach(initTabs);
  initScrollReveal();
  initCardGlow();
})();
