(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function staggerWords(root, base) {
    root.querySelectorAll(".word").forEach(function (el, i) {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animationDelay = (base + i * 70) + "ms";
      el.style.animation = "";
    });
  }
  global.MotionPro = { SPRING: SPRING, reduced: reduced, staggerWords: staggerWords };
})(window);
