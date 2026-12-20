(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function reticle(el) {
    if (reduced || !global.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    var x = 0, y = 0, w = 38, h = 38, tx = 0, ty = 0, tw = 38, th = 38;
    document.addEventListener("mousemove", function (event) {
      var hit = event.target.closest("a,button,.plain-block,input,textarea");
      if (hit) {
        var rect = hit.getBoundingClientRect();
        tx = rect.left + rect.width / 2;
        ty = rect.top + rect.height / 2;
        tw = rect.width + 16;
        th = rect.height + 16;
      } else {
        tx = event.clientX; ty = event.clientY; tw = 38; th = 38;
      }
      el.style.opacity = "1";
    });
    (function frame() {
      x += (tx - x) * .16; y += (ty - y) * .16;
      w += (tw - w) * .16; h += (th - h) * .16;
      el.style.width = w + "px";
      el.style.height = h + "px";
      el.style.transform = "translate(" + (x - w / 2) + "px," + (y - h / 2) + "px)";
      requestAnimationFrame(frame);
    })();
  }
  global.MotionPro = { SPRING: SPRING, reduced: reduced, reticle: reticle };
})(window);
