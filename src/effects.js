(function (root) {
  "use strict";

  var audioCtx = null;

  function getContext() {
    var Ctx = root.AudioContext || root.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, gainVal, type) {
    try {
      var ctx = getContext();
      if (!ctx) return;

      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      var now = ctx.currentTime;

      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal || 0.03, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.01);
    } catch (e) {
      // Ignore audio blocks before gesture
    }
  }

  var Sound = {
    click: function (enabled) {
      if (!enabled) return;
      playTone(420, 0.055, 0.018, "sine");
    },
    select: function (enabled) {
      if (!enabled) return;
      playTone(540, 0.075, 0.022, "triangle");
    },
    finish: function (enabled, passed) {
      if (!enabled) return;
      if (passed) {
        playTone(523.25, 0.12, 0.025, "sine");
        setTimeout(function () { playTone(659.25, 0.16, 0.025, "sine"); }, 85);
      } else {
        playTone(392, 0.12, 0.022, "sine");
        setTimeout(function () { playTone(349.23, 0.18, 0.022, "sine"); }, 95);
      }
    }
  };

  function bindTilt(el) {
    if (!el || el.dataset.tiltBound === "1") return;
    var canHover = root.matchMedia && root.matchMedia("(hover: hover)").matches;
    var reduced = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduced) return;

    el.dataset.tiltBound = "1";

    el.addEventListener("mousemove", function (e) {
      var rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var px = (e.clientX - rect.left) / rect.width;
      var py = (e.clientY - rect.top) / rect.height;
      var ry = (px - 0.5) * 7;
      var rx = (0.5 - py) * 7;

      el.style.setProperty("--rx", rx.toFixed(2) + "deg");
      el.style.setProperty("--ry", ry.toFixed(2) + "deg");
      el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    });

    el.addEventListener("mouseleave", function () {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--mx", "50%");
      el.style.setProperty("--my", "50%");
    });
  }

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.Effects = {
    Sound: Sound,
    bindTilt: bindTilt
  };
})(typeof window !== "undefined" ? window : globalThis);
