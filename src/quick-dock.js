(function (root) {
  "use strict";

  var DEFAULT_COLOR = "#D92632";
  var DEFAULT_ITEMS = ["translator", "speaking", "matching", "translation", "mistakes", "rules"];
  var PALETTE = ["#D92632", "#38C172", "#F59E0B", "#3B82F6", "#A855F7", "#E8E6E1"];

  var CATALOG = [
    { id: "quiz", label: "Hızlı Test", icon: "⚡" },
    { id: "translator", label: "Çeviri Motoru", icon: "🌐" },
    { id: "speaking", label: "Sesli Telaffuz", icon: "🎙" },
    { id: "matching", label: "Eşleştirme", icon: "🧩" },
    { id: "translation", label: "Cümle Çevir", icon: "✍" },
    { id: "units", label: "Üniteler", icon: "📚" },
    { id: "mistakes", label: "Hata Günlüğü", icon: "🎯" },
    { id: "rules", label: "Kural Özeti", icon: "📖" },
    { id: "admin", label: "Yönetici Paneli", icon: "🛡", adminOnly: true }
  ];

  var state = {
    openCustomize: false,
    accent: DEFAULT_COLOR,
    items: DEFAULT_ITEMS.slice(),
    lastUserId: null
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function authMod() { return root.INGStudio && root.INGStudio.Auth; }
  function bridge() { return root.INGStudio && root.INGStudio.AppBridge; }

  function sanitizeHex(val) {
    var s = String(val || "").trim();
    return /^#[0-9a-fA-F]{6}$/.test(s) ? s : DEFAULT_COLOR;
  }

  function sanitizeItems(list) {
    if (!Array.isArray(list) || list.length === 0) return DEFAULT_ITEMS.slice();
    var valid = {};
    CATALOG.forEach(function (c) { valid[c.id] = true; });
    var out = [];
    var seen = {};
    list.forEach(function (id) {
      if (valid[id] && !seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    });
    return out.length ? out : DEFAULT_ITEMS.slice();
  }

  function storageKey(userId) {
    return "englistudy_dock_prefs_" + (userId || "guest");
  }

  function loadLocalPrefs(userId) {
    if (!userId) return { accent: DEFAULT_COLOR, items: DEFAULT_ITEMS.slice() };
    try {
      var raw = root.localStorage.getItem(storageKey(userId));
      if (!raw) return null;
      var p = JSON.parse(raw);
      return {
        accent: sanitizeHex(p.accent),
        items: sanitizeItems(p.items)
      };
    } catch (e) {
      return null;
    }
  }

  function savePrefs() {
    var Auth = authMod();
    var user = Auth && Auth.getUser ? Auth.getUser() : null;
    if (!user) return;
    var payload = {
      accent: sanitizeHex(state.accent),
      items: sanitizeItems(state.items)
    };
    try {
      root.localStorage.setItem(storageKey(user.id), JSON.stringify(payload));
    } catch (e) {}
    if (Auth && Auth.saveUserPreferences && !user.isPreview) {
      Auth.saveUserPreferences({ quickDock: payload }).catch(function () {});
    }
  }

  function applyCloudPreferences(prefs) {
    if (!prefs || typeof prefs !== "object") return;
    var qd = prefs.quickDock || prefs;
    if (qd.accent) state.accent = sanitizeHex(qd.accent);
    if (Array.isArray(qd.items) && qd.items.length) state.items = sanitizeItems(qd.items);
    var Auth = authMod();
    var user = Auth && Auth.getUser ? Auth.getUser() : null;
    if (user) {
      try {
        root.localStorage.setItem(storageKey(user.id), JSON.stringify({ accent: state.accent, items: state.items }));
      } catch (e) {}
    }
    render();
  }

  function syncUserPrefs() {
    var Auth = authMod();
    var user = Auth && Auth.getUser ? Auth.getUser() : null;
    var uid = user ? user.id : null;
    if (uid === state.lastUserId) return;
    state.lastUserId = uid;
    state.openCustomize = false;

    if (!uid) {
      state.accent = DEFAULT_COLOR;
      state.items = DEFAULT_ITEMS.slice();
      return;
    }

    var local = loadLocalPrefs(uid);
    if (local) {
      state.accent = local.accent;
      state.items = local.items;
    } else {
      state.accent = DEFAULT_COLOR;
      state.items = DEFAULT_ITEMS.slice();
    }

    if (Auth && Auth.pullUserPreferences && !user.isPreview) {
      Auth.pullUserPreferences().then(function (prefs) {
        if (prefs && prefs.quickDock) {
          applyCloudPreferences(prefs);
        }
      }).catch(function () {});
    }
  }

  function navigateShortcut(id) {
    var b = bridge();
    if (!b) return;
    if (id === "quiz") {
      var btn = $("btn-start-quiz");
      if (btn) btn.click();
    } else if (id === "translator") {
      if (b.openTranslator) b.openTranslator("");
    } else if (id === "speaking") {
      if (root.INGStudio.SpeakingUI && root.INGStudio.SpeakingUI.startSpeaking) {
        root.INGStudio.SpeakingUI.startSpeaking();
      }
    } else if (id === "matching") {
      var tabM = document.querySelector('[data-hub-tab="matching"]');
      if (tabM) tabM.click();
    } else if (id === "translation") {
      var tabT = document.querySelector('[data-hub-tab="translation"]');
      if (tabT) tabT.click();
    } else if (id === "units") {
      var tabU = document.querySelector('[data-hub-tab="units"]');
      if (tabU) tabU.click();
    } else if (id === "mistakes") {
      var tabMi = document.querySelector('[data-hub-tab="mistakes"]');
      if (tabMi) tabMi.click();
    } else if (id === "rules") {
      var tabR = document.querySelector('[data-hub-tab="rules"]');
      if (tabR) tabR.click();
    } else if (id === "admin") {
      if (b.openAdmin) b.openAdmin();
    }
  }

  function render() {
    var mount = $("hero-quick-dock");
    if (!mount) return;
    syncUserPrefs();

    var Auth = authMod();
    var user = Auth && Auth.getUser ? Auth.getUser() : null;
    var isAdmin = Boolean(Auth && Auth.isAdmin && Auth.isAdmin());
    var locked = !user;

    var visibleCatalog = CATALOG.filter(function (c) { return !c.adminOnly || isAdmin; });
    var catalogMap = {};
    visibleCatalog.forEach(function (c) { catalogMap[c.id] = c; });

    var tiles = state.items
      .filter(function (id) { return Boolean(catalogMap[id]); })
      .map(function (id) {
        var c = catalogMap[id];
        return '<button type="button" class="hero-dock-tile" data-dock-go="' + c.id + '">' +
          '<span class="hero-dock-tile-icon" aria-hidden="true">' + c.icon + '</span>' +
          '<span class="hero-dock-tile-lbl">' + esc(c.label) + '</span>' +
        '</button>';
      }).join("");

    var drawerHtml = (!locked && state.openCustomize)
      ? '<div class="hero-dock-drawer">' +
          '<div>' +
            '<div class="hero-dock-sec-lbl">Kısayollar</div>' +
            '<div class="hero-dock-chips">' +
              visibleCatalog.map(function (c) {
                var active = state.items.indexOf(c.id) !== -1;
                return '<button type="button" class="hero-dock-chip' + (active ? " is-active" : "") + '" data-dock-toggle="' + c.id + '">' + c.icon + ' ' + esc(c.label) + '</button>';
              }).join("") +
            '</div>' +
          '</div>' +
          '<div>' +
            '<div class="hero-dock-sec-lbl">Menü Rengi</div>' +
            '<div class="hero-dock-palette">' +
              PALETTE.map(function (hex) {
                return '<button type="button" class="hero-dock-swatch' + (state.accent.toLowerCase() === hex.toLowerCase() ? " is-active" : "") + '" data-dock-color="' + hex + '" style="background:' + hex + ';" aria-label="Renk ' + hex + '"></button>';
              }).join("") +
              '<input type="color" class="hero-dock-color-input" id="hero-dock-custom-color" value="' + esc(state.accent) + '" title="Özel renk seç" aria-label="Özel renk seç" />' +
            '</div>' +
          '</div>' +
        '</div>'
      : "";

    var lockOverlay = locked
      ? '<div class="hero-dock-lock-overlay">' +
          '<span class="hero-dock-lock-icon" aria-hidden="true">' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>' +
          '</span>' +
          '<strong>Kişisel Hızlı Menü</strong>' +
          '<p>Kısayollarını ve menü rengini özelleştirmek için kayıt ol veya giriş yap.</p>' +
          '<button type="button" class="btn btn-primary" id="btn-dock-unlock-auth" style="padding:9px 16px;font-size:0.86rem;">Kayıt Ol / Giriş Yap →</button>' +
        '</div>'
      : "";

    mount.innerHTML =
      '<div class="hero-dock-card' + (locked ? " is-locked" : "") + '" style="--dock-accent:' + esc(state.accent) + ';">' +
        '<div class="hero-dock-content">' +
          '<div class="hero-dock-head">' +
            '<div class="hero-dock-title-group">' +
              '<span class="hero-dock-kicker">Hızlı Menü</span>' +
              '<span class="hero-dock-title">' + (user ? esc(user.displayName || "Senin Alanın") : "Kişisel Kısayollar") + '</span>' +
            '</div>' +
            (!locked
              ? '<button type="button" class="hero-dock-gear' + (state.openCustomize ? " is-active" : "") + '" id="btn-dock-customize">' + (state.openCustomize ? "Kapat" : "⚙ Özelleştir") + '</button>'
              : '') +
          '</div>' +
          '<div class="hero-dock-grid">' + tiles + '</div>' +
          drawerHtml +
        '</div>' +
        lockOverlay +
      '</div>';
  }

  function init() {
    document.addEventListener("click", function (e) {
      if (e.target.closest("#btn-dock-unlock-auth")) {
        var authBtn = $("btn-nav-auth");
        if (authBtn) authBtn.click();
        return;
      }
      if (e.target.closest("#btn-dock-customize")) {
        state.openCustomize = !state.openCustomize;
        render();
        return;
      }
      var goBtn = e.target.closest("[data-dock-go]");
      if (goBtn) {
        navigateShortcut(goBtn.getAttribute("data-dock-go"));
        return;
      }
      var togBtn = e.target.closest("[data-dock-toggle]");
      if (togBtn) {
        var id = togBtn.getAttribute("data-dock-toggle");
        var idx = state.items.indexOf(id);
        if (idx === -1) state.items.push(id);
        else if (state.items.length > 1) state.items.splice(idx, 1);
        savePrefs();
        render();
        return;
      }
      var swBtn = e.target.closest("[data-dock-color]");
      if (swBtn) {
        state.accent = sanitizeHex(swBtn.getAttribute("data-dock-color"));
        savePrefs();
        render();
      }
    });

    document.addEventListener("input", function (e) {
      if (e.target && e.target.id === "hero-dock-custom-color") {
        state.accent = sanitizeHex(e.target.value);
        var card = document.querySelector(".hero-dock-card");
        if (card) card.style.setProperty("--dock-accent", state.accent);
      }
    });
    document.addEventListener("change", function (e) {
      if (e.target && e.target.id === "hero-dock-custom-color") {
        state.accent = sanitizeHex(e.target.value);
        savePrefs();
        render();
      }
    });

    render();
  }

  var api = {
    init: init,
    render: render,
    applyCloudPreferences: applyCloudPreferences
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.QuickDock = api;
})(typeof window !== "undefined" ? window : globalThis);
