# Code Architecture: Leading Practices

A guide to how a website's code should be organised, and how the Hollowflare site measures up. For each practice it explains what it is, why it matters, and where this site stands: what has been put in place, what is partly done, and what hasn't been done yet (and why).

**Status key**

- **Done:** in place on this site.
- **Partly:** started, but not complete.
- **Not yet:** not in place. Reasons and recommendations are given.

---

## Summary

| # | Practice | Status |
|---|---|---|
| 1 | Separate structure, style and behaviour | Done |
| 2 | Layered CSS, from general to specific | Done |
| 3 | Design tokens as the single source of values | Partly |
| 4 | Responsive rules kept with their component | Done |
| 5 | One place for each component's styles | Done |
| 6 | Shared code vs page-specific code | Done |
| 7 | Consistent naming convention | Partly |
| 8 | Explicit cascade layers (`@layer`) | Not yet |
| 9 | Mobile-first styles | Not yet |
| 10 | Semantic, accessible HTML | Partly |
| 11 | Shared templates for repeated HTML | Not yet |
| 12 | Progressive enhancement | Done |
| 13 | Feature-based JavaScript | Done |
| 14 | JavaScript hooks separate from styling hooks | Partly |
| 15 | Respecting user preferences (reduced motion) | Done |
| 16 | Performance: images, fonts, file sizes | Partly |
| 17 | Consistent formatting | Partly |
| 18 | Automated checks (linting) | Not yet |
| 19 | Automated testing (visual regression) | Not yet |
| 20 | Continuous integration | Not yet |
| 21 | Version control habits | Partly |
| 22 | Security headers and policies | Not yet |
| 23 | Search engine basics | Partly |
| 24 | Documentation | Done |

---

## 1. Structure

### 1. Separate structure, style and behaviour — Done

**The practice.** HTML describes what the content is, CSS describes how it looks, and JavaScript describes how it behaves. Each lives in its own files. Avoid styles written inside HTML and scripts embedded in pages.

**Why.** Each kind of change has one obvious place to go, and one change doesn't accidentally break another.

**Here.** All styling is in `css/` and all behaviour is in `js/main.js`. The 404 page's script was moved out of the page and into `main.js`. The per-game colours on the Two Faced page now live in `css/pages/twofaced.css` as classes (`tf-mode-imposter` and so on) rather than inline styles. The one remaining inline style is the gold accent on the hero phone mockup.

### 6. Shared code vs page-specific code — Done

**The practice.** Code used on several pages lives in shared files. Code used on one page lives in that page's own file, so a page only loads what it needs and changes to one page can't affect another.

**Here.** Every page loads four shared stylesheets plus its own file in `css/pages/`. Before the restructure, the homepage and privacy page styles were inside the shared file and loaded on every page.

---

## 2. CSS architecture

### 2. Layered CSS, from general to specific — Done

**The practice.** Organise stylesheets in layers that go from broad to narrow. Each layer can rely on the ones before it. A common model is ITCSS ("Inverted Triangle CSS"): settings, then generic, elements, objects, components, and finally page or utility rules.

**Why.** Broad rules come first and specific rules come last, so conflicts settle in a predictable way and you always know where a rule belongs.

**Here.** Five layers, loaded in this order:

| Layer | File | Contains |
|---|---|---|
| Tokens | `tokens.css` | Colours, shadows, fonts, spacing, radii, easing |
| Base | `base.css` | Element defaults, no classes |
| Layout | `layout.css` | Page shell, background, containers, sections, dividers, grid |
| Components | `components.css` | Nav, buttons, type, links, cards, tabs, contact, footer |
| Pages | `pages/*.css` | Styles used on one page only |

### 3. Design tokens as the single source of values — Partly

**The practice.** Every colour, size, font and timing is defined once as a named value (a "token") and referred to by name everywhere else.

**Why.** Change a token once and the whole site updates consistently. It also stops near-duplicate values from creeping in.

**Here.**
- **Done:** the brand colours, glass surface, card and button shadows, fonts, the spacing scale, radii and easing curves are all tokens. Raw brand colour codes in the CSS were replaced with token names.
- **Not done:** about 80 one-off colours remain as raw values. Most are subtle glows, gradients and hairline borders, each used once or twice. Turning each into a token would add names without making anything more consistent.
- **Not done:** font sizes and breakpoints aren't tokens. Breakpoints can't be, because CSS media queries can't read variables, so they are documented instead.

**Recommendation.** Consolidate the hairline border colours (currently five slightly different whites) into two or three tokens. Consider type-size tokens if the type scale grows.

### 4. Responsive rules kept with their component — Done

**The practice.** A component's phone, tablet and hover variations sit directly below its main rules, not in one big block at the bottom of the file.

**Why.** Everything about a component is in one place. When responsive rules live far away, they are easy to forget, to break, or to delete by accident. Several earlier formatting slips on this site came from exactly that.

**Here.** Every component and page section now lists its `@media` rules right after its base rules.

### 5. One place for each component's styles — Done

**The practice.** Each component's appearance is defined in one place. A later file should not quietly override an earlier one.

**Why.** When a style only works because of which file loads last, small reorderings break things in ways that are hard to trace.

**Here.** Before the restructure, the cards, footer and section dividers were styled in two files, with the second overriding the first. The overridden values were dead code and have been removed. I confirmed that every element looks identical after the change, so the styling no longer depends on file order.

### 7. Consistent naming convention — Partly

**The practice.** Class names follow one predictable pattern. A popular one is BEM (Block, Element, Modifier), for example `card`, `card__title` and `card--featured`.

**Why.** Predictable names show what a class is for and which component it belongs to, and they avoid accidental clashes.

**Here.**
- **Done:** state classes always use `is-*` (`is-active`, `is-lit`, `is-copied`).
- **Done:** page-specific classes are prefixed by page (`tf-` Two Faced, `ab-` About, `nf-` 404), and the footer wordmark uses `fw-`.
- **Done:** a misleading name was fixed. `policy-link` was used outside the policy page, so it is now `inline-link`.
- **Not done:** names don't follow a formal scheme like BEM. Component parts are named loosely (`game-card`, `game-title`, `game-art`), so it isn't always obvious which component a class belongs to.

**Recommendation.** Adopt BEM-style naming for new components. Rename existing ones gradually as they are touched, rather than all at once.

### 8. Explicit cascade layers (`@layer`) — Not yet

**The practice.** Modern CSS can declare layers explicitly, for example `@layer tokens, base, layout, components, pages;`. The browser then enforces the order regardless of file load order or how specific a selector is.

**Why.** It makes the layering from practice 2 a rule the browser enforces, rather than a convention people have to remember.

**Why not yet.** The layering currently relies on the order of the `<link>` tags, which is documented and identical on every page. Adding `@layer` is low-risk, but changes how some existing rules compete. It deserves its own careful change with a before-and-after comparison.

**Recommendation.** A good next step: wrap each file in its matching `@layer`.

### 9. Mobile-first styles — Not yet

**The practice.** Write the base styles for the smallest screen, then add `min-width` media queries to enhance the layout as screens get larger.

**Why.** Phones get the simplest, lightest styles, and layouts tend to grow more naturally from small to large.

**Here.** The site is desktop-first: base styles target large screens, and `max-width` queries adjust for smaller ones. This is consistent across the site and works well, so it isn't a fault.

**Recommendation.** Not worth converting the existing site. Consider mobile-first for a future rebuild or new projects.

---

## 3. HTML

### 10. Semantic, accessible HTML — Partly

**The practice.** Use elements for their meaning: `nav`, `main`, `section`, `footer`, headings in order, real buttons and links. Make sure everything works with a keyboard and a screen reader.

**Here.**
- **Done:** semantic page structure, one H1 per page, headings in order, and alt text on every image.
- **Done:** a `lang` attribute, visible keyboard focus outlines, accessible tabs (correct tab roles and arrow-key support), and no broken in-page links. All of this was checked on every page.
- **Done:** a "Skip to content" link on every page with the nav. It is hidden until the Tab key reaches it, and it moves keyboard focus into `<main>`.
- **Done:** a scripted audit of all five pages in headless Edge (image alt text, headings, link and button names, duplicate IDs, broken anchors, text contrast).
- **By choice:** the homepage Portfolio and Beliefs sections have no heading of their own; the owner preferred the look without them.
- **Not done:** the phrase strip under the homepage hero is slightly below the WCAG contrast minimum (about 4.1:1 against the 4.5:1 target), because it is meant to be faint. "Screenshot coming soon" on the Two Faced page is too, but it goes when the real screenshots arrive.

**Recommendation.** Before launch, also run Lighthouse in Edge (F12, then the Lighthouse tab) on the live site.

### 11. Shared templates for repeated HTML — Not yet

**The practice.** Parts that repeat on every page (the `<head>`, navigation and footer) are written once and included into each page. This is usually done by a static site generator such as Eleventy, Astro or Jekyll.

**Why.** Today a footer change has to be made in five files, and it's easy to miss one.

**Why not yet.** A generator adds a build step. The site would then need building before it could be opened, and could no longer be opened straight from disk. For five pages, careful copying is manageable, and the README warns about it.

**Recommendation.** Move to a static site generator if the site grows past about 8 to 10 pages, or if the shared parts start changing often. GitHub Pages can build Jekyll sites automatically.

---

## 4. JavaScript

### 12. Progressive enhancement — Done

**The practice.** The site works without JavaScript. JavaScript adds polish on top.

**Here.** All content and links work without scripts. Effects like the scroll reveal and the 404 light-up are added by JavaScript, so if it fails, everything simply shows normally. The 404 button is a real link home that JavaScript upgrades with an animation.

### 13. Feature-based JavaScript — Done

**The practice.** Each behaviour is a small, self-contained unit that checks whether its elements exist and does nothing if they don't.

**Here.** `main.js` has one `init` function per feature, such as tabs, tilt, clock, nav highlight and copy buttons. Each one checks for its own elements first, so the same file runs safely on every page. A short index at the top of the file lists them all.

**Not done.** Everything is in one file rather than separate modules. Modern sites use ES modules (`import` and `export`), but browsers block modules on pages opened straight from disk. At about 570 lines, one well-organised file is the right choice for now.

### 14. JavaScript hooks separate from styling hooks — Partly

**The practice.** JavaScript finds elements through `data-*` attributes (such as `data-tabs`), while CSS uses classes. Renaming a class for styling reasons then can't silently break a behaviour.

**Here.**
- **Done:** the newer features use data attributes (`data-tabs`, `data-tilt`, `data-clock`, `data-copy`, `data-light`).
- **Not done:** older features still find elements by class: the card glow, dividers, footer wordmark, nav and scroll reveal.

**Recommendation.** Switch those to data attributes, for example `data-glow` on cards.

### 15. Respecting user preferences — Done

**The practice.** If a visitor's device asks for reduced motion, animations stop.

**Here.** Every animation, in both CSS and JavaScript, checks this preference: the eclipse, scroll reveal, phrase strip, tilt, dividers, footer effects and smooth scroll.

---

## 5. Performance

### 16. Images, fonts and file sizes — Partly

**The practice.** Use the lightest image formats and give images fixed sizes so the page doesn't jump. Load fonts efficiently. Minify files and set them to be cached.

**Here.**
- **Done:** artwork is mostly SVG, which is small and sharp at any size. The two fonts are hosted with the site (`fonts/`, one small variable-font file each) and preloaded in every page's `<head>`, so they arrive with the page and text doesn't redraw when they load. `font-display: swap` keeps text visible if a font is ever slow. Each page loads only its own page stylesheet.
- **Not done:** CSS and JavaScript aren't minified (that needs a build step). Images don't use lazy loading, though there are few images.
- **Not done:** there are no version numbers on file names, so browsers may keep showing an old cached version for a while after an update.

**Recommendation.** Add minification and cache-busting if a build step is ever introduced.

---

## 6. Quality and tooling

### 17. Consistent formatting — Partly

**The practice.** Code is formatted the same way everywhere, ideally by a tool rather than by hand.

**Here.** `.editorconfig` sets the basics (UTF-8, 2-space indent, final newline). The CSS follows one consistent layout. There is no automatic formatter such as Prettier.

### 18. Automated checks (linting) — Not yet

**The practice.** Tools read the code and flag mistakes and inconsistencies automatically: Stylelint for CSS, ESLint for JavaScript, and an HTML validator.

**Why.** Linters would have caught several issues found in this project's reviews: one-off values, duplicate rules and selectors that override each other.

**Recommendation.** Add Stylelint (with a rule that only allows token colours) and an HTML validator. These need Node.js installed, which this machine doesn't currently have.

### 19. Automated testing (visual regression) — Not yet

**The practice.** Screenshots or style snapshots of every page are compared automatically after each change, to catch anything that moved or changed by accident.

**Here.** During the restructure, a temporary tool compared every element on all 5 pages at 3 screen widths before and after. That's how the change was confirmed safe. The tool lived in a temporary folder and isn't part of the project.

**Recommendation.** Add a permanent visual test (for example Playwright screenshot tests) that runs on every change.

### 20. Continuous integration — Not yet

**The practice.** Every push to GitHub automatically runs the formatter, linters and tests, and blocks the change if something fails. GitHub Actions is the usual tool.

**Recommendation.** Set this up once linting and tests exist (practices 18 and 19).

### 21. Version control habits — Partly

**The practice.**
- Small commits, each doing one thing, with a message that says what and why ("Add About page", "Fix divider spacing").
- Larger changes go on a branch and are reviewed before being merged.

**Here.** The project is in Git and on GitHub. Recent commit messages are generic ("general", "General updates"), so the history doesn't explain what changed. A large set of changes is currently waiting to be committed.

**Recommendation.** Commit in logical chunks with descriptive messages, for example one commit each for the About page, the 404 page and the CSS restructure.

---

## 7. Security and search engines

### 22. Security headers and policies — Not yet

**The practice.** A Content Security Policy tells browsers which sources the site may load scripts, styles and fonts from. That blocks injected code. Related headers add further protection.

**Here.** There is no policy. The risk is low for a static site with no forms or user accounts. GitHub Pages can't set custom headers, but a policy can be set with a `<meta>` tag.

**Recommendation.** Add a `<meta http-equiv="Content-Security-Policy">` allowing only the site itself (the fonts are now hosted with the site, so no outside sources are needed). This is now possible because the last inline script has been removed.

### 23. Search engine basics — Partly

**Here.**
- **Done:** page titles, descriptions and social sharing tags (Open Graph and Twitter cards) on content pages. The 404 page is marked "noindex" so it stays out of search results.
- **Not done:** there is no `sitemap.xml` (a list of pages for search engines) and no `robots.txt`.
- **Not done:** there are no canonical tags (which tell search engines the preferred address for each page) and no structured data (which describes the game to search engines).

**Recommendation.** Add `sitemap.xml`, `robots.txt` and canonical tags once the final domain is set.

---

## 8. Documentation

### 24. Documentation — Done

**The practice.** A newcomer can understand the project's structure, conventions and reasoning without asking anyone.

**Here.**
- `README.md`: the structure, how the CSS layers fit together, where new code belongs, breakpoints and conventions.
- `FORMATTING.md`: spacing, typography, colour and component rules, plus a checklist.
- `ARCHITECTURE.md`: this document.
- `IDEAS.md`: the backlog.
- Each CSS file and section opens with a comment saying what it contains, and `main.js` lists its features at the top.

---

## Recommended next steps

Agreed with the owner:

1. **Commit the current work** regularly, with descriptive messages.
2. **Add `sitemap.xml`, `robots.txt` and canonical tags** at launch, once the domain is final.

The other "Not yet" practices above (`@layer`, a Content Security Policy, moving the last JavaScript hooks to `data-*`, linting, visual regression tests and CI) were weighed and set aside: for a five-page site they add setup without any change a visitor would notice. Move to a static site generator only if the site grows beyond about 8 to 10 pages.
