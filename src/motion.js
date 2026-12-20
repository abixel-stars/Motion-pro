(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function restart(el) {
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "";
  }
  function staggerWords(root, base) {
    root.querySelectorAll(".word").forEach(function (el, i) {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animationDelay = (base + i * 70) + "ms";
      el.style.animation = "";
    });
  }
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
  function columnWipe(wipe, swap) {
    if (reduced) { swap(); return; }
    wipe.className = "col-wipe cover";
    setTimeout(function () {
      swap();
      wipe.className = "col-wipe reveal";
      setTimeout(function () { wipe.className = "col-wipe"; }, 600);
    }, 600);
  }
  function buildPixelWipe(root) {
    root.innerHTML = "";
    for (var y = 0; y < 9; y++) {
      for (var x = 0; x < 14; x++) {
        var cell = document.createElement("i");
        cell.style.setProperty("--d", String(Math.round(((x + y) / 23) * 380)));
        root.appendChild(cell);
      }
    }
  }
  function themePixelWipe(root, flip) {
    if (reduced) { flip(); return; }
    buildPixelWipe(root);
    root.className = "pixel-wipe in";
    setTimeout(flip, 460);
    setTimeout(function () { root.className = "pixel-wipe out"; }, 560);
    setTimeout(function () { root.className = "pixel-wipe"; root.innerHTML = ""; }, 1350);
  }
  function menuMorph(menu, nav, open) {
    var navRect = nav.getBoundingClientRect();
    var stageRect = menu.offsetParent.getBoundingClientRect();
    var dx = navRect.left + navRect.width / 2 - (stageRect.left + stageRect.width / 2);
    var dy = navRect.top + navRect.height / 2 - (stageRect.top + stageRect.height / 2);
    var sx = Math.max(navRect.width / menu.offsetWidth, .05);
    var sy = Math.max(navRect.height / menu.offsetHeight, .05);
    var pill = { transform: "translate(calc(-50% + " + dx + "px),calc(-50% + " + dy + "px)) scale(" + sx + "," + sy + ")", borderRadius: "999px", opacity: 1 };
    var card = { transform: "translate(-50%,-50%) scale(1,1)", borderRadius: "28px", opacity: 1 };
    if (reduced) return;
    menu.animate(open ? [pill, card] : [card, pill], { duration: open ? 580 : 520, easing: SPRING, fill: "both" });
  }
  function reticle(el) {
    if (reduced || !global.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    var x = 0, y = 0, w = 38, h = 38, tx = 0, ty = 0, tw = 38, th = 38;
    document.addEventListener("mousemove", function (event) {
      var hit = event.target.closest("a,button,.card,input,textarea");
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
  function backToTop(button) {
    global.addEventListener("scroll", function () {
      button.classList.toggle("show", global.scrollY > 600);
    }, { passive: true });
    button.addEventListener("click", function () {
      global.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    });
  }
  global.PortfolioMotion = {
    SPRING: SPRING,
    reduced: reduced,
    clamp: clamp,
    smooth: smooth,
    restart: restart,
    staggerWords: staggerWords,
    particles: particles,
    preloader: preloader,
    columnWipe: columnWipe,
    themePixelWipe: themePixelWipe,
    menuMorph: menuMorph,
    reticle: reticle,
    backToTop: backToTop
  };
})(window);
