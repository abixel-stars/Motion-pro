(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function menuMorph(menu, nav, open) {
    var navRect = nav.getBoundingClientRect();
    var stageRect = menu.offsetParent.getBoundingClientRect();
    var dx = navRect.left + navRect.width / 2 - (stageRect.left + stageRect.width / 2);
    var dy = navRect.top + navRect.height / 2 - (stageRect.top + stageRect.height / 2);
    var sx = Math.max(navRect.width / menu.offsetWidth, .05);
    var sy = Math.max(navRect.height / menu.offsetHeight, .05);
    var pill = { transform: "translate(calc(-50% + " + dx + "px),calc(-50% + " + dy + "px)) scale(" + sx + "," + sy + ")", borderRadius: "999px", opacity: 1 };
    var element = { transform: "translate(-50%,-50%) scale(1,1)", borderRadius: "28px", opacity: 1 };
    if (reduced) return;
    menu.animate(open ? [pill, element] : [element, pill], { duration: open ? 580 : 520, easing: SPRING, fill: "both" });
  }
  global.MotionPro = { SPRING: SPRING, reduced: reduced, menuMorph: menuMorph };
})(window);
