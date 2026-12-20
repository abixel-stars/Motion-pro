(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function columnWipe(wipe, swap) {
    if (reduced) { swap(); return; }
    wipe.className = "col-wipe cover";
    setTimeout(function () {
      swap();
      wipe.className = "col-wipe reveal";
      setTimeout(function () { wipe.className = "col-wipe"; }, 600);
    }, 600);
  }
  global.MotionPro = { SPRING: SPRING, reduced: reduced, columnWipe: columnWipe };
})(window);
