(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function preloader(root, wordEl, greetings, done) {
    var pool = greetings.slice().sort(function () { return Math.random() - .5; }).slice(0, 18);
    function show(word) { wordEl.textContent = word; }
    function finish() {
      show("Halo");
      root.classList.add("done");
      document.body.classList.remove("preloading");
      if (done) done();
    }
    show("Halo");
    if (reduced) { setTimeout(finish, 60); return; }
    var at = 900;
    pool.forEach(function (word) { setTimeout(function () { show(word); }, at); at += 120; });
    setTimeout(function () { show("Halo"); }, at);
    setTimeout(finish, at + 300);
    setTimeout(finish, 5200);
  }
  global.MotionPro = { SPRING: SPRING, reduced: reduced, preloader: preloader };
})(window);
