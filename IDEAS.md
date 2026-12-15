# Ideas and improvements

A running list of ideas for the Hollowflare site. New suggestions go here, and finished ones move to **Done** at the bottom.

Status: `[ ]` not started · `[~]` in progress · `[x]` done

---

## Header

- [ ] **Floating glass pill nav.** Replace the full-width bar with a rounded pill that floats 16px from the top. Frosted glass: heavy blur, boosted saturation, faint white tint, and a thin bright top edge so it reads as curved glass catching the light.
- [ ] **Nav reacts to scroll.** Nearly invisible over the hero; shrinks slightly and frosts more as you scroll down.
- [ ] **Active section highlight.** A glowing gold pill slides behind whichever nav link matches the section on screen.
- [ ] **True "liquid glass" refraction (optional).** An SVG displacement filter makes the background bend at the pill's edges. Chrome and Edge only; other browsers fall back to plain frosted glass.
- [ ] **Scroll progress line.** A thin gold line along the bottom of the nav that fills as you scroll.

## Homepage sections

- [ ] **Portfolio showcase.** Phone mockups of Two Faced with real screenshots, tilting slightly in 3D on scroll. The Imposter / Mafia / Spy / Bomber tabs swap the phone screen as well as the text, and each mode gets its own accent colour. Add App Store and Google Play badges. *Needs: real app screenshots and store links.*
- [ ] **Glass cards everywhere.** Cards use the same frosted glass as the nav, with a gradient edge that lights up near the cursor, so the page feels like one system.
- [ ] **Beliefs as a scroll story.** A small eclipse stays pinned on one side while the three beliefs scroll past. Each belief brightens the rim a little more; on the third, the flare breaks through.
- [ ] **About with a human touch.** A photo of you or your workspace, the story behind the name "Hollowflare", and a small live clock ("It's 9:41pm in Sydney"). *Needs: a photo.*
- [ ] **Contact as the sunrise.** The eclipse returns at the bottom, fully revealed, rising behind "Say hello." to bookend the page. Add a copy button next to the email that shows "Copied".
- [ ] **Bigger footer.** A huge faint "Hollowflare" wordmark across the bottom, with links to pages and socials.
- [ ] **Light-streak dividers.** Thin gold streaks between sections, echoing the flare.
- [ ] **Phrase strip.** A slow-scrolling strip of the rotating phrases ("Less thinking, more making · From idea to shipped · …").
- [ ] **Gold-to-orange gradient accents.** The logo runs from cream through gold to burnt orange (`#FF7A1A`), but the site only uses flat gold. Use the gradient on buttons, the active tab and the email link.
- [ ] **Shrink the "In the works" card.** It takes half the portfolio space with almost no content. Make it smaller, or see "In the lab" below.

## New homepage sections (making it longer)

- [ ] **"In the lab".** A teaser for the next project in place of the plain "In the works" card: a blurred silhouette, a codename and a few short lab notes.
- [ ] **"How I build".** An idea → prototype → playtest → ship timeline that brings "Less thinking, more making" to life.
- [ ] **Email signup.** "Get notified when the next flare drops." *Needs: a service such as Buttondown or Mailchimp.*
- [ ] **Stats or player reviews.** Only with real numbers or real quotes.

## New pages

- [ ] **Two Faced page.** A full landing page for the game: hero, the four modes, screenshots, how to play, FAQ and download buttons. The page to share and to link from the App Store. *Needs: screenshots and store links.*
- [ ] **Support / FAQ page.** App stores ask for a support web address; right now "Support" only scrolls to the email.
- [ ] **404 page.** "Lost in the dark": the eclipse with no flare, and a button that lights it back up and takes you home.
- [ ] **Lab notes (devlog).** Short posts about what's being built. A reason to come back, and it helps search engines find the site.
- [ ] **Press kit.** Logos, screenshots and a short description for writers and streamers.

## Look and copy

- [ ] **Shorter hero headline.** Lead with something punchy like "Less thinking, more making" and move the long eclipse sentence to About, where it explains the name.
- [ ] **Distinctive heading font.** Keep Montserrat for the logo, but try a more characterful heading font (Sora, Space Grotesk or Clash Display).
- [ ] **Pick "I" or "we".** The page mixes "Our belief" and "Contact Us" with "my studio" and "I read everything". Choose one voice.
- [ ] **Fix "Contact US".** The contact section label has an uppercase "US".

---

## Done

- [x] **Animated eclipse hero.** The eclipse holds in totality, the moon slides aside, and the flare bursts with a flash and bloom; the text rises in once the animation finishes.
- [x] **Atmosphere.** A fixed starfield, fine film grain and a dark vignette behind the whole site.
- [x] **Motion.** Sections fade and rise in on scroll; cards lift on hover with a glow that follows the cursor. Everything respects reduced motion.
- [x] **Sticky nav fix.** The nav now stays pinned while scrolling.
- [x] **Removed the `hf-` prefix** from all class, animation and ID names.
