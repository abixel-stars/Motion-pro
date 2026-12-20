(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  global.MotionPro = { SPRING: SPRING, reduced: reduced };

  function makeClone(source, stage) {
    var rect = source.getBoundingClientRect();
    var stageRect = stage.getBoundingClientRect();
    var from = {
      left: rect.left - stageRect.left,
      top: rect.top - stageRect.top,
      width: rect.width,
      height: rect.height
    };
    var clone = source.cloneNode(true);
    clone.removeAttribute("id");
    clone.style.viewTransitionName = "none";
    clone.style.position = "absolute";
    clone.style.left = from.left + "px";
    clone.style.top = from.top + "px";
    clone.style.width = from.width + "px";
    clone.style.height = from.height + "px";
    clone.style.margin = "0";
    clone.style.zIndex = "30";
    clone.style.pointerEvents = "none";
    clone.style.transformOrigin = "top left";
    stage.appendChild(clone);
    return { clone: clone, rect: from };
  }

  function flyClone(clone, from, to, duration) {
    duration = duration || 560;
    if (reduced) {
      clone.remove();
      return Promise.resolve();
    }
    clone.style.left = to.left + "px";
    clone.style.top = to.top + "px";
    clone.style.width = to.width + "px";
    clone.style.height = to.height + "px";
    var dx = from.left - to.left;
    var dy = from.top - to.top;
    var sx = Math.max(0.01, from.width / to.width);
    var sy = Math.max(0.01, from.height / to.height);
    var animation = clone.animate(
      [
        { transform: "translate(" + dx + "px," + dy + "px) scale(" + sx + "," + sy + ")" },
        { transform: "translate(0,0) scale(1,1)" }
      ],
      { duration: duration, easing: SPRING, fill: "both" }
    );
    return animation.finished
      .catch(function () {})
      .finally(function () { clone.remove(); });
  }

  global.MotionProFlip = { flyClone: flyClone, makeClone: makeClone };
})(window);
