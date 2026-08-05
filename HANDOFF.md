# PROJECT CONTEXT HANDOFF — Tapasbar Fuego website rebuild

Paste this whole file as the first message of a new session.

---

## 0 · WHO / WHAT

Rebuilding the website of **Tapasbar Fuego**, a real all-you-can-eat tapas bar at
**Bruggestraat 45, 3841 CM Harderwijk, Netherlands**. The old site is WordPress/Enfold and
slow. This is a from-scratch static rebuild.

**Working directory:** `C:\Users\samue\source\fuego-tapasbar\`
**Site root (all pages/assets):** `C:\Users\samue\source\fuego-tapasbar\site\`
**Platform:** Windows 11, PowerShell primary. A Bash tool exists but has been flaky
(`mkdir`/`head` "command not found") — **prefer PowerShell, and prefer writing Python to a
file and running `python file.py` over heredocs**, which broke on quoting.

**Preview server** (must be running to view anything):
```bash
python -m http.server 3400 --directory C:/Users/samue/source/fuego-tapasbar/site
```
Port has drifted across sessions (3300 → 3400). Confirm before quoting URLs to the user.

---

## 1 · TECH STACK

Deliberately **no framework**. Plain static HTML + CSS + vanilla JS.

| Layer | Choice | Notes |
|---|---|---|
| Markup | Hand-written HTML, one file per page | No build step, no bundler, no npm project |
| CSS | Plain CSS with custom properties | `site/css/main.css` is the single production stylesheet |
| JS | Vanilla ES5-style IIFE | `site/js/main.js`, no modules, no framework |
| Motion | **GSAP 3.13 + ScrollTrigger + Lenis 1.3.4** via jsDelivr CDN, `defer` | |
| Fonts | Google Fonts CDN — **Fraunces** (display, variable, `opsz`+`WONK` axes) + **Inter Tight** (body) | Self-hosting is an open launch task |
| Booking | **Guestplan** widget, client's existing account | accessKey `762ca4de8a13db937fd885da9dff531f6932afa5` — verified working |
| Recommended for launch | Astro static build | In spec, not yet started |

---

## 2 · FILE STRUCTURE

```
fuego-tapasbar/
├── PROJECT-SPEC.md          ← SINGLE SOURCE OF TRUTH. Read this first. Long, sectioned (§2 research,
│                              §3 design, §3.5x hero decisions, §3.6 motion, §3.7x menu decisions).
├── HANDOFF.md               ← this file
├── content/menu.md          ← corrected master menu, all ~88 dishes, NL+EN, typos fixed
└── site/
    ├── index.html                 ← LIVE homepage (EN, default language)
    ├── menukaart.html             ← LIVE menu (EN) — "cards" layout
    ├── reserveren.html            ← LIVE booking + contact (EN)
    ├── privacy.html
    ├── nl/{index,menukaart,reserveren,privacy}.html   ← LIVE Dutch mirrors
    ├── css/
    │   ├── main.css          ← PRODUCTION. tokens + all live components
    │   ├── menus.css         ← preview: menu directions 2–5
    │   ├── menu-sunny.css    ← preview: sunny/illustrated menu (v1, v2, menu-6)
    │   ├── menu-line.css     ← preview: line-art menu (v3)
    │   ├── fonts.css         ← preview: 7 typeface systems
    │   └── heroes.css        ← preview: 2 saved hero references
    ├── js/
    │   ├── main.js           ← PRODUCTION behaviour + motion
    │   └── menus.js          ← preview: hover-peek + sticky-swap menus
    └── assets/
        ├── img/              ← 10 REAL Fuego interior photos (img_0648–0657) + 2 logos
        ├── food/             ← 39 food photos — ALL UNSPLASH PLACEHOLDERS (see §4)
        └── bowls.svg         ← 14 filled + 6 line-art tapas illustrations, authored for this project
```

**Preview/scaffolding pages (NOT production, all `noindex`):**
`menu-1..6.html`, `menu-v1..v3.html`, `font-*.html` (7), `hero-neon.html`, `hero-split.html`,
`bowls-preview.html`, `photo-check.html`. Each comparison set has a fixed switcher chip at the
bottom of the screen. Delete all of these at launch.

---

## 3 · WHAT IS LIVE / DECIDED

- **Language:** EN is default at root; **NL lives under `/nl/`**. hreflang pairs set.
- **Hero = "Contrast"**: giant `TAPAS` caps + small italic `endlessly.` / `zonder einde.`
  tucked bottom-right, closed by a yellow ember period. CTA bottom-left, facts bottom-right.
  Class `.wordmark--contrast`. *(A round-2 "Split" hero was built then reverted — the user
  reconfirmed Contrast. Do not change the hero without an explicit request.)*
- **Homepage** is a chaptered scroll journey — the AYCE "rondes" are the chapters:
  `01 Zo werkt het → 02 Ronde één vega → 03 Ronde twee vlees&vis → 04 Keuken&bar →
  05 Toetje → 06 Sfeer` + a parallax break, with a fixed "Ronde 03 / 06" progress chip.
- **Menu = "Cards"** (`html[data-menu="cards"]` in main.css): multi-column packed layout,
  photo tiles mixed with compact text tiles. Live in **both** languages.
- All 88 dishes, prices, V-tags and chilli icons are intact on every menu variant.

---

## 4 · ⚠️ CRITICAL OPEN ISSUE — PLACEHOLDER FOOD PHOTOS

`site/assets/food/` contains **39 licensed Unsplash photos standing in for real dishes.**
They are NOT Fuego's food. The project spec (§2.1, from real research) explicitly warns that
stock food photos erode trust on restaurant sites. **They must be replaced with real Fuego
photography before launch.**

- Instagram (@tapasbarfuego) is **unscrapeable** — tested via browser navigation and fetch;
  returns only the profile picture. Do not retry; do not hotlink their CDN.
- The 10 photos in `assets/img/` ARE genuine Fuego interior shots (downloaded from the old
  site) — those are safe to use.
- Photos were renamed to **what they actually depict** after visual check (the file named
  "carpaccio" was a green soup, "duck" was salmon, "dates" was orange juice). Keep that
  discipline if adding more.

---

## 5 · KEY CODE

### 5.1 Design tokens (top of `css/main.css`)
```css
:root{
  --crema:#FBF7EC; --crema-deep:#F3EDDC; --houtskool:#191512; --houtskool-soft:#2A241E;
  --fuego:#F7C600;      /* brand yellow */
  --chili:#D6402A;      /* CTA / accent */
  --chili-text:#B93622; /* AA-safe on crema at body size */
  --olijf:#5F7048;      /* veggie tags only */
  --messing:#C3A677;    /* brass hairlines */

  --font-display:"Fraunces",Georgia,serif;
  --font-body:"Inter Tight","Segoe UI",system-ui,sans-serif;
  --font-italic:var(--font-display);   /* faces without a true italic repoint this */
  --display-weight:560; --display-weight-hero:500;
  --display-tracking:-0.015em;
  --display-vsettings:"opsz" 144,"WONK" 1;
  --mask-pad:0.22em;

  --size-display:clamp(2.75rem,9vw,6.5rem); --size-h2:clamp(2rem,5vw,3.5rem);
  --size-h3:clamp(1.375rem,2.5vw,1.75rem); --size-body:clamp(1rem,1.1vw,1.125rem);
  --size-label:0.8125rem;
  --space-section:clamp(5rem,12vw,10rem); --space-gutter:clamp(1.25rem,4vw,4rem);
  --width-max:82rem;
  --ease-out:cubic-bezier(0.22,1,0.36,1);
}
```
Typography is **fully tokenised** — swapping a whole type system is one block of variables
(that is how the 7 font-comparison pages work).

### 5.2 Hero wordmark auto-fit (`js/main.js`) — subtle, don't break it
Keeps the giant headline edge-to-edge in any language/width.
```js
var wordmark = document.querySelector(".wordmark");
if (wordmark) {
  var runs = wordmark.querySelectorAll(".line-mask > span");
  var fitWordmark = function () {
    // checked per call, NOT once at load — the viewport may not be final yet.
    // (This exact bug made the fitter silently never run.)
    if (!window.matchMedia("(min-width: 768px)").matches) { wordmark.style.fontSize = ""; return; }
    var wrap = wordmark.parentElement, cs = getComputedStyle(wrap);
    var avail = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    var textWidth = 0, range = document.createRange();
    for (var i = 0; i < runs.length; i++) {          // widest line decides the scale
      range.selectNodeContents(runs[i]);
      textWidth = Math.max(textWidth, range.getBoundingClientRect().width);
    }
    if (!textWidth || !avail) return;
    var current = parseFloat(getComputedStyle(wordmark).fontSize);
    wordmark.style.fontSize = (current * (avail / textWidth) * 0.99) + "px"; // 0.99 = anti-clip
  };
  var fitTwice = function(){ fitWordmark(); fitWordmark(); };  // variable-font metrics shift
  fitTwice();
  window.addEventListener("load", fitTwice);
  if (document.fonts) {
    document.fonts.ready.then(fitTwice);
    document.fonts.addEventListener("loadingdone", fitTwice); // late webfont => refit
  }
}
```
Also in main.js: header scroll state, mobile menu (+scroll lock), reserve pill, menu scrollspy,
`.title-stack` per-character splitting, GSAP hero intro timeline, scroll reveals, staggered
dish rows, the ronde chapter counter, and a scrub'd parallax (`saturate(0)→saturate(1)` + pan).

### 5.3 Per-dish illustration tinting — the trick that makes 88 dishes look different
`assets/bowls.svg` symbols expose their fills as custom properties:
```html
<path d="…" fill="var(--a2,#F2B233)"/>   <!-- a1 vessel, a2 food, a3 accent, a4 second food -->
```
**CSS variables inherit into the `<use>` shadow tree**, so one symbol tints per dish:
```html
<span class="dish-art" style="--a1:#F7C600;--a2:#7C8F52;--a3:#D6402A;--a4:#4A3B2A">
  <svg viewBox="0 0 200 170"><use href="#bowl-copa"/></svg>
</span>
```
Assignment rule (in the generator): shape cycles fast, palette advances only after a full
shape lap, **counter resets per category** ⇒ every dish within a category is a unique
shape+colour pair. Verified 27/27 cocktails, 19/19 meat, etc.

### 5.4 Generator scripts
The variant pages are **generated from `menukaart.html`**, not hand-written. Scripts live in
the scratchpad (`…/scratchpad/gen_three.py`, `gen_menus.py`, `gen_sunny.py`, `apply_cards.py`).
They regex the `<li class="dish">` items and inject art/photos/attributes. If menu content
changes, regenerate rather than hand-editing 88 items ×N pages.

---

## 6 · MENU DIRECTIONS (user is choosing between these)

| URL | Name | What it is |
|---|---|---|
| `/menukaart.html` | **Cards — LIVE** | packed multi-column, 16 photos + text tiles |
| `/menu-2.html` | Hover-peek | clean list, photo follows cursor |
| `/menu-3.html` | Split sticky | sticky photo panel + list |
| `/menu-4.html` | Editorial | signature dish block per category |
| `/menu-5.html` | Shelves | swipeable photo rows |
| `/menu-6.html` | Sunny | first illustrated version (72 drawings + 16 photos) |
| **`/menu-v1.html`** | **Sunny · Drawn** | every dish uniquely drawn (88), butter/yellow bands |
| **`/menu-v2.html`** | **Sunny · Photos** | same boxes, real photos only (39, no repeats/category) |
| **`/menu-v3.html`** | **Line art** | live text menu + 6 big outline drawings in the margins |

**v1/v2/v3 are the newest and what the user last reviewed.** They liked the Sunny direction
("that so nice we will work with that"). No final pick yet.

---

## 7 · DESIGN RULES — NON-NEGOTIABLE

The user supplied an anti-"AI-look" principles file. Enforced throughout; keep enforcing:

- **NO purple/violet/indigo. NO gradients** (purple-blue-pink especially). No gradient text.
- No meaningless stat rows, no emoji in headings (use real SVG icons), no "Why Choose Us"
  sections, no glassmorphism, no pill-badge clutter, no all-centered single-column layouts,
  no default-Inter-only type system, no shadow-on-every-card.
- Real composition, asymmetry, intentional whitespace. Structural numbers must encode
  something true (the `01–06` chapters are real AYCE rondes — that's why they're allowed).
- Motion is purposeful: one orchestrated moment, `prefers-reduced-motion` respected everywhere.
- Mobile-first; test **375 / 768 / 1024 / 1440**. Tap targets ≥44px. No horizontal overflow.
- Accessibility floor: visible focus states, semantic HTML, alt text, labelled controls.
- **Always do a review pass**: screenshot desktop+mobile, run the vibe-code checklist, click
  through interactions, remove one thing that isn't earning its place, report what changed.

**Sunny variant palette** (menu only): `--butter:#FDF3DC`, `--butter-deep:#F8E7BE`,
`--ink:#2A1F12`, plus brand yellow/chilli/olive/terracotta `#C96F3F`.

---

## 8 · KNOWN TOOLING GOTCHAS (will waste your time otherwise)

1. **Browser pane returns blank/stale frames on long pages.** DOM measurements are correct
   while the screenshot shows empty background. Cause: Lenis's transform-based scroll desyncs
   from the pane compositor. **Workaround that works:** resize below **1024px** (Lenis's
   activation threshold) → `tabs_select` to front the tab → scroll with **real wheel events**
   (`computer` scroll action), then screenshot. Trust measurements over screenshots.
2. **Browser caches CSS/JS aggressively.** After editing a stylesheet the page may look
   unchanged. Cache-bust in-page:
   `document.querySelector('link[href*="main.css"]').href='/css/main.css?b='+Date.now()`
   Tell the user **Ctrl+Shift+R**.
3. `scroll`/`hover` with coordinates require a prior `screenshot` in the same session.
4. Iframe batch-measuring >3 pages crashes the inspector ("Inspected target navigated or
   closed"). Batch **3 at a time**.
5. `document.fonts.check()` needs the **right weight** — checking `700` against a 400-only
   font gives a false negative.

---

## 9 · IMMEDIATE NEXT STEPS

**Where we stopped:** just delivered v1/v2/v3 and reported them. The user has not yet picked.

1. **Await the user's menu pick** (v1 / v2 / v3, or a hybrid). Then:
   - fold the winner's CSS into `main.css`,
   - apply to `menukaart.html` **and** `nl/menukaart.html` (separate NL dish-name→photo map —
     Ambachtelijk broodje, Tonijntataki, Varkenshaas, Cajunfriet, Chocoladebrownie…),
   - delete the losing variant pages + their CSS.
2. **Typeface still undecided** — 7 systems at `/font-*.html`. Prompt for a pick; fold into
   `:root`; delete `fonts.css` + the 7 pages.
3. **Replace placeholder food photos** with real Fuego photography (see §4).
4. **Owner questions still unanswered** (PROJECT-SPEC §9): Bruggestraat **45 or 47**?
   Are desserts outside the €42.50 AYCE? Publish cocktail prices? Group/private dining policy?
   Nearest parking? Confirm Guestplan stays. Approve EN menu translations.
5. **Launch tasks:** pick hosting/domain, self-host fonts (drop Google CDN), generate
   AVIF/WebP + `srcset`, absolute OG image URLs, finalise analytics choice (cookieless
   preferred so no cookie banner) and complete the privacy page TODO, 301s from old URLs
   (`/menukaart/`, `/contact-reserveren/`).

---

## 10 · HOUSE STYLE FOR THE ASSISTANT

- Keep `PROJECT-SPEC.md` updated as decisions land — it is the source of truth, including a
  record of *rejected* options and *why*.
- Verify with real measurement (`getBoundingClientRect`, computed styles, link crawls) before
  claiming something works. State failures plainly with the numbers.
- Fix real bugs found in passing, and say so (e.g. Dutch pages linking to English pages,
  clipped italic descenders, a fitter that never ran, repeated adjacent photos).
- Don't silently widen scope or change decided things (hero, live menu) without being asked.
