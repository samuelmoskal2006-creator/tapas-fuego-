# FUEGO TAPASBAR — Website Rebuild · Project Specification

> **Single source of truth** for the rebuild of [fuego-tapasbar.nl](https://www.fuego-tapasbar.nl).
> Every section, copy block, token, and feature below is the agreed spec for the build phase.
> Status: `v1 BUILT` — implemented in [`site/`](site/) (8 pages NL+EN, verified 2026-07-25) · Owner: Samuel

---

## 0. Project in one paragraph

Tapasbar Fuego (Bruggestraat 45, Harderwijk) runs a successful **all-you-can-eat tapas
concept (€42,50 p.p.)** on a slow, dated WordPress/Enfold site from ±2021. We rebuild it as a
fast, bilingual (NL/EN), motion-rich static site that keeps the **yellow/black Fuego brand**
but makes it **more vibrant and fresh**, borrows scroll-storytelling elegance from three
reference sites, adds **a pinch of French-restaurant refinement**, and turns the site's one
job — **reserveren** — into a one-click action from anywhere on the page.

---

## 1. Verified business facts (extracted from live site, 2026-07-24)

| Fact | Value | Source |
|---|---|---|
| Name | Tapasbar Fuego / Fuego Tapasbar | site header/footer |
| Address | Bruggestraat 45, 3841 CM Harderwijk | footer ⚠ contact page shows "47" in one spot — **verify** |
| Phone | 0341 427 207 | footer |
| E-mail | info@fuego-tapasbar.nl | footer |
| Hours | Ma t/m zo vanaf 17:00; keuken/tapas tot 22:30 | footer + homepage copy |
| Concept | All-you-can-eat tapas, €42,50 p.p. | menukaart |
| AYCE rules | 2 tapas p.p. per ronde · kids 3–9 €15,95 · 0–2 gratis · seizoensgerechten wisselen | menukaart |
| Desserts | Priced separately (€6,50–€9,50) → **verify: not part of AYCE?** | menukaart |
| Reservations | **Guestplan** widget (`cdn.guestplan.com/widget.js`, accessKey `762ca4de…afa5`) | menukaart page footer script |
| Socials | [Facebook](https://www.facebook.com/Tapasbar-Fuego-169963369818555/) · [Instagram @tapasbarfuego](https://www.instagram.com/tapasbarfuego) | header/footer |
| Interior USPs | wooden bar, open kitchen, **neon logo** as eye-catcher, "warm en gezellig", binnenstad Harderwijk | homepage copy |
| Brand | Yellow + black logo (files: "LOGO-OP-GEEL", "LOGO-OP-WIT"), current webfont: Cabin | theme assets |

---

## 2. Phase 1 — Market & UX analysis

### 2.1 What top-performing Dutch restaurant sites do right

Grounded in live analysis (Loetje.nl) + Dutch hospitality sources (TheFork Manager's
"16 cruciale onderdelen", Tablein, ION Hospitality):

1. **Reservation ≤ 2 clicks from anywhere** — persistent "Reserveer" button in header,
   repeated per section; widget with real-time availability embedded on-site (not a
   redirect to a third-party page).
2. **HTML menus, never PDF** — Loetje: categorized HTML menu + separate allergen chart.
   PDF menus are the single biggest mobile conversion killer (one documented case: 65%
   mobile bounce attributable to a PDF menu).
3. **Bilingual NL/EN** — standard for any NL restaurant with tourist traffic (Harderwijk
   gets Veluwe + Dolfinarium tourism).
4. **Real photography of the actual room and food** — authenticity converts; stock photos
   erode trust.
5. **Practical info answered instantly**: hours, address, map, parking — 77% of diners
   check the website before visiting; they leave if these take searching.
6. **Story/heritage as differentiator** (Loetje: "sinds 1977") — Fuego's equivalents: the
   AYCE concept, open kitchen, neon logo, Bruggestraat location.
7. **Speed**: 53% of mobile users abandon >3s loads.

### 2.2 Common failures on weak Dutch restaurant sites (all present on current Fuego site)

| # | Failure | Evidence on current site |
|---|---|---|
| 1 | Slow, heavy legacy stack | WP 6.7.5 + Enfold 4.6.2 (2019 theme), jQuery + migrate, preloader splash, merged CSS blobs |
| 2 | Reservation buried | "RESERVEER NU" only in footer; Guestplan widget script dumped at bottom of *menu* page |
| 3 | Wall-of-text menu | Menu = long unstructured `<p>` lists inside theme tabs; no prices on tapas/cocktails |
| 4 | NL only | No EN version at all |
| 5 | No structured data | Only generic `schema.org/WebPage` — no `Restaurant`, no hours, no menu markup |
| 6 | Copy errors | "VITELLO TONATO"→tonnato · "CAJUNKRUIDENN"→cajunkruiden · "gehakballetjes"→gehaktballetjes · broken `<em>` in "remoulade" · footer link typo "huego-tapasbar.nl" |
| 7 | Tone slip | The blunt "maagverkleining" bullet reads unkind — rewrite with hospitality |
| 8 | Mixed media quality | Real photos (good!) mixed with a Shutterstock stock image as section background |
| 9 | No practical guidance | Zero parking/directions info; no map embed |
| 10 | Data inconsistency | Bruggestraat 45 vs 47 across pages |
| 11 | Accessibility | Inline `color:#ffffff` spans, icon-font links, no focus states, `aria-hidden` on real links |

### 2.3 Retention vs churn drivers (what the rebuild must optimize)

**Converts →** instant answer to "what does it cost / how does it work" (AYCE rules
up-front); one-tap reserve; menu scannable in 10 seconds; real interior photos (date-night
decision is emotional); allergen clarity; phone number clickable (`tel:`) for the
older/rural Veluwe audience.

**Churns →** load wait; hunting for the booking button; unpriced or unstructured menus;
outdated info fear (dead sites make people call to check — friction); text walls; no EN.

### 2.4 Inspiration analysis (decoded from live DOM, 2026-07-24)

| | [collabcapitolium.fr](https://www.collabcapitolium.fr/) | [everswap.com](https://everswap.com/) | [normalisboring.es](https://normalisboring.es/proyectos/) |
|---|---|---|---|
| Stack | Nuxt + Lenis + canvas | Astro-class + WebGL canvas | WordPress + **GSAP + Lenis** |
| Palette | Parchment `#F0E3CF`, antique gold `#C3A677`/`#B5A07C`, near-black | Cream `#FBFFF4`, deep forest `#203727` | White/black + pops: cobalt `#0056A7`, sand `#ECE4DA`, terracotta `#DB5C59`, powder `#C7D7E9`, pink |
| Type | Engraved serif "gin" @ ~93px + **Edwardian Script accents** | Serif display "Feature Display" @ ~168px + Britti Sans | Serif "Juana" + **Editorial New Ultralight Italic** accents |
| Signature move | **Chaptered storytelling** (Chapitre I/II/III through physical rooms) | **One continuous scroll journey** with % progress + "Scroll to start" | **Playful editorial**: elegant serif, italic flourishes, color-pop project cards, scroll progress |
| Tone | Reverent, French, poetic | Confident, minimal | Warm, aspirational, playful |

**What we take from each:**
- *Capitolium* → the French elegance: chaptered narrative, warm paper + metallic accent, a script/italic flourish.
- *EverSwap* → the single scroll journey with a progress indicator and oversized serif display type on cream.
- *Normal is Boring* → the playfulness: GSAP+Lenis motion vocabulary, ultralight-italic accent words, confident color pops on a calm base.

---

## 3. Design direction — "De avond bij Fuego"

### 3.1 Concept (the signature move)

The homepage is structured **like an evening at Fuego**, and the chapters are literally
the AYCE mechanic — **rondes**. The scroll journey: *Binnenlopen → Zo werkt het →
Ronde één (vega) → Ronde twee (vlees & vis) → De kitchen & de bar → Naar het toetje →
Praktisch*. A small fixed progress indicator counts the rondes as you scroll (EverSwap's
"%" reinterpreted through the subject). This is structure the content genuinely has —
not decoration.

Playfulness comes from motion and italic flavor-words; elegance from the serif display
face, generous paper-cream whitespace, and hairline brass rules (the French pinch).

### 3.2 Color tokens (5 named values + paper)

Derived from the existing yellow/black brand, made fresher per client wish:

```css
--crema:     #FBF7EC;  /* paper background — warm, fresh (inspired by EverSwap cream) */
--houtskool: #191512;  /* near-black ink, warm undertone — text, dark sections */
--fuego:     #F7C600;  /* brand yellow — THE Fuego color; dominant accent, dark sections' pop */
--chili:     #D6402A;  /* fire red — CTAs/hover/flame details; use sparingly */
--olijf:     #5F7048;  /* olive green — vega tags, fresh-herb details only */
--messing:   #C3A677;  /* brass hairlines/dividers — the French elegance accent (from Capitolium) */
```

Rules: body text is `houtskool` on `crema` (≈15:1). Yellow never carries body text on
white; yellow lives on `houtskool` (dark sections, neon-logo echo) or as large display
elements. `chili` at body size only on `crema` if darkened to `#B93622` (AA). Max one
accent per section. **No purple, no gradients, no glassmorphism** (per core principles).

### 3.3 Typography

| Role | Face | Notes |
|---|---|---|
| Display | **Fraunces** (variable: opsz + WONK axis) | The wonk axis gives the playful, hand-cut French-bistro character; large sizes, tight leading, slight negative tracking |
| Flavor accents | **Fraunces Italic**, light weight | Italic flourish words ("*onbeperkt*", "*vanaf 17:00*", "*¡olé!*") — our version of NIB's Ultralight Italic / Capitolium's script |
| Body & UI | **Inter Tight** | 400/500/600; line-height 1.6 body; labels uppercase +0.08em tracking |

Scale (mobile → desktop): display 44→96px · h2 32→56px · h3 22→28px · body 16→18px ·
label 12→13px. Self-hosted woff2, `font-display: swap`, full fallback stacks.

### 3.4 Motion system (GSAP + Lenis — matching all three references)

- **Lenis** smooth scroll (desktop only; native on touch).
- **One orchestrated load moment**: FUEGO wordmark letters rise with a brief ember-flicker
  (yellow→chili shimmer on 1–2 letters), hero photo reveals via clip-path. ≤1.2s total.
- **Ronde progress indicator**: fixed, bottom-left — "Ronde 1 / 5" ticks over as chapters
  pass (ScrollTrigger).
- **Chapter transitions**: images reveal with `clip-path` wipes; headings rise per-line
  (SplitText or manual spans).
- **Marquee** of dish names ("gamba pil pil — patatas bravas — vitello tonnato — …")
  between menu-teaser sections, slow, pausable on hover.
- **Micro-interactions**: menu rows nudge 4px right + brass rule draws in on hover;
  reserve button: chili fill sweeps in.
- **`prefers-reduced-motion`**: everything degrades to simple opacity fades; marquee stops;
  Lenis off. Non-negotiable.

---

## 4. Site architecture

```
/               Home — "An evening at Fuego" scroll journey (EN = default since 2026-07-25)
/menukaart      Full menu, structured HTML, category nav
/reserveren     Guestplan widget + contact + practical info
/privacy        Privacy statement (Guestplan/analytics disclosure)
/nl/…           Dutch mirrors of all four
```

> **Language default:** EN at the root, NL under `/nl/`, per client instruction 2026-07-25.
> The whole site flips back to NL-default on request — swap the two directories and rerun
> the link rewrite; `hreflang`/canonical pairs are already reciprocal.

**Hero (revised 2026-07-25 — `.hero--wordmark`, after the DIROXI reference):**
One giant edge-to-edge line — `TAPAS *endlessly*.` (NL: `TAPAS *zonder einde*.`) — set in
Fraunces, caps roman + italic lowercase, sized to ~98% of the available width and vertically
centred over the photo. **Nothing else sits in the middle**: the UI is anchored to the
corners exactly like the reference — nav top-right, **primary CTA bottom-left**, facts
bottom-right (dim context line + bright `All you can eat · €42.50`). The eyebrow, sub-
paragraph, secondary button and scroll cue were all removed.

*The playful detail:* the closing period is a **yellow ember** (`.ember`, `--fuego`) that
flickers once on load — the same mark as the dot in the `FUEGO.` wordmark, and our answer to
the reference's sparkle-inside-the-D.

*Fit mechanics:* CSS ships a per-language tuned `--wordmark-size` in `vw` (EN `14.3`,
NL `10.2`) so the line is right without JS; `fitWordmark()` in `main.js` then refines it to
99% of the available width — it measures the widest `.line-mask > span`, runs twice (variable
-font metrics shift after resize), and re-runs on `fonts.loadingdone` so a late webfont can't
leave the line overflowing. Below 768px the line wraps to two and the CTA goes full-width.
The reveal mask carries `padding-bottom: .22em` (`.32em` for Bodoni, whose italic descender
drops deeper) with matching negative margin so the italic `y` is never clipped — the GSAP
intro compensates with `yPercent: 140`.

### 3.5b Hero lockup — DECIDED (2026-07-25)

**Variant B "Contrast" is the chosen hero** and is now live on `/` and `/nl/`:
`TAPAS` in enormous caps (~434px at 1366px, auto-fitted to 99% of the width) with
*endlessly* / *zonder einde* set at `0.27em` in italic, right-aligned and tucked under the
final S, closed by the yellow ember. `.wordmark--contrast` in main.css. The rejected A
(all-italic, inset) and C (Bodoni) variants have been deleted.

### 3.5c Type system candidates under review (preview only)

Seven complete type systems live at `/font-<slug>.html`, switchable via the `.font-bar` chip.
Each swaps **the whole site's typography** — hero, headings, dish names, italics, body — via
`html[data-font="…"]` blocks in [`css/fonts.css`](site/css/fonts.css). All typographic
properties in main.css are now tokens (`--font-display`, `--font-body`, `--font-italic`,
`--display-weight`, `--display-weight-hero`, `--display-tracking`, `--display-vsettings`,
`--mask-pad`) so a system is one block of variables, nothing else.

| # | Display + body | Character |
|---|---|---|
| 1 | **Fraunces** + Inter Tight | Warm, slightly wonky editorial serif — the current system |
| 2 | **Bodoni Moda** + Inter Tight | Hairline serifs, extreme contrast; fashion-magazine formality |
| 3 | **Cormorant Garamond** + Jost | Delicate old-style garamond; the most French of the seven |
| 4 | **Instrument Serif** + DM Sans | Tight high-contrast display; gallery-poster energy, biggest caps |
| 5 | **Newsreader** + Figtree | Literary text serif, soft sans; quietly premium |
| 6 | **Bricolage Grotesque** + Source Serif 4 | Inverted pairing — heavy grotesque caps over a serif body |
| 7 | **Familjen Grotesk** + Inter Tight | Clean Scandinavian grotesque; the most modern |

Notes: Bricolage has no true italic, so `--font-italic` points at its body serif rather than
letting the browser fake one — the mixed grotesque/serif lockup is deliberate. Bodoni needs
`--mask-pad: .4em` for its deep italic descender. The two sans-display systems bump the hero
tail to `0.3em` to stay legible.

**Preview scaffolding to remove at launch:** the seven `font-*.html` pages, `css/fonts.css`
(fold the winner's variables into main.css `:root`), and the `.font-bar` styles.

### 3.5d Experimental hero compositions (round 2 — `/x1…x10.html`)

Ten radical alternatives, each changing **both the typeface and where the words physically
sit**. Reference input: the client's DIROXI screenshot plus Typewolf's current Sites of the
Day, which lean on editorial serifs (Canela, Ogg, Editorial Old, Tobias) and grotesques with
**mono as the secondary face** — approximated here with Google Fonts equivalents.
CSS in [`css/heroes.css`](site/css/heroes.css), scoped `html[data-hero="n"]`.

| # | Typefaces | Where the words go |
|---|---|---|
| 1 · Split | Anton + DM Mono | `TAPAS` slammed top-left, *endlessly* letterspaced mono far bottom-right; the room fills the diagonal between |
| 2 · Cut-through | Archivo Black + Space Mono | No photo behind — the photo is *inside* the letters (`background-clip: text`) on flat charcoal |
| 3 · Vertical | Bebas Neue + Instrument Serif | `TAPAS` climbs the left edge in vertical writing mode; the italic answers from the opposite corner |
| 4 · Swiss | Archivo Expanded | Both words justified letter-by-letter to the exact full measure, stacked as two dense bars |
| 5 · Collision | Gloock outline + Playfair Display italic 900 | Outlined caps with the italic crashing through them at −5° |
| 6 · Signage | Bungee | The pair runs past as a ticker band; alternate words are outlined in Fuego yellow |
| 7 · Fragments | Instrument Serif + DM Mono | The word comes apart — five letters scattered at five sizes; the eye reassembles it |
| 8 · Maison | Abril Fatface + Jost | Fashion-house symmetry: hairline rules, widely spaced caps, one fat didone word |
| 9 · Bottom bleed | Unbounded | The word is too big for the frame and gets cropped by the bottom edge |
| 10 · Neon | Monoton | A direct homage to the neon sign already on Fuego's wall, in brand yellow at −2.5° |

Verified: no horizontal page overflow and no collision with the CTA row on any of the ten at
1366px; #6's ticker and #9's crop deliberately overflow their own container (clipped). All
ten load their real webfonts.

### 3.5e Round 2 — DECIDED (2026-07-25)

**#1 "Split" is live** on `/` and `/nl/` — `TAPAS` in Anton, slammed top-left; *endlessly* /
*zonder einde.* in spaced-out DM Mono, tucked bottom-right; the dining room fills the
diagonal gap between them. Folded into `main.css` as `.hero--split` (+ the now-generic
`.type-zone` / `.hw` / `.ember` base classes, reused by both the live hero and the saved
reference below). Google Fonts link on both homepages now pulls Anton + DM Mono alongside
the sitewide Fraunces + Inter Tight.

**#10 "Neon" is saved, not deleted** — kept at **[`/hero-neon.html`](site/hero-neon.html)**
as a bookmarked reference (client's request: "save number ten"), styled by the trimmed
[`css/heroes.css`](site/css/heroes.css). Not linked from live nav; `data-hero="neon"`,
`noindex`. Revisit if the neon-sign direction comes back into play.

**#2–#9 deleted** along with the ten-way `.hero-bar` switcher.

Mobile fix made while wiring this up: `.hero--split .hw--a`'s `top: 2rem` sat under the
72px fixed header, clipping "TAPAS" — moved to `top: 5.5rem`. Verified after the fix: no
header overlap, no CTA-row overlap, no page overflow, on both EN ("endlessly.") and the
longer NL string ("zonder einde.") at 375px and 1366px.

**Housekeeping:** the B-variant `.wordmark`/`.wordmark--contrast`/`.wordmark-wrap` CSS (and
its `--display-weight-hero` / `--mask-pad` tokens) moved out of `main.css` into
[`css/fonts.css`](site/css/fonts.css), since the only remaining consumers are the seven
font-comparison pages (still snapshot the old single-line hero markup). The now-fully-dead
A/C variant CSS (`.hero--whisper`, `.wordmark--whisper`, `.wordmark--bodoni`) and the old
`.variant-bar` switcher were deleted outright, not moved.

**Preview scaffolding still to remove at launch:** the seven `font-*.html` pages +
`css/fonts.css` (font-family decision still pending) — and, if the Neon/Split references are
ever formally rejected, `hero-neon.html` + `hero-split.html` + `css/heroes.css`.

### 3.7d Sunny follow-ups — three versions (added 2026-07-26)

Built on the approved Sunny direction, at `/menu-v1|v2|v3.html`.

**V1 · Drawn** — every dish gets its own illustration. Achieved with a
**shape × colour** system rather than 88 separate drawings: `assets/bowls.svg` grew to
**14 filled symbols**, and every recolourable area is a CSS custom property
(`--a1` vessel, `--a2` food, `--a3` accent, `--a4` second food) with a fallback. CSS variables
inherit into the `<use>` shadow tree, so one symbol tints per dish. 12 on-brand palettes
(no purple, no gradients) × the per-category shape pool. Shape cycles fast, palette advances
only after a full shape lap, and the counter **resets per category** — so *every dish inside a
category is a unique shape+colour pair*: verified 13/13 vega, 19/19 vlees, 10/10 vis, 3/3
sides, 8/8 desserts, **27/27 cocktails**, 8/8 mocktails. Three glass shapes (copa, highball,
tumbler) were added specifically so all 27 cocktails differ, per the client's note.

**V2 · Photos** — identical box/band layout, drawings removed, real photos only. Photo library
expanded to **39 images**; 21 new ones were downloaded, visually checked on a contact sheet and
**renamed to what they actually show** (the file labelled "carpaccio" was a green soup, "duck"
was salmon, "dates" was orange juice). Dishes with no photo stay as clean text tiles.
A photo may appear **at most once per category** — the first build repeated the same orange
juice across three adjacent mocktails, which read as a bug; now 39 placements, 0 repeats.

**V3 · Line art** — the live text menu untouched, plus **6 outline-only symbols** (`#line-*`,
`currentColor`, no fill) placed one per category, alternating sides, at 0.16–0.24 opacity.
Deliberately sparse and large, not one per dish. First attempt parked them in the page gutter
and they were clipped away (the 82rem container leaves only ~94px of gutter at 1500px, versus a
249px drawing); they are now inset from the edge and pull outward only above 1600px where a
real gutter exists. Verified 0 clipped, no horizontal overflow.

Verified across all three: 88 dishes intact each, 0 console errors, 0 broken links across 32
assets, no horizontal overflow. Live cards menu and both homepages untouched.

### 3.7e Menu — FINAL: V1 · Drawn is live (decided 2026-07-26)

**Decision: V1 (Sunny · Drawn) is the production menu**, applied to `/menukaart.html` and
`/nl/menukaart.html`. The user expressed no preference between v1/v2/v3 and delegated the call.

*Why V1 over V2:* §2.1 records that stock food photography erodes trust on restaurant sites,
and all 39 images in `assets/food/` are Unsplash placeholders. V2 would make the menu's entire
visual identity depend on photography that does not exist yet. V1 is 100% artwork authored for
this project, so it can ship without waiting on a photo shoot, and it loads lighter.
*Why not V3:* the line-art margins are handsome but leave 88 dishes as plain text — it reads as
the old menu with decoration, not as the Sunny direction the user approved.
*Migration path:* V1 is the on-ramp to the hybrid. When real Fuego photography arrives, photos
drop in per dish over the drawings without a relayout (the tile box is identical to V2's).

Implementation notes:
- `css/menu-sunny.css` folded into the **end** of `css/main.css` (it was authored as an
  override of the base menu rules, so cascade order matters). Both pages now load `main.css`
  alone — no second stylesheet.
- Only the **bowl symbols actually referenced** are inlined (14 of 20; the `line-*` family is
  V3-only). External `<use href="file.svg#id">` is not supported in Chrome/Safari, so the
  sprite has to be inline.
- Dutch kickers written fresh — *uit de tuin · van de grill · zo uit zee · lekker erbij ·
  hou nog wat ruimte · van de bar · zonder alcohol*. **Owner still to approve** (see §9).
- Generated, not hand-edited, by `apply_sunny.py`; it always rebuilds from a pristine copy of
  the cards layout, so it is re-runnable.

Verified: 88 dishes and 88 drawings on each language, **0 duplicate shape+palette pairs in any
category**, 0 unresolved symbol refs, 0 console errors, no horizontal overflow at
375/768/1024/1440 (columns 1/2/3/4), category chips on the 44px tap-target floor, keyboard
`:focus-visible` outline confirmed, NL page links stay inside `/nl/` apart from the intentional
`hreflang` switchers.

**Superseded by §3.7g: all three versions are kept.** The user decided v1/v2/v3 all stay on the
site, so `menu-v1..v3`, `menus.css`, `menu-sunny.css` and `menu-line.css` are no longer
"losing variants" awaiting deletion. (`menu-1..6` remain preview scaffolding.)

### 3.7f Bug found while verifying — dish reveal never fired (fixed 2026-07-26)

**Every menu page was rendering all 88 dishes at `opacity: 0`, permanently.** Pre-existing —
it affected the live cards menu and `menu-1`/`v1`/`v2` equally, not just the new layout.

Cause: `js/main.js` created the staggered-dish ScrollTrigger with `trigger: list`, where `list`
is `.dish-list` — which is `display: contents` in **both** the cards and sunny layouts. An
element with `display: contents` generates no box, so ScrollTrigger measured it as 0×0
(`getBoundingClientRect()` → `[0,0,0,0]`, start `-590`, end `0`) and **silently discarded the
trigger**. Measured: `ScrollTrigger.getAll().length === 0` on every menu page, while
`gsap.set(rows, {opacity: 0})` had already run — so `onEnter` could never fire, at any scroll
position. It only looked correct with `prefers-reduced-motion: reduce`, because `main.js`
returns before the `gsap.set` in that case; that is likely why it went unnoticed.

Fix: trigger on `rows[0]` — the first dish, a real box in every layout — instead of the list.
Verified after the fix: 14 triggers register, all fire, 88/88 dishes reach `opacity: 1`.

### 3.7g Drawings upgraded — bolder, fuller colour (2026-07-26)

User direction: **keep all three versions** (v1/v2/v3 stay on the site — this supersedes the
"delete the losers" plan in §3.7e) and make the drawn artwork *"more visible, colourful, more
complex 2D"*.

What changed in `assets/bowls.svg` — the 14 `bowl-*` symbols were redrawn; the 6 `line-*`
symbols are **byte-identical**, so V3 is untouched:

- **4 colour slots → 6.** Added `--a5` (backdrop disc) and `--a6` (deep detail: shadow side,
  crust, wood grain, herbs). The 12 palettes in `scripts/menu_art.py` gained matching entries.
- **`--a5` backdrop disc** is the main legibility win: previously each drawing floated on a
  near-white tile with no ground, so it read as a faint motif rather than an illustration.
- **Complexity roughly doubled** — 11–16 shapes per symbol, up from 5–11. Added steam, garnish
  herbs, sesame/crumb marks, citrus wheels, ice cubes, second and third food items, rim
  shadows, plate inner rings.
- **Rendered larger**: `.dish-art` max-width 7.5rem → **10.5rem** (120px → 168px measured).

**Layering bug found and fixed while reviewing the render (5 symbols).** The vessel was drawn
*after* the food, so its opaque rim ellipse painted over the lower items. Worst case was
`bowl-ramekin`, which rendered as a **completely empty bowl in every palette**; `bowl-bravas`
lost its entire red sauce, `bowl-gambas` its third prawn, `bowl-olives` two of five olives, and
`bowl-croquetas` sat behind its own plate. All five now draw vessel → rim → food, so the food
stacks on top. Caught only by screenshotting the sprite, not by any DOM measurement — worth
remembering that counts and computed styles cannot see occlusion.

Also fixed: the file's header comment documented the slots as `--a1 … --a6`, and **an XML
comment may not contain a double hyphen**, so `bowls.svg` failed to parse standalone (the
original file had the same flaw). Harmless when inlined — pages use the lenient HTML parser —
but invalid if ever served as `image/svg+xml`. Slots are now written without leading dashes.

Tooling: `scripts/menu_art.py` now holds SHAPES / PALETTES / KICKER / `art_span()`, imported by
**both** `apply_sunny.py` (production) and `gen_versions.py` (previews), so the live menu and
`/menu-v1.html` cannot drift apart. `gen_versions.py` reads `scripts/cards-backup/menukaart.html`
— it can no longer read the live page, which is now sunny and would double up the art.
`bowls-preview.html` now renders all 14 symbols across 5 real palettes instead of 8 untinted.

Verified after: 88 dishes / 88 drawings per language, 0 duplicate shape+palette pairs, all six
slots present, art 168px, no horizontal overflow, bowls.svg parses as XML, and every symbol
visually checked in all palettes.

**Superseded by §3.7h** — the generic-vessel + palette system described above was replaced the
next day by per-dish illustrations, because "every dish looks different" turned out to be the
wrong goal: none of them looked like the actual dish.

### 3.7h Drawings become dish-specific — the tint system is retired (2026-07-27)

User direction: *"keep this style but change images, give them fullness, more line quality,
2D or even 3D, full of colour — on first try you can recognise what it is, with detail."*

**The core problem this fixes.** Everything up to §3.7g was 14 generic vessels recoloured by
palette. That made all 88 dishes look *different*, but none of them look like *themselves* —
patatas bravas, nachos and gyoza were the same bowl in three tints. You could not tell what
any dish was. The palette rotation was solving the wrong problem.

**So the tint system is gone for the food.** New `assets/dishes.svg` holds **57 symbols that
each depict a specific dish**, and their colours are **intrinsic** — salmon is salmon-coloured,
olives are green, cola is dark. Randomised palettes actively destroyed recognisability (a green
salmon reads as a mistake), so they had to go. The only per-dish variable left is the backdrop
disc (`--a5`), set **per category** for rhythm: veggie pale olive, meat pale chilli, fish pale
terracotta, sides pale yellow, desserts pale rose, cocktails pale gold, mocktails pale sage.

**Depth without gradients.** House rules forbid gradients, so "fullness / 3D" is built from flat
tonal steps: a base tone, one darker tone for the shaded side, a light highlight, and a soft
cast shadow on the ground. That is how 2.5D flat vector illustration works anyway, so the
constraint cost nothing.

**Mapping.** `scripts/menu_art.py` holds an explicit dish-name → symbol map for **both
languages** (EN at root, NL under `/nl/`). Anything not in the map is **reported by the
generators**, not silently defaulted, so a new dish can never quietly get the wrong picture.
Current state: **0 unmapped across all 88 dishes in both languages.**

Some dishes deliberately share a symbol, because they genuinely are the same picture:
the three gin & tonics, both nachos, Vitello tonnato + Beef carpaccio (both thin-sliced meat),
and the three steak dishes (tenderloin / flat iron / teriyaki). That is honest, not a shortcut.

**Fixed during visual review** (each caught only by screenshotting, never by measurement):
- `d-ribs` read as a brown loaf — now a rack of four separated ribs with pale bone ends.
- `d-steak` read as chocolate bars floating above the plate — now overlapping slices with a
  pink core inside a seared crust, resting on the plate. Affected 3 dishes.
- `d-cheesecake` read as a flan dome — now a wedge with a flat top on a thick biscuit base.

**Weight.** All 57 symbols inline on the menu pages: 96.5 KB raw, **14.8 KB gzipped** (NL 15.1 KB).
External `<use href="file.svg#id">` is still not supported in Chrome/Safari, so inline it stays.
V2 got *lighter* (30.7 KB) since it needs no sprite at all.

`assets/bowls.svg` is retained — V3 still uses its `line-*` family. Its `bowl-*` generic vessels
are now unused by production; kept rather than deleted, pending sign-off.
`dishes-preview.html` reviews all 57 symbols and accepts `?only=fish,bar` and `?cols=5`
(the browser pane cannot crop a screenshot, so small tiles are otherwise unreviewable).

### 3.7i V3 margin art — full colour scenes (2026-07-27)

User direction, against a screenshot of V3: *"do it exactly like that but better quality, more
detail, colour."* So the **layout is unchanged** — same two-column text menu, same big drawing
bleeding behind the list from the margin. Only the artwork changed.

New `assets/heroes.svg`: **7 large per-category scenes**, drawn at display size and therefore
much denser than the small per-dish symbols (a board with a rack of ribs, a skewer and a sauce
pot for meat; a terracotta pan of gambas with a lemon half for fish; three glasses grouped for
cocktails, and so on). Replaces the `line-*` family, which was outline-only, flat grey and set
at **16% opacity** — it read as a faint smudge rather than a drawing.

Also fixes a repeat: `line-*` had **six** symbols cycling across **seven** sections, so mocktails
reused the veggie bowl. There are now seven scenes, one per category, mapped explicitly in
`HERO_ART` (scripts/menu_art.py). Nothing repeats.

**First pass kept the art behind the text and capped opacity for contrast** (0.45, measured
6.19:1). That was superseded immediately — see §3.7j, which moves the art out of the text
entirely and so removes the cap.

`assets/bowls.svg` is now used only by `menu-6.html` and `bowls-preview.html` — both preview
scaffolding. Retained for that reason, not deleted.

### 3.7j V3 — watercolour scenes, moved out of the text (2026-07-27)

User direction, with two watercolour/marker food-journal references: *"do that in this type of
drawing, but also focus on not covering header meal items."*

**1 · The art no longer touches the menu text — structurally, not by tuning.**

The old placement could not be fixed by nudging. The content column is 82rem, so at 1440px there
is only ~64px of gutter: any drawing large enough to be worth looking at *had* to sit on top of
the dish list, which is exactly why it had been reduced to a 16%-opacity watermark. Two changes:

- On V3 only, the menu column narrows to **64rem**, opening a genuine ~200px gutter. This also
  shortens the line length, which the two-column list benefits from anyway.
- Side art is positioned from the **centre line**, not the viewport edge:
  `right: calc(50% + 32rem + 1.75rem)`. Its inner edge is therefore always clear of the column
  at *every* width — overlap is impossible by construction, not merely absent at the width
  that happened to get tested.

Two measured gotchas, both from `transform: rotate()` growing the bounding box by ~10px a side:
a 0.75rem gap left only **4px** of real clearance (widened to 1.75rem), and a `-2.5rem` width
allowance let the art overhang the *screen* edge by **2px** (widened to `-3rem`). The art is
also hidden below **1360px**, where the gutter is narrower than the drawing's own minimum —
at 1280px it overhung the viewport by 28px. Hidden beats clipped.

Because nothing sits behind text any more, **opacity went from 0.45 to 0.92** — the contrast
ceiling in §3.7i no longer applies.

**2 · Watercolour / marker style.** New artwork in `assets/heroes.svg`, built to read as a
travel-journal sketch rather than flat vector:

- ink linework thinned 5 → **2.4**, drawn as loose strokes rather than as outlines of the fills
- colour washes laid **off-register**, so pigment sits slightly proud of the line the way real
  marker work does
- washes are layered flat translucent shapes (0.45–0.85) — overlaps darken like a second pass
  of pigment, which keeps the house "no gradients" rule intact
- an `feTurbulence` + `feDisplacementMap` filter roughens every wash edge, so no edge is
  mathematically clean; plus `feColorMatrix saturate 1.35` to put back the punch translucent
  washes lose over a pale ground (cheaper than hand-tuning ~90 individual opacities)
- splatter dots, because every marker sketch has them

Affordable here: **7 filtered instances on one page**, not 88. Do not port this filter to the
per-dish symbols in dishes.svg without checking paint cost first.

Fixed on review: `hero-fish` rendered as **a bowl of oranges** — the prawns were filled blobs
that lost their shape. Redrawn as stroked C-curves with tail fans and eyes, in a shallow pan
with a handle. Caught only by screenshotting at size.

Verified at 1200 / 1360 / 1440 / 1500 / 1920: 7 scenes, 7 unique symbols, 0 unresolved refs,
**≥15px clear of the text column** and **≥5px inside the screen edge** at every width where
shown, 0 horizontal overflow, no console errors, 88 dishes intact. V3 is 44.3 KB.

### 3.7k V3 margin art — supplied watercolour sketches (2026-07-27)

User supplied six Gemini-generated images and asked for them to be used as V3's margin
components, with the menu text kept clearly readable.

**What was supplied, and what was usable:**

| file | content | used |
|---|---|---|
| `k58xud…` | *Veggie Tapas* sketchbook spread | ✅ vega |
| `jar7ri…` | *Tapas with meat* spread | ✅ vlees |
| `v8b3sc…` | fish spread (tuna tataki, gambas…) | ✅ vis |
| `p6pl7n…` | *Side dishes* spread | ✅ sides |
| `9ltacy…` | cocktails **and** mocktails spread | ✅ both (two crops) |
| `2kcxrq…` | **blue pixel "M" logo** — not food | ❌ unused |
| — | **no desserts spread supplied** | ❌ desserts has no margin art |

**Each spread is cropped to one clean illustration, not used whole.** They are photographs of a
sketchbook: each carries its own English annotations, colour swatches, marker pens and a wooden
table, and some of the embedded text is AI gibberish ("ingredienti e di rum rore", "Bacardi
Lemon"). Pasting a whole spread beside the real menu would have put someone else's handwriting —
partly nonsense — into the page. `scripts/make_sketches.py` crops each to a single dish; the
first pass still caught stray text at the edges ("R18 pomegranate", "de!", "n here") and the
boxes were tightened until none survived.

Each crop is then **feathered to transparent at the edges**. The notebook paper is a slightly
different cream from the site ground, so a hard rectangle read as a pasted-in photo; feathering
makes the drawing sit on the page. Output is WebP: **6 files, 105 KB total**, lazy-loaded.

**Text is never covered** — the §3.7j geometry still holds: 64rem column, art anchored to the
column edge from the centre line. Two new gotchas came from these images having *wildly
different aspect ratios* (meat 277×169 landscape, mocktails 139×286 portrait), which the
uniform vector scenes never had:
- rotating a **tall** box grows its bounding width by ≈ height × sin(angle). At 6° the portrait
  sketches ate clearance down to **11px** and overhung the screen edge by **4px**. Rotation
  reduced to **3°**, and `max-height: 20rem` + `object-fit: contain` added to cap the boxes.

Verified at 1366 / 1500 / 1920: 6 sketches, 0 broken images, **≥20px clear of the text column**
at every width, on-screen, **0 clipped**, 0 horizontal overflow. V3 fell to **25.9 KB** of HTML
(it no longer inlines any SVG sprite).

**Known limit:** the source spreads are only ~1420px wide, so a single cropped dish is
139–280px. Display width is therefore capped at 15rem — beyond ~240px they visibly upscale.
Higher-resolution source art would be needed to go bigger.

`assets/heroes.svg` (the vector scenes from §3.7j) is now unused by V3 but retained for
rollback, along with `heroes-preview.html`.

### 3.9 Vibe section — real photos, composed (2026-07-27)

User direction: remove the section that is just a lot of photos, compose them properly, and use
the flip-reveal motion from normalisboring.es. The vibe section itself was to stay.

**Removed:** the 6-tile `.gallery-grid` — six equal 4:5 boxes in a 3-across grid, i.e. a
contact sheet rather than a composition. Its CSS is deleted too.

**Replaced with `.flipset`:** three staggered frames, each holding two photos, each turning to
its second photo as it scrolls into view. Measured at 1280px the three sit at x=0/697/199 with
three distinct vertical offsets — a composition, not a row. Single column below 800px.

**First real Fuego food photography in the project.** `scripts/make_ig_photos.py` pulls five
photos out of @tapasbarfuego Instagram screenshots (828x1792 phone captures): the Instagram
chrome is cropped off, including the speaker button that overlays video posts. Two of the seven
supplied were unusable — one has hands and a tablet in frame, one is a video with an unmute pill
burnt into the image. Source is only 828px wide so they are **not upscaled**.

This starts to answer §4 / §2.1: the vibe section now shows the real room and the real plates
instead of interior shots doing double duty. `assets/food/` is still 39 Unsplash placeholders.

**Naming collision, caught by measurement.** The first implementation used `.flip`, but
`.ronde-grid.flip` already existed as a layout modifier that reverses column order in the meat
& fish section. The generic class meant that section silently picked up `perspective: 1400px`
*and* a stray ScrollTrigger — `document.querySelectorAll('.flip')` returned **4** elements when
only 3 existed. Renamed to `.turn` / `.turn__inner` / `.turn__face` / `data-turn` / `.is-turned`.
Verified after: 3 turns, and the ronde-grid reports `perspective: none` and never gets the class.

The turn is a CSS transition; JS only adds a class. So under `prefers-reduced-motion`, or if the
GSAP CDN fails, the front photo simply stays — no half-rotated frames.

Verified EN + NL: no `.gallery-grid`, 3 turns / 6 faces, 0 broken images, all 3 turn on scroll
with correct 3D matrices (including the one rotating on X rather than Y), no stray class on
`.ronde-grid.flip`, single column at 375px, no horizontal overflow, no console errors.

### 3.8 Homepage intro overlay (2026-07-27)

Requested: a ~4s loading animation on the homepage, shown only when the site is first opened,
using the orbiting-cards motion from a supplied React/shadcn `ImageCarouselHero` component.

**Not built in React.** The component came with shadcn/Tailwind/TypeScript/Next setup
instructions. This project is deliberately framework-free static HTML + CSS + vanilla JS
(§1), and installing a React/Next toolchain to add one preloader would replace the entire
architecture for a decorative flourish. The *motion* was reimplemented in vanilla JS: six
items orbiting a centre point on a rAF loop, with mouse-driven `rotateX/rotateY` tilt on the
ring — the same idea, ~60 lines, no dependencies, no build step.

**Orbiting items: five bowl photos** (`assets/bowls/`, cut by `scripts/make_bowls.py`) —
paella, patatas bravas, chickpea stew, a painted ceramic bowl, and a dried-fruit tagine.

They could not be used as supplied: each is a 1408×768 photo that is mostly rustic table,
window and linen, and a rectangular photo orbiting on the crema ground reads as a pasted-in
screenshot. Each bowl is therefore cut out with a **feathered elliptical mask** — an ellipse,
not a circle, because the bowls are shot at an angle so their rim *is* an ellipse; a circular
mask either clipped the sides or left table above and below. Output: 5 WebP, 179 KB.

Ring geometry is squeezed from both sides and the radius is not free:
`radius + half-item ≤ 0.5` or the ring spills its own box and can reach the tagline (0.40 did),
and `radius − half-item ≥ wordmark half-width` or a bowl lands on the wordmark (0.36 did).
Items at 24% wide leave a workable band of ~0.32–0.37; **0.35** sits mid-band.

Caveats worth knowing: only **four** of the five are dishes (the fifth is an empty painted
bowl), and of those four only patatas bravas is on Fuego's menu — the paella, chickpea stew and
apricot/almond tagine are not served here, and the last two are North African rather than
Spanish. As ambience on a splash screen that is defensible; they must not migrate onto the menu
pages, where §2.1's trust rule applies.

Implementation notes:
- **First visit per session only**, via `sessionStorage['fuego-intro']`. The decision is made
  by a tiny **inline `<head>` script** that sets `html.intro-active` *before first paint* — a
  deferred script would paint the homepage and then cover it, which flashes.
- **`.intro` is `display:none` by default** and only revealed by that class. So a visitor with
  JS disabled or a failed CDN never sees it, and can never be trapped behind an overlay that
  nothing can dismiss. Verified: with no class, computed display is `none` and body scrolls.
- **Escapable**: Skip button, click anywhere, or any key. 4s is a long time to hold someone at
  the door, and the timeout is not the only exit — it self-dismisses even if the rAF loop never
  runs.
- Scroll is locked while it's up (`html.intro-active body { overflow: hidden }`) and released on
  exit.
- The **GSAP hero timeline is paused** while the overlay is up and played on a
  `fuego:intro-done` event — otherwise the hero's one orchestrated moment plays out of sight
  behind the overlay and is missed entirely.
- `prefers-reduced-motion`: the ring is placed statically and the intro is cut to **900ms**. A
  motionless 4s hold would be worse than the animation it replaces.

Two layout bugs found by screenshotting it: the dishes were sized on width alone, so the
portrait sketches (mocktails is 139×286) **towered over the ring, collided with the wordmark and
spilled onto the tagline**; capped on both axes with `object-fit: contain`. And the orbit radius
at 0.36 closed in on the centred wordmark — raised to 0.40.

Verified EN + NL: 6 items, **0 overlapping the wordmark, 0 overlapping the tagline, 0 spilling
out of the ring**, scroll locked then released, session flag set, hero opacity 1 after exit
(so it played *after* the overlay, not behind it), returning visit shows no overlay at all,
no console errors, no horizontal overflow.

**Reservation on the brief:** a mandatory 4s gate before a restaurant homepage costs
conversions — §2.3 lists speed-to-content as a retention driver, and the page itself is fast.
It is built as asked and is skippable; consider 1.5–2s.

### 3.7c Menu variant 6 · "Sunny" — illustrated (added 2026-07-26)

A second direction alongside the live cards menu, at **`/menu-6.html`**. Reference: the
client-shared CRAV site (chunky outlined display type, flat colour bands, wavy dividers,
rotated sticker labels). Adapted to Fuego's palette rather than copied — CRAV's reds/mustards
become Fuego yellow + chilli + olive on a warm butter ground. Menu page only, scoped
`html[data-menu="sunny"]`; the live cards menu is untouched.

**Hand-drawn tapas bowls** — [`assets/bowls.svg`](site/assets/bowls.svg), 8 original flat
illustrations authored for this project (not stock): patatas bravas, gambas pan, olives dish,
croquetas plate, paella pan, pan con tomate, copa/cocktail, dessert coupe. Chunky `#2A1F12`
ink outline, flat Fuego-palette fills, drawn to read on both the butter and yellow bands.
Inlined as an SVG sprite and referenced with `<use>`, so all 72 are one HTTP request.

Composition: every dish tile gets art — the 16 photographed dishes keep their photo framed in
the same ink outline, the other 72 get a drawing (rotated per category so tiles don't repeat).
Category headings are outlined display caps with a rotated italic kicker ("from the garden",
"straight from the sea", "zero proof"). Sections alternate butter → butter-deep → full yellow,
separated by wavy SVG dividers. V/spicy tags become rotated sticker badges on the tile corner.

Verified: 88 dishes intact (72 drawings + 16 photos), 6 wave dividers, 8 sprite symbols,
0 console errors, 0 broken links across 15 assets, no horizontal overflow, live cards menu
confirmed unaffected. **Preview only** — `menu-6.html`, `css/menu-sunny.css`, `assets/bowls.svg`,
`bowls-preview.html` (a contact sheet of the 8 drawings).

*Tooling note:* the Browser pane repeatedly returned blank/stale frames on this page while the
DOM measured correctly — Lenis's transform-based scroll desyncs from the pane's compositor on
long pages. Screenshots were obtained by dropping below Lenis's 1024px activation threshold
and using real wheel events; measurements were trusted over screenshots throughout.

### 3.7b Menu — DECIDED (2026-07-26)

**Direction 1 "Photo cards" is live** on `/menukaart.html` and `/nl/menukaart.html`, sized
down per client note ("a little bit smaller overall"):

- CSS moved out of the preview file into **`main.css`** under `html[data-menu="cards"]`
  (production, not scaffolding). `menu-1.html` now carries the same attribute so it still
  previews alongside the other four.
- **Smaller:** up to **4 columns** on wide screens (was 3), card photo `5/4` (was `4/3`),
  dish name `0.8125rem`, desc `0.875rem`, padding `0.625/0.75rem`, gaps `clamp(.75–1.25rem)`.
- **Multi-column, not grid.** Photo cards and text cards have very different heights; CSS
  grid left ragged rows with text cards stranded at the top of tall rows. `column-count` +
  `break-inside: avoid` packs them tightly instead. Collapses to 1 column under 560px.
- 16 dishes carry photos in **both languages** (separate EN/NL dish-name → photo maps, since
  the Dutch page uses Dutch names — Ambachtelijk broodje, Tonijntataki, Varkenshaas, etc.).

Verified at 1280px and 375px in both languages: 4 → 1 columns, 16 photos each, no horizontal
overflow, 0 console errors, 0 broken links across 15 pages / 46 assets. *(The placeholder-photo
caveat in §3.7 still stands — these must be swapped for real Fuego photography before launch.)*

### 3.7 Menu-page directions (added 2026-07-25) — `/menu-1…5.html`

Five directions for the **menu page only** — header, hero, footer and all other pages are
untouched. CSS in [`css/menus.css`](site/css/menus.css) scoped `html[data-menu="n"]`,
behaviour for #2/#3 in [`js/menus.js`](site/js/menus.js), switcher chip at the bottom.
Generated from `menukaart.html` so all 88 dishes, prices, V-tags and spice icons stay intact.

| # | Direction | How it handles photos |
|---|---|---|
| 1 · Cards | Every dish a card in a 2/3-col grid, photo on top | Photographed dishes get an image block; the rest become compact text cards with a brass rule — a partly-shot menu reads as a deliberate mix, not empty boxes |
| 2 · Hover-peek | The current elegant list, untouched; a photo trails the cursor on hover | Small chili dot marks which dishes have a photo. Touch devices get a 4rem inline thumbnail instead (no hover-only content) |
| 3 · Split sticky | Sticky large photo panel left, dish list right; panel cross-fades to the hovered dish | One `<img>` per unique photo, cross-faded rather than swapping `src`. Panel hidden under 900px |
| 4 · Editorial | Each category opens with a full-width magazine block for its signature dish, then the list | Needs only 7 photos total (one per category) — the most realistic to shoot |
| 5 · Shelves | Horizontally swipeable photo row per category, full list underneath | Deliveroo/Netflix pattern; thumb-friendly, bleeds to the screen edge on mobile. Categories with <2 photographed dishes get the category hero card so a row never looks broken |

**Photo situation — important.** Fuego's Instagram is unscrapable (see §3.6) and none of the
ten original photos are food. So these five use **18 licensed Unsplash placeholders** in
`assets/food/`, chosen to match Fuego's warm/moody palette and mapped to 16 real dishes
(bread→Artisan bread, gyoza→Gyoza, spare-ribs→Spare ribs, paella-gamba→Gamba pil pil,
calamari→Calamari, tuna-tataki→Tuna tataki, cocktail→Espresso martini, brownie→Chocolate
brownie, etc.). **They are stand-ins for layout evaluation only and must be replaced with real
Fuego photography before launch** — §2.1 is explicit that stock food photos erode trust, and
that still holds. The layouts are all built to degrade gracefully when a dish has no photo,
which is exactly what a real partly-photographed menu looks like.

Verified: all five at 1280px and 375px — 0 console errors, 0 broken links across 15 pages /
46 assets, no horizontal page overflow anywhere, shelf scrolls correctly on mobile, hover-peek
and sticky-swap both confirmed working by real mouse hover.

**Preview scaffolding to remove at launch:** `menu-1…5.html`, `css/menus.css`, `js/menus.js`,
and the `assets/food/` placeholders once real photos land.

### 3.6 Accordion Productions-inspired motion (added 2026-07-25)

Reference: the client shared the full page source of accordion.net.au (a Barba.js/GSAP/Lenis
production-company site). Three techniques were adapted — not copied — into Fuego's own
token system, added as **new chapter 06 "Sfeer" / "De sfeer"** on the homepage, between
dessert and Praktisch:

1. **Stacked-letter title reveal** (`.title-stack`, from Accordion's `[data-title-element]
   .char`) — "SFEER" splits into per-character spans (`main.js`, unconditional so the text is
   always correct even without JS) and cascades in with a rotate+translate+fade stagger on
   scroll, once. Simplified from Accordion's exact ghost-shadow-trail technique (fragile to
   replicate reliably) to a robust rotate/translate/opacity tween — same dramatic per-letter
   drop-in, without the risk.
2. **Hover-reveal photo grid** (`.gallery-grid` / `.gallery-item`, from Accordion's
   `.project-item`) — 6 real Fuego photos (see below), each a link to the real Instagram
   profile. Resting state is the plain photo; on hover/focus a dark gradient panel rises with
   an eyebrow + italic caption, image scales 1.06×. `@media (hover:none)` keeps the caption
   permanently visible on touch devices (no dead hover-only content on mobile).
3. **Parallax break** (`.parallax-break`, from Accordion's `.fullscreen-w` +
   `[data-w-id="…"] {filter:saturate(0%)}`) — a full-bleed photo that starts desaturated and
   warms to full colour with a slow pan, scrubbed to scroll position (not time) via
   ScrollTrigger, between the gallery and Praktisch.
4. **Sliding-duplicate-text CTA** (`.cta-slide`, from Accordion's `.cta-wrap`) — the "See more
   on Instagram" / "Meer op Instagram" link: current text slides up and out on hover while a
   duplicate slides in from below. Used once (not adopted as the general button style).

**Photos used** (all real Fuego interior shots downloaded in §8; none of the ten originally
downloaded were food/plate close-ups — see the Instagram note below): img_0652 (bar + neon
sign), img_0651 (dining room wide), img_0655 (table for two), img_0657 (evening window
light), img_0650 (repeated from hero, different crop), img_0648 (brick booth). Parallax break
reuses img_0653.

**Instagram note:** the client asked to pull real food photos from @tapasbarfuego. Both a
direct browser navigation and a fetch of the profile timed out / returned only the profile
picture — Instagram blocks unauthenticated scraping of feed content by design, and hotlinking
to its CDN wasn't attempted as those URLs are signed/expiring and not meant for third-party
embedding anyway. The gallery instead uses real Fuego photography already on hand and links
out to the live Instagram profile for the food photos themselves. **Open TODO:** swap in
actual plated-food shots once the client exports a few from their own account.

**Bugs caught and fixed while building this:**
- `.title-stack` at its original `clamp(3.5rem, 15vw, 11rem)` / `line-height:0.85` visually
  overlapped the paragraph below it — under-spaced for a headline that size (Accordion gives
  its equivalent title a whole dedicated section; ours had to fit mid-page). Reduced to
  `clamp(3rem, 11vw, 7.5rem)` / `line-height:1.05` and gave the surrounding copy real
  `clamp()`-based margins instead of a flat `1.5rem`. What looked like a second, worse overlap
  in later screenshots was actually the entrance animation caught mid-flight, confirmed by
  precise `getBoundingClientRect()` measurement after the animation settled — not a real bug.
- Three **pre-existing** broken links found in passing on the Dutch pages (unrelated to this
  feature, left over from the earlier EN/NL restructuring): `nl/index.html`'s vega/cocktails/
  desserts anchor links and `nl/privacy.html`'s main-nav Menu/Contact links pointed at the
  English `/menukaart.html` / `/reserveren.html` instead of `/nl/…`. Fixed; the `lang="en"`
  language-switcher links (correctly pointing at the EN root) were left untouched.

Verified: gallery hover/focus-visible reveal confirmed via keyboard focus and real
mouse-hover (screenshot), parallax scrub confirmed numerically (saturation 0.20→0.97,
pan 25px→47px across scroll positions), 0 console errors and 0 broken links across all 17
pages on both EN and NL, no horizontal overflow at 375px or 960px.

### 3.5f Correction — DECIDED (2026-07-25, later same day)

Round 2 was a misread of the brief: **"Contrast" (the original B) is the live hero**, not
Split. Reverted `/` and `/nl/` back to `.wordmark--contrast` in `main.css`. **Split is now
saved, not deleted** — parked at **[`/hero-split.html`](site/hero-split.html)**, `data-hero="split"`,
styled by `css/heroes.css` (which now holds both saved references, Neon and Split, off the
shared `.type-zone`/`.hw` shell). `css/fonts.css` no longer duplicates the wordmark base
rules — those live in `main.css` again, since the seven font-comparison pages and the live
hero both consume them from there.

Global: sticky slim header (logo left · Menukaart / Reserveren · NL|EN toggle) that gains
a `houtskool` background after the hero. **"Reserveer" button always visible** — header on
desktop, plus a bottom-right floating pill on mobile. Footer: contact, hours, socials,
reserve CTA, correct copyright.

---

## 5. Page specs & approved copy

> NL is the primary language; EN provided per block. Copy is written to sound like Fuego —
> warm, direct, a little playful. No "Waarom kiezen voor Fuego?" sections (core principles §1).

### 5.1 HOME

**Hero (Binnenlopen)** — full-bleed interior photo (IMG_0650 or best of gallery), oversized
Fraunces wordmark:

- NL: **"Tapas zonder einde."** · sub: "Tapasbar Fuego — aan de Bruggestraat in hartje
  Harderwijk. Onbeperkt tapas, elke avond vanaf 17:00."
- EN: **"Tapas, endlessly."** · sub: "Tapasbar Fuego — on the Bruggestraat in the heart of
  Harderwijk. All-you-can-eat tapas, every evening from 5 pm."
- CTAs: `Reserveer een tafel` (primary, chili) · `Bekijk de menukaart` (ghost).
- Scroll cue: "*Scroll — de avond begint*" (italic accent, EverSwap nod).

**Zo werkt het** — the AYCE mechanic as a genuine 3-step sequence (numbers are earned here):

1. NL "Kies per ronde twee tapas per persoon." / EN "Pick two tapas per person, per round."
2. NL "Klaar? Bestel gewoon een nieuwe ronde — de hele avond door, tot 22:30." / EN
   "Finished? Just order another round — all evening, until 10:30 pm."
3. NL "Eén prijs: €42,50 p.p. Kinderen 3–9 jaar €15,95, t/m 2 jaar gratis." / EN "One
   price: €42.50 pp. Kids 3–9 €15.95, under 3 free."

Fine print (friendly rewrite of the old bullets): NL "Allergie of dieetwensen? Meld het ons
vooraf, dan denken we met je mee — kruisbesmetting kunnen we helaas nooit helemaal
uitsluiten. Het all-you-can-eat-concept geldt per tafel en per persoon; we kunnen daarop
geen individuele uitzonderingen maken. Naast de kaart serveren we wisselende
seizoensgerechten." *(replaces the blunt "maagverkleining" line — same policy, hospitable tone)*

**Ronde één · vega / Ronde twee · vlees & vis** — two chapter sections, each: large food
photo, 5–6 highlighted dishes with italic descriptions, link "Volledige menukaart →".
Between them: the dish-name marquee.

**De keuken & de bar** — story chapter (photos: open kitchen, wooden bar, neon logo):
- NL: "Open keuken, houten bar, ons logo in neon aan de muur. Bij Fuego zie je alles
  gebeuren — en ondertussen schudden we verse cocktails."
- EN: "Open kitchen, wooden bar, our neon sign on the wall. At Fuego you watch it all
  happen — while we shake fresh cocktails."
- Sub-block: 3 cocktail highlights + "Alle cocktails →".

**Naar het toetje** — dessert teaser on `fuego` yellow section (crema catalana, coupe
Fuego…), the one loud-yellow moment of the page.

**Praktisch** — hours, address, embedded map, parking, phone (`tel:`), then footer.

### 5.2 MENUKAART

- Intro block: AYCE spelregels (same friendly copy as home).
- **Sticky in-page category nav**: Vega · Vlees · Vis · Sides & desserts · Cocktails ·
  Mocktails (anchor scroll, no hidden tab panels — everything crawlable and printable).
- Dish pattern: `NAAM (Fraunces, caps)` + `beschrijving (italic)` + tags `V` (olijf) /
  `🌶` chili-icon (real SVG icons, no emoji in headings per core principles) + price where
  applicable.
- **Seasonal specials slot**: editable "Van het seizoen" block (data-driven).
- Allergen note + CTA: "Allergie? Bel ons even: 0341 427 207."
- Full corrected menu content: → [`content/menu.md`](content/menu.md) (§6 summary below).

### 5.3 RESERVEREN & CONTACT

- **Guestplan widget embedded top-of-page** (accessKey carried over), heading NL
  "Reserveer een tafel" / EN "Book a table".
- Fallbacks immediately beside it: `tel:0341427207` + mailto.
- Groups: NL "Met een groep of iets te vieren? Bel ons — dan regelen we het." (verify
  group policy with owner).
- Contact block, Google Maps embed (Bruggestraat 45), hours, parking info (**TODO:
  confirm nearest parking — Houtwal garage / centrum Harderwijk**), socials.

---

## 6. Menu content (corrected master)

Full corrected dish list lives in **[content/menu.md](content/menu.md)** — all ±60 items
from the live site with: typo fixes (vitello **tonnato**, cajun­kruiden, gehaktballetjes,
remoulade), consistent capitalization, EN descriptions per dish, V/spicy tags, dessert
prices (€6,50–€9,50), cocktails + mocktails. Open items marked inline:
`[VERIFY: dessert prices apply outside AYCE?]`, `[TODO: cocktail prices]`.

---

## 7. Features & integrations

| Feature | Spec |
|---|---|
| Reservations | Guestplan widget (existing account); async-loaded; on `/reserveren` + linked from every CTA |
| Bilingual | NL default, `/en/` mirror, `hreflang` pairs, toggle in header |
| Structured data | `schema.org/Restaurant`: servesCuisine "Spanish", priceRange "€€", openingHoursSpecification Mo–Su 17:00–22:30, geo, `acceptsReservations`, menu URL, sameAs socials |
| SEO | Title pattern "… · Tapasbar Fuego Harderwijk"; meta descriptions per page; OG image (yellow card + wordmark); XML sitemap; canonical; 301s from old URLs (`/menukaart/`, `/contact-reserveren/` → `/reserveren`) |
| Analytics | Lightweight, cookieless (e.g. Plausible) → no cookie banner needed if Guestplan embed is consent-clean (**verify Guestplan cookies**; else minimal consent bar) |
| Performance | Static build (**Astro** recommended), zero jQuery, JS budget ≤150KB (GSAP+Lenis included), AVIF/WebP + `srcset`, self-hosted fonts, LCP <2.5s on 4G |
| Content editing | Menu + specials in one `menu.json`/collection file so seasonal dishes are a one-line edit |
| Accessibility | WCAG AA: focus-visible states, semantic landmarks, alt text, labelled controls, 44px tap targets, `prefers-reduced-motion` |

---

## 8. Asset inventory

**Reuse (download from live site):** logo `HS-132-500-Branding-Fuego-LOGO-OP-GEEL@1x-3.png`
+ `LOGO-OP-WIT@2x.png` (request vector/SVG from owner); photos
`wp-content/uploads/2021/07/IMG_0648–0657.jpeg` (10 real interior/food shots, ~1030px).
**Exclude:** `2019/12/shutterstock_1427690369.jpg` (stock). 
**Wanted from owner:** logo SVG, 6–10 fresh food photos in daylight/warm light (current set
is 2021 and 1030px — fine for launch, upgrade recommended), photo of the neon sign at night.

## 9. Open questions for the owner

1. Bruggestraat **45 or 47**? (site shows both)
2. Are desserts/sides **outside** the AYCE price? (they carry prices — assume yes)
3. Cocktail/drink prices — publish online?
4. Group/private-dining policy for the reserveren page?
5. Confirm Guestplan stays (vs. Formitable/Zenchef/Resengo)? Widget key stays valid?
6. English menu descriptions — approve translations before launch.
7. Closest recommended parking for guests?
8. Approve the new Dutch category kickers on the menu — *uit de tuin · van de grill ·
   zo uit zee · lekker erbij · hou nog wat ruimte · van de bar · zonder alcohol* (§3.7e).
   These are new microcopy, not translations of anything on the old site.

## 10. Core-principles compliance check (pre-build)

- ✅ No purple/gradients/glassmorphism/stat-rows/emoji-headings/"Why choose us" — none specced
- ✅ References honored: palette+type+motion derived from the 3 provided sites (§2.4→§3)
- ✅ Two-face type system with real display face (Fraunces + Inter Tight), full scale defined
- ✅ 6 named hex values, one accent per section, AA contrast rules stated
- ✅ Asymmetric chaptered composition; numbers only where content is a true sequence (AYCE steps)
- ✅ One orchestrated motion moment + purposeful scroll storytelling; reduced-motion fallback
- ✅ Mobile-first, test at 375/768/1024/1440; §9 review pass (screenshots + checklist) planned post-build
