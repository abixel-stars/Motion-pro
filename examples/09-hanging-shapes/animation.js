(function (global) {
  "use strict";
  var SPRING = "cubic-bezier(.22,1,.36,1)";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  global.MotionPro = { SPRING: SPRING, reduced: reduced };
})(window);
(function (global) {
  "use strict";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  function wrapDelta(value, count) {
    var half = count / 2;
    return ((value + half) % count + count) % count - half;
  }
  function createHanging(stage, elements, options) {
    options = options || {};
    var count = elements.length;
    var pos = 0;
    var target = 0;
    var velocity = 0;
    var dragging = false;
    var lastX = 0;
    var lastY = 0;
    var moved = 0;
    var pendAngle = 0;
    var pendVelocity = 0;
    var hover = elements.map(function () { return { x: 0, v: 0, target: 0 }; });
    var lastTime = performance.now();
    function steps() {
      var mobile = stage.clientWidth < 640;
      return {
        x: mobile ? stage.clientWidth * .19 : clamp(stage.clientWidth * .145, 72, 280),
        y: mobile ? Math.max(104, stage.clientWidth * .29) : clamp(stage.clientHeight * .10, 128, 190)
      };
    }
    function drawRope(step) {
      var rope = stage.querySelector(".rope");
      if (!rope) return;
      var element = elements[0];
      var pegX = stage.clientWidth * .42 - element.offsetWidth / 2 + element.offsetWidth * .08;
      var pegY = stage.clientHeight * .58 - element.offsetHeight / 2 - 13;
      var length = Math.hypot(step.x, step.y) * 4;
      rope.style.left = (pegX - step.x) + "px";
      rope.style.top = (pegY + step.y) + "px";
      rope.style.width = length + "px";
      rope.style.transform = "rotate(" + Math.atan2(-step.y, step.x) + "rad)";
    }
    function frame(now) {
      var dt = Math.min(.05, (now - lastTime) / 1000);
      lastTime = now;
      target += velocity;
      velocity *= Math.exp(-dt * 3.2);
      var diff = target - pos;
      if (Math.abs(diff) > .0001) {
        pos += diff * (reduced ? 1 : 1 - Math.exp(-dt * (dragging ? 30 : 15)));
      }
      var impulse = clamp(velocity * 900, -40, 40);
      pendVelocity += (-29.8 * pendAngle - 2.0 * pendVelocity + impulse) * dt;
      pendAngle += pendVelocity * dt;
      if (Math.abs(pendAngle) > 3.67) {
        pendAngle = Math.sign(pendAngle) * 3.67;
        pendVelocity *= .4;
      }
      var step = steps();
      drawRope(step);
      elements.forEach(function (element, i) {
        var r = wrapDelta(i - pos, count);
        var state = hover[i];
        state.v += (-28 * (state.x - state.target) - 5.3 * state.v) * dt;
        state.x += state.v * dt;
        var rotY = -32 - clamp(r, -1, 2.5) * 3;
        var rotX = 3 + clamp(r * 1.6, -3, 5) + state.x;
        var rotZ = 5 - clamp(r, -1, 3) * 1.2 + pendAngle;
        element.style.transform = "translate(-50%,-50%) translate3d(" + (r * step.x) + "px," + (-r * step.y) + "px," + (-r * 210) + "px) rotateY(" + rotY + "deg) rotateX(" + rotX + "deg) rotateZ(" + rotZ + "deg)";
        element.style.zIndex = String(100 - Math.round(Math.abs(r) * 10));
        element.style.opacity = r > 3.32 ? String(clamp(1 - (r - 3.32) / .18, 0, 1)) : r < -1.22 ? String(clamp(1 - (-1.22 - r) / .34, 0, 1)) : "1";
        element.tabIndex = Math.abs(r) > 1.5 ? -1 : 0;
      });
      if (options.onFocus) {
        var focused = ((Math.round(pos) % count) + count) % count;
        if (focused !== createHanging.lastFocused) {
          createHanging.lastFocused = focused;
          options.onFocus(focused);
        }
      }
      requestAnimationFrame(frame);
    }
    stage.addEventListener("wheel", function (event) {
      event.preventDefault();
      var delta = event.deltaMode === 1 ? event.deltaY * 33 : event.deltaY;
      velocity += delta * .00022;
      target += delta * .0011;
    }, { passive: false });
    stage.addEventListener("pointerdown", function (event) {
      dragging = true; moved = 0; lastX = event.clientX; lastY = event.clientY;
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener("pointermove", function (event) {
      if (!dragging) return;
      var dx = event.clientX - lastX;
      var dy = event.clientY - lastY;
      lastX = event.clientX; lastY = event.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      var step = steps();
      var delta = (-dx * step.x + dy * step.y) / (step.x * step.x + step.y * step.y);
      target += delta;
      velocity = delta * .62;
    });
    stage.addEventListener("pointerup", function () { dragging = false; });
    stage.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") target += 1;
      if (event.key === "ArrowLeft") target -= 1;
    });
    elements.forEach(function (element, i) {
      element.addEventListener("mouseenter", function () { hover[i].target = 13.5; if (options.onFocus) options.onFocus(i); });
      element.addEventListener("mouseleave", function () { hover[i].target = 0; });
      element.addEventListener("focus", function () { hover[i].target = 13.5; });
      element.addEventListener("blur", function () { hover[i].target = 0; });
    });
    requestAnimationFrame(frame);
    return {
      next: function () { target += 1; },
      previous: function () { target -= 1; },
      moved: function () { return moved; }
    };
  }
  global.MotionProHanging = { createHanging: createHanging, wrapDelta: wrapDelta };
})(window);
