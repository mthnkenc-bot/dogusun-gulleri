(function (root) {
  "use strict";

  var LETTERS = ["A", "B", "C", "D", "E"];
  var RING_CIRCUMFERENCE = 289.03;

  var appState = {
    view: "lobby",
    mode: "practice",
    levelFilter: "A1",
    unitFilter: "all",
    lastUnitFilter: "all",
    unitsStatusFilter: "all",
    mistakesUnitFilter: "all",
    rulesUnitFilter: "all",
    rulesQuery: "",
    reviewTab: "wrong",
    authTab: "signup",
    authGateReason: null,
    pendingQuizAfterAuth: null,
    storage: null,
    quiz: null,
    lastResult: null,
    graduatedIds: [],
    timerId: null,
    modalConfirmFn: null,
    toastTimerId: null,
    lastAdminActive: false,
    currentHeroVideoKey: ""
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPromptHtml(prompt) {
    return escapeHtml(prompt).replace(/_{3,}/g, '<span class="blank-slot" aria-label="boşluk">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>');
  }

  function getUnitLabel(unitId) {
    var units = root.INGStudioData.units || [];
    for (var i = 0; i < units.length; i++) {
      if (units[i].id === unitId) return units[i].label;
    }
    return unitId;
  }

  function chevronSvg() {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>';
  }

  function ruleIconSvg() {
    return '<svg class="rule-callout-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
  }

  function soundOnSvg() {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
  }

  function soundOffSvg() {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>';
  }

  function unitIconSvg(iconName) {
    if (iconName === "sliders") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>';
    }
    if (iconName === "user") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
    }
    if (iconName === "map-pin") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
    }
    if (iconName === "calendar") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
    }
    if (iconName === "clock") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>';
    }
    if (iconName === "bookmark") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
    }
    if (iconName === "book") {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>';
  }

  function getUniqueRuleQuestions(questions) {
    var list = Array.isArray(questions) ? questions : [];
    var seen = {};
    var unique = [];
    for (var i = 0; i < list.length; i++) {
      var q = list[i];
      if (!q || !q.rule) continue;
      var key = (q.unit || "") + "::" + q.rule.trim().toLowerCase();
      if (!seen[key]) {
        seen[key] = true;
        unique.push(q);
      }
    }
    return unique;
  }

  function showToast(message) {
    var toast = $("app-toast");
    $("toast-text").textContent = message;
    toast.classList.remove("hidden");
    if (appState.toastTimerId) {
      clearTimeout(appState.toastTimerId);
    }
    appState.toastTimerId = setTimeout(function () {
      toast.classList.add("hidden");
    }, 2600);
  }

  function openModal(opts) {
    $("modal-title").textContent = opts.title || "Onay";
    $("modal-message").textContent = opts.message || "";
    var confirmBtn = $("modal-confirm");
    confirmBtn.textContent = opts.confirmText || "Onayla";
    confirmBtn.className = "btn " + (opts.danger ? "btn-danger" : "btn-primary");
    confirmBtn.style.flex = "0 1 auto";
    appState.modalConfirmFn = opts.onConfirm || null;
    $("app-modal").classList.remove("hidden");
    confirmBtn.focus();
  }

  function closeModal() {
    $("app-modal").classList.add("hidden");
    appState.modalConfirmFn = null;
  }

  function stopTimer() {
    if (appState.timerId) {
      clearInterval(appState.timerId);
      appState.timerId = null;
    }
  }

  function formatBrandHtml(brandText) {
    var clean = String(brandText || "Englisheesh").trim();
    if (clean.toLowerCase() === "englisheesh") {
      return '<span class="brand-engli">Engli</span><span class="brand-study">sheesh</span>';
    }
    var parts = clean.split(/\s+/);
    if (parts.length <= 1) return escapeHtml(parts[0] || "");
    var last = parts.pop();
    return escapeHtml(parts.join(" ")) + ' <span class="brand-study">' + escapeHtml(last) + "</span>";
  }

  function syncAccountUi() {
    var Auth = root.INGStudio && root.INGStudio.Auth;
    var user = Auth && Auth.getUser ? Auth.getUser() : null;
    var isAdmin = Boolean(Auth && Auth.isAdmin && Auth.isAdmin());
    var loginBtn = $("btn-nav-auth");
    var chipWrap = $("account-chip-wrap");
    var adminNavBtn = $("btn-nav-admin");
    var adminMenuBtn = $("btn-account-admin");
    if (!loginBtn || !chipWrap) return;

    if (adminNavBtn) {
      adminNavBtn.classList.toggle("hidden", !isAdmin);
      adminNavBtn.classList.toggle("is-active", appState.view === "admin");
    }
    if (adminMenuBtn) {
      adminMenuBtn.classList.toggle("hidden", !isAdmin);
    }
    if (root.INGStudio.QuickDock && root.INGStudio.QuickDock.render) {
      root.INGStudio.QuickDock.render();
    }

    // Toggle default admin level bypass on role transitions
    if (isAdmin !== appState.lastAdminActive) {
      appState.lastAdminActive = isAdmin;
      var M = root.INGStudio && root.INGStudio.Mastery;
      if (M && M.setAdminBypass) {
        M.setAdminBypass(isAdmin);
      }
      if (!isAdmin && appState.view === "admin") {
        switchView("lobby");
      }
      if (appState.view === "lobby" && appState.storage) {
        renderLobby();
      }
    }

    if (user) {
      loginBtn.classList.add("hidden");
      chipWrap.classList.remove("hidden");
      var displayName = user.displayName || (user.email ? user.email.split("@")[0] : "Kullanıcı");
      $("account-chip-avatar").textContent = displayName.charAt(0).toUpperCase();
      $("account-chip-name").textContent = displayName;
      $("account-menu-name").textContent = displayName;
      $("account-menu-email").textContent = user.email || (user.isPreview ? "Yerel önizleme oturumu" : "");
      var badgeEl = $("account-chip-badge");
      if (badgeEl) {
        if (isAdmin) {
          badgeEl.textContent = "ADMIN";
          badgeEl.classList.add("is-admin");
          badgeEl.classList.remove("hidden");
        } else if (user.isPreview) {
          badgeEl.textContent = "Önizleme";
          badgeEl.classList.remove("is-admin");
          badgeEl.classList.remove("hidden");
        } else {
          badgeEl.classList.remove("is-admin");
          badgeEl.classList.add("hidden");
        }
      }
    } else {
      loginBtn.classList.remove("hidden");
      chipWrap.classList.add("hidden");
      var menu = $("account-menu");
      if (menu) menu.hidden = true;
    }
  }

  function syncTopbar() {
    var data = root.INGStudioData;
    $("topbar-brand").innerHTML = formatBrandHtml(data.meta.brand);
    $("topbar-course").textContent = data.meta.course;
    $("topbar-draft-badge").textContent = "A1–B2 HAVUZ · " + data.questions.length + " SORU";

    var mCount = appState.storage.mistakeIds.length;
    var badge = $("topbar-mistake-count");
    badge.textContent = String(mCount);
    badge.classList.toggle("is-zero", mCount === 0);

    var tabMistakes = $("tab-mistakes-count");
    if (tabMistakes) {
      tabMistakes.textContent = String(mCount);
      tabMistakes.classList.toggle("is-zero", mCount === 0);
    }
    var tabUnits = $("tab-units-count");
    if (tabUnits) tabUnits.textContent = String((data.units || []).length);
    var tabRules = $("tab-rules-count");
    if (tabRules) tabRules.textContent = String(getUniqueRuleQuestions(data.questions).length);
    var learnData = root.EngliStudyLearning || {};
    var tabMatch = $("tab-matching-count");
    if (tabMatch && learnData.matching) {
      var mc = 0;
      ["A1", "A2", "B1", "B2"].forEach(function (lv) { if (Array.isArray(learnData.matching[lv])) mc += learnData.matching[lv].length; });
      tabMatch.textContent = String(mc);
    }
    var tabTrans = $("tab-translation-count");
    if (tabTrans && learnData.translation) {
      var tc = 0;
      ["A1", "A2", "B1", "B2"].forEach(function (lv) { if (Array.isArray(learnData.translation[lv])) tc += learnData.translation[lv].length; });
      tabTrans.textContent = String(tc);
    }

    var isAuth = appState.view === "auth";
    var topbarEl = document.querySelector(".topbar");
    if (topbarEl) {
      topbarEl.classList.toggle("hidden", isAuth);
    }

    var tabsBar = $("course-tabs-bar");
    if (tabsBar) {
      tabsBar.classList.toggle("hidden", appState.view === "quiz" || appState.view === "placement" || appState.view === "admin" || isAuth);
    }

    var heroLanding = $("hero-landing");
    if (heroLanding) {
      heroLanding.classList.toggle("hidden", appState.view !== "lobby");
    }
    var campusMarquee = $("campus-marquee");
    if (campusMarquee) {
      campusMarquee.classList.toggle("hidden", appState.view !== "lobby");
    }

    var hubTabs = document.querySelectorAll("[data-hub-tab]");
    for (var t = 0; t < hubTabs.length; t++) {
      var target = hubTabs[t].getAttribute("data-hub-tab");
      var isAct = appState.view === target;
      hubTabs[t].classList.toggle("is-active", isAct);
      hubTabs[t].setAttribute("aria-selected", isAct ? "true" : "false");
    }

    $("btn-nav-mistakes").classList.toggle("is-active", appState.view === "mistakes");
    var navTransBtn = $("btn-nav-translator");
    if (navTransBtn) navTransBtn.classList.toggle("is-active", appState.view === "translator");
    $("btn-nav-lobby").classList.toggle("hidden", appState.view === "lobby" || isAuth);

    var soundBtn = $("btn-sound-toggle");
    var soundOn = appState.storage.soundEnabled;
    $("sound-icon-slot").innerHTML = soundOn ? soundOnSvg() : soundOffSvg();
    soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    soundBtn.title = soundOn ? "Ses efektleri açık" : "Ses efektleri kapalı";
    syncAccountUi();
  }

  function switchView(viewName) {
    var prev = appState.view;
    appState.view = viewName;
    var views = ["lobby", "units", "mistakes", "rules", "quiz", "results", "auth", "matching", "translation", "placement", "admin", "translator", "speaking"];
    for (var i = 0; i < views.length; i++) {
      var el = $("view-" + views[i]);
      if (el) el.classList.toggle("hidden", views[i] !== viewName);
    }
    var Backdrop = root.INGStudio && root.INGStudio.AuthBackdrop;
    if (Backdrop) {
      if (viewName === "auth") {
        var canvas = $("auth-backdrop-canvas");
        if (canvas) Backdrop.start(canvas);
      } else if (prev === "auth") {
        Backdrop.stop();
      }
    }
    var Scratch = root.INGStudio && root.INGStudio.Scratchpad;
    if (Scratch && Scratch.setView) {
      Scratch.setView(viewName);
      if (viewName !== "quiz") {
        Scratch.setContext("view-" + viewName);
      }
    }
    var SelTrans = root.INGStudio && root.INGStudio.SelectionTranslator;
    if (SelTrans && SelTrans.setEnabled) {
      SelTrans.setEnabled(viewName === "results");
    }
    if (prev === "speaking" && viewName !== "speaking" && root.INGStudio.SpeakingUI && root.INGStudio.SpeakingUI.stopActiveMic) {
      root.INGStudio.SpeakingUI.stopActiveMic();
    }
    syncTopbar();
    root.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openAuthView(opts) {
    opts = opts || {};
    appState.authGateReason = opts.gateReason || null;
    appState.authTab = opts.tab || "signup";
    syncAuthFormUi();
    switchView("auth");
  }

  function syncAuthFormUi() {
    var Auth = root.INGStudio && root.INGStudio.Auth;
    var isConfigured = Boolean(Auth && Auth.isConfigured && Auth.isConfigured());
    var isSignup = appState.authTab === "signup";

    $("auth-tab-signup").classList.toggle("is-active", isSignup);
    $("auth-tab-signup").setAttribute("aria-selected", isSignup ? "true" : "false");
    $("auth-tab-signin").classList.toggle("is-active", !isSignup);
    $("auth-tab-signin").setAttribute("aria-selected", !isSignup ? "true" : "false");

    $("auth-field-name").classList.toggle("hidden", !isSignup);
    $("auth-password").setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
    $("auth-card-title").textContent = isSignup ? "Hesabını Oluştur" : "Tekrar Hoş Geldin";
    $("auth-card-subtitle").textContent = isSignup
      ? "Ücretsiz kayıt ol ve tüm A1–B2 testlerinin kilidini aç."
      : "Kaldığın yerden devam etmek için giriş yap.";
    $("auth-submit-btn").textContent = isSignup ? "Ücretsiz Kayıt Ol" : "Giriş Yap";

    var gateBanner = $("auth-gate-banner");
    if (gateBanner) {
      gateBanner.classList.toggle("hidden", appState.authGateReason !== "free-limit");
    }

    var previewBox = $("auth-preview-box");
    if (previewBox) {
      previewBox.classList.toggle("hidden", isConfigured);
    }

    var alertEl = $("auth-alert");
    if (alertEl) alertEl.hidden = true;
  }

  function showAuthAlert(msg, kind) {
    var el = $("auth-alert");
    if (!el) return;
    el.textContent = msg;
    el.className = "auth-alert is-" + (kind || "info");
    el.hidden = false;
  }

  async function handlePostAuthSuccess(user) {
    var Auth = root.INGStudio && root.INGStudio.Auth;
    if (Auth && Auth.isConfigured && Auth.isConfigured() && user && !user.isPreview) {
      try {
        var cloud = await Auth.pullCloudProgress();
        if (cloud) {
          var merged = Auth.mergeProgress(appState.storage, cloud);
          appState.storage = root.INGStudio.Storage.save(merged);
        }
        await Auth.pushCloudProgress(appState.storage);
      } catch (e) {}
    }

    syncAccountUi();
    renderLobby();
    var pending = appState.pendingQuizAfterAuth;
    var pendingFn = appState.pendingActionAfterAuth;
    appState.pendingQuizAfterAuth = null;
    appState.pendingActionAfterAuth = null;
    appState.authGateReason = null;

    showToast("Hoş geldin, " + ((user && user.displayName) || "Englisheesh") + "!");
    if (typeof pendingFn === "function") {
      pendingFn();
    } else if (pending) {
      startQuiz(pending.mode, pending.unitId);
    } else {
      switchView("lobby");
    }
  }

  function getUnitStatus(ust) {
    if (ust.total > 0 && ust.remaining === 0) return "done";
    if (ust.seen > 0) return "in-progress";
    return "new";
  }

  function buildUnitCardHtml(unit, ust, compact) {
    var status = getUnitStatus(ust);
    var stateCls = status === "done" ? " is-done" : (status === "in-progress" ? " is-progress" : "");
    var pct = ust.total > 0 ? Math.round((ust.seen / ust.total) * 100) : 0;
    var statusBadgeHtml = status === "done"
      ? '<span class="status-pill is-correct">Tamamlandı</span>'
      : (status === "in-progress"
        ? '<span class="pill pill-accent">Devam Ediyor</span>'
        : '<span class="pill">Başlanmadı</span>');
    var mistakePill = ust.mistakes > 0
      ? '<span class="status-pill is-wrong">' + ust.mistakes + ' hata</span>'
      : "";
    var actionText = status === "done"
      ? "Sıfırla & Çöz"
      : (status === "in-progress" ? "Devam Et →" : "Üniteyi Başlat →");
    var actionKind = status === "done" ? "reset-unit" : "start-unit";
    var btnClass = status === "done" ? "unit-card-btn" : "unit-card-btn is-primary";

    return (
      '<article class="unit-card' + stateCls + '">' +
        '<div class="unit-card-top">' +
          '<span class="unit-icon-box">' + unitIconSvg(unit.icon) + "</span>" +
          '<div class="unit-status-badges">' + statusBadgeHtml + mistakePill + "</div>" +
        "</div>" +
        '<div class="unit-card-body">' +
          "<h3>" + escapeHtml(unit.label) + "</h3>" +
          (!compact && unit.description ? '<p class="unit-card-desc">' + escapeHtml(unit.description) + "</p>" : "") +
        "</div>" +
        '<div class="unit-card-progress">' +
          '<div class="unit-progress-meta">' +
            "<span>" + ust.seen + " / " + ust.total + " çözüldü</span>" +
            "<span>%" + pct + "</span>" +
          "</div>" +
          '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        "</div>" +
        '<div class="unit-card-actions">' +
          '<button class="' + btnClass + '" type="button" data-unit-action="' + actionKind + '" data-unit-id="' + escapeHtml(unit.id) + '">' + actionText + "</button>" +
          (!compact ? '<button class="unit-card-subbtn" type="button" data-unit-action="rules-unit" data-unit-id="' + escapeHtml(unit.id) + '">Kural Özeti</button>' : "") +
        "</div>" +
      "</article>"
    );
  }

  function renderLobby() {
    var data = root.INGStudioData;
    var Engine = root.INGStudio.Engine;
    var globalStats = Engine.getPoolStats(data.questions, appState.storage.seenIds, appState.storage.mistakeIds, "all", appState.levelFilter);

    // Render CEFR Mastery Ladder
    if (root.INGStudio.LearningUI && root.INGStudio.LearningUI.renderLadder) {
      root.INGStudio.LearningUI.renderLadder();
    }

    // Level filter chips (enforce lock badges)
    var M = root.INGStudio.Mastery;
    var lvlChips = document.querySelectorAll("#lobby-level-chips [data-level]");
    for (var lc = 0; lc < lvlChips.length; lc++) {
      var lv = lvlChips[lc].getAttribute("data-level");
      var isLocked = lv !== "all" && M && !M.isLevelUnlocked(appState.storage.mastery, lv);
      var isLvlAct = lv === appState.levelFilter;
      lvlChips[lc].classList.toggle("is-active", isLvlAct);
      lvlChips[lc].setAttribute("aria-pressed", isLvlAct ? "true" : "false");
      lvlChips[lc].textContent = lv === "all" ? "Tümü" : (isLocked ? "🔒 " + lv : lv);
    }
    var lvlHint = $("level-hint");
    if (lvlHint) {
      lvlHint.textContent = appState.levelFilter === "all"
        ? "Tüm seviyeler · " + globalStats.total + " soru"
        : appState.levelFilter + " seviyesi · " + globalStats.total + " soru";
    }

    // Mode buttons
    var modeBtns = document.querySelectorAll("[data-mode]");
    for (var i = 0; i < modeBtns.length; i++) {
      var m = modeBtns[i].getAttribute("data-mode");
      modeBtns[i].classList.toggle("is-active", m === appState.mode);
    }
    $("mode-hint").textContent = appState.mode === "exam"
      ? data.meta.examMinutes + ":00 süreli prova"
      : "Süresiz odak";

    // Primary & Mistake CTAs (mixed pool)
    var startBtn = $("btn-start-quiz");
    var startLabel = $("btn-start-label");
    var practiceBase = data.meta.defaultQuizSize || 10;
    var examBase = data.meta.examQuizSize || 20;
    var practiceSize = Math.min(practiceBase, globalStats.remaining);
    var examSize = Math.min(examBase, globalStats.remaining);
    var targetSize = appState.mode === "exam" ? examSize : practiceSize;

    var practiceSub = $("practice-mode-sub");
    if (practiceSub) {
      practiceSub.textContent = globalStats.remaining > 0
        ? "Rahat tempo · " + practiceSize + " tekrarsız soru"
        : "Havuz tamamlandı · sıfırlanabilir";
    }
    var examSub = $("exam-mode-sub");
    if (examSub) {
      examSub.textContent = globalStats.remaining > 0
        ? (data.meta.examMinutes || 30) + ":00 geri sayım · " + examSize + " soru süreli deneme"
        : "Havuz tamamlandı · sıfırlanabilir";
    }

    if (globalStats.remaining === 0) {
      startLabel.textContent = "Havuz Tamamlandı · Sıfırla ve Başla";
      startBtn.dataset.poolExhausted = "1";
    } else if (appState.mode === "exam") {
      startLabel.textContent = "Yeni " + targetSize + " Soruluk Süreli Deneme Başlat";
      startBtn.dataset.poolExhausted = "0";
    } else {
      startLabel.textContent = "Yeni " + targetSize + " Soruluk Test Başlat";
      startBtn.dataset.poolExhausted = "0";
    }

    var mistakeBtn = $("btn-start-mistakes");
    $("btn-mistakes-label").textContent = "Hata Günlüğünü Çöz (" + globalStats.mistakes + ")";
    mistakeBtn.disabled = globalStats.mistakes === 0;

    // Sync HesBike-style Hero controls & telemetry
    var heroStartBtn = $("btn-hero-start");
    var heroStartLabel = $("btn-hero-start-label");
    if (heroStartBtn && heroStartLabel) {
      heroStartLabel.textContent = startLabel.textContent;
      heroStartBtn.dataset.poolExhausted = startBtn.dataset.poolExhausted;
    }
    var heroMistakesLabel = $("btn-hero-mistakes-label");
    if (heroMistakesLabel) {
      heroMistakesLabel.textContent = "Hata Günlüğü (" + globalStats.mistakes + ")";
    }
    var heroStatRem = $("hero-stat-remaining");
    if (heroStatRem) heroStatRem.textContent = String(globalStats.remaining);
    var heroStatUnits = $("hero-stat-units");
    if (heroStatUnits) heroStatUnits.textContent = String((data.units || []).length);

    // Mastery Card
    var pct = globalStats.total > 0 ? Math.round((globalStats.seen / globalStats.total) * 100) : 0;
    var heroStatPct = $("hero-stat-pct");
    if (heroStatPct) heroStatPct.textContent = "%" + pct;
    $("mastery-pool-pill").textContent = globalStats.seen + " / " + globalStats.total + " ÇÖZÜLDÜ";
    $("mastery-percent").textContent = "%" + pct;
    $("mastery-ring-circle").style.strokeDashoffset = (RING_CIRCUMFERENCE * (1 - pct / 100)).toFixed(2);

    if (globalStats.seen === 0) {
      $("mastery-headline").textContent = "Havuz hazır";
      $("mastery-subtext").textContent = "İlk testini başlatarak cihazındaki kişisel ilerlemeyi oluşturabilirsin.";
    } else if (globalStats.remaining === 0) {
      $("mastery-headline").textContent = "Tüm sorular çözüldü";
      $("mastery-subtext").textContent = "Havuzu sıfırlayıp yeniden tarayabilir veya Hata Günlüğü'ndeki açıkları kapatabilirsin.";
    } else {
      $("mastery-headline").textContent = "İyi gidiyorsun";
      $("mastery-subtext").textContent = globalStats.remaining + " yeni soru daha seni bekliyor; çözülenler tekrar karşına çıkmaz.";
    }

    $("stat-remaining").textContent = String(globalStats.remaining);
    $("stat-mistakes").textContent = String(globalStats.mistakes);

    var hist = appState.storage.history || [];
    $("stat-tests-count").textContent = hist.length + " test tamamlandı";
    if (hist.length > 0) {
      var sum = 0;
      for (var h = 0; h < hist.length; h++) sum += hist[h].percent;
      $("stat-avg").textContent = "%" + Math.round(sum / hist.length);
    } else {
      $("stat-avg").textContent = "—";
    }

    // Unit progress bars + Lobby Flex Unit Shelf
    var barsHtml = [];
    var shelfCards = [];
    for (var b = 0; b < data.units.length; b++) {
      var un = data.units[b];
      var ust = globalStats.byUnit[un.id] || { seen: 0, total: 0, remaining: 0, mistakes: 0 };
      var upct = ust.total > 0 ? Math.round((ust.seen / ust.total) * 100) : 0;
      barsHtml.push(
        '<div class="unit-bar-row">' +
          '<div class="unit-bar-meta"><span>' + escapeHtml(un.label) + '</span><span>' + ust.seen + "/" + ust.total + "</span></div>" +
          '<div class="bar-track"><div class="bar-fill" style="width:' + upct + '%"></div></div>' +
        "</div>"
      );
      shelfCards.push(buildUnitCardHtml(un, ust, true));
    }
    $("lobby-unit-bars").innerHTML = barsHtml.join("");
    $("lobby-unit-cards").innerHTML = shelfCards.join("");
    syncDraftBanner();
    syncTopbar();
  }

  function persistQuizDraft() {
    if (!appState.quiz) return;
    root.INGStudio.Storage.saveDraft(appState.quiz);
  }

  function getValidDraft() {
    var Storage = root.INGStudio.Storage;
    var draft = Storage.loadDraft();
    if (!draft) return null;

    var qMap = {};
    var allQs = root.INGStudioData.questions || [];
    for (var i = 0; i < allQs.length; i++) {
      qMap[allQs[i].id] = allQs[i];
    }

    var questions = [];
    for (var j = 0; j < draft.questionIds.length; j++) {
      var found = qMap[draft.questionIds[j]];
      if (found) questions.push(found);
    }

    if (questions.length === 0) {
      Storage.clearDraft();
      return null;
    }

    var answeredCount = 0;
    for (var k = 0; k < questions.length; k++) {
      if (typeof draft.answers[questions[k].id] === "number") {
        answeredCount++;
      }
    }

    return {
      draft: draft,
      questions: questions,
      answeredCount: answeredCount
    };
  }

  function syncDraftBanner() {
    var banner = $("draft-resume-banner");
    var heroResumeBtn = $("btn-hero-resume");
    var info = getValidDraft();
    if (!info) {
      if (banner) banner.classList.add("hidden");
      if (heroResumeBtn) heroResumeBtn.classList.add("hidden");
      return;
    }

    var d = info.draft;
    var total = info.questions.length;
    var currentPos = Math.min(total, d.index + 1);
    var modeLabel = d.mode === "exam"
      ? "Sınav Simülasyonu"
      : (d.mode === "mistakes" ? "Hata Günlüğü" : "Karma Alıştırma");
    var unitPart = d.unitFilter && d.unitFilter !== "all" ? " · " + getUnitLabel(d.unitFilter) : "";

    if (banner) {
      $("draft-banner-title").textContent =
        "Yarım kalan testin var (" + info.answeredCount + " / " + total + " yanıtlandı)";
      $("draft-banner-sub").textContent =
        modeLabel + unitPart + " · " + currentPos + ". soruda kaldın. Sayfayı yenilesen de yanıtların bu cihazda korunur.";
      banner.classList.remove("hidden");
    }

    if (heroResumeBtn) {
      $("btn-hero-resume-label").textContent =
        "Kaldığın Teste Devam Et (" + info.answeredCount + "/" + total + ")";
      heroResumeBtn.classList.remove("hidden");
    }
  }

  function attachExamTimer() {
    stopTimer();
    if (!appState.quiz || appState.quiz.mode !== "exam") return;
    appState.timerId = setInterval(function () {
      if (!appState.quiz) return;
      var elapsed = (appState.quiz.elapsedBase || 0) + Math.floor((Date.now() - appState.quiz.startedAt) / 1000);
      var left = Math.max(0, appState.quiz.limitSeconds - elapsed);
      appState.quiz.remainingSeconds = left;
      updateTimerUi();
      if (left <= 0) {
        finishQuiz(true);
      }
    }, 500);
  }

  function resumeSavedDraft() {
    var info = getValidDraft();
    if (!info) {
      syncDraftBanner();
      showToast("Devam edilecek yarım test bulunamadı.");
      return;
    }

    var d = info.draft;
    var validAnswers = {};
    var validFlagged = {};
    for (var i = 0; i < info.questions.length; i++) {
      var qid = info.questions[i].id;
      if (typeof d.answers[qid] === "number") validAnswers[qid] = d.answers[qid];
      if (d.flagged[qid]) validFlagged[qid] = true;
    }

    var elapsedBase = Math.max(0, d.elapsedSeconds || 0);
    var limitSeconds = d.mode === "exam" ? (d.limitSeconds || (root.INGStudioData.meta.examMinutes || 30) * 60) : 0;
    var remainingSeconds = d.mode === "exam" ? Math.max(0, limitSeconds - elapsedBase) : 0;

    appState.quiz = {
      mode: d.mode,
      unitFilter: d.unitFilter || "all",
      questions: info.questions,
      index: Math.min(Math.max(0, d.index), info.questions.length - 1),
      answers: validAnswers,
      flagged: validFlagged,
      elapsedBase: elapsedBase,
      startedAt: Date.now(),
      limitSeconds: limitSeconds,
      remainingSeconds: remainingSeconds
    };

    if (d.mode !== "mistakes") {
      appState.lastUnitFilter = d.unitFilter || "all";
    }

    if (d.mode === "exam" && remainingSeconds <= 0) {
      finishQuiz(true);
      return;
    }

    attachExamTimer();
    persistQuizDraft();
    root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
    renderQuiz();
    switchView("quiz");
    showToast("Kaldığın test devam ettiriliyor.");
  }

  function renderUnitsView() {
    var data = root.INGStudioData;
    var globalStats = root.INGStudio.Engine.getPoolStats(data.questions, appState.storage.seenIds, appState.storage.mistakeIds, "all");

    var statuses = { all: data.units.length, "in-progress": 0, new: 0, done: 0 };
    for (var i = 0; i < data.units.length; i++) {
      var u = data.units[i];
      var st = globalStats.byUnit[u.id] || { seen: 0, total: 0, remaining: 0, mistakes: 0 };
      statuses[getUnitStatus(st)]++;
    }

    var filterDefs = [
      { id: "all", label: "Tümü" },
      { id: "in-progress", label: "Devam Eden" },
      { id: "new", label: "Başlanmadı" },
      { id: "done", label: "Tamamlandı" }
    ];
    var chips = [];
    for (var f = 0; f < filterDefs.length; f++) {
      var fd = filterDefs[f];
      chips.push(
        '<button class="unit-chip' + (appState.unitsStatusFilter === fd.id ? " is-active" : "") + '" type="button" data-ustatus="' + fd.id + '">' +
        fd.label + ' <span class="unit-chip-count">' + statuses[fd.id] + "</span></button>"
      );
    }
    $("units-status-chips").innerHTML = chips.join("");

    var cards = [];
    for (var k = 0; k < data.units.length; k++) {
      var un = data.units[k];
      var ust = globalStats.byUnit[un.id] || { seen: 0, total: 0, remaining: 0, mistakes: 0 };
      if (appState.unitsStatusFilter === "all" || getUnitStatus(ust) === appState.unitsStatusFilter) {
        cards.push(buildUnitCardHtml(un, ust, false));
      }
    }

    if (cards.length === 0) {
      $("units-full-grid").innerHTML =
        '<div class="empty-state" style="grid-column:1/-1;">' +
          "<h3>Bu filtrede ünite yok</h3>" +
          "<p>Tüm üniteleri görmek için &ldquo;Tümü&rdquo; filtresine geçebilirsin.</p>" +
        "</div>";
    } else {
      $("units-full-grid").innerHTML = cards.join("");
    }
    syncTopbar();
  }

  function formatRuleExampleHtml(q) {
    var answer = q.options[q.correctIndex] || "";
    if (/_{3,}/.test(q.prompt)) {
      return escapeHtml(q.prompt).replace(/_{3,}/g, '<span class="rule-example-ans">' + escapeHtml(answer) + "</span>");
    }
    return escapeHtml(q.prompt) + '<div style="margin-top:6px;"><span class="rule-example-ans">' + escapeHtml(answer) + "</span></div>";
  }

  function renderRulesView() {
    var data = root.INGStudioData;
    var uniqueRules = getUniqueRuleQuestions(data.questions);
    var chips = [
      '<button class="unit-chip' + (appState.rulesUnitFilter === "all" ? " is-active" : "") + '" type="button" data-runit="all">Tümü <span class="unit-chip-count">' + uniqueRules.length + "</span></button>"
    ];
    for (var u = 0; u < data.units.length; u++) {
      var unit = data.units[u];
      var cnt = uniqueRules.filter(function (q) { return q.unit === unit.id; }).length;
      chips.push(
        '<button class="unit-chip' + (appState.rulesUnitFilter === unit.id ? " is-active" : "") + '" type="button" data-runit="' + escapeHtml(unit.id) + '">' +
        escapeHtml(unit.short) + ' <span class="unit-chip-count">' + cnt + "</span></button>"
      );
    }
    $("rules-unit-chips").innerHTML = chips.join("");

    var query = (appState.rulesQuery || "").trim().toLowerCase();
    var filtered = uniqueRules.filter(function (q) {
      if (appState.rulesUnitFilter !== "all" && q.unit !== appState.rulesUnitFilter) return false;
      if (!query) return true;
      var hay = [q.rule, q.prompt, q.explanation, getUnitLabel(q.unit)].join(" ").toLowerCase();
      return hay.indexOf(query) !== -1;
    });

    if (filtered.length === 0) {
      $("rules-list").innerHTML =
        '<div class="empty-state" style="grid-column:1/-1;">' +
          "<h3>Eşleşen kural bulunamadı</h3>" +
          "<p>Arama kelimesini temizleyip tüm kuralları yeniden görüntüleyebilirsin.</p>" +
        "</div>";
      syncTopbar();
      return;
    }

    var html = [];
    for (var i = 0; i < filtered.length; i++) {
      var q = filtered[i];
      html.push(
        '<article class="rule-card">' +
          '<div class="rule-card-meta">' +
            '<span class="pill pill-accent">' + escapeHtml(getUnitLabel(q.unit)) + "</span>" +
            '<span class="pill">' + escapeHtml(q.difficulty || "Genel") + "</span>" +
          "</div>" +
          '<div class="rule-card-title">' + escapeHtml(q.rule) + "</div>" +
          '<div class="rule-card-example">' + formatRuleExampleHtml(q) + "</div>" +
        "</article>"
      );
    }
    $("rules-list").innerHTML = html.join("");
    syncTopbar();
  }

  function startQuiz(mode, explicitUnitId) {
    var Auth = root.INGStudio && root.INGStudio.Auth;
    var isAuthed = Boolean(Auth && Auth.isAuthenticated && Auth.isAuthenticated());
    var freeLimit = (root.EngliStudyConfig && typeof root.EngliStudyConfig.guestFreeTests === "number")
      ? root.EngliStudyConfig.guestFreeTests
      : 1;

    if (!isAuthed && (appState.storage.guestTestsCompleted || 0) >= freeLimit) {
      appState.pendingQuizAfterAuth = { mode: mode, unitId: explicitUnitId || "all" };
      openAuthView({ gateReason: "free-limit", tab: "signup" });
      showToast("İlk ücretsiz testini tamamladın. Devam etmek için kayıt ol veya giriş yap.");
      return;
    }

    var data = root.INGStudioData;
    var Engine = root.INGStudio.Engine;
    var count = (mode === "exam" || mode === "mistakes")
      ? (data.meta.examQuizSize || 20)
      : (data.meta.defaultQuizSize || 10);
    var unitFilter = mode === "mistakes" ? "all" : (explicitUnitId || "all");
    if (mode !== "mistakes") {
      appState.lastUnitFilter = unitFilter;
    }

    var M = root.INGStudio && root.INGStudio.Mastery;
    var effectiveLevel = mode === "mistakes" || unitFilter !== "all" ? "all" : appState.levelFilter;
    if (effectiveLevel !== "all" && M && !M.isLevelUnlocked(appState.storage.mastery, effectiveLevel)) {
      if (root.INGStudio.LearningUI && root.INGStudio.LearningUI.openPlacementPrompt) {
        root.INGStudio.LearningUI.openPlacementPrompt(effectiveLevel);
      }
      return;
    }

    var questionSource = data.questions;
    if (effectiveLevel === "all" && mode !== "mistakes" && unitFilter === "all" && M) {
      // Only draw from unlocked CEFR levels so locked levels remain gated
      questionSource = data.questions.filter(function (q) {
        return M.isLevelUnlocked(appState.storage.mastery, q.level || "A1");
      });
    }

    var pool = Engine.buildQuiz({
      questions: questionSource,
      seenIds: appState.storage.seenIds,
      mistakeIds: appState.storage.mistakeIds,
      mode: mode,
      unitFilter: unitFilter,
      levelFilter: effectiveLevel,
      count: count
    });

    if (pool.length === 0) {
      showToast(mode === "mistakes" ? "Hata Günlüğü şu an boş." : "Bu filtrede çözülmemiş soru kalmadı.");
      return;
    }

    stopTimer();
    var limitSeconds = mode === "exam" ? (data.meta.examMinutes || 30) * 60 : 0;

    appState.quiz = {
      mode: mode,
      unitFilter: unitFilter,
      targetLevel: effectiveLevel !== "all" ? effectiveLevel : null,
      questions: pool,
      index: 0,
      answers: {},
      flagged: {},
      elapsedBase: 0,
      startedAt: Date.now(),
      limitSeconds: limitSeconds,
      remainingSeconds: limitSeconds
    };

    attachExamTimer();
    persistQuizDraft();

    root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
    renderQuiz();
    switchView("quiz");
  }

  function updateTimerUi() {
    var pill = $("quiz-timer");
    if (!appState.quiz || appState.quiz.mode !== "exam") {
      pill.classList.add("hidden");
      return;
    }
    pill.classList.remove("hidden");
    var left = appState.quiz.remainingSeconds;
    $("quiz-timer-text").textContent = root.INGStudio.Engine.formatDuration(left);
    pill.classList.toggle("is-warning", left <= 60);
  }

  function renderQuiz() {
    var quiz = appState.quiz;
    if (!quiz) return;
    var q = quiz.questions[quiz.index];
    var total = quiz.questions.length;
    var currentNum = quiz.index + 1;

    $("arena-progress-fill").style.width = ((currentNum / total) * 100).toFixed(1) + "%";
    $("quiz-counter").textContent = String(currentNum).padStart(2, "0") + " / " + String(total).padStart(2, "0");
    $("quiz-unit-badge").textContent = getUnitLabel(q.unit);
    $("quiz-diff-badge").textContent = (q.level ? q.level + " · " : "") + (q.difficulty || "Genel");
    updateTimerUi();

    var isFlagged = Boolean(quiz.flagged[q.id]);
    var flagBtn = $("btn-flag-question");
    flagBtn.classList.toggle("is-flagged", isFlagged);
    flagBtn.setAttribute("aria-pressed", isFlagged ? "true" : "false");
    $("flag-btn-label").textContent = isFlagged ? "İşaretlendi" : "İşaretle";

    // Navigator dots
    var dotsHtml = [];
    for (var i = 0; i < total; i++) {
      var item = quiz.questions[i];
      var cls = ["q-dot"];
      if (i === quiz.index) cls.push("is-current");
      if (typeof quiz.answers[item.id] === "number") cls.push("is-answered");
      if (quiz.flagged[item.id]) cls.push("is-flagged");
      dotsHtml.push('<button class="' + cls.join(" ") + '" type="button" data-q-index="' + i + '" aria-label="Soru ' + (i + 1) + '">' + (i + 1) + "</button>");
    }
    $("quiz-nav-strip").innerHTML = dotsHtml.join("");

    // Editorial Illustrations & Two-Character Speech-Bubble Dialogues
    var Ill = root.INGStudio && root.INGStudio.Illustrations;
    var visualSlot = $("question-visual-slot");
    var scene = Ill && Ill.renderQuestionScene ? Ill.renderQuestionScene(q) : null;

    // Context box (+ reading banner SVG)
    var ctxBox = $("question-context-box");
    if (q.context) {
      ctxBox.classList.remove("hidden");
      var bannerHtml = (scene && scene.bannerHtml) ? scene.bannerHtml : "";
      $("question-context-body").innerHTML = bannerHtml + "<div>" + escapeHtml(q.context) + "</div>";
    } else {
      ctxBox.classList.add("hidden");
    }

    // Visual dialogue stage OR subtle grammar/vocab cue
    var stemEl = $("question-stem");
    if (visualSlot) {
      if (scene && scene.isDialogue) {
        visualSlot.innerHTML = scene.html;
        if (scene.remainingPrompt) {
          stemEl.innerHTML = formatPromptHtml(scene.remainingPrompt);
          stemEl.classList.remove("hidden");
        } else {
          stemEl.innerHTML = "";
          stemEl.classList.add("hidden");
        }
      } else {
        visualSlot.innerHTML = (scene && scene.cueHtml) ? scene.cueHtml : "";
        stemEl.innerHTML = formatPromptHtml(q.prompt);
        stemEl.classList.remove("hidden");
      }
    } else {
      stemEl.innerHTML = formatPromptHtml(q.prompt);
      stemEl.classList.remove("hidden");
    }

    // Keep question-scoped pen strokes glued to each question
    if (root.INGStudio.Scratchpad && root.INGStudio.Scratchpad.setContext) {
      root.INGStudio.Scratchpad.setContext("q-" + q.id);
    }

    // Options
    var selectedIdx = typeof quiz.answers[q.id] === "number" ? quiz.answers[q.id] : null;
    var optsHtml = [];
    for (var k = 0; k < q.options.length; k++) {
      var isSel = selectedIdx === k;
      optsHtml.push(
        '<button class="option-card' + (isSel ? " is-selected" : "") + '" type="button" role="radio" aria-checked="' + (isSel ? "true" : "false") + '" data-opt-index="' + k + '">' +
          '<span class="option-key">' + LETTERS[k] + "</span>" +
          '<span class="option-text">' + escapeHtml(q.options[k]) + "</span>" +
        "</button>"
      );
    }
    $("question-options").innerHTML = optsHtml.join("");

    $("btn-prev-q").disabled = quiz.index === 0;
    $("btn-clear-q").disabled = selectedIdx === null;
    $("btn-next-q").textContent = quiz.index === total - 1 ? "Testi Sonuçlandır" : "Sonraki Soru →";
  }

  function selectOption(optIndex) {
    if (!appState.quiz) return;
    var q = appState.quiz.questions[appState.quiz.index];
    if (!q || optIndex < 0 || optIndex >= q.options.length) return;
    appState.quiz.answers[q.id] = optIndex;
    persistQuizDraft();
    root.INGStudio.Effects.Sound.select(appState.storage.soundEnabled);
    renderQuiz();
  }

  function finishQuiz(autoTimeout) {
    if (!appState.quiz) return;
    stopTimer();

    var quiz = appState.quiz;
    var elapsed = (quiz.elapsedBase || 0) + Math.floor((Date.now() - quiz.startedAt) / 1000);
    if (quiz.mode === "exam" && elapsed > quiz.limitSeconds) {
      elapsed = quiz.limitSeconds;
    }

    var Auth = root.INGStudio && root.INGStudio.Auth;
    var isGuest = !(Auth && Auth.isAuthenticated && Auth.isAuthenticated());
    var result = root.INGStudio.Engine.gradeQuiz(quiz.questions, quiz.answers, elapsed);
    var saved = root.INGStudio.Storage.recordResult(appState.storage, result, quiz.mode, { isGuest: isGuest });
    root.INGStudio.Storage.clearDraft();

    appState.storage = saved.state;
    appState.graduatedIds = saved.graduatedIds || [];
    appState.lastResult = result;
    appState.lastResultMode = quiz.mode;
    appState.quiz = null;

    var resGateCta = $("results-gate-cta");
    if (resGateCta) {
      resGateCta.classList.toggle("hidden", !isGuest);
    }

    var unlockSlot = $("results-unlock-slot");
    if (unlockSlot) unlockSlot.innerHTML = "";
    var M = root.INGStudio && root.INGStudio.Mastery;
    if (M && quiz.mode !== "mistakes" && result.total >= 10) {
      var levelToRecord = quiz.targetLevel;
      if (!levelToRecord && result.items.length > 0) {
        var firstLvl = result.items[0].question.level;
        var allSame = result.items.every(function (it) { return it.question.level === firstLvl; });
        if (allSame) levelToRecord = firstLvl;
      }
      if (levelToRecord && M.isLevelUnlocked(appState.storage.mastery, levelToRecord)) {
        var mRes = M.recordPillarScore(appState.storage.mastery, levelToRecord, "quiz", result.percent);
        appState.storage = root.INGStudio.Storage.updateMastery(appState.storage, mRes.mastery);
        if (unlockSlot && root.INGStudio.LearningUI && root.INGStudio.LearningUI.makeUnlockBannerHtml) {
          unlockSlot.innerHTML = root.INGStudio.LearningUI.makeUnlockBannerHtml(
            mRes.levelJustMastered,
            mRes.newlyUnlockedLevel,
            levelToRecord,
            "Test",
            result.percent
          );
        }
        if (mRes.newlyUnlockedLevel) {
          showToast(mRes.newlyUnlockedLevel + " seviyesi açıldı!");
        }
      }
    }

    if (!isGuest && Auth && Auth.pushCloudProgress) {
      Auth.pushCloudProgress(appState.storage).catch(function () {});
    }

    var hasIssues = result.wrong + result.blank > 0;
    appState.reviewTab = hasIssues ? "wrong" : "all";

    root.INGStudio.Effects.Sound.finish(appState.storage.soundEnabled, result.percent >= 65);
    renderResults();
    switchView("results");

    if (autoTimeout) {
      showToast("Süre doldu, test otomatik sonuçlandırıldı.");
    }
  }

  function buildReviewCardHtml(item, index, options) {
    var q = item.question;
    var status = item.status;
    var isGraduated = options && options.graduatedMap && options.graduatedMap[q.id];
    var statusText = status === "correct" ? "Doğru" : (status === "wrong" ? "Yanlış" : "Boş");
    var userChoiceText = typeof item.userIndex === "number"
      ? LETTERS[item.userIndex] + ") " + q.options[item.userIndex]
      : "Boş bırakıldı";
    var rightChoiceText = LETTERS[q.correctIndex] + ") " + q.options[q.correctIndex];

    var distractorItems = [];
    for (var d = 0; d < q.options.length; d++) {
      if (d === q.correctIndex) continue;
      var note = q.distractors && q.distractors[String(d)];
      if (note) {
        distractorItems.push("<li><strong>" + LETTERS[d] + ") " + escapeHtml(q.options[d]) + ":</strong> " + escapeHtml(note) + "</li>");
      }
    }

    var contextHtml = q.context
      ? '<div class="context-box" style="margin-top:14px;margin-bottom:0;"><div class="context-label">METİN / DİYALOG</div><div class="context-body">' + escapeHtml(q.context) + "</div></div>"
      : "";

    var compareHtml = options && options.hideUserAnswer
      ? '<div class="answer-box is-right" style="margin-top:14px;"><div class="answer-box-lbl">DOĞRU CEVAP</div><div class="answer-box-val">' + escapeHtml(rightChoiceText) + "</div></div>"
      : '<div class="answer-compare">' +
          '<div class="answer-box ' + (status === "wrong" ? "is-user-wrong" : "") + '"><div class="answer-box-lbl">SENİN CEVABIN</div><div class="answer-box-val">' + escapeHtml(userChoiceText) + "</div></div>" +
          '<div class="answer-box is-right"><div class="answer-box-lbl">DOĞRU CEVAP</div><div class="answer-box-val">' + escapeHtml(rightChoiceText) + "</div></div>" +
        "</div>";

    return (
      '<article class="review-item is-' + status + '" data-review-card>' +
        '<button class="review-trigger" type="button" aria-expanded="false">' +
          '<div class="review-trigger-main">' +
            '<div class="review-meta-row">' +
              '<span class="status-pill is-' + status + '">' + statusText + "</span>" +
              '<span class="pill">' + escapeHtml(getUnitLabel(q.unit)) + "</span>" +
              (isGraduated ? '<span class="status-pill is-correct">Hata Günlüğünden Çıkarıldı</span>' : "") +
            "</div>" +
            '<div class="review-stem">' + (index + 1) + ". " + formatPromptHtml(q.prompt) + "</div>" +
          "</div>" +
          '<span class="review-chevron" aria-hidden="true">' + chevronSvg() + "</span>" +
        "</button>" +
        '<div class="review-drawer hidden">' +
          contextHtml +
          compareHtml +
          '<div class="explain-block"><h4>TÜRKÇE AÇIKLAMA</h4><p>' + escapeHtml(q.explanation) + "</p></div>" +
          (distractorItems.length > 0 ? '<div class="distractor-block"><h4>DİĞER ŞIKLAR NEDEN ELENİR?</h4><ul class="distractor-list">' + distractorItems.join("") + "</ul></div>" : "") +
          '<div class="rule-callout">' + ruleIconSvg() + '<div class="rule-callout-text"><strong>Kural İpucu:</strong> ' + escapeHtml(q.rule) + "</div></div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderResults() {
    var res = appState.lastResult;
    if (!res) return;

    var modeLabel = appState.lastResultMode === "exam"
      ? "SINAV SİMÜLASYONU"
      : (appState.lastResultMode === "mistakes" ? "HATA GÜNLÜĞÜ PRATİĞİ" : "KARMA ALIŞTIRMA");

    $("results-mode-kicker").textContent = modeLabel + " · SONUÇ KARTI";
    $("results-percent").textContent = "%" + res.percent;
    $("results-caption").textContent = res.correct + " / " + res.total + " doğru yanıt";
    $("results-grade").textContent = res.grade;
    $("res-correct").textContent = String(res.correct);
    $("res-wrong").textContent = String(res.wrong);
    $("res-blank").textContent = String(res.blank);
    $("res-time").textContent = root.INGStudio.Engine.formatDuration(res.elapsedSeconds);

    var issuesCount = res.wrong + res.blank;
    $("tab-wrong-count").textContent = String(issuesCount);
    $("tab-all-count").textContent = String(res.total);

    if (res.percent >= 80) {
      $("results-headline").textContent = "Güçlü performans";
    } else if (res.percent >= 60) {
      $("results-headline").textContent = "İyi temel, ufak açıklar var";
    } else {
      $("results-headline").textContent = "Kuralları gözden geçirelim";
    }

    if (issuesCount === 0) {
      $("results-summary-note").textContent = "Bu sette hiç yanlışın veya boşun yok. Tüm soruların çözümlerini aşağıdan yine de inceleyebilirsin.";
    } else {
      $("results-summary-note").textContent = issuesCount + " soru Hata Günlüğü'ne eklendi ve aşağıda listelendi. Sorunun üzerine tıklayarak nedenini ve kuralını aç.";
    }

    var retryBtn = $("btn-res-retry-mistakes");
    retryBtn.disabled = appState.storage.mistakeIds.length === 0;
    retryBtn.textContent = "Yanlışları Tekrar Çöz (" + appState.storage.mistakeIds.length + ")";

    renderResultsReviewList();
    syncTopbar();
  }

  function renderResultsReviewList() {
    var res = appState.lastResult;
    if (!res) return;

    var isWrongTab = appState.reviewTab === "wrong";
    $("tab-review-wrong").classList.toggle("is-active", isWrongTab);
    $("tab-review-wrong").setAttribute("aria-selected", isWrongTab ? "true" : "false");
    $("tab-review-all").classList.toggle("is-active", !isWrongTab);
    $("tab-review-all").setAttribute("aria-selected", !isWrongTab ? "true" : "false");

    var graduatedMap = {};
    for (var g = 0; g < appState.graduatedIds.length; g++) {
      graduatedMap[appState.graduatedIds[g]] = true;
    }

    var list = res.items;
    if (appState.reviewTab === "wrong") {
      list = res.items.filter(function (item) {
        return item.status !== "correct";
      });
    }

    if (list.length === 0) {
      $("results-review-list").innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>' +
          "<h3>Yanlış veya boş soru yok</h3>" +
          "<p>Tüm sorulara göz atmak için &ldquo;Tüm Sorular&rdquo; sekmesine geçebilirsin.</p>" +
        "</div>";
      return;
    }

    var html = [];
    for (var i = 0; i < list.length; i++) {
      html.push(buildReviewCardHtml(list[i], i, { graduatedMap: graduatedMap }));
    }
    $("results-review-list").innerHTML = html.join("");
  }

  function renderMistakesView() {
    var data = root.INGStudioData;
    var mistakeMap = {};
    for (var i = 0; i < appState.storage.mistakeIds.length; i++) {
      mistakeMap[appState.storage.mistakeIds[i]] = true;
    }

    var allMistakes = data.questions.filter(function (q) {
      return Boolean(mistakeMap[q.id]);
    });

    // Unit filter chips
    var chips = [
      '<button class="unit-chip' + (appState.mistakesUnitFilter === "all" ? " is-active" : "") + '" type="button" data-munit="all">Tümü <span class="unit-chip-count">' + allMistakes.length + "</span></button>"
    ];
    for (var u = 0; u < data.units.length; u++) {
      var unit = data.units[u];
      var cnt = allMistakes.filter(function (q) { return q.unit === unit.id; }).length;
      chips.push(
        '<button class="unit-chip' + (appState.mistakesUnitFilter === unit.id ? " is-active" : "") + '" type="button" data-munit="' + escapeHtml(unit.id) + '">' +
        escapeHtml(unit.short) + ' <span class="unit-chip-count">' + cnt + "</span></button>"
      );
    }
    $("mistakes-unit-chips").innerHTML = chips.join("");

    var filtered = allMistakes.filter(function (q) {
      return appState.mistakesUnitFilter === "all" || q.unit === appState.mistakesUnitFilter;
    });

    $("btn-mistakes-start-all").disabled = allMistakes.length === 0;

    if (filtered.length === 0) {
      $("mistakes-list").innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></div>' +
          "<h3>Hata Günlüğü tertemiz</h3>" +
          "<p>Testlerde yanlış veya boş bıraktığın sorular burada açıklamalarıyla birlikte birikir.</p>" +
        "</div>";
      syncTopbar();
      return;
    }

    var cards = [];
    for (var k = 0; k < filtered.length; k++) {
      cards.push(buildReviewCardHtml({ question: filtered[k], userIndex: null, status: "wrong" }, k, { hideUserAnswer: true }));
    }
    $("mistakes-list").innerHTML = cards.join("");
    syncTopbar();
  }

  function handleAccordionClick(e) {
    var trigger = e.target.closest(".review-trigger");
    if (!trigger) return;
    var card = trigger.closest("[data-review-card]");
    var drawer = card.querySelector(".review-drawer");
    var isOpen = card.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    drawer.classList.toggle("hidden", !isOpen);
    root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
  }

  function copyTextToClipboard(text, successMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMessage || "Panoya kopyalandı.");
      }).catch(function () {
        fallbackCopy(text, successMessage);
      });
    } else {
      fallbackCopy(text, successMessage);
    }
  }

  function copyScoreSummary() {
    if (!appState.lastResult) return;
    var text = root.INGStudio.Engine.formatShareText(appState.lastResult, root.INGStudioData.meta);
    copyTextToClipboard(text, "Skor kartı panoya kopyalandı.");
  }

  function fallbackCopy(text, successMessage) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMessage || "Panoya kopyalandı.");
    } catch (e) {
      showToast("Pano erişimi engellendi.");
    }
    document.body.removeChild(ta);
  }

  function setBackupStatus(message, kind) {
    var el = $("backup-status-msg");
    if (!el) return;
    if (!message) {
      el.classList.add("hidden");
      el.classList.remove("is-error", "is-ok");
      el.textContent = "";
      return;
    }
    el.textContent = message;
    el.classList.remove("hidden", "is-error", "is-ok");
    if (kind === "error") el.classList.add("is-error");
    else if (kind === "ok") el.classList.add("is-ok");
  }

  function refreshBackupModalExport() {
    var questions = root.INGStudioData.questions || [];
    var code = root.INGStudio.Storage.exportProgress(appState.storage, questions);
    $("backup-code-output").value = code;
    $("backup-summary-pill").textContent =
      appState.storage.seenIds.length + " çözüldü · " + appState.storage.mistakeIds.length + " hata";
  }

  function openBackupModal() {
    refreshBackupModalExport();
    $("backup-code-input").value = "";
    setBackupStatus("", "");
    $("backup-modal").classList.remove("hidden");
    $("backup-code-output").focus();
  }

  function closeBackupModal() {
    $("backup-modal").classList.add("hidden");
  }

  function applyImportedProgress(rawInput) {
    var questions = root.INGStudioData.questions || [];
    var res = root.INGStudio.Storage.importProgress(rawInput, appState.storage, questions);
    if (!res.ok) {
      return res;
    }
    appState.storage = res.state;
    if (appState.view === "mistakes") {
      renderMistakesView();
    } else if (appState.view === "units") {
      renderUnitsView();
    } else {
      renderLobby();
    }
    refreshBackupModalExport();
    return res;
  }

  function handleImportBackup() {
    var raw = $("backup-code-input").value || "";
    var res = applyImportedProgress(raw);
    if (!res.ok) {
      setBackupStatus(res.error || "Geçersiz ilerleme kodu.", "error");
      return;
    }
    setBackupStatus(
      "Yüklendi: " + res.seenCount + " çözülmüş soru, " + res.mistakeCount + " Hata Günlüğü kaydı.",
      "ok"
    );
    showToast("İlerleme bu cihaza aktarıldı.");
  }

  function checkHashImport() {
    var hash = root.location && root.location.hash ? root.location.hash : "";
    if (!hash || hash.indexOf("#save=") === -1) return;

    var parsed = root.INGStudio.Storage.parseProgressCode(hash, root.INGStudioData.questions || []);
    if (root.history && root.history.replaceState) {
      try {
        root.history.replaceState(null, "", root.location.pathname + root.location.search);
      } catch (e) {}
    }

    if (!parsed.ok) {
      showToast("Aktarım linkindeki ilerleme kodu geçersiz.");
      return;
    }

    openModal({
      title: "Aktarılan ilerleme yüklensin mi?",
      message: "Bu linkte " + parsed.seenCount + " çözülmüş soru ve " + parsed.mistakeCount + " Hata Günlüğü kaydı var. Bu cihazdaki mevcut ilerlemenin üzerine yazılsın mı?",
      confirmText: "İlerlemeyi Yükle",
      onConfirm: function () {
        var res = applyImportedProgress(hash);
        if (res.ok) {
          showToast("İlerleme yüklendi (" + res.seenCount + " çözüldü, " + res.mistakeCount + " hata).");
        }
      }
    });
  }

  function bindEvents() {
    $("btn-brand-home").addEventListener("click", function () {
      if (appState.view === "quiz" && appState.quiz) {
        openModal({
          title: "Testten çıkılsın mı?",
          message: "Aktif test tamamlanmadı. Sayfayı yenilesen bile testin korunur; ancak şimdi çıkarsan yarım kalan bu test silinir.",
          confirmText: "Testten Çık",
          danger: true,
          onConfirm: function () {
            stopTimer();
            appState.quiz = null;
            root.INGStudio.Storage.clearDraft();
            renderLobby();
            switchView("lobby");
          }
        });
        return;
      }
      renderLobby();
      switchView("lobby");
    });

    $("btn-nav-lobby").addEventListener("click", function () {
      $("btn-brand-home").click();
    });

    $("btn-nav-mistakes").addEventListener("click", function () {
      if (appState.view === "quiz" && appState.quiz) {
        openModal({
          title: "Testten çıkılsın mı?",
          message: "Hata Günlüğü'ne geçersen aktif test taslağı iptal edilecek.",
          confirmText: "Çık ve Aç",
          danger: true,
          onConfirm: function () {
            stopTimer();
            appState.quiz = null;
            root.INGStudio.Storage.clearDraft();
            renderMistakesView();
            switchView("mistakes");
          }
        });
        return;
      }
      renderMistakesView();
      switchView("mistakes");
    });

    $("btn-sound-toggle").addEventListener("click", function () {
      appState.storage.soundEnabled = !appState.storage.soundEnabled;
      root.INGStudio.Storage.save(appState.storage);
      syncTopbar();
      root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
      showToast(appState.storage.soundEnabled ? "Ses efektleri açıldı." : "Ses efektleri kapatıldı.");
    });

    $("course-tabs-bar").addEventListener("click", function (e) {
      var tabBtn = e.target.closest("[data-hub-tab]");
      if (!tabBtn) return;
      var targetView = tabBtn.getAttribute("data-hub-tab");
      root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
      if (targetView === "lobby") {
        renderLobby();
        switchView("lobby");
      } else if (targetView === "matching") {
        if (root.INGStudio.LearningUI) root.INGStudio.LearningUI.startMatching();
      } else if (targetView === "translation") {
        if (root.INGStudio.LearningUI) root.INGStudio.LearningUI.startTranslation();
      } else if (targetView === "units") {
        renderUnitsView();
        switchView("units");
      } else if (targetView === "mistakes") {
        renderMistakesView();
        switchView("mistakes");
      } else if (targetView === "rules") {
        renderRulesView();
        switchView("rules");
      } else if (targetView === "translator") {
        if (root.INGStudio.ContextEngine && root.INGStudio.ContextEngine.render) {
          root.INGStudio.ContextEngine.render();
        }
        switchView("translator");
      } else if (targetView === "speaking") {
        if (root.INGStudio.SpeakingUI && root.INGStudio.SpeakingUI.startSpeaking) {
          root.INGStudio.SpeakingUI.startSpeaking();
        }
      }
    });

    // Hero controls
    function scrollToWorkspace() {
      var target = $("course-tabs-bar") || $("app-root");
      if (target && target.scrollIntoView) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    var heroResume = $("btn-hero-resume");
    if (heroResume) {
      heroResume.addEventListener("click", resumeSavedDraft);
    }
    var heroStart = $("btn-hero-start");
    if (heroStart) {
      heroStart.addEventListener("click", function () {
        $("btn-start-quiz").click();
      });
    }
    var heroTranslator = $("btn-hero-translator");
    if (heroTranslator) {
      heroTranslator.addEventListener("click", function () {
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        if (root.INGStudio.ContextEngine && root.INGStudio.ContextEngine.openWithQuery) {
          root.INGStudio.ContextEngine.openWithQuery("");
        } else {
          switchView("translator");
        }
      });
    }
    var heroExplore = $("btn-hero-explore");
    if (heroExplore) {
      heroExplore.addEventListener("click", function () {
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        scrollToWorkspace();
      });
    }
    var heroCue = $("btn-hero-scroll-cue");
    if (heroCue) {
      heroCue.addEventListener("click", function () {
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        scrollToWorkspace();
      });
    }
    var heroMistakes = $("btn-hero-mistakes");
    if (heroMistakes) {
      heroMistakes.addEventListener("click", function () {
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        renderMistakesView();
        switchView("mistakes");
      });
    }

    // Lobby controls
    var lobbyLevelChips = $("lobby-level-chips");
    if (lobbyLevelChips) {
      lobbyLevelChips.addEventListener("click", function (e) {
        var chip = e.target.closest("[data-level]");
        if (!chip) return;
        var nextLvl = chip.getAttribute("data-level") || "A1";
        var M = root.INGStudio && root.INGStudio.Mastery;
        if (nextLvl !== "all" && M && !M.isLevelUnlocked(appState.storage.mastery, nextLvl)) {
          if (root.INGStudio.LearningUI && root.INGStudio.LearningUI.openPlacementPrompt) {
            root.INGStudio.LearningUI.openPlacementPrompt(nextLvl);
          }
          return;
        }
        appState.levelFilter = nextLvl;
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        renderLobby();
      });
    }

    document.querySelector(".mode-switch").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-mode]");
      if (!btn) return;
      appState.mode = btn.getAttribute("data-mode");
      root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
      renderLobby();
    });

    function handleUnitCardAction(e) {
      var actionBtn = e.target.closest("[data-unit-action]");
      if (!actionBtn) return;
      var action = actionBtn.getAttribute("data-unit-action");
      var unitId = actionBtn.getAttribute("data-unit-id");
      if (!unitId) return;

      if (action === "start-unit") {
        startQuiz(appState.mode, unitId);
      } else if (action === "reset-unit") {
        var unitIds = root.INGStudioData.questions
          .filter(function (q) { return q.unit === unitId; })
          .map(function (q) { return q.id; });
        openModal({
          title: getUnitLabel(unitId) + " sıfırlansın mı?",
          message: "Bu ünitedeki çözülmüş sorular sıfırlanıp yeniden test başlatılacak.",
          confirmText: "Sıfırla ve Başlat",
          onConfirm: function () {
            appState.storage = root.INGStudio.Storage.resetUnitPool(appState.storage, unitIds);
            startQuiz(appState.mode, unitId);
          }
        });
      } else if (action === "rules-unit") {
        appState.rulesUnitFilter = unitId;
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        renderRulesView();
        switchView("rules");
      }
    }

    $("lobby-unit-cards").addEventListener("click", handleUnitCardAction);
    $("units-full-grid").addEventListener("click", handleUnitCardAction);

    $("btn-goto-units").addEventListener("click", function () {
      root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
      renderUnitsView();
      switchView("units");
    });

    $("units-status-chips").addEventListener("click", function (e) {
      var chip = e.target.closest("[data-ustatus]");
      if (!chip) return;
      appState.unitsStatusFilter = chip.getAttribute("data-ustatus");
      root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
      renderUnitsView();
    });

    $("rules-unit-chips").addEventListener("click", function (e) {
      var chip = e.target.closest("[data-runit]");
      if (!chip) return;
      appState.rulesUnitFilter = chip.getAttribute("data-runit");
      root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
      renderRulesView();
    });

    $("rules-search").addEventListener("input", function (e) {
      appState.rulesQuery = e.target.value || "";
      renderRulesView();
    });

    $("btn-start-quiz").addEventListener("click", function () {
      if ($("btn-start-quiz").dataset.poolExhausted === "1") {
        openModal({
          title: "Soru havuzu sıfırlansın mı?",
          message: "Tüm soruları zaten çözdün. Çözülenler listesi temizlenip yeni bir test başlatılsın mı?",
          confirmText: "Sıfırla ve Başlat",
          onConfirm: function () {
            appState.storage = root.INGStudio.Storage.resetPool(appState.storage);
            startQuiz(appState.mode, "all");
          }
        });
        return;
      }
      startQuiz(appState.mode, "all");
    });

    $("btn-start-mistakes").addEventListener("click", function () {
      startQuiz("mistakes");
    });

    $("btn-resume-draft").addEventListener("click", resumeSavedDraft);

    $("btn-discard-draft").addEventListener("click", function () {
      var info = getValidDraft();
      if (info && info.answeredCount > 0) {
        openModal({
          title: "Yarım kalan test silinsin mi?",
          message: info.answeredCount + " soruya verdiğin geçici yanıtlar kaldırılacak. Çözülmüş soru geçmişin korunur.",
          confirmText: "Taslağı Sil",
          danger: true,
          onConfirm: function () {
            root.INGStudio.Storage.clearDraft();
            renderLobby();
            showToast("Yarım kalan test silindi.");
          }
        });
        return;
      }
      root.INGStudio.Storage.clearDraft();
      renderLobby();
      showToast("Yarım kalan test silindi.");
    });

    $("btn-open-backup").addEventListener("click", openBackupModal);
    $("btn-backup-close").addEventListener("click", closeBackupModal);
    $("backup-modal").addEventListener("click", function (e) {
      if (e.target === $("backup-modal")) closeBackupModal();
    });
    $("btn-copy-backup-code").addEventListener("click", function () {
      copyTextToClipboard($("backup-code-output").value, "İlerleme kodu kopyalandı.");
    });
    $("btn-copy-backup-link").addEventListener("click", function () {
      var code = $("backup-code-output").value;
      var isHttp = root.location && (root.location.protocol === "http:" || root.location.protocol === "https:");
      if (isHttp) {
        var url = root.location.origin + root.location.pathname + "#save=" + code;
        copyTextToClipboard(url, "Aktarım linki kopyalandı.");
      } else {
        copyTextToClipboard(code, "Aktarım linki yayınlanınca aktif olur; şimdilik kod kopyalandı.");
      }
    });
    $("btn-import-backup").addEventListener("click", handleImportBackup);
    $("backup-code-input").addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleImportBackup();
      }
    });

    $("btn-reset-progress").addEventListener("click", function () {
      openModal({
        title: "Tüm ilerleme sıfırlansın mı?",
        message: "Çözülen soru geçmişin, Hata Günlüğü ve ortalama skorun bu cihazdan silinecek.",
        confirmText: "Evet, Sıfırla",
        danger: true,
        onConfirm: function () {
          appState.storage = root.INGStudio.Storage.resetAll(true);
          renderLobby();
          showToast("Cihaz ilerlemesi sıfırlandı.");
        }
      });
    });

    // Quiz Arena controls
    $("quiz-nav-strip").addEventListener("click", function (e) {
      var dot = e.target.closest("[data-q-index]");
      if (!dot || !appState.quiz) return;
      appState.quiz.index = Number(dot.getAttribute("data-q-index"));
      persistQuizDraft();
      root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
      renderQuiz();
    });

    $("question-options").addEventListener("click", function (e) {
      var opt = e.target.closest("[data-opt-index]");
      if (!opt) return;
      selectOption(Number(opt.getAttribute("data-opt-index")));
    });

    $("btn-flag-question").addEventListener("click", function () {
      if (!appState.quiz) return;
      var q = appState.quiz.questions[appState.quiz.index];
      appState.quiz.flagged[q.id] = !appState.quiz.flagged[q.id];
      persistQuizDraft();
      root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
      renderQuiz();
    });

    $("btn-prev-q").addEventListener("click", function () {
      if (!appState.quiz || appState.quiz.index === 0) return;
      appState.quiz.index--;
      persistQuizDraft();
      renderQuiz();
    });

    $("btn-clear-q").addEventListener("click", function () {
      if (!appState.quiz) return;
      var q = appState.quiz.questions[appState.quiz.index];
      delete appState.quiz.answers[q.id];
      persistQuizDraft();
      renderQuiz();
    });

    $("btn-next-q").addEventListener("click", function () {
      if (!appState.quiz) return;
      if (appState.quiz.index < appState.quiz.questions.length - 1) {
        appState.quiz.index++;
        persistQuizDraft();
        renderQuiz();
      } else {
        var unanswered = appState.quiz.questions.filter(function (q) {
          return typeof appState.quiz.answers[q.id] !== "number";
        }).length;
        if (unanswered > 0) {
          openModal({
            title: "Test sonuçlandırılsın mı?",
              message: unanswered + " soru henüz boş. Boş sorular yanlışlarla birlikte Hata Günlüğü'ne eklenecek.",
            confirmText: "Sonuçlandır",
            onConfirm: function () {
              finishQuiz(false);
            }
          });
        } else {
          finishQuiz(false);
        }
      }
    });

    $("btn-quit-quiz").addEventListener("click", function () {
      $("btn-brand-home").click();
    });

    // Results controls
    $("btn-copy-score").addEventListener("click", copyScoreSummary);
    $("btn-res-new-test").addEventListener("click", function () {
      var targetUnit = appState.lastUnitFilter || "all";
      var stats = root.INGStudio.Engine.getPoolStats(
        root.INGStudioData.questions,
        appState.storage.seenIds,
        appState.storage.mistakeIds,
        targetUnit
      );
      if (stats.remaining === 0) {
        renderLobby();
        switchView("lobby");
        showToast("Bu havuzdaki tüm sorular çözüldü; sıfırlayıp yeniden başlayabilirsin.");
        return;
      }
      startQuiz(appState.mode === "exam" ? "exam" : "practice", targetUnit);
    });

    $("btn-res-retry-mistakes").addEventListener("click", function () {
      startQuiz("mistakes");
    });

    $("btn-res-lobby").addEventListener("click", function () {
      renderLobby();
      switchView("lobby");
    });

    document.querySelector(".tab-group").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-review-tab]");
      if (!btn) return;
      appState.reviewTab = btn.getAttribute("data-review-tab");
      renderResultsReviewList();
    });

    $("results-review-list").addEventListener("click", handleAccordionClick);

    // Mistakes view controls
    $("mistakes-unit-chips").addEventListener("click", function (e) {
      var chip = e.target.closest("[data-munit]");
      if (!chip) return;
      appState.mistakesUnitFilter = chip.getAttribute("data-munit");
      renderMistakesView();
    });

    $("btn-mistakes-start-all").addEventListener("click", function () {
      startQuiz("mistakes");
    });

    $("btn-mistakes-back").addEventListener("click", function () {
      renderLobby();
      switchView("lobby");
    });

    $("mistakes-list").addEventListener("click", handleAccordionClick);

    // Modal controls
    $("modal-cancel").addEventListener("click", closeModal);
    $("modal-confirm").addEventListener("click", function () {
      var fn = appState.modalConfirmFn;
      closeModal();
      if (typeof fn === "function") fn();
    });
    $("app-modal").addEventListener("click", function (e) {
      if (e.target === $("app-modal")) closeModal();
    });

    root.addEventListener("beforeunload", persistQuizDraft);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        persistQuizDraft();
      }
    });

    // Keyboard shortcuts
    document.addEventListener("keydown", function (e) {
      if (!$("app-modal").classList.contains("hidden")) {
        if (e.key === "Escape") closeModal();
        return;
      }
      if (!$("backup-modal").classList.contains("hidden")) {
        if (e.key === "Escape") closeBackupModal();
        return;
      }
      if (appState.view === "auth") {
        if (e.key === "Escape") {
          renderLobby();
          switchView("lobby");
        }
        return;
      }
      if (appState.view !== "quiz" || !appState.quiz) return;
      var key = e.key.toLowerCase();
      if (key === "1" || key === "a") selectOption(0);
      else if (key === "2" || key === "b") selectOption(1);
      else if (key === "3" || key === "c") selectOption(2);
      else if (key === "4" || key === "d") selectOption(3);
      else if (key === "5" || key === "e") selectOption(4);
      else if (e.key === "ArrowLeft") $("btn-prev-q").click();
      else if (e.key === "ArrowRight") {
        if (appState.quiz.index < appState.quiz.questions.length - 1) $("btn-next-q").click();
      } else if (key === "f") $("btn-flag-question").click();
      else if (e.key === "Enter" && !e.target.closest("button")) $("btn-next-q").click();
    });
  }

  function bindAuthEvents() {
    var navAdminBtn = $("btn-nav-admin");
    if (navAdminBtn) {
      navAdminBtn.addEventListener("click", function () {
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        if (root.INGStudio.Admin && root.INGStudio.Admin.open) {
          root.INGStudio.Admin.open();
        }
      });
    }

    var menuAdminBtn = $("btn-account-admin");
    if (menuAdminBtn) {
      menuAdminBtn.addEventListener("click", function () {
        var menu = $("account-menu");
        if (menu) menu.hidden = true;
        if (root.INGStudio.Admin && root.INGStudio.Admin.open) {
          root.INGStudio.Admin.open();
        }
      });
    }

    var navTransBtn = $("btn-nav-translator");
    if (navTransBtn) {
      navTransBtn.addEventListener("click", function () {
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        if (root.INGStudio.ContextEngine && root.INGStudio.ContextEngine.openWithQuery) {
          root.INGStudio.ContextEngine.openWithQuery("");
        } else {
          switchView("translator");
        }
      });
    }

    var navAuthBtn = $("btn-nav-auth");
    if (navAuthBtn) {
      navAuthBtn.addEventListener("click", function () {
        root.INGStudio.Effects.Sound.click(appState.storage.soundEnabled);
        openAuthView({ gateReason: null, tab: "signin" });
      });
    }

    var resultsAuthBtn = $("btn-results-open-auth");
    if (resultsAuthBtn) {
      resultsAuthBtn.addEventListener("click", function () {
        openAuthView({ gateReason: "free-limit", tab: "signup" });
      });
    }

    var accountChipBtn = $("btn-account-chip");
    if (accountChipBtn) {
      accountChipBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var menu = $("account-menu");
        if (!menu) return;
        var nextHidden = !menu.hidden;
        menu.hidden = nextHidden;
        accountChipBtn.setAttribute("aria-expanded", nextHidden ? "false" : "true");
      });
    }

    document.addEventListener("click", function (e) {
      var menu = $("account-menu");
      if (menu && !menu.hidden && !e.target.closest("#account-chip-wrap")) {
        menu.hidden = true;
        var chip = $("btn-account-chip");
        if (chip) chip.setAttribute("aria-expanded", "false");
      }
    });

    var syncBtn = $("btn-account-sync");
    if (syncBtn) {
      syncBtn.addEventListener("click", async function () {
        var Auth = root.INGStudio.Auth;
        $("account-menu").hidden = true;
        if (!Auth || !Auth.isConfigured()) {
          showToast("Yerel önizleme modundasın — Supabase bağlandığında bulut eşitleme aktif olur.");
          return;
        }
        try {
          var cloud = await Auth.pullCloudProgress();
          if (cloud) {
            appState.storage = root.INGStudio.Storage.save(Auth.mergeProgress(appState.storage, cloud));
          }
          await Auth.pushCloudProgress(appState.storage);
          renderLobby();
          showToast("İlerleme bulutla eşitlendi.");
        } catch (err) {
          showToast("Bulut eşitleme başarısız oldu.");
        }
      });
    }

    var logoutBtn = $("btn-account-logout");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async function () {
        $("account-menu").hidden = true;
        if (root.INGStudio.Auth) {
          await root.INGStudio.Auth.signOut();
        }
        syncAccountUi();
        renderLobby();
        showToast("Çıkış yapıldı.");
      });
    }

    var authTabBtns = document.querySelectorAll("[data-auth-tab]");
    for (var at = 0; at < authTabBtns.length; at++) {
      authTabBtns[at].addEventListener("click", function (e) {
        appState.authTab = e.currentTarget.getAttribute("data-auth-tab") || "signup";
        syncAuthFormUi();
      });
    }

    var authBackBtn = $("auth-back-lobby");
    if (authBackBtn) {
      authBackBtn.addEventListener("click", function () {
        renderLobby();
        switchView("lobby");
      });
    }

    var authForm = $("auth-form");
    if (authForm) {
      authForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        var Auth = root.INGStudio.Auth;
        var name = ($("auth-name").value || "").trim();
        var email = ($("auth-email").value || "").trim();
        var password = $("auth-password").value || "";

        if (!email || password.length < 6) {
          showAuthAlert("Lütfen geçerli bir e-posta ve en az 6 karakterli şifre gir.", "error");
          return;
        }

        if (!Auth || !Auth.isConfigured()) {
          showAuthAlert("Supabase henüz bağlı değil. Hemen denemek için aşağıdaki 'Yerel Önizleme ile Devam Et' düğmesini kullanabilirsin.", "info");
          return;
        }

        var submitBtn = $("auth-submit-btn");
        submitBtn.disabled = true;
        try {
          var res = appState.authTab === "signup"
            ? await Auth.signUp(email, password, name || email.split("@")[0])
            : await Auth.signIn(email, password);
          if (res.error) {
            showAuthAlert(res.error, "error");
          } else if (res.needsEmailConfirm) {
            showAuthAlert("Kayıt oluşturuldu! E-posta kutundaki doğrulama linkine tıkladıktan sonra giriş yapabilirsin.", "success");
          } else if (res.user) {
            await handlePostAuthSuccess(res.user);
          }
        } finally {
          submitBtn.disabled = false;
        }
      });
    }

    var authGoogleBtn = $("auth-google-btn");
    if (authGoogleBtn) {
      authGoogleBtn.addEventListener("click", async function () {
        var Auth = root.INGStudio.Auth;
        if (!Auth) return;
        var res = await Auth.signInWithGoogle();
        if (res && res.error) {
          showAuthAlert(res.error, "info");
        }
      });
    }

    var authPreviewBtn = $("auth-preview-btn");
    if (authPreviewBtn) {
      authPreviewBtn.addEventListener("click", async function () {
        var Auth = root.INGStudio.Auth;
        if (!Auth) return;
        var name = ($("auth-name").value || "").trim() || "Misafir Öğrenci";
        var email = ($("auth-email").value || "").trim() || "onizleme@englistudy.local";
        var user = Auth.signInPreviewLocal(name, email);
        await handlePostAuthSuccess(user);
      });
    }
  }

  function initHeroVideo(customId, customStart) {
    var frame = $("hero-yt-frame");
    if (!frame) return;
    var reduced = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    // Only load YouTube embed when served over http(s) so file:// stays quiet & offline-clean
    var proto = root.location && root.location.protocol;
    if (proto !== "http:" && proto !== "https:") return;

    // Verified embeddable B&W noir rainy London ambience (Watched Walker, start=45s)
    var ytId = (typeof customId === "string" && /^[A-Za-z0-9_-]{11}$/.test(customId.trim()))
      ? customId.trim()
      : "Ueqm3PQKYPk";
    var startSec = (typeof customStart === "number" && isFinite(customStart) && customStart >= 0)
      ? Math.floor(customStart)
      : 45;
    var key = ytId + ":" + startSec;
    if (appState.currentHeroVideoKey === key && frame.src) return;
    appState.currentHeroVideoKey = key;

    var src = "https://www.youtube-nocookie.com/embed/" + ytId +
      "?autoplay=1&mute=1&loop=1&playlist=" + ytId +
      "&start=" + startSec + "&controls=0&rel=0&modestbranding=1&iv_load_policy=3&playsinline=1&disablekb=1";
    frame.src = src;
  }

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.AppBridge = {
    getState: function () { return appState.storage; },
    saveState: function (next) { appState.storage = root.INGStudio.Storage.save(next); },
    getSelectedLevel: function () { return appState.levelFilter; },
    checkGuestGate: function (onAfterAuth) {
      var Auth = root.INGStudio && root.INGStudio.Auth;
      var isAuthed = Boolean(Auth && Auth.isAuthenticated && Auth.isAuthenticated());
      var freeLimit = (root.EngliStudyConfig && typeof root.EngliStudyConfig.guestFreeTests === "number")
        ? root.EngliStudyConfig.guestFreeTests
        : 1;
      if (!isAuthed && (appState.storage.guestTestsCompleted || 0) >= freeLimit) {
        appState.pendingActionAfterAuth = onAfterAuth || null;
        openAuthView({ gateReason: "free-limit", tab: "signup" });
        showToast("İlk ücretsiz çalışmanı tamamladın. Devam etmek için kayıt ol veya giriş yap.");
        return false;
      }
      return true;
    },
    markGuestActivityDone: function () {
      var Auth = root.INGStudio && root.INGStudio.Auth;
      var isAuthed = Boolean(Auth && Auth.isAuthenticated && Auth.isAuthenticated());
      if (!isAuthed) {
        appState.storage = root.INGStudio.Storage.incrementGuestCount(appState.storage);
      }
    },
    syncCloud: function () {
      var Auth = root.INGStudio && root.INGStudio.Auth;
      if (Auth && Auth.isAuthenticated && Auth.isAuthenticated() && Auth.pushCloudProgress) {
        Auth.pushCloudProgress(appState.storage).catch(function () {});
      }
    },
    switchView: switchView,
    renderLobby: renderLobby,
    showToast: showToast,
    openModal: openModal,
    applyHeroVideo: function (vid, startSec) {
      initHeroVideo(vid, startSec);
    },
    refreshAfterContentChange: function () {
      syncTopbar();
      if (appState.view === "lobby") renderLobby();
      else if (appState.view === "units") renderUnitsView();
      else if (appState.view === "rules") renderRulesView();
    },
    openAdmin: function () {
      if (root.INGStudio.Admin && root.INGStudio.Admin.open) {
        root.INGStudio.Admin.open();
      }
    },
    openTranslator: function (query) {
      if (root.INGStudio.ContextEngine && root.INGStudio.ContextEngine.openWithQuery) {
        root.INGStudio.ContextEngine.openWithQuery(query || "");
      } else {
        switchView("translator");
      }
    },
    startLevelQuiz: function (lvl) {
      appState.levelFilter = lvl;
      startQuiz(appState.mode, "all");
    }
  };

  function init() {
    appState.storage = root.INGStudio.Storage.load();
    root.INGStudio.Effects.bindTilt($("lobby-mastery-card"));
    root.INGStudio.Effects.bindTilt($("results-score-card"));
    bindEvents();
    bindAuthEvents();
    if (root.INGStudio.LearningUI && root.INGStudio.LearningUI.bindEvents) {
      root.INGStudio.LearningUI.bindEvents();
    }
    if (root.INGStudio.Scratchpad && root.INGStudio.Scratchpad.init) {
      root.INGStudio.Scratchpad.init();
    }
    if (root.INGStudio.SelectionTranslator && root.INGStudio.SelectionTranslator.init) {
      root.INGStudio.SelectionTranslator.init();
    }
    if (root.INGStudio.ContextEngine && root.INGStudio.ContextEngine.init) {
      root.INGStudio.ContextEngine.init();
    }
    if (root.INGStudio.SpeakingUI && root.INGStudio.SpeakingUI.bindEvents) {
      root.INGStudio.SpeakingUI.bindEvents();
    }
    if (root.INGStudio.QuickDock && root.INGStudio.QuickDock.init) {
      root.INGStudio.QuickDock.init();
    }
    initHeroVideo();
    if (root.INGStudio.Admin) {
      if (root.INGStudio.Admin.snapshotStatics) root.INGStudio.Admin.snapshotStatics();
      if (root.INGStudio.Admin.bindAnnouncementClose) root.INGStudio.Admin.bindAnnouncementClose();
    }
    if (root.INGStudio.Auth && root.INGStudio.Auth.init) {
      root.INGStudio.Auth.init(function () {
        syncAccountUi();
      });
    }
    if (root.INGStudio.Auth && root.INGStudio.Auth.fetchPublicSiteBundle && root.INGStudio.Admin && root.INGStudio.Admin.applySiteBundle) {
      root.INGStudio.Auth.fetchPublicSiteBundle().then(function (bundle) {
        root.INGStudio.Admin.applySiteBundle(bundle);
      }).catch(function () {});
    }
    renderLobby();
    switchView("lobby");
    checkHashImport();
  }

  document.addEventListener("DOMContentLoaded", init);
})(typeof window !== "undefined" ? window : globalThis);
