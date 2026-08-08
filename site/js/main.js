/* FUEGO TAPASBAR — main.js
   Lenis smooth scroll + GSAP reveals + ronde counter, per PROJECT-SPEC.md §3.4.
   Everything degrades gracefully: reduced-motion users get static content (CSS handles it),
   and if a CDN script fails the .js class is never added, so content stays visible. */

(function () {
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Intro overlay (first visit per session) ----------
     A short clip plays once, then the overlay lifts. Only runs when the inline
     <head> script found no session flag and set html.intro-active, so repeat
     navigations within the visit go straight to the page.

     Deliberately escapable: five seconds is still five seconds of someone's
     time, so it exits on click, any key, or the Skip button — and the INTRO_MS
     timeout ends it even if the video 404s or autoplay is refused, so a broken
     clip can never strand anyone behind an overlay nothing dismisses. */
  /* Held to two and a half seconds. Five was long enough that the clip stopped
     being an arrival and started being a wait — and the hero behind it is the
     thing people actually came for. */
  var INTRO_MS = reduceMotion ? 700 : 2500;
  var introDone = false;

  function endIntro(intro) {
    if (introDone) return;
    introDone = true;
    try { sessionStorage.setItem("fuego-intro", "1"); } catch (e) {}
    intro.classList.add("is-leaving");
    document.documentElement.classList.remove("intro-active");   // unlocks scroll
    window.setTimeout(function () {
      if (intro.parentNode) intro.parentNode.removeChild(intro);
    }, 700);
    // let the hero timeline start now rather than playing behind the overlay
    window.dispatchEvent(new CustomEvent("fuego:intro-done"));
  }

  var intro = document.getElementById("intro");
  if (intro && document.documentElement.classList.contains("intro-active")) {
    document.documentElement.style.setProperty("--intro-ms", INTRO_MS + "ms");

    var video = intro.querySelector(".intro__video");
    if (video && !reduceMotion) {
      // The clip runs longer than the hold, so it plays faster to fit. Derived
      // from the file's real duration, so re-cutting the video keeps the rate
      // right without anyone having to remember this line.
      //
      // Bounded at both ends. Never below 1: this may only ever make the clip
      // faster than it was made. And never above MAX_RATE, because the clip is
      // ten seconds against a two-and-a-half second hold — fitting all of it
      // would mean 4x, which reads as a frantic flicker rather than an
      // entrance. Past the cap the tail is simply not shown; the overlay is
      // already fading out over it, so the cut does not register.
      var MAX_RATE = 1.75;
      var fitRate = function () {
        if (!video.duration || !isFinite(video.duration)) return;
        var rate = video.duration / (INTRO_MS / 1000);
        video.playbackRate = Math.min(MAX_RATE, Math.max(1, rate));
      };
      if (video.readyState >= 1) fitRate();
      else video.addEventListener("loadedmetadata", fitRate, { once: true });

      // Autoplay is refusable even when muted (data saver, low power mode).
      // Swallow it — the timeout below is what actually lifts the overlay.
      var playing = video.play();
      if (playing && playing.catch) playing.catch(function () {});

      // Exit on the clip's own end so the hold matches the animation exactly,
      // rather than leaving a dead beat on a finished last frame.
      video.addEventListener("ended", function () { endIntro(intro); });
    }

    window.setTimeout(function () { endIntro(intro); }, INTRO_MS);
    intro.addEventListener("click", function () { endIntro(intro); });
    window.addEventListener("keydown", function () { endIntro(intro); }, { once: true });
  } else if (intro && intro.parentNode) {
    intro.parentNode.removeChild(intro);       // returning visitor this session
  }

  /* ---------- Always-on basics (no library needed) ---------- */

  // Header state
  var header = document.querySelector(".site-header");
  var onScrollHeader = function () {
    if (window.scrollY > 40) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var mobileMenu = document.querySelector(".mobile-menu");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileMenu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileMenu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Mobile reserve pill + ronde chip visibility
  var pill = document.querySelector(".reserve-pill");
  var chip = document.querySelector(".ronde-chip");
  var onScrollUi = function () {
    var past = window.scrollY > window.innerHeight * 0.6;
    if (pill) pill.classList.toggle("visible", past);
    if (chip) chip.classList.toggle("visible", past && window.scrollY < document.body.scrollHeight - window.innerHeight * 1.8);
  };
  onScrollUi();
  window.addEventListener("scroll", onScrollUi, { passive: true });

  // Menukaart dish photos, attached on approach.
  //
  // These are CSS backgrounds, and a background set inline before paint is
  // fetched immediately — all 88 of them, about 7MB, before the visitor has
  // scrolled a pixel. Backgrounds get none of the deferral <img loading="lazy">
  // would give them, so the URL lives in data-photo and only becomes
  // --dish-photo once the row is near the viewport.
  //
  // rootMargin is generous: the photo should already be there by the time the
  // tile is actually on screen, not fading in behind the reader.
  // Without IntersectionObserver (or without JS at all) every photo is attached
  // up front, which is exactly the old behaviour rather than a broken page.
  var dishPhotos = document.querySelectorAll(".dish[data-photo]");
  if (dishPhotos.length) {
    var attach = function (dish) {
      dish.style.setProperty("--dish-photo", "url(" + dish.getAttribute("data-photo") + ")");
    };
    if ("IntersectionObserver" in window) {
      var photoSpy = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          attach(e.target);
          obs.unobserve(e.target);
        });
      }, { rootMargin: "600px 0px" });
      dishPhotos.forEach(function (d) { photoSpy.observe(d); });
    } else {
      dishPhotos.forEach(attach);
    }
  }

  // Menukaart scrollspy
  var menuNav = document.querySelector(".menu-nav");
  if (menuNav && "IntersectionObserver" in window) {
    var links = menuNav.querySelectorAll("a[href^='#']");
    var map = {};
    links.forEach(function (l) { map[l.getAttribute("href").slice(1)] = l; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (l) { l.classList.remove("active"); });
          map[e.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll(".menu-section[id]").forEach(function (s) { spy.observe(s); });
  }

  // Find-us map: swap the drawn pin for the real embed on click, and only then
  // point the iframe at Google — no third-party request until someone asks for it.
  document.querySelectorAll(".find-us__map").forEach(function (map) {
    var trigger = map.querySelector("[data-map-trigger]");
    var frame = map.querySelector(".find-us__map-frame");
    if (!trigger || !frame) return;
    trigger.addEventListener("click", function () {
      if (frame.dataset.src) { frame.src = frame.dataset.src; frame.removeAttribute("data-src"); }
      map.classList.add("is-active");
      trigger.setAttribute("tabindex", "-1");
      trigger.setAttribute("aria-hidden", "true");
    });
  });

  // Current year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Split stacked-letter titles into per-character spans. Runs always (not just
  // under motion) so the markup is correct even if GSAP never loads — plain
  // text either way, just structured for the reveal below when it does.
  document.querySelectorAll(".title-stack").forEach(function (el) {
    var text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.replace(/(\S)/g, "<span class='char' aria-hidden='true'>$1</span>");
  });

  // Hero wordmark: hold the line edge-to-edge whatever the language or width.
  // CSS ships a tuned vw fallback, so this only refines it.
  var wordmark = document.querySelector(".wordmark");
  if (wordmark) {
    var runs = wordmark.querySelectorAll(".line-mask > span");
    var fitWordmark = function () {
      // Checked per call, not once at load: the viewport may not be final yet
      if (!window.matchMedia("(min-width: 768px)").matches) {
        wordmark.style.fontSize = "";
        return true;          // handled: phones size the title from CSS alone
      }
      var wrap = wordmark.parentElement;
      var cs = getComputedStyle(wrap);
      var avail = wrap.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      // Widest line decides the scale, so multi-line variants stay inside the box
      var textWidth = 0;
      var range = document.createRange();
      for (var i = 0; i < runs.length; i++) {
        range.selectNodeContents(runs[i]);
        textWidth = Math.max(textWidth, range.getBoundingClientRect().width);
      }
      if (!textWidth || !avail) return false;    // nothing to measure yet
      // Read off the wordmark itself, not the wrap: --wordmark-fill is declared
      // on .wordmark--contrast, and custom properties inherit down, not up.
      var wcs = getComputedStyle(wordmark);
      var current = parseFloat(wcs.fontSize);
      // How much of the line's width to fill. Comes from CSS so the hero's
      // scale stays a type decision in main.css rather than a number buried
      // here. Falls back to 0.99 — a hair of air so subpixel rounding never
      // clips the edges — if the property is absent.
      var fill = parseFloat(wcs.getPropertyValue("--wordmark-fill")) || 0.99;
      wordmark.style.fontSize = (current * (avail / textWidth) * fill) + "px";
      return true;
    };
    // Two passes: variable-font metrics shift slightly once resized.
    //
    // If the first pass had nothing to measure — the hero can still be laid out
    // at zero width on the very first tick — retry next frame instead of
    // leaving it to the `load` listener below. `load` waits on every resource
    // including the 2.4MB intro clip, and until it fires the title would sit at
    // its unfitted CSS size in plain view.
    var fitTwice = function (retries) {
      if (fitWordmark()) { fitWordmark(); return; }
      if (retries > 0) requestAnimationFrame(function () { fitTwice(retries - 1); });
    };
    // Wrapped, never passed straight to a listener: an Event or a FontFaceSet
    // arriving as `retries` would break the countdown above.
    var refit = function () { fitTwice(8); };
    refit();
    window.addEventListener("load", refit);
    if (document.fonts) {
      if (document.fonts.ready) document.fonts.ready.then(refit);
      // A late-arriving webfont changes the metrics — refit when it lands
      if (document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", refit);
    }
    var fitTimer;
    window.addEventListener("resize", function () {
      clearTimeout(fitTimer);
      wordmark.style.fontSize = "";
      fitTimer = setTimeout(refit, 120);
    });
  }

  /* ---------- Motion layer ---------- */
  if (reduceMotion) return;
  if (!window.gsap) return;
  document.documentElement.classList.add("js");

  gsap.registerPlugin(ScrollTrigger);

  // Lenis smooth scroll — desktop pointers only
  if (window.Lenis && window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) {
    var lenis = new Lenis({ lerp: 0.11 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    // Anchor links go through Lenis
    document.querySelectorAll("a[href^='#']").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var target = document.querySelector(a.getAttribute("href"));
        if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -96 }); }
      });
    });
  }

  // Hero load moment. Two things move, not five: the photograph settles and the
  // two lines of the wordmark rise. The foot then fades in as ONE block rather
  // than each child arriving on its own stagger — a hero where the picture, the
  // type, the button, the facts and the brand spark all animated separately
  // read as busy rather than composed.
  var heroLines = document.querySelectorAll(".hero .line-mask > span");
  var heroMedia = document.querySelector(".hero-media img");
  var heroFoot = document.querySelector(".hero-foot");
  var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  if (heroMedia) tl.fromTo(heroMedia, { scale: 1.06 }, { scale: 1, duration: 1.1 }, 0);
  if (heroLines.length) {
    // 140% clears the descender padding on the wordmark mask
    gsap.set(heroLines, { yPercent: 140 });
    tl.to(heroLines, { yPercent: 0, duration: 0.75, stagger: 0.09 }, 0.08);
  }
  if (heroFoot) tl.from(heroFoot, { opacity: 0, duration: 0.5 }, 0.45);

  // If the intro overlay is up, the hero moment would play out of sight behind
  // it and be missed entirely. Hold it, and start on the intro's exit.
  if (document.documentElement.classList.contains("intro-active")) {
    tl.pause();
    window.addEventListener("fuego:intro-done", function () { tl.play(); }, { once: true });
  }

  // Blend: the catch-all entrance for anything that had none of its own.
  //
  // Marked up automatically rather than by hand, so a block added later is
  // covered without anyone remembering to tag it. An element qualifies only if
  // nothing in its own subtree, and none of its ancestors, already animates —
  // otherwise a footer column would fade while the link inside it also faded,
  // and the two would fight.
  var ANIMATED = "[data-reveal],[data-reveal-media],[data-blend],.dish,.step," +
                 ".food-arc,.cake-draw,.title-stack,.sfeer-row,.parallax-break__content," +
                 ".steps,.leafy__scene,.poster-cross";
  document.querySelectorAll(
    ".site-footer .footer-grid > *, .site-footer .footer-bottom, .poster-cross"
  ).forEach(function (el, i) {
    if (el.closest("[data-reveal],[data-reveal-media]")) return;
    if (!el.matches(".poster-cross") && el.querySelector(ANIMATED)) return;
    el.setAttribute("data-blend", "");
    // a light cascade across siblings, so a row of columns arrives in order
    el.style.setProperty("--blend-delay", (i % 5) * 0.09 + "s");
    ScrollTrigger.create({
      trigger: el, start: "top 92%", once: true,
      onEnter: function () { el.classList.add("blended"); }
    });
  });

  // Scroll reveals
  document.querySelectorAll("[data-reveal], [data-reveal-media]").forEach(function (el) {
    ScrollTrigger.create({
      trigger: el,
      start: "top 86%",
      once: true,
      onEnter: function () { el.classList.add("revealed"); }
    });
  });

  // Lateral chapter entrances. Each scene's content travels sideways into
  // place instead of rising, and the direction alternates down the page, so
  // scrolling reads as panning across a room rather than stacking blocks.
  //
  // Only the > .container moves. Backdrops, planting and the pinned arc stay
  // where they are — and because the travel is finished by the time the
  // section's top reaches 35% of the screen, it is long done before the arc
  // scene's pin engages at "top top". The two never overlap.
  document.querySelectorAll("[data-slide]").forEach(function (section) {
    var inner = section.querySelector(":scope > .container");
    if (!inner) return;
    var sign = section.getAttribute("data-slide") === "right" ? -1 : 1;
    gsap.fromTo(inner,
      {
        // Function-based so a resize re-reads it: the full throw is a lot of
        // sideways movement on a phone, where the same distance is a much
        // larger share of the screen.
        xPercent: function () {
          return (window.matchMedia("(min-width: 900px)").matches ? 15 : 8) * sign;
        }
      },
      {
        xPercent: 0, ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "top 35%",
          scrub: 0.5,
          invalidateOnRefresh: true
        }
      });
  });

  // Food arc: the plates sweep along their half-circle as the section passes.
  // Only the angle changes — the geometry lives in CSS — so this stays cheap
  // enough to run on every scroll frame.
  document.querySelectorAll("[data-arc]").forEach(function (arc) {
    var items = Array.prototype.slice.call(arc.querySelectorAll(".food-arc__item"));
    if (items.length < 2) return;

    // 260 degrees over six plates leaves ~52 between them. At the radius below
    // that is ~340px of arc against a ~270px plate, so they never touch; the
    // set is wider than the visible window on purpose, so plates queue off-stage
    // and rotate in rather than all sitting on screen at once.
    var SPREAD = 260;
    // Exactly SPREAD, which is what puts the FIRST plate dead centre the moment
    // the sweep begins and the LAST one dead centre as it ends. Any more and the
    // run starts on empty arc before dish one arrives; any less and the plates
    // at the ends never reach centre at all.
    var TRAVEL = SPREAD;
    var WINDOW = 78;    // degrees either side of centre that stay visible

    // The name is written twice: a plain copy in the live region so a screen
    // reader hears "Corn ribs" rather than "C, o, r, n", and a per-letter copy
    // that does the tracing. Built here rather than in the markup so the live
    // region is registered well before anything is written into it.
    var label = arc.querySelector("[data-arc-label]");
    var labelSaid = null, labelInk = null, labelName = null;
    if (label) {
      label.textContent = "";
      labelSaid = document.createElement("span");
      labelSaid.className = "u-sr-only";
      labelInk = document.createElement("span");
      labelInk.setAttribute("aria-hidden", "true");
      label.appendChild(labelSaid);
      label.appendChild(labelInk);
    }
    var traceName = function (name) {
      if (name === labelName) return;
      labelName = name;
      labelSaid.textContent = name;
      labelInk.textContent = "";
      for (var c = 0; c < name.length; c++) {
        var ch = document.createElement("span");
        ch.className = "char";
        ch.style.setProperty("--i", c);
        ch.textContent = name.charAt(c);
        labelInk.appendChild(ch);
      }
      // Freshly inserted elements have no previous computed style to transition
      // FROM, so adding .is-on in the same task would snap them straight to the
      // finished state. Reading a layout property forces the blurred starting
      // style to be computed first, which is what makes the trace animate.
      void labelInk.offsetWidth;
    };

    // Radius has to be a real length: a percentage inside translate() would
    // resolve against the item's own box, not the arc's, and collapse it.
    //
    // Self-healing rather than set-once. The first call can land before the
    // section has been laid out (width 0), and a ResizeObserver is not a
    // reliable rescue — it only delivers on a rendering update, which never
    // arrives in a tab that is not painting. So place() re-checks each pass and
    // the width comparison makes it a no-op the moment it has taken.
    var sizedAt = 0;
    var sizeArc = function () {
      var w = arc.clientWidth;
      if (!w || w === sizedAt) return false;
      sizedAt = w;
      // 0.73 — a very wide, shallow sweep. The CSS aspect-ratio (0.86) has to
      // track it: radius plus half a plate is the arc's real drawn height, and
      // the box has to clear that or the plate at top-dead-centre is cropped.
      arc.style.setProperty("--arc-r", (w * 0.73).toFixed(1) + "px");
      return true;
    };

    var place = function (progress) {
      sizeArc();
      // Sign is inverted on purpose. Turning the set the other way brought the
      // LAST dish past centre first and the first dish last; scrolling down now
      // walks the menu in written order, dish 1 through dish 6, then away.
      var shift = (0.5 - progress) * TRAVEL;
      var centred = null, centredAbs = 999;
      items.forEach(function (el, i) {
        var a = -SPREAD / 2 + (i / (items.length - 1)) * SPREAD + shift;
        el.style.setProperty("--a", a.toFixed(2) + "deg");
        // ease out near the ends so plates arrive and leave instead of popping
        var edge = 1 - Math.abs(a) / WINDOW;
        el.style.opacity = Math.max(0, Math.min(1, edge * 2.6)).toFixed(3);
        // Depth of field. Only the plate at the top of the arc is in focus; the
        // rest fall out of it in proportion to how far they have turned, which
        // is what makes the sweep read as motion rather than as six equally
        // weighted circles. Squared, so focus holds near the centre and then
        // goes soft quickly. Quantised to half a pixel: blur is the expensive
        // part of this loop, and a value that only changes in steps lets the
        // browser skip most of the repaints.
        var off = Math.min(1, Math.abs(a) / (WINDOW * 0.7));
        el.style.setProperty("--blur", (Math.round(off * off * 16) / 2) + "px");
        el.style.setProperty("--pop", (1 + (1 - off) * 0.2).toFixed(3));
        if (Math.abs(a) < centredAbs) { centredAbs = Math.abs(a); centred = el; }
      });
      // Name only while a plate is actually at the top of the arc — otherwise
      // the label would swap constantly as two neighbours pass either side.
      if (label) {
        if (centred && centredAbs < 20) {
          traceName(centred.getAttribute("data-name") || "");
          label.classList.add("is-on");
        } else {
          label.classList.remove("is-on");
        }
      }
    };

    var lastProgress = 0.5;
    place(lastProgress);                         // sensible resting state

    // Belt and braces on top of the check inside place(): ScrollTrigger's own
    // refresh already fires on load and on resize, which covers the cases where
    // nothing is scrolling but the box has changed size.
    var refit = function () { if (sizeArc()) place(lastProgress); };
    ScrollTrigger.addEventListener("refresh", refit);
    window.addEventListener("resize", refit);
    window.addEventListener("load", refit);

    // Pinned: the section parks at the top of the screen and stays there while
    // the plates turn through it, so the page does not move a frame until the
    // last dish has been past centre. The scroll distance is what the sweep is
    // spent on — roughly a screen-and-a-half per plate feels laboured, so it is
    // scaled off the plate count and recomputed on refresh for resizes.
    var section = arc.closest("section") || arc.parentNode;
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: function () { return "+=" + Math.round(window.innerHeight * 0.62 * items.length); },
      pin: true,
      pinSpacing: true,
      // Tied straight to scroll, not smoothed. Any scrub lag means the sweep is
      // still catching up when the pin releases, so the last dish never actually
      // reaches centre while the section is held.
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: function (self) { lastProgress = self.progress; place(lastProgress); }
    });
  });

  // Menu reading: each list writes itself line by line rather than fading in as
  // a block. The index drives the stagger from CSS (--i), so the cadence lives
  // in one place in main.css and this only has to say when to start.
  document.querySelectorAll(".dish-list").forEach(function (list) {
    var dishes = list.querySelectorAll(".dish");
    dishes.forEach(function (dish, i) { dish.style.setProperty("--i", i); });
    ScrollTrigger.create({
      trigger: list,
      // later than the generic 86% reveal: the photo beside it should already
      // be opening before the first line lands
      start: "top 84%",
      once: true,
      onEnter: function () { list.classList.add("is-reading"); }
    });
  });

  // Section planting: the corner greenery grows in when its section arrives.
  // Separate from [data-reveal] on purpose — that one fades and lifts the whole
  // element, which is not what a plant taking root should do.
  document.querySelectorAll("[data-grow]").forEach(function (el) {
    ScrollTrigger.create({
      trigger: el,
      start: "top 78%",
      once: true,
      onEnter: function () { el.classList.add("grown"); }
    });
  });

  // Sfeer cross: every frame runs big to small as the section passes, each
  // pivoting on the corner it crosses from — leads on their bottom-left,
  // crossers on their opposite top-right. Because they shrink toward opposite
  // corners the gap between them opens as you scroll, which is what keeps the
  // crossing legible instead of the two frames drifting together.
  // Each row's picture opens up as it passes — small to large, the reverse of
  // the shrink it used to do. Scrubbed per row rather than across the whole
  // block, so a row is at its smallest as it enters and fully open by the time
  // it leaves, however long the section is.
  //
  // Every picture is ranged against one side of its column, so it can only grow
  // away from that side; pivot on the wrong edge and it swells out through the
  // section and gets clipped. The side flips at 800px, where the layout stops
  // alternating, so origins are recomputed on every refresh rather than fixed
  // once — a resize past the breakpoint corrects them.
  document.querySelectorAll(".sfeer-row").forEach(function (row) {
    var media = row.querySelector(".sfeer-row__media");
    if (!media) return;

    var applyOrigin = function () {
      var alternating = window.matchMedia("(min-width: 800px)").matches;
      var fromRight = alternating && row.classList.contains("sfeer-row--flip");
      gsap.set(media, { transformOrigin: fromRight ? "100% 50%" : "0% 50%" });
    };
    applyOrigin();
    ScrollTrigger.addEventListener("refresh", applyOrigin);

    // Peaks in the middle instead of running one way. The row's trigger spans
    // "entering the bottom of the screen" to "leaving the top", so the halfway
    // point is where the picture sits centred — and that is exactly where it
    // reaches full size. It shrinks away again on the far side.
    //
    // Two halves of one scrubbed timeline rather than a single tween, so the
    // shape is symmetrical: scrolling back up plays it in reverse and the
    // picture opens up again as it returns to the middle. Peak is 1.08 — big
    // enough to read as arriving, not so big it crowds its own caption.
    gsap.timeline({
      scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true }
    })
      .fromTo(media, { scale: 0.62 }, { scale: 1.08, ease: "power2.out", duration: 1 })
      .to(media, { scale: 0.62, ease: "power2.in", duration: 1 });
  });

  // Staggered dish rows
  document.querySelectorAll(".dish-list").forEach(function (list) {
    var rows = list.querySelectorAll(".dish");
    if (!rows.length) return;
    // The land & sea list is six lines against a photograph and is meant to be
    // read one dish at a time, so it gets a much slower cadence. The menu page
    // runs eighty-odd rows through here — at this spacing that would take most
    // of a minute, so everywhere else keeps the brisk original.
    var slow = !!list.closest(".scene-menu");
    var step = slow ? 0.12 : 0.04;
    gsap.set(rows, { opacity: 0, y: 16 });
    ScrollTrigger.create({
      // NOT the list: .dish-list is `display: contents` in the cards and sunny
      // layouts, so it generates no box. ScrollTrigger measures it as 0x0,
      // silently drops the trigger, and every dish stays at opacity 0 forever.
      // The first row is a real box in every layout.
      trigger: rows[0],
      start: "top 82%",
      once: true,
      onEnter: function () {
        gsap.to(rows, {
          opacity: 1, y: 0,
          duration: slow ? 0.45 : 0.45,
          stagger: step, ease: "power2.out"
        });
      }
    });
  });

  // Stacked-letter title: cascading per-character drop-in, once, on scroll
  document.querySelectorAll(".title-stack").forEach(function (title) {
    var chars = title.querySelectorAll(".char");
    if (!chars.length) return;
    gsap.set(chars, { opacity: 0 });
    ScrollTrigger.create({
      trigger: title,
      start: "top 82%",
      once: true,
      onEnter: function () {
        gsap.fromTo(chars,
          { opacity: 0, yPercent: 130, rotate: -8 },
          { opacity: 1, yPercent: 0, rotate: 0, duration: 0.8, stagger: 0.03, ease: "power3.out" }
        );
      }
    });
  });

  // The break's line writes itself in a word at a time as the photo arrives,
  // rather than the whole sentence appearing at once.
  //
  // Only text nodes are split, and the walk recurses through elements, so the
  // <em> around the second half survives with its styling intact — splitting on
  // innerHTML would have flattened it.
  document.querySelectorAll(".parallax-break__content p").forEach(function (para) {
    var words = [];
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement("span");
            w.className = "word";
            w.textContent = part;
            frag.appendChild(w);
            words.push(w);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    })(para);
    if (!words.length) return;

    gsap.set(words, { opacity: 0, yPercent: 65, filter: "blur(9px)" });
    ScrollTrigger.create({
      trigger: para, start: "top 82%", once: true,
      onEnter: function () {
        gsap.to(words, {
          opacity: 1, yPercent: 0, filter: "blur(0px)",
          duration: 0.45, stagger: 0.06, ease: "power3.out"
        });
      }
    });
  });

  // Parallax break: photo warms from desaturated to full colour as it scrolls
  // through, with a slow pan — scrubbed to scroll position, not time.
  document.querySelectorAll(".parallax-break").forEach(function (section) {
    var img = section.querySelector(".parallax-break__img");
    if (!img) return;
    gsap.fromTo(img,
      { yPercent: -8, filter: "saturate(0)" },
      {
        yPercent: 8, filter: "saturate(1)", ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true }
      }
    );
  });

  // Concept steps: the timeline writes itself in order — number one lands, the
  // spine draws down to two, two lands, the spine carries on, three lands. It
  // reads as someone working down a list rather than three rows switching on
  // together.
  //
  // The spine is a ::before, which JS cannot address, so the tween runs on
  // --line-p on the list and the CSS scales the pseudo-element off that. All
  // the starting states are set here rather than in CSS: if this block never
  // runs (reduced motion, CDN failure) the steps are simply already drawn.
  document.querySelectorAll(".steps").forEach(function (steps) {
    var nums = steps.querySelectorAll(".step-num");
    var bodies = steps.querySelectorAll(".step p");
    var gaps = nums.length - 1;
    if (gaps < 1) return;

    gsap.set(steps, { "--line-p": 0 });
    gsap.set(nums, { opacity: 0, scale: 0.55 });
    gsap.set(bodies, { opacity: 0 });

    var tl = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
    nums.forEach(function (num, i) {
      var at = i * 0.34;
      tl.to(num, { opacity: 1, scale: 1, duration: 0.32, ease: "back.out(2)" }, at)
        .to(bodies[i], { opacity: 1, duration: 0.34 }, at + 0.08);
      // the segment running from this number down to the next one
      if (i < gaps) {
        tl.to(steps, { "--line-p": (i + 1) / gaps, duration: 0.26, ease: "none" }, at + 0.2);
      }
    });

    ScrollTrigger.create({
      trigger: steps, start: "top 76%", once: true,
      onEnter: function () { tl.play(); }
    });
  });

  // Dessert illustration: draws itself in stroke by stroke as it scrolls into
  // view. Each shape's own real perimeter comes from getTotalLength() rather
  // than a guessed dasharray, so a rect, an ellipse and a path all draw
  // cleanly regardless of how long their outline actually is.
  document.querySelectorAll(".cake-draw").forEach(function (fig) {
    var shapes = fig.querySelectorAll("path, rect, circle, ellipse");
    if (!shapes.length) return;
    shapes.forEach(function (shape) {
      var len = shape.getTotalLength();
      shape.style.strokeDasharray = len;
      shape.style.strokeDashoffset = len;
    });
    ScrollTrigger.create({
      trigger: fig, start: "top 78%", once: true,
      onEnter: function () {
        // Bottom tier to cherry, the order the shapes appear in the markup —
        // built up the way a cake actually is, tier by tier.
        // Stagger tightened as the drawing gained shapes: ~28 strokes at the
        // old 0.09 spacing ran well over two seconds before the cherry landed.
        gsap.to(shapes, {
          strokeDashoffset: 0, duration: 0.55,
          ease: "power2.inOut", stagger: 0.026
        });
      }
    });
  });

  // Ronde counter (homepage chapters)
  var chapters = document.querySelectorAll("[data-chapter]");
  if (chip && chapters.length) {
    var num = chip.querySelector(".num");
    var label = chip.querySelector(".label");
    chapters.forEach(function (section, i) {
      ScrollTrigger.create({
        trigger: section,
        start: "top 55%",
        end: "bottom 55%",
        onEnter: function () { update(i); },
        onEnterBack: function () { update(i); }
      });
    });
    function update(i) {
      var section = chapters[i];
      if (num) num.textContent = String(i + 1).padStart(2, "0") + " / " + String(chapters.length).padStart(2, "0");
      if (label) label.textContent = section.getAttribute("data-chapter");
    }
  }
})();
