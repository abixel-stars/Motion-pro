(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function particles(canvas) {
    if (reduced || !canvas) return;
    var ctx = canvas.getContext("2d");
    var parts = [];
    function resize() {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      var count = Math.min(70, Math.floor(canvas.width / 18));
      parts = Array.from({ length: count }, function () {
        return { x: Math.random() * canvas.width, y: Math.random() * canvas.height, s: 3 + Math.random() * 6, v: .18 + Math.random() * .5, drift: (Math.random() - .5) * .3, o: .12 + Math.random() * .4 };
      });
    }
    resize();
    global.addEventListener("resize", resize);
    (function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var dark = document.documentElement.dataset.theme === "dark";
      parts.forEach(function (p) {
        p.y -= p.v;
        p.x += p.drift + Math.sin((p.y + p.s * 40) / 60) * .15;
        if (p.y < -12) { p.y = canvas.height + 12; p.x = Math.random() * canvas.width; }
        if (p.x < -12) p.x = canvas.width + 12;
        if (p.x > canvas.width + 12) p.x = -12;
        ctx.globalAlpha = p.o;
        ctx.fillStyle = dark ? "#FFFFFF" : "#14264C";
        ctx.fillRect(p.x, p.y, p.s, p.s);
      });
      requestAnimationFrame(frame);
    })();
  }
  global.MotionPro = { SPRING: SPRING, reduced: reduced, particles: particles };
})(window);
