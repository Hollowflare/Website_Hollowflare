# Hollowflare

The website for Hollowflare, an independent lab for apps and games.

It's a static site of plain HTML, CSS and JavaScript, so there's no build step and nothing to install.

## Run it locally

Open `index.html` in a browser.

## Structure

```
index.html        Home page: hero, portfolio, beliefs, about, contact
privacy.html      Privacy policy for Two Faced: Imposter Games
css/base.css      Element defaults, tab visibility, rotating hero line animation
css/site.css      Design tokens, layout, components, responsive rules
css/effects.css   Starfield background, hero layout and eclipse animation, scroll reveal, card hover glow
js/main.js        Game tabs, scroll reveal, card cursor glow
images/           Logo, mark, game artwork, favicon, share image
```

Colours, fonts, spacing and radii are CSS variables at the top of `css/site.css`.

The stylesheets load in the order base, site, effects, and later files override earlier ones, so keep that order.

## Conventions

- Class names are prefixed `hf-`; state classes are `is-*` (for example `is-active`).
- Use the design tokens instead of repeating raw colour, font or spacing values.
- All motion respects `prefers-reduced-motion`, and the page works without JavaScript.
- `js/main.js` is a plain script rather than an ES module, so the site still opens straight from disk.
- `.editorconfig` sets the formatting: UTF-8, LF, 2-space indent.

## Origin

Rebuilt from the Webflow version at hollowflare.webflow.io.
