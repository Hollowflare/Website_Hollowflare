// Page behaviour for the Hollowflare site, shared by every page.
// A classic (non-module) script so the site still works when opened straight from disk.
// Each feature is one init function that checks for its own elements and does nothing
// on pages without them. Every motion effect is skipped when reduced motion is requested.
//
// Features: tabs · phone tilt · Sydney clock · 404 light-up · scroll reveal · card glow ·
// divider streaks · copy buttons · footer wordmark · nav state · smooth scroll ·
// nav highlight · liquid-glass nav.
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
      // A pane can carry its own colours (--mode, --accent); the tab bar picks them up.
      const pane = getComputedStyle(document.getElementById(link.getAttribute('aria-controls')));
      ['--mode', '--accent'].forEach((prop) => {
        const value = pane.getPropertyValue(prop).trim();
        if (value) tabs.style.setProperty(prop, value);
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

    // Start with the tab bar in the colours of whichever pane is open first.
    const first = links.find((l) => l.classList.contains('is-active'));
    if (first) select(first);
  }

  // Role cards: tap to flip and be dealt a random role, the way the game does it.
  // Roughly one flip in three deals the bad role, which turns the card red.
  // Switching game tabs turns the cards back over.
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const ROLE_DEALS = {
    imposter: () => (Math.random() < 1 / 3
      ? { bad: true, role: 'You’re the Imposter', note: 'You don’t know the word. Blend in.' }
      : { role: `The word is “${pick(['Chair', 'Mirror', 'Pillow', 'Toothbrush', 'Lamp', 'Towel'])}”`, note: 'One of you doesn’t know it. Find them.' }),
    mafia: () => (Math.random() < 1 / 3
      ? { bad: true, role: 'You’re Mafia', note: 'Strike at night. Lie by day.' }
      : pick([
        { role: 'You’re Townsfolk', note: 'Find the Mafia before they find you.' },
        { role: 'You’re the Detective', note: 'Each night, check one player.' },
        { role: 'You’re the Doctor', note: 'Each night, save one player.' },
      ])),
    spy: () => {
      if (Math.random() < 1 / 3) return { bad: true, role: 'You’re the Spy', note: 'Work out the location before they work out you.' };
      const [place, roles] = pick([
        ['Lighthouse', ['Lighthouse Keeper', 'Sailor', 'Seagull']],
        ['Bank Vault', ['Bank Manager', 'Security Guard', 'Robber']],
        ['Barber Shop', ['Barber', 'Customer', 'Apprentice']],
        ['Ice Cream Truck', ['Driver', 'Customer', 'Child']],
      ]);
      return { role: `The location is “${place}”`, note: `You’re the ${pick(roles)}. Don’t give it away.` };
    },
    bomber: () => (Math.random() < 1 / 3
      ? { bad: true, role: 'BOOM', note: 'It went off on your turn. You lose.' }
      : { role: `The category is “${pick(['Animals', 'Sports', 'Dinosaurs', 'Superheroes', 'Fruits', 'Video Games'])}”`, note: 'Say something that fits, then pass it on. Fast.' }),
  };

  function initRoleCards() {
    const cards = Array.from(document.querySelectorAll('[data-role-card]'));
    if (!cards.length) return;

    function flipDown(card) {
      card.classList.remove('is-flipped');
      card.setAttribute('aria-pressed', 'false');
    }

    cards.forEach((card) => {
      const deal = ROLE_DEALS[card.dataset.roleCard];
      card.setAttribute('aria-pressed', 'false');
      card.addEventListener('click', () => {
        if (card.classList.contains('is-flipped')) {
          flipDown(card);
          return;
        }
        if (deal) {
          const { bad = false, role, note } = deal();
          card.classList.toggle('is-bad', bad);
          card.querySelector('.role-card-role').textContent = role;
          card.querySelector('.role-card-note').textContent = note;
        }
        card.classList.add('is-flipped');
        card.setAttribute('aria-pressed', 'true');
      });
    });

    document.querySelectorAll('[role="tab"]').forEach((tab) => {
      tab.addEventListener('click', () => cards.forEach(flipDown));
    });
  }

  // FAQ: questions open and close with a smooth height animation instead of snapping.
  // Without JS (or with reduced motion) the browser's own open and close still work.
  function initAccordions() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('details.faq-item').forEach((item) => {
      const summary = item.querySelector('summary');
      let animation = null;
      let expanded = item.open;

      summary.addEventListener('click', (e) => {
        e.preventDefault();
        expanded = !expanded;
        const start = item.offsetHeight;
        if (animation) animation.cancel();

        item.classList.toggle('is-closing', !expanded);
        if (expanded) item.open = true;
        const end = expanded
          ? item.scrollHeight + (item.offsetHeight - item.clientHeight)
          : summary.offsetHeight + (item.offsetHeight - item.clientHeight);

        item.style.overflow = 'hidden';
        animation = item.animate(
          { height: [`${start}px`, `${end}px`] },
          { duration: 380, easing: 'cubic-bezier(.2, .7, .2, 1)' },
        );
        animation.onfinish = () => {
          animation = null;
          if (!expanded) item.open = false;
          item.classList.remove('is-closing');
          item.style.overflow = '';
        };
      });
    });
  }

  // Phone tilt: [data-tilt] elements lean slightly in 3D as they pass through the viewport.
  function initTilt() {
    const els = Array.from(document.querySelectorAll('[data-tilt]'));
    if (!els.length || prefersReducedMotion) return;
    let queued = false;

    function update() {
      queued = false;
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh || !r.height) return;
        // -1 when entering at the bottom, 0 at the centre, 1 when leaving at the top.
        const p = Math.max(-1, Math.min(1, ((vh / 2) - (r.top + r.height / 2)) / (vh / 2)));
        el.style.setProperty('--tilt-x', (p * 10).toFixed(2) + 'deg');
        el.style.setProperty('--tilt-y', (p * -6).toFixed(2) + 'deg');
      });
    }

    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    // Panes hidden until a tab is chosen measure as zero, so re-run on tab clicks.
    document.addEventListener('click', (e) => { if (e.target.closest('[role="tab"]')) queue(); });
    update();
  }

  // Sydney clock: [data-clock] shows the current time in Sydney, e.g. "It's 9:41pm in Sydney".
  function initClock() {
    const el = document.querySelector('[data-clock]');
    if (!el) return;
    const text = el.querySelector('[data-clock-text]');
    let fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Sydney', hour: 'numeric', minute: '2-digit', hour12: true });
    } catch (err) {
      return;
    }

    function tick() {
      const parts = fmt.formatToParts(new Date());
      const get = (type) => (parts.find((p) => p.type === type) || {}).value || '';
      const hour = Number(get('hour'));
      const pm = /p/i.test(get('dayPeriod'));
      const h24 = (hour % 12) + (pm ? 12 : 0);
      text.textContent = 'It\u2019s ' + hour + ':' + get('minute') + (pm ? 'pm' : 'am') + ' in Sydney';
      el.classList.toggle('is-night', h24 < 6 || h24 >= 19);
    }

    tick();
    el.hidden = false;
    setInterval(tick, 15000);
  }

  // 404 page: "Light it back up" lets the flare break free, then heads home.
  function initLightUp() {
    const btn = document.querySelector('[data-light]');
    if (!btn || prefersReducedMotion) return;
    btn.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      if (document.body.classList.contains('is-lit')) return;
      document.body.classList.add('is-lit');
      setTimeout(() => { window.location.href = btn.href; }, 1500);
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

  // Light-streak dividers: each one draws outward from its centre as it scrolls into view.
  function initStreaks() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    const dividers = document.querySelectorAll('.section, .policy-section, .footer');
    if (!dividers.length) return;

    document.documentElement.classList.add('streaks-armed');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-streaked');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    dividers.forEach((d) => observer.observe(d));
  }

  // Copy buttons: copy their text and show a tick (and say "Copied" to screen readers) for a moment.
  function initCopyButtons() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      const label = btn.getAttribute('aria-label');
      let timer = 0;

      function copy(text) {
        if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
        // Older browsers: copy through a hidden text box.
        const box = document.createElement('textarea');
        box.value = text;
        box.setAttribute('readonly', '');
        box.style.position = 'fixed';
        box.style.opacity = '0';
        document.body.append(box);
        box.select();
        const ok = document.execCommand('copy');
        box.remove();
        return ok ? Promise.resolve() : Promise.reject();
      }

      btn.addEventListener('click', () => {
        copy(btn.dataset.copy).then(() => {
          btn.setAttribute('aria-label', 'Copied');
          btn.title = 'Copied';
          btn.classList.add('is-copied');
          clearTimeout(timer);
          timer = setTimeout(() => {
            btn.setAttribute('aria-label', label);
            btn.title = label;
            btn.classList.remove('is-copied');
          }, 2000);
        }).catch(() => {});
      });
      btn.hidden = false;
    });
  }

  // Footer wordmark: a flare sweep when it comes into view, a torchlight that follows the mouse,
  // and a burst of light wherever it's clicked.
  function initFooterWordmark() {
    const wm = document.querySelector('.footer-wordmark');
    if (!wm) return;
    const torch = wm.querySelector('.fw-torch');
    const sweep = wm.querySelector('.fw-sweep');

    // Flare sweep, once.
    if (sweep && !prefersReducedMotion && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        if (!entries[0].isIntersecting) return;
        sweep.classList.add('is-playing');
        observer.disconnect();
      }, { threshold: 0.5 });
      observer.observe(wm);
    }

    // Torchlight, for mice only.
    if (torch && canHover) {
      wm.classList.add('has-torch');
      wm.addEventListener('pointermove', (e) => {
        const r = torch.getBoundingClientRect();
        torch.style.setProperty('--mx', `${e.clientX - r.left}px`);
        torch.style.setProperty('--my', `${e.clientY - r.top}px`);
        wm.classList.add('is-lit');
      });
      wm.addEventListener('pointerleave', () => wm.classList.remove('is-lit'));
    }

    // Click burst: the flare's shine, centred on the click.
    wm.addEventListener('click', (e) => {
      const r = wm.getBoundingClientRect();
      const burst = document.createElement('span');
      burst.className = 'fw-burst';
      burst.style.setProperty('--bx', `${e.clientX - r.left}px`);
      burst.style.setProperty('--by', `${e.clientY - r.top}px`);
      ['b-glow', 'b-streak', 'b-spike', 'b-x1', 'b-x2'].forEach((c) => {
        const s = document.createElement('span');
        s.className = c;
        burst.append(s);
      });
      wm.append(burst);
      setTimeout(() => burst.remove(), 1600);

      // The wave: light travels from the click through the whole word.
      if (!prefersReducedMotion) startWave(e.clientX, e.clientY);
    });

    // Each wave: how far the light has travelled grows steadily until it has passed the far end
    // of the word, then the wave fades. All waves share one animation loop.
    const NS = 'http://www.w3.org/2000/svg';
    const stack = wm.querySelector('.fw-stack');
    const REACH_TIME = 750;
    const FADE_TIME = 300;
    const waves = [];
    let frame = 0;

    function startWave(x, y) {
      if (!stack) return;
      const s = stack.getBoundingClientRect();
      // Far enough to pass whichever end of the word is further from the click.
      const reach = Math.max(x - s.left, s.right - x) + 60;

      const el = document.createElementNS(NS, 'svg');
      el.setAttribute('class', 'fw fw-wave');
      el.setAttribute('viewBox', '-4 306 620 90');
      el.setAttribute('aria-hidden', 'true');
      const use = document.createElementNS(NS, 'use');
      use.setAttribute('href', '#fw-g');
      el.append(use);
      el.style.setProperty('--wx', `${x - s.left}px`);
      el.style.setProperty('--wy', `${y - s.top}px`);
      stack.append(el);

      waves.push({ el, reach, start: performance.now() });
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function tick(now) {
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i];
        const t = now - w.start;
        const fade = t <= REACH_TIME ? 1 : 1 - (t - REACH_TIME) / FADE_TIME;
        if (fade <= 0) {
          w.el.remove();
          waves.splice(i, 1);
          continue;
        }
        w.el.style.setProperty('--wr', `${(Math.min(1, t / REACH_TIME) * w.reach).toFixed(1)}px`);
        w.el.style.opacity = fade.toFixed(3);
      }
      frame = waves.length ? requestAnimationFrame(tick) : 0;
    }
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
      // The skip link keeps the browser's own jump, which also moves keyboard focus into <main>.
      if (!link || link.getAttribute('role') === 'tab' || link.hasAttribute('data-skip-link')) return;
      const id = decodeURIComponent(link.getAttribute('href').slice(1));
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      e.preventDefault();
      if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
      glideTo(target);
    });
  }

  // Nav highlight: a gold pill slides behind the link for the part of the page you're reading.
  // The page is split at markers (the homepage's sections, or the privacy page's headings, set by
  // data-nav-markers); the current part is the last marker above the middle of the screen.
  // Parts without a nav link of their own show no highlight.
  function initNavHighlight() {
    const links = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
    if (!links.length) return;
    const markers = Array.from(document.querySelectorAll(
      links[0].parentElement.dataset.navMarkers || 'main section[id]'));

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

    const linkFor = (id) => (id && links.find((l) => l.getAttribute('href') === `#${id}`)) || null;

    // After a nav click the highlight stays on that link until the visitor scrolls by hand,
    // so a short section (like the privacy page's Contact) still lights up when you land on it.
    let pinned = false;
    links.forEach((l) => l.addEventListener('click', () => {
      pinned = true;
      setCurrent(l);
    }));
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((type) => {
      window.addEventListener(type, () => { pinned = false; }, { passive: true });
    });

    let queued = false;
    function update() {
      queued = false;
      if (pinned) return;
      const line = window.innerHeight * 0.45;
      let marker = null;
      markers.forEach((m) => {
        if (m.getBoundingClientRect().top <= line) marker = m;
      });
      // On the homepage a section counts only while it still reaches past the line.
      if (marker && marker.tagName === 'SECTION' && marker.getBoundingClientRect().bottom < line) marker = null;

      // At the very bottom, short final headings never reach the line: use the last linked one on screen.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        markers.forEach((m) => {
          if (m.tagName !== 'SECTION' && linkFor(m.id) && m.getBoundingClientRect().top < window.innerHeight) marker = m;
        });
      }
      setCurrent(marker ? linkFor(marker.id) : null);
    }

    window.addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', () => {
      update();
      place();
    });
    if (document.fonts) document.fonts.ready.then(place);
    update();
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
  initTilt();
  initRoleCards();
  initAccordions();
  initClock();
  initLightUp();
  initScrollReveal();
  initCardGlow();
  initCopyButtons();
  initStreaks();
  initFooterWordmark();
  initNav();
  initSmoothScroll();
  initNavHighlight();
  initLiquidGlass();
})();
