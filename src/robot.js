(function (global) {
  "use strict";
  var reduced = global.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function waveAngles(t) {
    var sway = Math.sin(t * 5.4);
    return {
      shoulder: 2.14 + sway * .035,
      elbow: .58 + sway * .11,
      wrist: sway * .17,
      finger: sway * .035,
      restingShoulder: -.07 + Math.sin(t * 1.35) * .03
    };
  }
  function lookYaw(t, startSide) {
    var a = .82 * (startSide || 1);
    var b = -a;
    if (t < .45) return a * smooth(t / .45);
    if (t < .95) return a;
    if (t < 1.55) return a + (b - a) * smooth((t - .95) / .6);
    if (t < 2.05) return b;
    if (t < 2.55) return b * (1 - smooth((t - 2.05) / .5));
    return 0;
  }
  function setJoint(node, euler, THREE) {
    var e = new THREE.Euler(euler[0], euler[1], euler[2], euler[3] || "XYZ");
    var q = new THREE.Quaternion().setFromEuler(e);
    node.quaternion.copy(node.userData.baseQ).multiply(q);
  }
  function applyWaveToJoints(joints, t, THREE) {
    var a = waveAngles(t);
    setJoint(joints.shoulder, [0, 0, a.shoulder], THREE);
    setJoint(joints.elbow, [0, 0, a.elbow], THREE);
    setJoint(joints.wrist, [0, 0, a.wrist], THREE);
    joints.fingers.forEach(function (finger) { setJoint(finger, [0, 0, a.finger], THREE); });
    setJoint(joints.thumb, [0, 0, a.finger], THREE);
    setJoint(joints.restingShoulder, [0, 0, a.restingShoulder], THREE);
    joints.restingFingers.forEach(function (finger) { setJoint(finger, [0, 0, 0], THREE); });
  }
  function domRobot(root, options) {
    options = options || {};
    var head = root.querySelector(".robot-head");
    var arm = root.querySelector(".robot-arm.right");
    var hand = root.querySelector(".robot-hand");
    var eyes = root.querySelectorAll(".robot-eye");
    var pointerX = 0;
    var pointerY = 0;
    var smoothX = 0;
    var smoothY = 0;
    var dragYaw = 0;
    var dragPitch = 0;
    var goalYaw = 0;
    var goalPitch = 0;
    var dragging = false;
    var downX = 0;
    var downY = 0;
    var downTime = 0;
    var lastX = 0;
    var lastY = 0;
    var lookStart = -10;
    var lookSide = 1;
    var start = performance.now();
    root.tabIndex = 0;
    root.addEventListener("pointermove", function (event) {
      var rect = root.getBoundingClientRect();
      pointerX = clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      pointerY = clamp(((event.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
      if (!dragging) return;
      goalYaw = clamp(goalYaw + (event.clientX - lastX) * .008, -1.05, 1.05);
      goalPitch = clamp(goalPitch + (event.clientY - lastY) * .004, -.22, .30);
      lastX = event.clientX;
      lastY = event.clientY;
    });
    root.addEventListener("pointerdown", function (event) {
      dragging = true;
      downX = lastX = event.clientX;
      downY = lastY = event.clientY;
      downTime = performance.now();
      root.setPointerCapture(event.pointerId);
    });
    root.addEventListener("pointerup", function (event) {
      dragging = false;
      var dist = Math.hypot(event.clientX - downX, event.clientY - downY);
      if (dist < 9 && performance.now() - downTime < 450) startLook();
      goalYaw = 0;
      goalPitch = 0;
    });
    root.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); startLook(); }
    });
    function startLook() {
      lookStart = (performance.now() - start) / 1000;
      lookSide *= -1;
    }
    function blink(t) {
      var cycle = t % 3.4;
      var scale = cycle > 3.22 && cycle < 3.34 ? .12 : 1;
      eyes.forEach(function (eye) { eye.style.transform = "scaleY(" + scale + ")"; });
    }
    function frame(now) {
      var t = (now - start) / 1000;
      var a = waveAngles(reduced ? 0 : t);
      smoothX += (pointerX - smoothX) * .06;
      smoothY += (pointerY - smoothY) * .06;
      dragYaw += (goalYaw - dragYaw) * (dragging ? .35 : .045);
      dragPitch += (goalPitch - dragPitch) * (dragging ? .35 : .045);
      var look = lookYaw(t - lookStart, lookSide);
      var yaw = look || smoothX * .38 + Math.sin(t * .5) * .045;
      var pitch = look ? .04 : smoothY * .24;
      if (options.wave !== false) {
        arm.style.transform = "rotate(" + (-118 + Math.sin(t * 5.4) * 7) + "deg)";
        hand.style.transform = "rotate(" + (Math.sin(t * 5.4) * 10) + "deg)";
      }
      if (options.head !== false) {
        head.style.transform = "rotateY(" + (yaw * 57.3) + "deg) rotateX(" + (pitch * 57.3) + "deg) rotateZ(" + (yaw * -5) + "deg)";
      }
      if (options.drag !== false) {
        root.style.transform = "rotateY(" + (dragYaw * 57.3) + "deg) rotateX(" + (dragPitch * 57.3) + "deg) translateY(" + (Math.sin(t * 1.35) * 3) + "px)";
      }
      if (options.blink !== false && !reduced) blink(t);
      if (!reduced) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return { startLook: startLook };
  }
  global.PortfolioRobot = {
    waveAngles: waveAngles,
    lookYaw: lookYaw,
    setJoint: setJoint,
    applyWaveToJoints: applyWaveToJoints,
    domRobot: domRobot
  };
})(window);
