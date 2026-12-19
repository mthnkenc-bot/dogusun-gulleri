(function (root) {
  "use strict";

  var COLORS = [
    { id: "white", hex: "#E8E6E1", label: "Kırık Beyaz" },
    { id: "crimson", hex: "#F25560", label: "Kırmızı" },
    { id: "amber", hex: "#FBBF24", label: "Sarı" }
  ];

  var SIZES = [
    { id: "sm", px: 2.2, dot: 5, label: "İnce" },
    { id: "md", px: 4.0, dot: 8, label: "Orta" },
    { id: "lg", px: 7.5, dot: 12, label: "Kalın" }
  ];

  var STUDY_VIEWS = {
    quiz: 1,
    matching: 1,
    translation: 1,
    placement: 1
  };

  var state = {
    mounted: false,
    currentView: "lobby",
    contextKey: "default",
    drawingEnabled: false,
    strokesVisible: true,
    tool: "pen", // pen | highlighter | eraser
    color: "#F25560",
    size: 4.0,
    strokesByContext: {},
    activeStroke: null,
    activePointerId: null,
    rafPending: false,
    dpr: 1,
    width: 0,
    height: 0
  };

  var els = {
    canvas: null,
    ctx: null,
    toolbar: null,
    fab: null,
    badge: null
  };

  function getStrokes() {
    if (!state.strokesByContext[state.contextKey]) {
      state.strokesByContext[state.contextKey] = [];
    }
    return state.strokesByContext[state.contextKey];
  }

  function resizeCanvas() {
    if (!els.canvas || !els.ctx) return;
    state.dpr = Math.min(2, root.devicePixelRatio || 1);
    state.width = root.innerWidth || document.documentElement.clientWidth || 1280;
    state.height = root.innerHeight || document.documentElement.clientHeight || 800;
    els.canvas.width = Math.round(state.width * state.dpr);
    els.canvas.height = Math.round(state.height * state.dpr);
    scheduleRender();
  }

  function scheduleRender() {
    if (state.rafPending) return;
    state.rafPending = true;
    (root.requestAnimationFrame || function (cb) { return setTimeout(cb, 16); })(function () {
      state.rafPending = false;
      renderCanvas();
    });
  }

  // Replays current question's stroke list in document space shifted by scroll offset — O(total points)
  function renderCanvas() {
    var ctx = els.ctx;
    if (!ctx) return;
    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.clearRect(0, 0, state.width, state.height);

    var strokes = getStrokes();
    if (!state.strokesVisible || (strokes.length === 0 && !state.activeStroke)) return;

    var sx = root.scrollX || 0;
    var sy = root.scrollY || 0;
    ctx.save();
    ctx.translate(-sx, -sy);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (var i = 0; i < strokes.length; i++) {
      drawStroke(ctx, strokes[i]);
    }
    if (state.activeStroke) {
      drawStroke(ctx, state.activeStroke);
    }
    ctx.restore();
  }

  function drawStroke(ctx, stroke) {
    if (!stroke || !stroke.points || stroke.points.length === 0) return;
    ctx.save();
    if (stroke.tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(0,0,0,1)";
      ctx.lineWidth = stroke.width * 4.2;
    } else if (stroke.tool === "highlighter") {
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.28;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width * 4.4;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.96;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width;
    }

    var pts = stroke.points;
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.fillStyle = ctx.strokeStyle;
      ctx.arc(pts[0].x, pts[0].y, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.moveTo(pts[0].x, pts[0].y);
      for (var j = 1; j < pts.length - 1; j++) {
        var midX = (pts[j].x + pts[j + 1].x) * 0.5;
        var midY = (pts[j].y + pts[j + 1].y) * 0.5;
        ctx.quadraticCurveTo(pts[j].x, pts[j].y, midX, midY);
      }
      var last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function pointFromEvent(e) {
    return {
      x: e.clientX + (root.scrollX || 0),
      y: e.clientY + (root.scrollY || 0)
    };
  }

  function onPointerDown(e) {
    if (!state.drawingEnabled) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    if (state.activePointerId !== null) return;
    e.preventDefault();
    state.activePointerId = e.pointerId;
    if (els.canvas.setPointerCapture) {
      try { els.canvas.setPointerCapture(e.pointerId); } catch (err) {}
    }
    var pressureScale = (e.pointerType === "pen" && e.pressure > 0) ? (0.65 + e.pressure * 0.85) : 1;
    state.activeStroke = {
      tool: state.tool,
      color: state.color,
      width: state.size * pressureScale,
      points: [pointFromEvent(e)]
    };
    state.strokesVisible = true;
    scheduleRender();
  }

  function onPointerMove(e) {
    if (!state.activeStroke || e.pointerId !== state.activePointerId) return;
    e.preventDefault();
    var p = pointFromEvent(e);
    var pts = state.activeStroke.points;
    var prev = pts[pts.length - 1];
    var dx = p.x - prev.x;
    var dy = p.y - prev.y;
    if (dx * dx + dy * dy < 1.5) return;
    pts.push(p);
    scheduleRender();
  }

  function onPointerUp(e) {
    if (!state.activeStroke || e.pointerId !== state.activePointerId) return;
    if (els.canvas.releasePointerCapture) {
      try { els.canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    getStrokes().push(state.activeStroke);
    state.activeStroke = null;
    state.activePointerId = null;
    syncUi();
    scheduleRender();
  }

  function syncHudButton() {
    var hudBtn = document.getElementById("btn-toggle-pen");
    if (!hudBtn) return;
    hudBtn.classList.toggle("is-active", state.drawingEnabled);
    hudBtn.setAttribute("aria-pressed", state.drawingEnabled ? "true" : "false");
    var lbl = document.getElementById("pen-btn-label");
    if (lbl) lbl.textContent = state.drawingEnabled ? "Kalem Açık" : "Kalem";
  }

  function syncUi() {
    if (!els.canvas) return;
    var inStudy = Boolean(STUDY_VIEWS[state.currentView]);
    var active = inStudy && state.drawingEnabled;

    els.canvas.classList.toggle("is-drawing", active);
    els.canvas.classList.toggle("is-eraser", active && state.tool === "eraser");
    els.canvas.classList.toggle("is-strokes-hidden", !inStudy || !state.strokesVisible);

    if (els.toolbar) {
      els.toolbar.classList.toggle("hidden", !active);
      els.toolbar.querySelectorAll("[data-sp-tool]").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-sp-tool") === state.tool);
      });
      els.toolbar.querySelectorAll("[data-sp-color]").forEach(function (btn) {
        btn.classList.toggle("is-active", btn.getAttribute("data-sp-color") === state.color && state.tool !== "eraser");
      });
      els.toolbar.querySelectorAll("[data-sp-size]").forEach(function (btn) {
        btn.classList.toggle("is-active", parseFloat(btn.getAttribute("data-sp-size")) === state.size);
      });
      var hasStrokes = getStrokes().length > 0;
      var undoBtn = els.toolbar.querySelector('[data-sp-action="undo"]');
      var clearBtn = els.toolbar.querySelector('[data-sp-action="clear"]');
      var visBtn = els.toolbar.querySelector('[data-sp-action="visibility"]');
      if (undoBtn) undoBtn.disabled = !hasStrokes;
      if (clearBtn) clearBtn.disabled = !hasStrokes;
      if (visBtn) {
        visBtn.title = state.strokesVisible ? "Çizimleri gizle" : "Çizimleri göster";
        visBtn.classList.toggle("is-active", !state.strokesVisible);
      }
    }

    if (els.fab) {
      // On Quiz Arena the inline HUD button is primary; show FAB on matching/translation/placement
      var showFab = inStudy && !active && state.currentView !== "quiz";
      els.fab.classList.toggle("hidden", !showFab);
      els.fab.classList.toggle("is-active", active);
    }

    if (els.badge) {
      els.badge.classList.toggle("hidden", !active);
    }

    syncHudButton();
  }

  function toggle(forceState) {
    if (!STUDY_VIEWS[state.currentView]) return;
    state.drawingEnabled = typeof forceState === "boolean" ? forceState : !state.drawingEnabled;
    if (state.drawingEnabled) {
      state.strokesVisible = true;
    }
    syncUi();
    scheduleRender();
  }

  function undo() {
    var list = getStrokes();
    if (list.length === 0) return;
    list.pop();
    syncUi();
    scheduleRender();
  }

  function clearCurrent() {
    state.strokesByContext[state.contextKey] = [];
    state.activeStroke = null;
    syncUi();
    scheduleRender();
  }

  function setView(viewName) {
    state.currentView = viewName || "lobby";
    if (!STUDY_VIEWS[state.currentView]) {
      state.drawingEnabled = false;
      state.activeStroke = null;
      state.activePointerId = null;
    }
    syncUi();
    scheduleRender();
  }

  function setContext(key) {
    var nextKey = String(key || "default");
    if (state.contextKey === nextKey) return;
    state.activeStroke = null;
    state.activePointerId = null;
    state.contextKey = nextKey;
    syncUi();
    scheduleRender();
  }

  function resetAllStrokes() {
    state.strokesByContext = {};
    state.activeStroke = null;
    state.activePointerId = null;
    syncUi();
    scheduleRender();
  }

  function buildToolbarHtml() {
    var colorsHtml = COLORS.map(function (c) {
      return '<button type="button" class="sp-swatch" data-sp-color="' + c.hex + '" style="background:' + c.hex + ';" title="' + c.label + '" aria-label="' + c.label + '"></button>';
    }).join("");

    var sizesHtml = SIZES.map(function (s) {
      return '<button type="button" class="sp-size-btn" data-sp-size="' + s.px + '" title="' + s.label + '" aria-label="' + s.label + '">' +
        '<span class="sp-size-dot" style="width:' + s.dot + 'px;height:' + s.dot + 'px;"></span></button>';
    }).join("");

    return (
      '<button type="button" class="sp-btn" data-sp-tool="pen" title="Kalem">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>' +
        '<span class="sp-label-hide-sm">Kalem</span>' +
      '</button>' +
      '<button type="button" class="sp-btn" data-sp-tool="highlighter" title="Fosforlu Kalem">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11-6 6v3h9l3-3"/><path d="m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4"/></svg>' +
        '<span class="sp-label-hide-sm">Fosforlu</span>' +
      '</button>' +
      '<button type="button" class="sp-btn" data-sp-tool="eraser" title="Silgi">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21"/><path d="M22 21H7"/><path d="m5 11 9 9"/></svg>' +
      '</button>' +
      '<span class="sp-sep" aria-hidden="true"></span>' +
      colorsHtml +
      '<span class="sp-sep" aria-hidden="true"></span>' +
      sizesHtml +
      '<span class="sp-sep" aria-hidden="true"></span>' +
      '<button type="button" class="sp-btn" data-sp-action="undo" title="Geri Al (Ctrl+Z)" aria-label="Geri Al">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>' +
      '</button>' +
      '<button type="button" class="sp-btn" data-sp-action="visibility" title="Çizimleri gizle" aria-label="Çizimleri gizle/göster">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>' +
      '</button>' +
      '<button type="button" class="sp-btn" data-sp-action="clear" title="Temizle" aria-label="Temizle">' +
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>' +
      '</button>' +
      '<span class="sp-sep" aria-hidden="true"></span>' +
      '<button type="button" class="sp-btn sp-btn-done" data-sp-action="close" title="Seçim Moduna Dön (Esc)">Bitti</button>'
    );
  }

  function init() {
    if (state.mounted) return;
    state.mounted = true;

    var canvas = document.createElement("canvas");
    canvas.id = "scratchpad-canvas";
    canvas.className = "scratchpad-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    var badge = document.createElement("div");
    badge.id = "scratchpad-mode-pill";
    badge.className = "sp-mode-pill hidden";
    badge.textContent = "Kalem Modu Açık · Şık seçmek için Bitti veya Esc";
    document.body.appendChild(badge);

    var fab = document.createElement("button");
    fab.type = "button";
    fab.id = "scratchpad-fab";
    fab.className = "scratchpad-fab hidden";
    fab.setAttribute("aria-label", "Kalem modunu aç");
    fab.innerHTML =
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>' +
      '<span>Kalem</span>';
    document.body.appendChild(fab);

    var toolbar = document.createElement("div");
    toolbar.id = "scratchpad-toolbar";
    toolbar.className = "scratchpad-toolbar hidden";
    toolbar.setAttribute("role", "toolbar");
    toolbar.setAttribute("aria-label", "Kalem araç çubuğu");
    toolbar.innerHTML = buildToolbarHtml();
    document.body.appendChild(toolbar);

    els.canvas = canvas;
    els.ctx = canvas.getContext("2d");
    els.toolbar = toolbar;
    els.fab = fab;
    els.badge = badge;

    resizeCanvas();
    root.addEventListener("resize", resizeCanvas);
    root.addEventListener("scroll", scheduleRender, { passive: true });

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    fab.addEventListener("click", function () { toggle(true); });

    document.addEventListener("click", function (e) {
      var hudBtn = e.target.closest("#btn-toggle-pen");
      if (hudBtn) {
        toggle();
        return;
      }
      var toolBtn = e.target.closest("[data-sp-tool]");
      if (toolBtn) {
        state.tool = toolBtn.getAttribute("data-sp-tool") || "pen";
        syncUi();
        return;
      }
      var colorBtn = e.target.closest("[data-sp-color]");
      if (colorBtn) {
        state.color = colorBtn.getAttribute("data-sp-color") || "#F25560";
        if (state.tool === "eraser") state.tool = "pen";
        syncUi();
        return;
      }
      var sizeBtn = e.target.closest("[data-sp-size]");
      if (sizeBtn) {
        state.size = parseFloat(sizeBtn.getAttribute("data-sp-size")) || 4.0;
        syncUi();
        return;
      }
      var actBtn = e.target.closest("[data-sp-action]");
      if (actBtn) {
        var act = actBtn.getAttribute("data-sp-action");
        if (act === "undo") undo();
        else if (act === "clear") clearCurrent();
        else if (act === "visibility") {
          state.strokesVisible = !state.strokesVisible;
          syncUi();
          scheduleRender();
        } else if (act === "close") toggle(false);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!STUDY_VIEWS[state.currentView]) return;
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      var typing = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);

      if (e.key === "Escape" && state.drawingEnabled) {
        e.preventDefault();
        e.stopPropagation();
        toggle(false);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && state.drawingEnabled) {
        e.preventDefault();
        undo();
        return;
      }
      if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      }
    }, true);

    syncUi();
  }

  var api = {
    init: init,
    toggle: toggle,
    setView: setView,
    setContext: setContext,
    undo: undo,
    clearCurrent: clearCurrent,
    resetAllStrokes: resetAllStrokes,
    isDrawing: function () { return state.drawingEnabled; }
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.Scratchpad = api;
})(typeof window !== "undefined" ? window : globalThis);
