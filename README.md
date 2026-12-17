# Hollowflare

The website for Hollowflare, an independent lab for apps and games.

It's a static site of plain HTML, CSS and JavaScript, so there's no build step and nothing to install.

## Run it locally

Open `index.html` in a browser.

## Structure

```
index.html            Home page: hero, portfolio, beliefs, about, contact
twofaced.html         Game page for Two Faced: Imposter Games (phone screens are placeholders; store badges link up once the app is live)
about.html            About us: live Sydney clock, the About me letter (three photo placeholders)
twofaced-privacy.html Privacy policy for Two Faced: Imposter Games
404.html              "Lost in the dark" page for missing links

css/tokens.css        Design tokens: colours, surfaces, shadows, fonts, spacing, radii, easing
css/base.css          Element defaults (no classes)
css/layout.css        Page shell and starfield, containers, sections and dividers, grid, scroll reveal
css/components.css    Shared pieces: nav, buttons, type, links, cards, tabs, contact, footer
css/pages/*.css       One file per page (home, twofaced, twofaced-privacy, about, 404) for styles used only there

js/main.js            All behaviour: one init function per feature, shared by every page
fonts/                Sora and Open Sans (latin, variable woff2), hosted with the site
images/               Logo, mark, game artwork, stars, favicon, share image, official store badges

ARCHITECTURE.md       Code architecture: leading practices, what this site does and does not do yet, next steps
FORMATTING.md         Formatting guide: spacing, type, colour and component rules, plus a pre-launch checklist
IDEAS.md              Backlog of ideas and improvements for the site
```

### How the CSS fits together

Every page loads the same four shared files, then its own page file, always in this order:

```html
<link rel="stylesheet" href="css/tokens.css">
<link rel="stylesheet" href="css/base.css">
<link rel="stylesheet" href="css/layout.css">
<link rel="stylesheet" href="css/components.css">
<link rel="stylesheet" href="css/pages/<page>.css">
```

Each layer builds on the ones before it, from general to specific. Within a file, each section keeps its
responsive (`@media`) and hover rules directly after its base rules, so everything about a component is in one place.

- Something used on more than one page goes in `components.css`; something used on one page goes in that page's file.
- A new page gets its own `css/pages/<page>.css`, even if it starts small.
- Images referenced from `css/pages/` need `../../images/`.

### Shared HTML

The nav, footer and `<head>` are repeated in each HTML file (there is no build step to share them).
When you change one, change it on every page.

## Conventions

- State classes are `is-*` (for example `is-active`).
- Use the design tokens in `css/tokens.css` instead of repeating raw colour, font or spacing values.
- Breakpoints are 991px (tablet), 767px (large phone), 479px (phone) and 374px (very small phone); use only these.
- Formatting rules (spacing, type scale, line heights) are in `FORMATTING.md`.
- All motion respects `prefers-reduced-motion`, and the page works without JavaScript.
- `js/main.js` is a plain script rather than an ES module, so the site still opens straight from disk.
- `.editorconfig` sets the formatting: UTF-8, LF, 2-space indent.
