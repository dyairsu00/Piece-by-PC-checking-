/* =========================================
   MOTION: the few animations CSS can't start on its own.
   - Blueprint: prepares the SVG so its lines draw themselves in.
   - Cart badge: small bump when the count changes.
   Everything degrades to a static page without this file.
========================================= */
(function () {
  "use strict";

  var reduce = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Blueprint line drawing */
  function prepareBlueprint() {
    var svg = document.querySelector(".blueprint-area svg");
    if (!svg || reduce) return;

    var shapes = svg.querySelectorAll(".line, .fine");
    shapes.forEach(function (shape, i) {
      shape.setAttribute("pathLength", "1");
      shape.style.setProperty("--d", String(Math.min(i * 28, 900)));
    });

    /* two frames so the starting (hidden) state is painted first */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { svg.classList.add("drawing"); });
    });
  }

  /* Cart badge bump */
  function watchBadge() {
    var badge = document.getElementById("cartBadge");
    if (!badge || reduce || !window.MutationObserver) return;

    new MutationObserver(function () {
      badge.classList.remove("bump");
      void badge.offsetWidth;          /* restart the animation */
      badge.classList.add("bump");
    }).observe(badge, { childList: true, characterData: true, subtree: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    prepareBlueprint();
    watchBadge();
  });
})();
