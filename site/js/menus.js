/* FUEGO TAPASBAR — menus.js
   Behaviour for the two menu directions that need JS:
     M2 · hover-peek  — a photo that follows the cursor
     M3 · split sticky — a sticky panel that swaps to the hovered dish
   Preview only, alongside css/menus.css. Everything degrades to a plain
   readable list if this never runs. */

(function () {
  var variant = document.documentElement.getAttribute("data-menu");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(min-width: 900px) and (pointer: fine)");

  /* ---------- M2 · cursor-following photo ---------- */
  if (variant === "2" && fine.matches) {
    var peek = document.createElement("div");
    peek.className = "peek";
    peek.setAttribute("aria-hidden", "true");
    var peekImg = document.createElement("img");
    peekImg.alt = "";
    peek.appendChild(peekImg);
    document.body.appendChild(peek);

    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, active = false;

    var loop = function () {
      // ease toward the cursor so the photo trails rather than snaps
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      peek.style.transform = "translate3d(" + cx + "px," + cy + "px,0)" +
        " translate(-50%,-50%) scale(" + (active ? 1 : 0.94) + ")";
      raf = active || Math.abs(tx - cx) > 0.5 ? requestAnimationFrame(loop) : null;
    };

    document.querySelectorAll(".dish[data-photo]").forEach(function (dish) {
      var src = dish.getAttribute("data-photo");
      dish.addEventListener("mouseenter", function () {
        if (peekImg.getAttribute("src") !== src) peekImg.setAttribute("src", src);
        active = true;
        peek.classList.add("is-visible");
        if (!raf) raf = requestAnimationFrame(loop);
      });
      dish.addEventListener("mouseleave", function () {
        active = false;
        peek.classList.remove("is-visible");
      });
    });

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!cx && !cy) { cx = tx; cy = ty; }
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
  }

  /* ---------- M3 · sticky stage that swaps on hover ---------- */
  if (variant === "3") {
    document.querySelectorAll(".menu-section").forEach(function (section) {
      var stage = section.querySelector(".stage");
      if (!stage) return;
      var caption = stage.querySelector(".stage__caption");
      var imgs = {};
      var dishes = section.querySelectorAll(".dish[data-photo]");
      if (!dishes.length) return;

      // one <img> per unique photo, cross-faded rather than swapping src
      dishes.forEach(function (dish) {
        var src = dish.getAttribute("data-photo");
        if (imgs[src]) return;
        var img = document.createElement("img");
        img.src = src; img.alt = ""; img.loading = "lazy";
        stage.insertBefore(img, caption);
        imgs[src] = img;
      });

      var first = dishes[0];
      var show = function (dish) {
        var src = dish.getAttribute("data-photo");
        Object.keys(imgs).forEach(function (k) { imgs[k].classList.toggle("is-active", k === src); });
        var name = dish.querySelector(".dish-name");
        if (caption && name) caption.textContent = name.textContent.trim();
        stage.classList.add("has-active");
      };
      show(first);
      dishes.forEach(function (dish) {
        dish.addEventListener("mouseenter", function () { if (!reduceMotion || true) show(dish); });
        dish.addEventListener("focusin", function () { show(dish); });
      });
    });
  }
})();
