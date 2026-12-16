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
      '.section .eyebrow',
      '.section .h2',
      '.section .body',
      '.game-card',
      '.soon-card',
      '.principle',
      '.email',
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
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  // Cards: a soft glow follows the cursor.
  function initCardGlow() {
    if (!canHover) return;

    document.querySelectorAll('.game-card, .principle, .soon-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  // Nav: nearly invisible at the very top, frosted glass once you scroll.
  function initNav() {
    const nav = document.querySelector('.nav');
    if (!nav) return;

    let queued = false;
    function update() {
      queued = false;
      nav.classList.toggle('is-top', window.scrollY < 24);
    }

    window.addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update);

    // Set the starting state without animating into it.
    nav.classList.add('is-instant');
    update();
    requestAnimationFrame(() => requestAnimationFrame(() => nav.classList.remove('is-instant')));
  }

  // Smooth scroll: in-page links glide to their section with a slow ease in and out,
  // longer for longer trips. The browser's own smooth scroll is too quick and can't be tuned.
  // Any wheel, touch or key press hands control straight back to the visitor.
  function initSmoothScroll() {
    if (prefersReducedMotion) return;

    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    let frame = 0;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((type) => {
      window.addEventListener(type, stop, { passive: true });
    });

    function glideTo(target) {
      stop();
      const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const from = window.scrollY;
      const to = Math.max(0, Math.min(max, target.getBoundingClientRect().top + from - margin));
      const distance = to - from;
      if (Math.abs(distance) < 2) return;

      const duration = Math.min(1800, 900 + Math.abs(distance) * 0.15);
      const start = performance.now();

      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        window.scrollTo({ top: from + distance * ease(t), behavior: 'instant' });
        frame = t < 1 ? requestAnimationFrame(step) : 0;
      }
      frame = requestAnimationFrame(step);
    }

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest('a[href^="#"]');
      if (!link || link.getAttribute('role') === 'tab') return;
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
      glideTo(target);
    });
  }

  // Nav highlight: a gold pill slides behind the link for the section in the middle of the screen.
  function initNavHighlight() {
    const links = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    const indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    links[0].parentElement.prepend(indicator);

    let current = null;

    function place() {
      if (!current) return;
      indicator.style.setProperty('--x', `${current.offsetLeft}px`);
      indicator.style.setProperty('--w', `${current.offsetWidth}px`);
    }

    function setCurrent(link) {
      if (link === current) return;
      links.forEach((l) => {
        l.classList.toggle('is-current', l === link);
        if (l === link) l.setAttribute('aria-current', 'true');
        else l.removeAttribute('aria-current');
      });

      if (!link) {
        current = null;
        indicator.classList.remove('is-visible');
        return;
      }

      // Coming back from hidden: appear in place rather than sliding in from the old spot.
      const wasHidden = !current;
      current = link;
      if (wasHidden) indicator.style.transition = 'none';
      place();
      if (wasHidden) {
        void indicator.offsetWidth;
        indicator.style.transition = '';
      }
      indicator.classList.add('is-visible');
    }

    const linkFor = (id) => links.find((l) => l.getAttribute('href') === `#${id}`) || null;

    // A thin band just above the middle of the screen: whichever section crosses it is current.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setCurrent(linkFor(entry.target.id));
      });
    }, { rootMargin: '-45% 0px -54% 0px' });

    document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));
    window.addEventListener('resize', place);
    if (document.fonts) document.fonts.ready.then(place);
  }

  // Liquid glass: the backdrop bends at the pill's edges like light through curved glass.
  // Only Chromium browsers apply SVG filters to backdrop-filter, so others keep plain frosted glass.
  function initLiquidGlass() {
    const pill = document.querySelector('.nav-inner');
    const brands = navigator.userAgentData && navigator.userAgentData.brands;
    if (!pill || !brands || !brands.some((b) => b.brand === 'Chromium')) return;
    if (!('ResizeObserver' in window)) return;

    const NS = 'http://www.w3.org/2000/svg';
    const make = (tag, attrs) => {
      const el = document.createElementNS(NS, tag);
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
      return el;
    };

    const svg = make('svg', { width: 0, height: 0, 'aria-hidden': 'true', focusable: 'false' });
    svg.style.position = 'absolute';
    const filter = make('filter', {
      id: 'liquid-glass',
      x: 0,
      y: 0,
      filterUnits: 'userSpaceOnUse',
      'color-interpolation-filters': 'sRGB',
    });
    const map = make('feImage', { x: 0, y: 0, result: 'map', preserveAspectRatio: 'none' });
    const bend = make('feDisplacementMap', {
      in: 'SourceGraphic',
      in2: 'map',
      scale: 44,
      xChannelSelector: 'R',
      yChannelSelector: 'B',
    });
    filter.append(map, bend);
    svg.append(filter);
    document.body.append(svg);

    // The displacement map: red shifts pixels sideways, blue up and down, and mid-grey
    // leaves them alone. A blurred grey pill in the middle keeps the centre clear,
    // so only the rim bends.
    function displacementMap(w, h) {
      const edge = Math.round(h * 0.22);
      const inner = h - 2 * edge;
      return `<svg xmlns="${NS}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`
        + '<defs>'
        + '<linearGradient id="x" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient>'
        + '<linearGradient id="y" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient>'
        + `<filter id="b" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="${edge * 0.6}"/></filter>`
        + '</defs>'
        + `<rect width="${w}" height="${h}" fill="#000"/>`
        + `<rect width="${w}" height="${h}" fill="url(#x)"/>`
        + `<rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/>`
        + `<rect x="${edge}" y="${edge}" width="${w - 2 * edge}" height="${inner}" rx="${inner / 2}" fill="#808080" filter="url(#b)"/>`
        + '</svg>';
    }

    function build() {
      const w = Math.round(pill.offsetWidth);
      const h = Math.round(pill.offsetHeight);
      if (!w || !h) return;
      [filter, map].forEach((el) => {
        el.setAttribute('width', w);
        el.setAttribute('height', h);
      });
      map.setAttribute('href', `data:image/svg+xml,${encodeURIComponent(displacementMap(w, h))}`);
    }

    new ResizeObserver(build).observe(pill);
    build();
    document.documentElement.classList.add('has-liquid-glass');
  }

  document.querySelectorAll('[data-tabs]').forEach(initTabs);
  initScrollReveal();
  initCardGlow();
  initNav();
  initSmoothScroll();
  initNavHighlight();
  initLiquidGlass();
})();
