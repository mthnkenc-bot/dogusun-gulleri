(function (root) {
  "use strict";

  var MAX_SELECTION_LEN = 400;
  var MIN_SELECTION_LEN = 2;
  var TR_CHAR_RE = /[ğışöüçĞİŞÖÜÇ]/;

  var state = {
    mounted: false,
    enabled: false,
    popover: null,
    dict: null,
    cache: {},
    debounceId: null,
    abortCtrl: null,
    lastText: "",
    lastTranslation: ""
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeKey(text) {
    return String(text || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  // Lazy-indexes EngliStudy's built-in matching pairs into a hash map for O(1) instant offline lookups
  function getLocalDict() {
    if (state.dict) return state.dict;
    state.dict = {};
    var matching = root.EngliStudyLearning && root.EngliStudyLearning.matching;
    if (!matching) return state.dict;
    ["A1", "A2", "B1", "B2"].forEach(function (lvl) {
      var list = matching[lvl];
      if (!Array.isArray(list)) return;
      for (var i = 0; i < list.length; i++) {
        var it = list[i];
        if (it && it.en && it.tr) {
          state.dict[normalizeKey(it.en)] = {
            tr: it.tr,
            example: it.example || "",
            exampleTr: it.exampleTr || "",
            sourceLabel: "Sözlük"
          };
        }
      }
    });
    return state.dict;
  }

  function hide() {
    if (state.debounceId) {
      clearTimeout(state.debounceId);
      state.debounceId = null;
    }
    if (state.abortCtrl) {
      try { state.abortCtrl.abort(); } catch (e) {}
      state.abortCtrl = null;
    }
    if (state.popover) {
      state.popover.classList.add("hidden");
    }
  }

  function setEnabled(flag) {
    state.enabled = Boolean(flag);
    if (!state.enabled) {
      hide();
    }
  }

  function positionPopover(rect) {
    var pop = state.popover;
    if (!pop || !rect) return;
    var vw = root.innerWidth || document.documentElement.clientWidth || 1280;
    var vh = root.innerHeight || document.documentElement.clientHeight || 800;
    var popW = Math.min(340, vw - 24);
    pop.style.width = popW + "px";
    pop.style.left = "0px";
    pop.style.top = "0px";
    var popH = pop.offsetHeight || 120;

    var left = rect.left + rect.width / 2 - popW / 2;
    left = Math.max(12, Math.min(vw - popW - 12, left));

    var top = rect.top - popH - 12;
    if (top < 12) {
      top = rect.bottom + 12;
    }
    if (top + popH > vh - 12) {
      top = Math.max(12, vh - popH - 12);
    }

    pop.style.left = Math.round(left) + "px";
    pop.style.top = Math.round(top) + "px";
  }

  function renderPopover(opts) {
    var pop = state.popover;
    if (!pop) return;
    var dirLabel = opts.from === "tr" ? "TR → EN" : "EN → TR";
    var preview = opts.sourceText.length > 92 ? opts.sourceText.slice(0, 92) + "…" : opts.sourceText;

    var bodyHtml = "";
    if (opts.loading) {
      bodyHtml = '<div class="sel-pop-loading" aria-label="Çevriliyor"></div>';
    } else if (opts.error) {
      bodyHtml = '<div class="sel-pop-result is-error">' + esc(opts.error) + '</div>';
    } else {
      bodyHtml = '<div class="sel-pop-result">' + esc(opts.translated) + '</div>';
      if (opts.example) {
        bodyHtml += '<div class="sel-pop-example"><strong>Örnek:</strong> ' + esc(opts.example) +
          (opts.exampleTr ? '<br/>' + esc(opts.exampleTr) : '') + '</div>';
      }
    }

    pop.innerHTML =
      '<div class="sel-pop-head">' +
        '<div class="sel-pop-badges">' +
          '<span class="sel-pop-dir">' + dirLabel + '</span>' +
          (opts.sourceLabel ? '<span class="sel-pop-src-tag">' + esc(opts.sourceLabel) + '</span>' : '') +
        '</div>' +
        '<div class="sel-pop-actions">' +
          (!opts.loading && !opts.error
            ? '<button type="button" class="sel-pop-icon-btn" data-sel-copy="1" title="Çeviriyi kopyala">Kopyala</button>'
            : '') +
          '<button type="button" class="sel-pop-icon-btn" data-sel-close="1" aria-label="Kapat">×</button>' +
        '</div>' +
      '</div>' +
      '<div class="sel-pop-source">' + esc(preview) + '</div>' +
      bodyHtml +
      (!opts.loading ? '<button type="button" class="sel-pop-deep-btn" data-sel-deep="1">Bağlam &amp; Görselini Gör →</button>' : '');

    pop.classList.remove("hidden");
    positionPopover(opts.rect);
  }

  function fetchGoogleFallback(text, from, to, signal) {
    var url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=" +
      encodeURIComponent(from) + "&tl=" + encodeURIComponent(to) +
      "&dt=t&q=" + encodeURIComponent(text);
    return fetch(url, { signal: signal })
      .then(function (r) {
        if (!r.ok) throw new Error("google_http_" + r.status);
        return r.json();
      })
      .then(function (data) {
        if (!Array.isArray(data) || !Array.isArray(data[0])) return null;
        var out = data[0].map(function (seg) { return Array.isArray(seg) ? (seg[0] || "") : ""; }).join("").trim();
        return out || null;
      });
  }

  function fetchMyMemory(text, from, to, signal) {
    var url = "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(text) + "&langpair=" + encodeURIComponent(from + "|" + to);
    return fetch(url, { signal: signal })
      .then(function (r) {
        if (!r.ok) throw new Error("mm_http_" + r.status);
        return r.json();
      })
      .then(function (data) {
        if (!data || !data.responseData) return null;
        var txt = String(data.responseData.translatedText || "").trim();
        if (!txt || /MYMEMORY WARNING/i.test(txt)) return null;
        return txt;
      });
  }

  function translateSelection(text, rect) {
    var from = TR_CHAR_RE.test(text) ? "tr" : "en";
    var to = from === "tr" ? "en" : "tr";
    var key = from + "|" + to + "|" + normalizeKey(text);
    state.lastText = text;

    // 1. In-memory cache — O(1)
    if (state.cache[key]) {
      var cached = state.cache[key];
      state.lastTranslation = cached.tr;
      renderPopover({
        sourceText: text,
        translated: cached.tr,
        example: cached.example,
        exampleTr: cached.exampleTr,
        sourceLabel: cached.sourceLabel,
        from: from,
        rect: rect
      });
      return;
    }

    // 2. Local EngliStudy dictionary — O(1), offline-safe
    if (from === "en") {
      var cleaned = normalizeKey(text).replace(/^[.,!?;:"'()]+|[.,!?;:"'()]+$/g, "");
      var local = getLocalDict()[cleaned];
      if (local) {
        state.cache[key] = local;
        state.lastTranslation = local.tr;
        renderPopover({
          sourceText: text,
          translated: local.tr,
          example: local.example,
          exampleTr: local.exampleTr,
          sourceLabel: local.sourceLabel,
          from: from,
          rect: rect
        });
        return;
      }
    }

    // 3. Live translation API with abortable request + fallback
    if (state.abortCtrl) {
      try { state.abortCtrl.abort(); } catch (e) {}
    }
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    state.abortCtrl = ctrl;
    var signal = ctrl ? ctrl.signal : undefined;

    renderPopover({
      sourceText: text,
      loading: true,
      from: from,
      rect: rect
    });

    fetchGoogleFallback(text, from, to, signal)
      .then(function (g) {
        if (g) return { tr: g, sourceLabel: "Çeviri" };
        return fetchMyMemory(text, from, to, signal).then(function (mm) {
          return mm ? { tr: mm, sourceLabel: "Çeviri" } : null;
        });
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return "ABORTED";
        return fetchMyMemory(text, from, to, signal)
          .then(function (mm) { return mm ? { tr: mm, sourceLabel: "Çeviri" } : null; })
          .catch(function (err2) {
            if (err2 && err2.name === "AbortError") return "ABORTED";
            return null;
          });
      })
      .then(function (res) {
        if (res === "ABORTED") return;
        if (state.abortCtrl === ctrl) state.abortCtrl = null;
        if (!res) {
          renderPopover({
            sourceText: text,
            error: "Çeviri şu an alınamadı. İnternet bağlantını kontrol et.",
            from: from,
            rect: rect
          });
          return;
        }
        state.cache[key] = res;
        state.lastTranslation = res.tr;
        renderPopover({
          sourceText: text,
          translated: res.tr,
          sourceLabel: res.sourceLabel,
          from: from,
          rect: rect
        });
      });
  }

  function isSelectionInsideResults(sel) {
    var resultsEl = document.getElementById("view-results");
    if (!resultsEl || resultsEl.classList.contains("hidden")) return false;
    var node = sel.anchorNode;
    var focus = sel.focusNode;
    if (!node || !focus) return false;
    var anchorOk = resultsEl.contains(node.nodeType === 1 ? node : node.parentNode);
    var focusOk = resultsEl.contains(focus.nodeType === 1 ? focus : focus.parentNode);
    return anchorOk || focusOk;
  }

  function handleSelectionTrigger() {
    if (!state.enabled) return;
    var sel = root.getSelection ? root.getSelection() : null;
    if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;

    var raw = String(sel.toString() || "").trim().replace(/\s+/g, " ");
    if (raw.length < MIN_SELECTION_LEN || raw.length > MAX_SELECTION_LEN) return;
    if (!isSelectionInsideResults(sel)) return;

    var range = sel.getRangeAt(0);
    var rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) return;

    translateSelection(raw, rect);
  }

  function init() {
    if (state.mounted) return;
    state.mounted = true;

    var pop = document.createElement("div");
    pop.id = "sel-translator-popover";
    pop.className = "sel-translator-popover hidden";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Anında çeviri");
    document.body.appendChild(pop);
    state.popover = pop;

    pop.addEventListener("click", function (e) {
      if (e.target.closest("[data-sel-close]")) {
        hide();
        return;
      }
      if (e.target.closest("[data-sel-deep]")) {
        var q = state.lastText;
        hide();
        if (root.INGStudio && root.INGStudio.AppBridge && root.INGStudio.AppBridge.openTranslator) {
          root.INGStudio.AppBridge.openTranslator(q);
        }
        return;
      }
      if (e.target.closest("[data-sel-copy]")) {
        if (state.lastTranslation && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(state.lastTranslation).catch(function () {});
        }
        var btn = e.target.closest("[data-sel-copy]");
        btn.textContent = "Kopyalandı ✓";
        setTimeout(function () { if (btn) btn.textContent = "Kopyala"; }, 1400);
      }
    });

    var scheduleCheck = function () {
      if (!state.enabled) return;
      if (state.debounceId) clearTimeout(state.debounceId);
      state.debounceId = setTimeout(handleSelectionTrigger, 120);
    };

    document.addEventListener("mouseup", function (e) {
      if (!state.enabled) return;
      if (e.target && e.target.closest && e.target.closest("#sel-translator-popover")) return;
      scheduleCheck();
    });

    document.addEventListener("touchend", function (e) {
      if (!state.enabled) return;
      if (e.target && e.target.closest && e.target.closest("#sel-translator-popover")) return;
      scheduleCheck();
    }, { passive: true });

    document.addEventListener("mousedown", function (e) {
      if (!pop || pop.classList.contains("hidden")) return;
      if (!e.target.closest("#sel-translator-popover")) {
        hide();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && pop && !pop.classList.contains("hidden")) {
        hide();
      }
    });

    root.addEventListener("scroll", function () {
      if (pop && !pop.classList.contains("hidden")) hide();
    }, { passive: true });
  }

  var api = {
    init: init,
    setEnabled: setEnabled,
    hide: hide
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.SelectionTranslator = api;
})(typeof window !== "undefined" ? window : globalThis);
