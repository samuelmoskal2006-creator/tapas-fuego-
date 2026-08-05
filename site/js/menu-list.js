/* FUEGO TAPASBAR — menu-list.js
   Choreography trigger for the "list" menu variant.

   Deliberately tiny: it sets an index per dish and flags a section once it
   scrolls in. Every duration and delay lives in menu-list.css, so the sequence
   can be retimed without touching JS.

   SAFETY, and the reason this is shaped the way it is: the CSS starts every
   dish at opacity 0, so whatever hides the menu must also be guaranteed to
   show it again. Two rules follow from that.

   1. THIS script adds `menu-choreo`, the class the hiding is gated on. The
      hidden state therefore cannot exist unless the script that reveals it is
      running. If this file 404s or throws before that line, the menu is simply
      a plain visible menu.
   2. If IntersectionObserver never delivers a single callback, everything is
      revealed anyway (see the watchdog). Delivery is tied to frame production,
      which is not guaranteed — a background tab, an offscreen embed, or a
      renderer that never composites will silently never fire. A restaurant
      menu stuck at opacity 0 is a far worse outcome than one that skipped its
      entrance, so the watchdog resolves that trade in favour of legibility. */

(function () {
  var sections = document.querySelectorAll('html[data-menu="list"] .menu-section');
  if (!sections.length) return;

  // Index runs across the whole section, not per <ul>. The menu is two lists
  // for layout reasons only; restarting the count at the second one made the
  // cascade visibly stutter halfway down a category.
  sections.forEach(function (section) {
    section.querySelectorAll(".dish").forEach(function (dish, i) {
      dish.style.setProperty("--i", String(i));
    });
  });

  function plateAll() {
    sections.forEach(function (s) { s.classList.add("is-plated"); });
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    plateAll();                       // never hide it in the first place
    return;
  }

  // Only now does the hidden state come into existence.
  document.documentElement.classList.add("menu-choreo");

  var delivered = false;
  var io = new IntersectionObserver(function (entries) {
    delivered = true;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-plated");
      io.unobserve(entry.target);     // the plate only arrives once
    });
  }, {
    // Fires a little before the heading reaches the middle of the screen, so
    // the cascade is already running by the time the list is properly in view.
    rootMargin: "0px 0px -18% 0px",
    threshold: 0.08
  });

  sections.forEach(function (s) { io.observe(s); });

  // Watchdog. An observer that is working reports on its very first frame,
  // including a not-intersecting report, so silence at 3s means callbacks are
  // not being delivered at all rather than "nothing has scrolled into view".
  window.setTimeout(function () {
    if (delivered) return;
    io.disconnect();
    plateAll();
  }, 3000);
})();
