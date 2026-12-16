# Website Formatting Guide

A practical guide to keeping any website consistent and polished. It covers the rules that matter most, the mistakes that are easiest to make, and a checklist to run before anything goes live.

The idea behind all of it is simple: **decide once, reuse everywhere.** Most formatting problems come from making the same decision twice and getting two slightly different answers.

---

## 1. Start with a small design system

Before building pages, write down a short list of approved values. Every size, colour and gap on the site should come from this list. If a value isn't on the list, it shouldn't be on the site.

A design system needs only five things:

1. **A spacing scale**: the only gaps you are allowed to use.
2. **A type scale**: the only text sizes you are allowed to use, each tied to a role.
3. **A colour palette**: each colour named by its job, not its look.
4. **A few shapes**: corner roundness for cards, buttons and pills.
5. **A few breakpoints**: the screen widths where the layout changes.

Name these values once (for example as CSS variables such as `--space-24` or `--gold-clickable`) and refer to the names, never the raw numbers.

---

## 2. Spacing

### Use a fixed scale

Pick a scale built on a base unit of 8 and stick to it:

> 8 · 16 · 24 · 32 · 48 · 64 · 96

Small gaps (8 to 16) sit inside components. Medium gaps (24 to 48) separate items within a section. Large gaps (64 to 96) separate sections.

Avoid one-off values like 22px, 56px or 120px. Each one is a small inconsistency, and they add up.

### Spacing shows what belongs together

- Things that belong together sit closer together. A heading should be closer to its own paragraph than to the section above it.
- The space inside a card should be smaller than the space between cards.
- Space shrinks as the hierarchy goes down: sections > groups > items > lines.

### Make section spacing symmetrical

When sections are separated by a divider line, the space **above** the line must equal the space **below** it. Check this on every page and at every screen size. It is one of the most noticeable mistakes when it goes wrong.

| Screen | Gap above and below a divider |
|---|---|
| Desktop and tablet | 96px |
| Phone | 64px |

Two common ways this breaks:

- One section has its own padding (for example the footer at 80px while sections use 96px).
- A component inside the section adds its own bottom margin, so the gap ends up bigger than intended.

### Keep the same rhythm inside every section

Every section should open the same way, with the same gaps:

| From | To | Gap |
|---|---|---|
| Small label (eyebrow) | Section heading | 24px |
| Section heading | Paragraph | 24px |
| Section heading | Cards, tabs, images or other components | 32px |
| Paragraph | Links or buttons below it | 24px |

### Keep the top of every page the same

Every inner page (About, Privacy, product pages and so on) should start its title at the same distance from the top of the screen. If one page starts at 144px and another at 168px, visitors notice the jump when moving between them.

---

## 3. Typography

### Two fonts at most

- One font for **headings** (with character, for example Sora).
- One font for **body text** (easy to read, for example Open Sans).

A third font almost always looks like a mistake.

### Tie every text size to a role

Every piece of text should have a role, and every role has one size at each screen width. Two elements with the same role must look identical on every page.

Example scale:

| Role | Desktop | Tablet | Phone |
|---|---|---|---|
| Page title (one per page) | 56 | 44 | 34 |
| Section heading | 40 | 32 | 26 |
| Card heading | 24 to 32 | 22 to 26 | 19 to 22 |
| Intro paragraph under a page title | 20 | 18 | 17 |
| Body text | 18 | 18 | 16 |
| Small text in cards | 16 | 16 | 15 |
| Links and buttons | 14 | 14 | 12 to 14 |
| Labels and eyebrows (uppercase) | 12 to 13 | 12 to 13 | 12 |

Sizes should **always step down** as you go down the hierarchy. A card heading should never be larger than the section heading above it.

### Line height

Line height is the gap between lines of text. Get it wrong and text either looks cramped or falls apart.

| Text | Line height |
|---|---|
| Large headings | 1.1 to 1.2 |
| Small headings and questions | 1.3 to 1.4 |
| Body text | 1.5 to 1.65 |

**Always set line height as a ratio (like 1.5), never a fixed pixel value.** A fixed value such as 20px works for small text, but larger text that inherits it squashes its lines together whenever it wraps onto two lines. This is easy to miss, because it only shows when a line wraps, often only on phones.

### Line length

Keep paragraphs to about **60 to 80 characters per line** (roughly 680px wide at 18px). Longer lines are tiring to read. Shorter ones feel choppy.

### Letter spacing

- Large headings: slightly tighter (−0.02em to −0.03em).
- Body text: leave as normal.
- Small uppercase labels: wider (0.12em to 0.24em). Use **the same value for every label of the same kind.** The footer headings and section eyebrows should match, for example.

### Weights

Use only three or four weights: regular (400) for body text, semibold (600) for headings, links and labels, and bold (700) for the biggest titles.

---

## 4. Colour

### Name colours by their job

| Job | Example |
|---|---|
| Background | Deep navy |
| Main text and headings | Cream |
| Body text | Soft grey |
| Quiet text (captions, notes) | Muted grey |
| **Clickable things** (links, buttons) | Gold |
| Labels and secondary accents | Icy blue |

### Rules

- **One colour means "you can click this."** Don't use it for decoration, and don't make clickable things any other colour.
- Text must stand out clearly from its background. Aim for a contrast ratio of at least **4.5 to 1** for normal text and **3 to 1** for large text. Free online contrast checkers will tell you.
- Use transparency sparingly. Faded text over a busy background quickly becomes unreadable.
- Elements with the same role get the same colour on every page. For example, all intro paragraphs should be the same shade.

---

## 5. Components

### Build each component once

Cards, buttons, links, tabs and form fields should each have **one design** reused everywhere. If two pages need a page title, they should share the same style, not each have their own copy that "looks about the same". Separate copies always drift apart over time.

### Buttons

- One **primary** style (solid colour, used for the main action) and at most one **secondary** style (outline or text).
- At most one primary button per screen area, so it's obvious what to do next.
- The same height, roundness, font and padding everywhere.
- Every button must have a hover state and a clear outline when reached with the keyboard (focus state).
- Placeholder buttons (such as "coming soon") should look clearly inactive and not react to hover.

### Links

- Inline links in paragraphs: the link colour plus an underline.
- Standalone links (such as "See the game"): one shared style, the same font, size and weight everywhere.

### Cards

- The same corner roundness, border, background and shadow for every card of the same kind.
- Padding inside a card is consistent: for example 32px on desktop and 24px on phone.
- Cards in the same row should line up. Equal heights look tidier than ragged ones.

### Labels, badges and pills

- All pills share one roundness (fully rounded).
- Uppercase labels share one size, weight and letter spacing.

---

## 6. Layout and alignment

- **One maximum content width** (for example 1160px), centred, with the same side padding on every page: 32px on desktop and 24px on phone.
- Narrow, centred text blocks (about 820px) for reading pages, contact sections and calls to action.
- **Pick one alignment per section and stick to it.** Don't mix centred headings with left-aligned paragraphs in the same block.
- Line things up. The left edges of headings, text and cards in a section should form one clean line.
- Images and icons keep their proportions: never stretch or squash them.

---

## 7. Responsive design (all screen sizes)

### Check every page at these widths

| Device | Width |
|---|---|
| Large desktop | 1440px |
| Small laptop | 1280px |
| Tablet | 768 to 820px |
| Phone | 390px |
| Small phone | 320px |

### Rules

- **Nothing may stick out sideways.** On a 320px phone, every element must fit. Watch especially for navigation bars, tables, long email addresses and long words.
- Tables either shrink to fit (letting long text break onto new lines) or scroll inside their own box.
- Tap targets (buttons and links on phones) should be at least **44 by 44px**.
- Text sizes and spacing step down **at the same breakpoints across the whole site.** If sections switch to 64px spacing at 767px, every other large gap should switch there too.
- Watch for text that wraps on phones but not on desktop. That's where line-height and spacing mistakes appear.
- Very tall screens: a full-screen hero can leave a huge empty gap on big monitors. Cap its height.

---

## 8. Motion

- Keep motion quick and gentle: 0.2 to 0.6 seconds for hover and reveal effects.
- Use one easing curve for the whole site.
- Animations should support the content, never hide it or delay reading it.
- **Respect "reduce motion".** People can turn animation off in their device settings. When they do, the site should stop moving: no parallax, no looping strips, no scroll effects.

---

## 9. Writing and copy formatting

- **One voice.** Pick "we" or "I" and use it everywhere.
- **One capitalisation style.** Sentence case for headings, buttons and links ("Contact us", not "Contact Us").
- The same name for the same thing everywhere: don't switch between "Support", "Help" and "Contact" for one destination.
- Consistent punctuation: either every card heading ends with a full stop or none do. The same goes for list items.
- One date format across the site, for example "5 December 2026".
- Keep labels short. Buttons say what happens: "Copy email", "See the game".

---

## 10. Accessibility basics

- Exactly **one main title (H1)** per page. Headings go in order (H1 → H2 → H3) without skipping levels.
- Every meaningful image has a short description (alt text). Purely decorative images have an empty one.
- Everything can be reached and used with the keyboard alone, with a visible focus outline.
- Don't rely on colour alone to show meaning. Pair it with text or an icon.

---

## 11. Common mistakes to watch for

These are the mistakes that slip through most often:

1. **Uneven divider spacing:** more space above a line than below it, or the other way round.
2. **Fixed pixel line heights** squashing larger text when it wraps.
3. **The same element styled separately on different pages:** page titles at 56px on one page and 48px on another.
4. **One-off spacing values** (22px, 56px, 168px) instead of values from the scale.
5. **Different breakpoints** for different sections, so the layout changes unevenly as the screen shrinks.
6. **Elements overflowing on small phones,** especially the navigation bar and tables.
7. **Full-screen sections** leaving big empty gaps on tall monitors.
8. **Mismatched small details:** letter spacing on labels, border transparency on cards, the font on links.
9. **Leftover styles** for things that have been removed from the page.

---

## 12. Pre-launch checklist

**Spacing**
- [ ] Every gap comes from the spacing scale.
- [ ] Space above and below every divider is equal, at every screen size.
- [ ] Every section opens with the same label → heading → content rhythm.
- [ ] Every inner page starts its title at the same height.

**Typography**
- [ ] Each text role has one size per screen width, the same on every page.
- [ ] Sizes step down with the hierarchy.
- [ ] All line heights are ratios, and no wrapped text looks cramped.
- [ ] Paragraphs stay under about 80 characters per line.
- [ ] Matching labels have matching letter spacing.

**Colour**
- [ ] Only clickable things use the "clickable" colour.
- [ ] Text contrast passes 4.5 to 1.
- [ ] The same role has the same colour everywhere.

**Components**
- [ ] Buttons, links, cards and pills each have one shared style.
- [ ] Every interactive element has a hover state and a visible keyboard focus state.

**Screens**
- [ ] Checked at 1440, 1280, 820, 390 and 320px wide.
- [ ] Nothing sticks out sideways at 320px.
- [ ] Tap targets are at least 44px on phones.
- [ ] Tall monitors don't show a huge empty gap.

**Motion and access**
- [ ] Animations are short and use one easing curve.
- [ ] "Reduce motion" switches animation off.
- [ ] One H1 per page; headings in order; images have alt text.

**Copy**
- [ ] One voice, one capitalisation style, one date format.
- [ ] The same thing has the same name everywhere.

---

## Appendix: the Hollowflare system

As a worked example, these are the values the Hollowflare site uses.

| Setting | Value |
|---|---|
| Fonts | Sora (headings, labels, buttons) · Open Sans (body text) |
| Spacing scale | 8 · 16 · 24 · 32 · 48 · 64 · 96 |
| Section spacing | 96px (desktop and tablet) · 64px (phone, 767px and below) |
| Page top (inner pages) | 144px (desktop and tablet) · 120px (phone) |
| Content width | 1160px · narrow blocks 820px · reading text 680px |
| Side padding | 32px desktop and tablet · 24px phone (767px and below) |
| Breakpoints | 991px (tablet) · 767px (large phone) · 479px (phone) · 374px (very small phone) |
| Page title | 56 / 44 / 34px · Sora 700 · line height 1.15 |
| Section heading | 40 / 32 / 26px · Sora 600 · line height 1.2 |
| Intro paragraph | 20 / 18 / 17px · soft cream-grey · line height 1.6 |
| Body text | 18px (16px at 479px and below) · grey · line height 1.6 |
| Eyebrow labels | 12px · Sora 600 · uppercase · 0.24em letter spacing · gold |
| Card roundness | 24px · pills fully rounded |
| Colours | Navy #060A1C · Cream #F4EFE6 · Soft text #D3CEC5 · Grey #A9A59D · Muted #8A867F · Gold (clickable) #FFC857 · Gold hover #FFD77F · Icy blue (labels) #7CC4FF |
