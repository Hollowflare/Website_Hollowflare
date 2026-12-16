# Ideas and improvements

A running list of ideas for the Hollowflare site. New suggestions go here; once one is built it is removed (the code is the record).

Status: `[ ]` not started · `[~]` in progress

---

## New homepage sections (making it longer)

- [ ] **Stats or player reviews.** Only with real numbers or real quotes.

## Two Faced

- [ ] **Swap in the real thing on the game page.** Replace the placeholder phone screens with real app screenshots, and turn the "Coming soon" store buttons into App Store and Google Play links (comments in twofaced.html mark the spots). *Needs: screenshots and store links.*

## Look and copy

- [ ] **Headings for Portfolio and Our belief.** On the homepage, About and Contact each have a heading under their small label ("Behind the flare", "Say hello."), but Portfolio and Our belief go straight from the label to the cards. Adding a short heading to each would make every section open the same way.
- [ ] **About page photos.** Swap the three "Photo coming soon" frames beside the About me letter on about.html for real photos (save as images/me-1.jpg, me-2.jpg, me-3.jpg; a comment marks the spot). Photo 1 sits by the opening, 2 by the "regret" paragraph, 3 by the close. Portrait (4:5) crops best on desktop. *Needs: three photos.*
- [ ] **Shorter hero headline.** Lead with something punchy like "Less thinking, more making". The long eclipse sentence explains the name, so if it leaves the hero it needs a new home (the About page no longer has a section on the name).

## Code

- [ ] **Architecture next steps.** The "Recommended next steps" list at the end of ARCHITECTURE.md: skip link and accessibility audit, `@layer` cascade layers, a Content Security Policy, data-attribute JS hooks, sitemap/robots/canonical tags, linting, visual regression tests and CI. Remove each from that list as it's done.
- [ ] **Matched stand-in fonts.** If a first-time visitor on a slow connection sees the text jump when the fonts arrive, add fallback fonts sized to match Sora and Open Sans (size-adjust) so the swap doesn't move any lines.
