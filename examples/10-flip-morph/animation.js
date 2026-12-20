(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  global.MotionPro = { SPRING: SPRING, reduced: reduced };
})(window);
(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function flyClone(clone, from, to, duration, delay, done, options) {
    options = options || {};
    if (reduced) { clone.remove(); if (done) done(); return; }
    clone.style.left = to.left + "px";
    clone.style.top = to.top + "px";
    clone.style.width = to.width + "px";
    clone.style.height = to.height + "px";
    var dx = from.left - to.left;
    var dy = from.top - to.top;
    var sx = Math.max(.01, from.width / to.width);
    var sy = Math.max(.01, from.height / to.height);
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      clone.remove();
      if (done) done();
    }
    var animation = clone.animate([
      { transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ") rotate(" + (options.rotFrom || 0) + "deg)" },
      { transform: "translate(0,0) scale(1,1) rotate(" + (options.rotTo || 0) + "deg)" }
    ], { duration: duration, delay: delay || 0, easing: SPRING, fill: "both" });
    animation.onfinish = finish;
    animation.oncancel = finish;
    setTimeout(finish, duration + (delay || 0) + 150);
  }
  function makeClone(source, stage) {
    var rect = source.getBoundingClientRect();
    var stageRect = stage.getBoundingClientRect();
    var clone = source.cloneNode(true);
    clone.style.position = "absolute";
    clone.style.margin = "0";
    clone.style.zIndex = "30";
    clone.style.pointerEvents = "none";
    clone.style.transformOrigin = "top left";
    stage.appendChild(clone);
    return {
      clone: clone,
      rect: { left: rect.left - stageRect.left, top: rect.top - stageRect.top, width: rect.width, height: rect.height }
    };
  }
  global.MotionProFlip = { flyClone: flyClone, makeClone: makeClone };
})(window);
