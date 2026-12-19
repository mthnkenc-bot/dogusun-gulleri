(function (root) {
  "use strict";

  var LEVELS = ["A1", "A2", "B1", "B2"];
  var DEFAULT_SETTINGS = {
    id: 1,
    guest_free_tests: 1,
    pass_threshold: 82,
    hero_video_id: "Ueqm3PQKYPk",
    hero_video_start: 45,
    announcement_text: "",
    announcement_active: false,
    disabled_static_ids: []
  };

  var staticSnapshot = {
    captured: false,
    questions: [],
    matching: { A1: [], A2: [], B1: [], B2: [] },
    translation: { A1: [], A2: [], B1: [], B2: [] }
  };

  var adminState = {
    tab: "overview",
    contentKind: "quiz",
    contentLevelFilter: "all",
    contentSourceFilter: "all",
    contentQuery: "",
    userQuery: "",
    editingItemId: null,
    settings: cloneObj(DEFAULT_SETTINGS),
    customItems: [],
    users: [],
    adminsList: [],
    loadingUsers: false,
    loadingBundle: false,
    announcementDismissedText: "",
    lastStatusMsg: "",
    lastStatusKind: "ok"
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

  function cloneObj(val) {
    try {
      return JSON.parse(JSON.stringify(val));
    } catch (e) {
      return val;
    }
  }

  function bridge() {
    return root.INGStudio && root.INGStudio.AppBridge;
  }

  function authMod() {
    return root.INGStudio && root.INGStudio.Auth;
  }

  function masteryMod() {
    return root.INGStudio && root.INGStudio.Mastery;
  }

  function toast(msg) {
    var b = bridge();
    if (b && b.showToast) b.showToast(msg);
  }

  function ensureAdminAccess() {
    var Auth = authMod();
    if (!Auth || !Auth.isAdmin || !Auth.isAdmin()) {
      toast("Bu alan yalnızca yetkili yöneticiler içindir.");
      return false;
    }
    return true;
  }

  // Deep-snapshot built-in static pools once so live overlays can rebuild in O(N)
  function snapshotStatics() {
    if (staticSnapshot.captured) return;
    var data = root.INGStudioData;
    var learn = root.EngliStudyLearning || {};
    staticSnapshot.questions = data && Array.isArray(data.questions) ? cloneObj(data.questions) : [];
    staticSnapshot.matching = { A1: [], A2: [], B1: [], B2: [] };
    staticSnapshot.translation = { A1: [], A2: [], B1: [], B2: [] };

    LEVELS.forEach(function (lvl) {
      staticSnapshot.matching[lvl] = learn.matching && Array.isArray(learn.matching[lvl])
        ? cloneObj(learn.matching[lvl]) : [];
      staticSnapshot.translation[lvl] = learn.translation && Array.isArray(learn.translation[lvl])
        ? cloneObj(learn.translation[lvl]) : [];
    });
    staticSnapshot.captured = true;
  }

  function normalizeSettings(raw) {
    var src = raw && typeof raw === "object" ? raw : {};
    var disabled = Array.isArray(src.disabled_static_ids)
      ? src.disabled_static_ids.filter(function (id) { return typeof id === "string" && id; })
      : [];
    var freeTests = parseInt(src.guest_free_tests, 10);
    if (isNaN(freeTests) || freeTests < 0) freeTests = 1;
    if (freeTests > 50) freeTests = 50;

    var threshold = parseInt(src.pass_threshold, 10);
    if (isNaN(threshold) || threshold < 50) threshold = 82;
    if (threshold > 100) threshold = 100;

    var vStart = parseInt(src.hero_video_start, 10);
    if (isNaN(vStart) || vStart < 0) vStart = 45;

    var vId = typeof src.hero_video_id === "string" && src.hero_video_id.trim()
      ? src.hero_video_id.trim()
      : "Ueqm3PQKYPk";

    return {
      id: 1,
      guest_free_tests: freeTests,
      pass_threshold: threshold,
      hero_video_id: vId,
      hero_video_start: vStart,
      announcement_text: typeof src.announcement_text === "string" ? src.announcement_text : "",
      announcement_active: Boolean(src.announcement_active),
      disabled_static_ids: disabled
    };
  }

  function renderAnnouncementBar() {
    var bar = $("site-announcement-bar");
    var txtEl = $("site-announcement-text");
    if (!bar || !txtEl) return;
    var text = (adminState.settings.announcement_text || "").trim();
    var show = Boolean(adminState.settings.announcement_active && text && adminState.announcementDismissedText !== text);
    txtEl.textContent = text;
    bar.classList.toggle("hidden", !show);
  }

  // Build disabled set and merge custom items over baseline static packs — O(N) time & memory
  function applySiteBundle(bundle) {
    snapshotStatics();
    bundle = bundle || {};
    if (bundle.settings) {
      adminState.settings = normalizeSettings(bundle.settings);
    }
    if (Array.isArray(bundle.items)) {
      adminState.customItems = bundle.items.slice();
    }

    var s = adminState.settings;
    if (root.EngliStudyConfig) {
      root.EngliStudyConfig.guestFreeTests = s.guest_free_tests;
    }
    var M = masteryMod();
    if (M && M.setPassThreshold) {
      M.setPassThreshold(s.pass_threshold);
    }

    var b = bridge();
    if (b && b.applyHeroVideo) {
      b.applyHeroVideo(s.hero_video_id, s.hero_video_start);
    }
    renderAnnouncementBar();

    var disabledSet = {};
    for (var d = 0; d < s.disabled_static_ids.length; d++) {
      disabledSet[s.disabled_static_ids[d]] = true;
    }

    var activeQuizOverrides = {};
    var activeQuizExtras = [];
    var activeMatchingOverrides = { A1: {}, A2: {}, B1: {}, B2: {} };
    var activeMatchingExtras = { A1: [], A2: [], B1: [], B2: [] };
    var activeTransOverrides = { A1: {}, A2: {}, B1: {}, B2: {} };
    var activeTransExtras = { A1: [], A2: [], B1: [], B2: [] };

    for (var i = 0; i < adminState.customItems.length; i++) {
      var row = adminState.customItems[i];
      if (!row || !row.is_active || !row.payload || typeof row.payload !== "object") continue;
      var p = cloneObj(row.payload);
      p.id = row.id;
      p.level = row.level || p.level || "A1";
      p._isCustom = true;

      if (row.kind === "quiz") {
        p.unit = row.unit || p.unit || "general";
        activeQuizOverrides[row.id] = p;
        activeQuizExtras.push(p);
      } else if (row.kind === "matching" && activeMatchingExtras[p.level]) {
        activeMatchingOverrides[p.level][row.id] = p;
        activeMatchingExtras[p.level].push(p);
      } else if (row.kind === "translation" && activeTransExtras[p.level]) {
        activeTransOverrides[p.level][row.id] = p;
        activeTransExtras[p.level].push(p);
      }
    }

    if (root.INGStudioData) {
      var nextQuestions = [];
      var usedQ = {};
      for (var q = 0; q < staticSnapshot.questions.length; q++) {
        var sq = staticSnapshot.questions[q];
        if (!sq || disabledSet[sq.id]) continue;
        if (activeQuizOverrides[sq.id]) {
          nextQuestions.push(activeQuizOverrides[sq.id]);
          usedQ[sq.id] = true;
        } else {
          nextQuestions.push(cloneObj(sq));
        }
      }
      for (var qe = 0; qe < activeQuizExtras.length; qe++) {
        if (!usedQ[activeQuizExtras[qe].id]) {
          nextQuestions.push(activeQuizExtras[qe]);
        }
      }
      root.INGStudioData.questions = nextQuestions;
    }

    root.EngliStudyLearning = root.EngliStudyLearning || { matching: {}, translation: {} };
    root.EngliStudyLearning.matching = root.EngliStudyLearning.matching || {};
    root.EngliStudyLearning.translation = root.EngliStudyLearning.translation || {};

    LEVELS.forEach(function (lvl) {
      var nextM = [];
      var usedM = {};
      var smList = staticSnapshot.matching[lvl] || [];
      for (var m = 0; m < smList.length; m++) {
        var sm = smList[m];
        if (!sm || disabledSet[sm.id]) continue;
        if (activeMatchingOverrides[lvl][sm.id]) {
          nextM.push(activeMatchingOverrides[lvl][sm.id]);
          usedM[sm.id] = true;
        } else {
          nextM.push(cloneObj(sm));
        }
      }
      for (var me = 0; me < activeMatchingExtras[lvl].length; me++) {
        if (!usedM[activeMatchingExtras[lvl][me].id]) {
          nextM.push(activeMatchingExtras[lvl][me]);
        }
      }
      root.EngliStudyLearning.matching[lvl] = nextM;

      var nextT = [];
      var usedT = {};
      var stList = staticSnapshot.translation[lvl] || [];
      for (var t = 0; t < stList.length; t++) {
        var st = stList[t];
        if (!st || disabledSet[st.id]) continue;
        if (activeTransOverrides[lvl][st.id]) {
          nextT.push(activeTransOverrides[lvl][st.id]);
          usedT[st.id] = true;
        } else {
          nextT.push(cloneObj(st));
        }
      }
      for (var te = 0; te < activeTransExtras[lvl].length; te++) {
        if (!usedT[activeTransExtras[lvl][te].id]) {
          nextT.push(activeTransExtras[lvl][te]);
        }
      }
      root.EngliStudyLearning.translation[lvl] = nextT;
    });

    if (b && b.refreshAfterContentChange) {
      b.refreshAfterContentChange();
    }
  }

  function countLiveLearning(kind) {
    var learn = root.EngliStudyLearning || {};
    var map = kind === "matching" ? learn.matching : learn.translation;
    if (!map) return 0;
    var total = 0;
    LEVELS.forEach(function (lvl) {
      if (Array.isArray(map[lvl])) total += map[lvl].length;
    });
    return total;
  }

  function refreshAll() {
    var Auth = authMod();
    if (!Auth || !Auth.isConfigured || !Auth.isConfigured()) return Promise.resolve();
    adminState.loadingBundle = true;
    var bundleReq = Auth.fetchPublicSiteBundle().then(function (bundle) {
      applySiteBundle(bundle);
    });
    var extras = [];
    if (Auth.isAdmin && Auth.isAdmin()) {
      extras.push(fetchUsersAndAdmins());
    }
    return Promise.all([bundleReq].concat(extras)).then(function () {
      adminState.loadingBundle = false;
      if ($("view-admin") && !$("view-admin").classList.contains("hidden")) {
        render();
      }
    });
  }

  function fetchUsersAndAdmins() {
    var Auth = authMod();
    var client = Auth && Auth.getClient ? Auth.getClient() : null;
    if (!client || !Auth.isAdmin || !Auth.isAdmin()) return Promise.resolve();

    adminState.loadingUsers = true;
    return Promise.all([
      client.rpc("admin_list_users"),
      client.from("englistudy_admins").select("id, user_id, email, role, created_at").order("created_at", { ascending: true })
    ]).then(function (results) {
      var uRes = results[0] || {};
      var aRes = results[1] || {};
      if (!uRes.error && Array.isArray(uRes.data)) {
        adminState.users = uRes.data;
      }
      if (!aRes.error && Array.isArray(aRes.data)) {
        adminState.adminsList = aRes.data;
      }
      adminState.loadingUsers = false;
    }).catch(function () {
      adminState.loadingUsers = false;
    });
  }

  function setStatus(msg, kind) {
    adminState.lastStatusMsg = msg || "";
    adminState.lastStatusKind = kind || "ok";
  }

  function open() {
    if (!ensureAdminAccess()) return;
    var b = bridge();
    if (!b) return;
    setStatus("", "ok");
    b.switchView("admin");
    render();
    refreshAll();
  }

  function renderHeaderHtml() {
    var Auth = authMod();
    var user = Auth && Auth.getUser ? Auth.getUser() : null;
    var role = Auth && Auth.getAdminRole ? Auth.getAdminRole() : "admin";
    var roleLabel = role === "super_admin" ? "SÜPER ADMİN" : "ADMİN";
    var roleCls = role === "super_admin" ? "admin-role-pill is-super" : "admin-role-pill";

    return (
      '<header class="admin-header">' +
        '<div>' +
          '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>ENGLISHEESH KONTROL MERKEZİ</span></div>' +
          '<h1>Yönetici Paneli</h1>' +
          '<p>Kullanıcıları, seviye kilitlerini, canlı soru/eşleştirme/çeviri havuzunu ve site ayarlarını Supabase üzerinden tek ekranda yönet.</p>' +
        '</div>' +
        '<div class="admin-header-actions">' +
          '<span class="' + roleCls + '">' + esc(roleLabel) + (user && user.email ? " · " + esc(user.email) : "") + '</span>' +
          '<button class="btn btn-secondary" type="button" id="btn-admin-refresh">Verileri Yenile</button>' +
          '<button class="btn btn-ghost" type="button" id="btn-admin-back">Lobiye Dön</button>' +
        '</div>' +
      '</header>'
    );
  }

  function renderTabsHtml() {
    var tabs = [
      { id: "overview", label: "Genel Bakış & Ayarlar" },
      { id: "users", label: "Kullanıcılar & Yetkiler (" + adminState.users.length + ")" },
      { id: "content", label: "İçerik Stüdyosu (" + adminState.customItems.length + " özel)" },
      { id: "system", label: "Sistem & Yedek" }
    ];
    return '<nav class="admin-tabs" role="tablist" aria-label="Yönetici paneli sekmeleri">' +
      tabs.map(function (t) {
        var act = adminState.tab === t.id;
        return '<button type="button" class="admin-tab' + (act ? " is-active" : "") + '" data-admin-tab="' + t.id + '" role="tab" aria-selected="' + (act ? "true" : "false") + '">' + esc(t.label) + '</button>';
      }).join("") +
    '</nav>';
  }

  function renderStatusBannerHtml() {
    if (!adminState.lastStatusMsg) return "";
    return '<div class="admin-status-note is-' + esc(adminState.lastStatusKind) + '" role="status">' + esc(adminState.lastStatusMsg) + '</div>';
  }

  function renderOverviewHtml() {
    var s = adminState.settings;
    var M = masteryMod();
    var bypassOn = Boolean(M && M.isAdminBypass && M.isAdminBypass());
    var qTotal = root.INGStudioData && Array.isArray(root.INGStudioData.questions) ? root.INGStudioData.questions.length : 0;
    var mTotal = countLiveLearning("matching");
    var tTotal = countLiveLearning("translation");

    return (
      '<div class="admin-kpi-grid">' +
        '<div class="admin-kpi"><span class="admin-kpi-label">Kayıtlı Kullanıcı</span><span class="admin-kpi-val is-accent">' + adminState.users.length + '</span><span class="admin-kpi-sub">' + adminState.adminsList.length + ' yetkili yönetici</span></div>' +
        '<div class="admin-kpi"><span class="admin-kpi-label">Aktif Soru</span><span class="admin-kpi-val">' + qTotal + '</span><span class="admin-kpi-sub">' + s.disabled_static_ids.length + ' gizlenen statik öğe</span></div>' +
        '<div class="admin-kpi"><span class="admin-kpi-label">Kelime Çifti</span><span class="admin-kpi-val">' + mTotal + '</span><span class="admin-kpi-sub">A1–B2 eşleştirme</span></div>' +
        '<div class="admin-kpi"><span class="admin-kpi-label">Çeviri Cümlesi</span><span class="admin-kpi-val">' + tTotal + '</span><span class="admin-kpi-sub">TR↔EN pratik</span></div>' +
      '</div>' +

      '<div class="admin-grid-2">' +
        '<article class="admin-card">' +
          '<div class="admin-card-head"><div><h2>Site Ayarları</h2><p>Kaydedilen ayarlar tüm ziyaretçilere anında yansır.</p></div></div>' +
          '<form id="admin-settings-form" class="admin-form-grid">' +
            '<div class="admin-field">' +
              '<label class="admin-label" for="adm-free-tests">Misafir Ücretsiz Test Sayısı</label>' +
              '<input class="admin-input" id="adm-free-tests" type="number" min="0" max="50" value="' + esc(s.guest_free_tests) + '" required />' +
            '</div>' +
            '<div class="admin-field">' +
              '<label class="admin-label" for="adm-pass-threshold">Seviye Geçme Barajı (%)</label>' +
              '<input class="admin-input" id="adm-pass-threshold" type="number" min="50" max="100" value="' + esc(s.pass_threshold) + '" required />' +
            '</div>' +
            '<div class="admin-field">' +
              '<label class="admin-label" for="adm-hero-video">Hero YouTube Video ID</label>' +
              '<input class="admin-input" id="adm-hero-video" type="text" value="' + esc(s.hero_video_id) + '" placeholder="Örn: Ueqm3PQKYPk" required />' +
            '</div>' +
            '<div class="admin-field">' +
              '<label class="admin-label" for="adm-hero-start">Video Başlangıç (sn)</label>' +
              '<input class="admin-input" id="adm-hero-start" type="number" min="0" max="3600" value="' + esc(s.hero_video_start) + '" required />' +
            '</div>' +
            '<div class="admin-field is-full">' +
              '<label class="admin-toggle-row" style="cursor:pointer;">' +
                '<div class="admin-toggle-copy"><strong>Duyuru Bandını Göster</strong><span>Ana sayfanın üstünde ince kırmızı vurgu şeridi gösterir.</span></div>' +
                '<span class="admin-switch"><input id="adm-ann-active" type="checkbox"' + (s.announcement_active ? " checked" : "") + ' /><span class="admin-switch-track"></span></span>' +
              '</label>' +
            '</div>' +
            '<div class="admin-field is-full">' +
              '<label class="admin-label" for="adm-ann-text">Duyuru Metni</label>' +
              '<input class="admin-input" id="adm-ann-text" type="text" maxlength="220" value="' + esc(s.announcement_text) + '" placeholder="Örn: Yeni B2 diyalog soruları yayında!" />' +
            '</div>' +
            '<div class="admin-field is-full admin-form-actions">' +
              '<button type="submit" class="btn btn-primary" id="btn-admin-save-settings">Ayarları Kaydet</button>' +
            '</div>' +
          '</form>' +
        '</article>' +

        '<div style="display:flex;flex-direction:column;gap:16px;min-width:0;">' +
          '<article class="admin-card">' +
            '<div class="admin-card-head"><div><h2>Yönetici Modu</h2><p>İçerikleri test ederken seviye kilitlerini yönet.</p></div></div>' +
            '<label class="admin-toggle-row" style="cursor:pointer;">' +
              '<div class="admin-toggle-copy"><strong>Admin Kilit Bypass (A1–B2 Sınırsız Erişim)</strong><span>' + (bypassOn ? "Açık: Tüm seviye ve stüdyolara kilitsiz girersin." : "Kapalı: Öğrenci gözüyle gerçek kilitleri görürsün.") + '</span></div>' +
              '<span class="admin-switch"><input id="adm-bypass-toggle" type="checkbox"' + (bypassOn ? " checked" : "") + ' /><span class="admin-switch-track"></span></span>' +
            '</label>' +
            '<div class="admin-status-note">Kayıtlı olmayan ziyaretçiler her zaman misafir limiti (' + s.guest_free_tests + ' test) ve %' + s.pass_threshold + ' seviye barajına tabidir.</div>' +
          '</article>' +

          '<article class="admin-card">' +
            '<div class="admin-card-head"><div><h2>Şifre Güncelle</h2><p>Kendi yönetici hesabının şifresini güvenli biçimde değiştir.</p></div></div>' +
            '<form id="admin-password-form" class="admin-form-grid">' +
              '<div class="admin-field">' +
                '<label class="admin-label" for="adm-pw-new">Yeni Şifre</label>' +
                '<input class="admin-input" id="adm-pw-new" type="password" minlength="6" autocomplete="new-password" placeholder="En az 6 karakter" required />' +
              '</div>' +
              '<div class="admin-field">' +
                '<label class="admin-label" for="adm-pw-confirm">Yeni Şifre (Tekrar)</label>' +
                '<input class="admin-input" id="adm-pw-confirm" type="password" minlength="6" autocomplete="new-password" placeholder="Tekrar girin" required />' +
              '</div>' +
              '<div class="admin-field is-full admin-form-actions">' +
                '<button type="submit" class="btn btn-secondary">Şifremi Güncelle</button>' +
              '</div>' +
            '</form>' +
          '</article>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMasteryPills(mastery) {
    var m = mastery && typeof mastery === "object" ? mastery : {};
    return '<div class="admin-level-pills">' + LEVELS.map(function (lvl) {
      var entry = m[lvl] || {};
      var cls = "admin-lvl-mini";
      if (entry.passed) cls += " is-pass";
      else if (lvl === "A1" || entry.unlocked) cls += " is-open";
      return '<span class="' + cls + '">' + lvl + (entry.passed ? " ✓" : "") + '</span>';
    }).join("") + '</div>';
  }

  function renderUsersHtml() {
    var q = (adminState.userQuery || "").trim().toLowerCase();
    var filtered = adminState.users.filter(function (u) {
      if (!q) return true;
      var hay = [u.display_name, u.email, u.admin_role].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    var rowsHtml = filtered.length === 0
      ? '<tr><td colspan="6" style="text-align:center;color:var(--text-secondary);padding:24px;">' + (adminState.loadingUsers ? "Kullanıcılar yükleniyor..." : "Kayıtlı kullanıcı bulunamadı.") + '</td></tr>'
      : filtered.map(function (u) {
          var isAdm = Boolean(u.admin_role);
          var roleHtml = u.admin_role === "super_admin"
            ? '<span class="admin-role-pill is-super">Süper Admin</span>'
            : (isAdm ? '<span class="admin-role-pill">Admin</span>' : '<span class="admin-role-pill is-user">Öğrenci</span>');
          var confirmed = Boolean(u.email_confirmed_at);
          var confirmBadge = confirmed
            ? '<span style="color:#8CF0B5;font-size:0.8rem;font-weight:600;">Onaylı ✓</span>'
            : '<button type="button" class="admin-mini-btn is-ok" data-user-action="confirm" data-user-id="' + esc(u.user_id) + '">Onayla</button>';

          var toggleAdminBtn = isAdm
            ? '<button type="button" class="admin-mini-btn is-danger" data-user-action="remove-admin" data-user-email="' + esc(u.email) + '">Yetkiyi Al</button>'
            : '<button type="button" class="admin-mini-btn is-accent" data-user-action="make-admin" data-user-email="' + esc(u.email) + '">Admin Yap</button>';

          return (
            '<tr>' +
              '<td class="admin-user-cell"><strong>' + esc(u.display_name || "Kullanıcı") + '</strong><span>' + esc(u.email || "—") + '</span></td>' +
              '<td>' + roleHtml + '</td>' +
              '<td>' + confirmBadge + '</td>' +
              '<td>' + (u.seen_count || 0) + ' soru · ' + (u.mistake_count || 0) + ' hata · ' + (u.tests_count || 0) + ' test</td>' +
              '<td>' + renderMasteryPills(u.mastery) + '</td>' +
              '<td><div class="admin-row-actions">' +
                '<button type="button" class="admin-mini-btn" data-user-action="unlock-all" data-user-id="' + esc(u.user_id) + '">A1–B2 Aç</button>' +
                '<button type="button" class="admin-mini-btn is-danger" data-user-action="reset" data-user-id="' + esc(u.user_id) + '" data-user-email="' + esc(u.email) + '">Sıfırla</button>' +
                toggleAdminBtn +
              '</div></td>' +
            '</tr>'
          );
        }).join("");

    var whitelistHtml = adminState.adminsList.map(function (a) {
      return (
        '<div class="admin-item-row">' +
          '<div class="admin-item-main">' +
            '<div class="admin-item-meta">' +
              '<span class="admin-role-pill' + (a.role === "super_admin" ? " is-super" : "") + '">' + esc(a.role) + '</span>' +
              '<span class="pill">' + (a.user_id ? "Hesap Bağlı" : "Kayıt Bekliyor") + '</span>' +
            '</div>' +
            '<div class="admin-item-title">' + esc(a.email) + '</div>' +
          '</div>' +
          '<button type="button" class="admin-mini-btn is-danger" data-user-action="remove-admin" data-user-email="' + esc(a.email) + '">Kaldır</button>' +
        '</div>'
      );
    }).join("");

    return (
      '<article class="admin-card">' +
        '<div class="admin-card-head">' +
          '<div><h2>Kayıtlı Kullanıcılar</h2><p>Seviye kilidi aç, e-posta onayla, ilerlemeyi sıfırla veya yetki tanımla.</p></div>' +
          '<input class="admin-input" id="admin-user-search" type="search" placeholder="İsim veya e-posta ara..." value="' + esc(adminState.userQuery) + '" style="max-width:260px;" />' +
        '</div>' +
        '<div class="admin-table-wrap">' +
          '<table class="admin-table">' +
            '<thead><tr><th>Kullanıcı</th><th>Rol</th><th>Durum</th><th>İstatistik</th><th>Seviyeler</th><th>Aksiyonlar</th></tr></thead>' +
            '<tbody>' + rowsHtml + '</tbody>' +
          '</table>' +
        '</div>' +
      '</article>' +

      '<article class="admin-card">' +
        '<div class="admin-card-head"><div><h2>Yetkili Yönetici E-postaları</h2><p>Ön-yetkilendirilen e-postalar kayıt oldukları anda otomatik admin olur.</p></div></div>' +
        '<form id="admin-add-admin-form" class="admin-filter-row">' +
          '<input class="admin-input" id="adm-new-admin-email" type="email" placeholder="yeni-admin@mail.com" required />' +
          '<select class="admin-select" id="adm-new-admin-role">' +
            '<option value="admin">admin</option>' +
            '<option value="super_admin">super_admin</option>' +
          '</select>' +
          '<button type="submit" class="btn btn-primary" style="flex:0 0 auto;">Yönetici Ekle</button>' +
        '</form>' +
        '<div class="admin-item-list" style="max-height:260px;">' + (whitelistHtml || '<div class="admin-status-note">Liste boş.</div>') + '</div>' +
      '</article>'
    );
  }

  function findEditingItem() {
    if (!adminState.editingItemId) return null;
    for (var i = 0; i < adminState.customItems.length; i++) {
      if (adminState.customItems[i].id === adminState.editingItemId) {
        return adminState.customItems[i];
      }
    }
    return null;
  }

  function renderContentFormHtml() {
    var kind = adminState.contentKind;
    var ed = findEditingItem();
    var p = ed && ed.payload ? ed.payload : {};
    var editLevel = ed ? ed.level : "A1";
    var units = (root.INGStudioData && root.INGStudioData.units) || [];
    var levelOpts = LEVELS.map(function (lv) {
      return '<option value="' + lv + '"' + (editLevel === lv ? " selected" : "") + '>' + lv + '</option>';
    }).join("");

    var headerTitle = ed ? "Özel Öğeyi Düzenle (" + esc(ed.id) + ")" : "Yeni Öğe Ekle";
    var cancelBtn = ed ? '<button type="button" class="btn btn-ghost" id="btn-admin-cancel-edit">Düzenlemeyi İptal Et</button>' : "";

    if (kind === "matching") {
      return (
        '<form id="admin-item-form" class="admin-card">' +
          '<div class="admin-card-head"><div><h3>' + headerTitle + ' · Kelime Eşleştirme</h3><p>Yeni EN ↔ TR çifti ekle veya mevcut özel çifti güncelle.</p></div>' + cancelBtn + '</div>' +
          '<div class="admin-form-grid">' +
            '<div class="admin-field"><label class="admin-label" for="adm-m-level">Seviye</label><select class="admin-select" id="adm-m-level">' + levelOpts + '</select></div>' +
            '<div class="admin-field"><label class="admin-label" for="adm-m-en">İngilizce Kelime / İfade</label><input class="admin-input" id="adm-m-en" value="' + esc(p.en || "") + '" placeholder="Örn: figure out" required /></div>' +
            '<div class="admin-field"><label class="admin-label" for="adm-m-tr">Türkçe Karşılığı</label><input class="admin-input" id="adm-m-tr" value="' + esc(p.tr || "") + '" placeholder="Örn: çözmek, anlamak" required /></div>' +
            '<div class="admin-field"><label class="admin-label" for="adm-m-ex">Örnek Cümle (EN)</label><input class="admin-input" id="adm-m-ex" value="' + esc(p.example || "") + '" placeholder="I need to figure out this bug." /></div>' +
            '<div class="admin-field is-full"><label class="admin-label" for="adm-m-extr">Örnek Cümle Çevirisi (TR)</label><input class="admin-input" id="adm-m-extr" value="' + esc(p.exampleTr || "") + '" placeholder="Bu hatayı çözmem gerekiyor." /></div>' +
            '<div class="admin-field is-full admin-form-actions"><button type="submit" class="btn btn-primary">' + (ed ? "Güncelle" : "Supabase'e Kaydet") + '</button></div>' +
          '</div>' +
        '</form>'
      );
    }

    if (kind === "translation") {
      var ansArr = Array.isArray(p.accepted) ? p.accepted : (Array.isArray(p.answers) ? p.answers : []);
      var ansStr = ansArr.join("\n");
      var dir = p.direction || p.dir || "tr-en";
      var wbStr = Array.isArray(p.wordBank) ? p.wordBank.join(", ") : (p.hint || "");
      return (
        '<form id="admin-item-form" class="admin-card">' +
          '<div class="admin-card-head"><div><h3>' + headerTitle + ' · Cümle Çevirisi</h3><p>Her satıra bir kabul edilebilir çeviri yaz (yazım toleransı otomatik çalışır).</p></div>' + cancelBtn + '</div>' +
          '<div class="admin-form-grid">' +
            '<div class="admin-field"><label class="admin-label" for="adm-t-level">Seviye</label><select class="admin-select" id="adm-t-level">' + levelOpts + '</select></div>' +
            '<div class="admin-field"><label class="admin-label" for="adm-t-dir">Yön</label><select class="admin-select" id="adm-t-dir"><option value="tr-en"' + (dir === "tr-en" ? " selected" : "") + '>Türkçe → İngilizce</option><option value="en-tr"' + (dir === "en-tr" ? " selected" : "") + '>İngilizce → Türkçe</option></select></div>' +
            '<div class="admin-field is-full"><label class="admin-label" for="adm-t-prompt">Kaynak Cümle</label><input class="admin-input" id="adm-t-prompt" value="' + esc(p.source || p.prompt || "") + '" placeholder="Örn: Yarın toplantıya katılmam gerekiyor." required /></div>' +
            '<div class="admin-field is-full"><label class="admin-label" for="adm-t-answers">Kabul Edilen Cevaplar (satır satır, ilk satır örnek cevap olur)</label><textarea class="admin-textarea" id="adm-t-answers" required placeholder="I need to attend the meeting tomorrow.&#10;I have to join the meeting tomorrow.">' + esc(ansStr) + '</textarea></div>' +
            '<div class="admin-field"><label class="admin-label" for="adm-t-hint">Kelime İpuçları (virgülle, opsiyonel)</label><input class="admin-input" id="adm-t-hint" value="' + esc(wbStr) + '" placeholder="I, need, attend, meeting" /></div>' +
            '<div class="admin-field"><label class="admin-label" for="adm-t-note">Gramer Notu (opsiyonel)</label><input class="admin-input" id="adm-t-note" value="' + esc(p.grammarNote || p.note || "") + '" placeholder="Kısa gramer notu" /></div>' +
            '<div class="admin-field is-full admin-form-actions"><button type="submit" class="btn btn-primary">' + (ed ? "Güncelle" : "Supabase'e Kaydet") + '</button></div>' +
          '</div>' +
        '</form>'
      );
    }

    // Default: quiz
    var unitOpts = units.map(function (u) {
      return '<option value="' + esc(u.id) + '"' + ((ed ? ed.unit : "") === u.id ? " selected" : "") + '>' + esc(u.label) + '</option>';
    }).join("");
    var opts = Array.isArray(p.options) ? p.options : ["", "", "", ""];
    var ci = typeof p.correctIndex === "number" ? p.correctIndex : 0;
    var diff = p.difficulty || "Orta";

    return (
      '<form id="admin-item-form" class="admin-card">' +
        '<div class="admin-card-head"><div><h3>' + headerTitle + ' · Test & Diyalog Sorusu</h3><p><code>Ali: ...</code> ve <code>Ece: ...</code> satırları yazarsan konuşma balonlu SVG sahnesi canlı oluşur.</p></div>' + cancelBtn + '</div>' +
        '<div class="admin-form-grid">' +
          '<div class="admin-field"><label class="admin-label" for="adm-q-level">Seviye</label><select class="admin-select" id="adm-q-level">' + levelOpts + '</select></div>' +
          '<div class="admin-field"><label class="admin-label" for="adm-q-unit">Ünite</label><select class="admin-select" id="adm-q-unit">' + unitOpts + '</select></div>' +
          '<div class="admin-field"><label class="admin-label" for="adm-q-diff">Zorluk</label><select class="admin-select" id="adm-q-diff"><option value="Temel"' + (diff === "Temel" ? " selected" : "") + '>Temel</option><option value="Orta"' + (diff === "Orta" ? " selected" : "") + '>Orta</option><option value="İleri"' + (diff === "İleri" ? " selected" : "") + '>İleri</option></select></div>' +
          '<div class="admin-field"><label class="admin-label" for="adm-q-correct">Doğru Şık</label><select class="admin-select" id="adm-q-correct"><option value="0"' + (ci === 0 ? " selected" : "") + '>A</option><option value="1"' + (ci === 1 ? " selected" : "") + '>B</option><option value="2"' + (ci === 2 ? " selected" : "") + '>C</option><option value="3"' + (ci === 3 ? " selected" : "") + '>D</option></select></div>' +
          '<div class="admin-field is-full"><label class="admin-label" for="adm-q-context">Okuma Parçası / Bağlam (opsiyonel)</label><textarea class="admin-textarea" id="adm-q-context" style="min-height:60px;" placeholder="Okuma parçası sorusu ise buraya yaz...">' + esc(p.context || "") + '</textarea></div>' +
          '<div class="admin-field is-full"><label class="admin-label" for="adm-q-prompt">Soru Metni veya Diyalog</label><textarea class="admin-textarea" id="adm-q-prompt" required placeholder="Alex: Have you ever _____ to London?&#10;Maya: Yes, twice!">' + esc(p.prompt || "") + '</textarea></div>' +
          '<div class="admin-field is-full"><div class="admin-dialogue-preview"><div class="admin-dialogue-preview-label">Canlı Görsel Önizleme</div><div id="admin-live-visual-preview"></div></div></div>' +
          '<div class="admin-field"><label class="admin-label" for="adm-q-opt0">Şık A</label><input class="admin-input" id="adm-q-opt0" value="' + esc(opts[0] || "") + '" required /></div>' +
          '<div class="admin-field"><label class="admin-label" for="adm-q-opt1">Şık B</label><input class="admin-input" id="adm-q-opt1" value="' + esc(opts[1] || "") + '" required /></div>' +
          '<div class="admin-field"><label class="admin-label" for="adm-q-opt2">Şık C</label><input class="admin-input" id="adm-q-opt2" value="' + esc(opts[2] || "") + '" required /></div>' +
          '<div class="admin-field"><label class="admin-label" for="adm-q-opt3">Şık D</label><input class="admin-input" id="adm-q-opt3" value="' + esc(opts[3] || "") + '" required /></div>' +
          '<div class="admin-field is-full"><label class="admin-label" for="adm-q-rule">Kısa Kural</label><input class="admin-input" id="adm-q-rule" value="' + esc(p.rule || "") + '" placeholder="Present Perfect deneyim sorusu: have + V3" /></div>' +
          '<div class="admin-field is-full"><label class="admin-label" for="adm-q-exp">Türkçe Açıklama</label><textarea class="admin-textarea" id="adm-q-exp" style="min-height:64px;" placeholder="Neden doğru şıkkın seçildiğini kısaca açıkla...">' + esc(p.explanation || "") + '</textarea></div>' +
          '<div class="admin-field is-full admin-form-actions"><button type="submit" class="btn btn-primary">' + (ed ? "Güncelle" : "Supabase'e Kaydet") + '</button></div>' +
        '</div>' +
      '</form>'
    );
  }

  function buildCombinedContentRows() {
    snapshotStatics();
    var kind = adminState.contentKind;
    var disabledSet = {};
    adminState.settings.disabled_static_ids.forEach(function (id) { disabledSet[id] = true; });
    var rows = [];
    var customById = {};

    adminState.customItems.forEach(function (it) {
      if (it.kind !== kind) return;
      customById[it.id] = it;
      rows.push({
        id: it.id,
        source: "custom",
        level: it.level,
        unit: it.unit || "",
        isActive: Boolean(it.is_active),
        payload: it.payload || {}
      });
    });

    if (kind === "quiz") {
      staticSnapshot.questions.forEach(function (q) {
        if (!q || customById[q.id]) return;
        rows.push({
          id: q.id,
          source: "static",
          level: q.level || "A1",
          unit: q.unit || "",
          isActive: !disabledSet[q.id],
          payload: q
        });
      });
    } else {
      var map = kind === "matching" ? staticSnapshot.matching : staticSnapshot.translation;
      LEVELS.forEach(function (lvl) {
        (map[lvl] || []).forEach(function (it) {
          if (!it || customById[it.id]) return;
          rows.push({
            id: it.id,
            source: "static",
            level: lvl,
            unit: "",
            isActive: !disabledSet[it.id],
            payload: it
          });
        });
      });
    }

    var qStr = (adminState.contentQuery || "").trim().toLowerCase();
    return rows.filter(function (r) {
      if (adminState.contentLevelFilter !== "all" && r.level !== adminState.contentLevelFilter) return false;
      if (adminState.contentSourceFilter === "custom" && r.source !== "custom") return false;
      if (adminState.contentSourceFilter === "static" && r.source !== "static") return false;
      if (adminState.contentSourceFilter === "hidden" && r.isActive) return false;
      if (!qStr) return true;
      var hay = JSON.stringify(r.payload).toLowerCase() + " " + r.id.toLowerCase();
      return hay.indexOf(qStr) !== -1;
    });
  }

  function renderContentHtml() {
    var kind = adminState.contentKind;
    var rows = buildCombinedContentRows();
    var displayed = rows.slice(0, 60);

    var listHtml = displayed.length === 0
      ? '<div class="admin-status-note">Filtreye uyan öğe bulunamadı.</div>'
      : displayed.map(function (r) {
          var title = "";
          var sub = "";
          if (kind === "quiz") {
            title = r.payload.prompt || "";
            sub = (r.unit ? r.unit + " · " : "") + (r.payload.rule || "");
          } else if (kind === "matching") {
            title = (r.payload.en || "") + " ↔ " + (r.payload.tr || "");
            sub = r.payload.example || "";
          } else {
            var dirVal = r.payload.direction || r.payload.dir || "tr-en";
            title = (dirVal === "en-tr" ? "EN→TR: " : "TR→EN: ") + (r.payload.source || r.payload.prompt || "");
            sub = r.payload.model || (Array.isArray(r.payload.accepted) ? r.payload.accepted[0] : (Array.isArray(r.payload.answers) ? r.payload.answers[0] : "")) || "";
          }

          var actions = r.source === "custom"
            ? '<button type="button" class="admin-mini-btn" data-item-action="edit" data-item-id="' + esc(r.id) + '">Düzenle</button>' +
              '<button type="button" class="admin-mini-btn ' + (r.isActive ? "" : "is-ok") + '" data-item-action="toggle-custom" data-item-id="' + esc(r.id) + '" data-item-active="' + (r.isActive ? "1" : "0") + '">' + (r.isActive ? "Pasifleştir" : "Aktifleştir") + '</button>' +
              '<button type="button" class="admin-mini-btn is-danger" data-item-action="delete-custom" data-item-id="' + esc(r.id) + '">Sil</button>'
            : '<button type="button" class="admin-mini-btn ' + (r.isActive ? "" : "is-ok") + '" data-item-action="toggle-static" data-item-id="' + esc(r.id) + '">' + (r.isActive ? "Gizle" : "Göster") + '</button>';

          return (
            '<div class="admin-item-row' + (r.isActive ? "" : " is-hidden-item") + '">' +
              '<div class="admin-item-main">' +
                '<div class="admin-item-meta">' +
                  '<span class="pill pill-accent">' + esc(r.level) + '</span>' +
                  '<span class="pill">' + (r.source === "custom" ? "Özel (DB)" : "Statik") + '</span>' +
                  '<span class="pill">' + esc(r.id) + '</span>' +
                  (!r.isActive ? '<span class="status-pill is-wrong">Gizli</span>' : "") +
                '</div>' +
                '<div class="admin-item-title">' + esc(title) + '</div>' +
                (sub ? '<div class="admin-item-sub">' + esc(sub) + '</div>' : "") +
              '</div>' +
              '<div class="admin-row-actions">' + actions + '</div>' +
            '</div>'
          );
        }).join("");

    var moreNote = rows.length > displayed.length
      ? '<div class="admin-status-note">Toplam ' + rows.length + ' öğeden ilk ' + displayed.length + ' tanesi listeleniyor; daraltmak için arama veya seviye filtresi kullan.</div>'
      : "";

    return (
      '<div class="admin-subtabs">' +
        '<button type="button" class="admin-subtab' + (kind === "quiz" ? " is-active" : "") + '" data-content-kind="quiz">Test & Diyalog</button>' +
        '<button type="button" class="admin-subtab' + (kind === "matching" ? " is-active" : "") + '" data-content-kind="matching">Kelime Eşleştirme</button>' +
        '<button type="button" class="admin-subtab' + (kind === "translation" ? " is-active" : "") + '" data-content-kind="translation">Cümle Çevirisi</button>' +
      '</div>' +
      renderContentFormHtml() +
      '<article class="admin-card">' +
        '<div class="admin-card-head"><div><h3>Mevcut Havuz (' + rows.length + ' öğe)</h3><p>Özel öğeleri düzenleyip silebilir, yerleşik statik soruları tek tıkla gizleyebilirsin.</p></div></div>' +
        '<div class="admin-filter-row">' +
          '<input class="admin-input" id="admin-content-search" type="search" placeholder="Metin, kural veya ID ara..." value="' + esc(adminState.contentQuery) + '" />' +
          '<select class="admin-select" id="admin-content-level">' +
            '<option value="all">Tüm Seviyeler</option>' +
            LEVELS.map(function (lv) { return '<option value="' + lv + '"' + (adminState.contentLevelFilter === lv ? " selected" : "") + '>' + lv + '</option>'; }).join("") +
          '</select>' +
          '<select class="admin-select" id="admin-content-source">' +
            '<option value="all"' + (adminState.contentSourceFilter === "all" ? " selected" : "") + '>Tümü</option>' +
            '<option value="custom"' + (adminState.contentSourceFilter === "custom" ? " selected" : "") + '>Özel (DB)</option>' +
            '<option value="static"' + (adminState.contentSourceFilter === "static" ? " selected" : "") + '>Statik</option>' +
            '<option value="hidden"' + (adminState.contentSourceFilter === "hidden" ? " selected" : "") + '>Gizlenen</option>' +
          '</select>' +
        '</div>' +
        moreNote +
        '<div class="admin-item-list">' + listHtml + '</div>' +
      '</article>'
    );
  }

  function renderSystemHtml() {
    var Auth = authMod();
    var user = Auth && Auth.getUser ? Auth.getUser() : null;
    var cfg = root.EngliStudyConfig || {};
    var role = Auth && Auth.getAdminRole ? Auth.getAdminRole() : "—";
    return (
      '<article class="admin-card">' +
        '<div class="admin-card-head"><div><h2>Sistem Durumu</h2><p>Canlı Supabase bağlantısı ve aktif yönetici kimliği.</p></div></div>' +
        '<div class="admin-sys-grid">' +
          '<div class="admin-sys-row"><span>Supabase URL</span><strong>' + esc(cfg.supabaseUrl || "Yapılandırılmadı") + '</strong></div>' +
          '<div class="admin-sys-row"><span>Yetkili Yönetici</span><strong>' + esc((user && user.email) || "—") + ' (' + esc(role) + ')</strong></div>' +
          '<div class="admin-sys-row"><span>Özel DB Öğesi</span><strong>' + adminState.customItems.length + ' kayıt</strong></div>' +
          '<div class="admin-sys-row"><span>Gizlenen Statik ID</span><strong>' + adminState.settings.disabled_static_ids.length + ' kayıt</strong></div>' +
        '</div>' +
        '<div class="admin-form-actions">' +
          '<button type="button" class="btn btn-primary" id="btn-admin-export-json">Özel İçerik ve Ayarları JSON İndir</button>' +
          '<button type="button" class="btn btn-secondary" id="btn-admin-clear-cache">Yerel Önbelleği Yenile</button>' +
        '</div>' +
      '</article>'
    );
  }

  function updateLiveDialoguePreview() {
    var slot = $("admin-live-visual-preview");
    var promptEl = $("adm-q-prompt");
    if (!slot || !promptEl) return;
    var Ill = root.INGStudio && root.INGStudio.Illustrations;
    if (!Ill || !Ill.renderQuestionScene) {
      slot.innerHTML = '<span style="color:var(--text-muted);font-size:0.84rem;">Görsel modülü yüklü değil.</span>';
      return;
    }
    var fakeQ = {
      id: "preview",
      prompt: promptEl.value || "",
      context: ($("adm-q-context") && $("adm-q-context").value) || "",
      unit: ($("adm-q-unit") && $("adm-q-unit").value) || "general",
      level: ($("adm-q-level") && $("adm-q-level").value) || "A1"
    };
    var scene = Ill.renderQuestionScene(fakeQ);
    var html = scene && scene.isDialogue ? scene.html : (scene && scene.cueHtml ? scene.cueHtml : "");
    slot.innerHTML = html || '<span style="color:var(--text-muted);font-size:0.84rem;">Diyalog algılanmadı — örnek: <code>Alex: Hello!</code></span>';
  }

  function render() {
    var rootEl = $("view-admin");
    if (!rootEl) return;
    if (!ensureAdminAccess()) {
      rootEl.innerHTML = "";
      return;
    }

    var body = "";
    if (adminState.tab === "users") body = renderUsersHtml();
    else if (adminState.tab === "content") body = renderContentHtml();
    else if (adminState.tab === "system") body = renderSystemHtml();
    else body = renderOverviewHtml();

    rootEl.innerHTML =
      '<div class="admin-shell">' +
        renderHeaderHtml() +
        renderTabsHtml() +
        renderStatusBannerHtml() +
        body +
      '</div>';

    bindRenderedEvents();
    if (adminState.tab === "content" && adminState.contentKind === "quiz") {
      updateLiveDialoguePreview();
    }
  }

  function saveSettingsToDb(patch, successMsg) {
    var Auth = authMod();
    var client = Auth && Auth.getClient ? Auth.getClient() : null;
    if (!client) return Promise.resolve(false);
    var next = Object.assign({}, adminState.settings, patch, { id: 1, updated_at: new Date().toISOString() });
    return client.from("englistudy_settings")
      .upsert(next, { onConflict: "id" })
      .then(function (res) {
        if (res.error) {
          setStatus("Ayar kaydedilemedi: " + res.error.message, "error");
          render();
          return false;
        }
        applySiteBundle({ settings: next, items: adminState.customItems });
        setStatus(successMsg || "Ayarlar kaydedildi ve tüm ziyaretçilere yansıtıldı.", "ok");
        toast(successMsg || "Ayarlar güncellendi.");
        render();
        return true;
      });
  }

  function bindRenderedEvents() {
    var backBtn = $("btn-admin-back");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        var b = bridge();
        if (b) {
          b.renderLobby();
          b.switchView("lobby");
        }
      });
    }

    var refreshBtn = $("btn-admin-refresh");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", function () {
        setStatus("Veriler yenileniyor...", "ok");
        render();
        refreshAll().then(function () {
          setStatus("Veriler güncellendi.", "ok");
          render();
        });
      });
    }

    document.querySelectorAll("[data-admin-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        adminState.tab = btn.getAttribute("data-admin-tab") || "overview";
        setStatus("", "ok");
        render();
        if (adminState.tab === "users" && adminState.users.length === 0) {
          refreshAll();
        }
      });
    });

    // Overview: Settings form
    var settingsForm = $("admin-settings-form");
    if (settingsForm) {
      settingsForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var vid = ($("adm-hero-video").value || "").trim();
        // Allow pasting full YouTube URL by extracting the v= or youtu.be ID
        var m = vid.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
        if (m && m[1]) vid = m[1];
        saveSettingsToDb({
          guest_free_tests: parseInt($("adm-free-tests").value, 10) || 0,
          pass_threshold: Math.max(50, Math.min(100, parseInt($("adm-pass-threshold").value, 10) || 82)),
          hero_video_id: vid || "Ueqm3PQKYPk",
          hero_video_start: Math.max(0, parseInt($("adm-hero-start").value, 10) || 0),
          announcement_active: Boolean($("adm-ann-active").checked),
          announcement_text: ($("adm-ann-text").value || "").trim()
        });
      });
    }

    // Overview: Admin Bypass toggle
    var bypassToggle = $("adm-bypass-toggle");
    if (bypassToggle) {
      bypassToggle.addEventListener("change", function () {
        var M = masteryMod();
        if (M && M.setAdminBypass) {
          M.setAdminBypass(Boolean(bypassToggle.checked));
        }
        var b = bridge();
        if (b && b.renderLobby) b.renderLobby();
        setStatus(bypassToggle.checked ? "Admin Kilit Bypass açıldı (A1–B2 açık)." : "Öğrenci önizleme modu açıldı (gerçek kilitler aktif).", "ok");
        render();
      });
    }

    // Overview: Password update
    var pwForm = $("admin-password-form");
    if (pwForm) {
      pwForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var pw1 = $("adm-pw-new").value || "";
        var pw2 = $("adm-pw-confirm").value || "";
        if (pw1 !== pw2) {
          setStatus("Şifreler eşleşmiyor.", "error");
          render();
          return;
        }
        authMod().changePassword(pw1).then(function (res) {
          if (res && res.error) setStatus(res.error, "error");
          else {
            setStatus("Yönetici şifresi başarıyla güncellendi.", "ok");
            toast("Şifre güncellendi.");
          }
          render();
        });
      });
    }

    // Users: Search & Actions
    var userSearch = $("admin-user-search");
    if (userSearch) {
      userSearch.addEventListener("input", function () {
        adminState.userQuery = userSearch.value || "";
        render();
        var next = $("admin-user-search");
        if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
      });
    }

    var addAdminForm = $("admin-add-admin-form");
    if (addAdminForm) {
      addAdminForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var client = authMod().getClient();
        var email = ($("adm-new-admin-email").value || "").trim().toLowerCase();
        var role = $("adm-new-admin-role").value || "admin";
        client.rpc("admin_upsert_admin", { target_email: email, target_role: role }).then(function (res) {
          if (res.error) setStatus("Eklenemedi: " + res.error.message, "error");
          else setStatus(email + " (" + role + ") yönetici listesine eklendi.", "ok");
          fetchUsersAndAdmins().then(render);
        });
      });
    }

    document.querySelectorAll("[data-user-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var action = btn.getAttribute("data-user-action");
        var uid = btn.getAttribute("data-user-id");
        var email = btn.getAttribute("data-user-email");
        var client = authMod().getClient();
        if (!client) return;

        if (action === "confirm") {
          client.rpc("admin_confirm_user_email", { target_user_id: uid }).then(function (res) {
            if (res.error) setStatus("Hata: " + res.error.message, "error");
            else setStatus("Kullanıcı e-postası onaylandı.", "ok");
            fetchUsersAndAdmins().then(render);
          });
        } else if (action === "unlock-all") {
          var fullMastery = {
            A1: { unlocked: true, passed: true, skippedViaExam: true, quizBest: 100, matchingBest: 100, translationBest: 100 },
            A2: { unlocked: true, passed: true, skippedViaExam: true, quizBest: 100, matchingBest: 100, translationBest: 100 },
            B1: { unlocked: true, passed: true, skippedViaExam: true, quizBest: 100, matchingBest: 100, translationBest: 100 },
            B2: { unlocked: true, passed: false, skippedViaExam: false, quizBest: 0, matchingBest: 0, translationBest: 0 }
          };
          client.rpc("admin_update_user_mastery", { target_user_id: uid, new_mastery: fullMastery }).then(function (res) {
            if (res.error) setStatus("Hata: " + res.error.message, "error");
            else setStatus("Kullanıcının A1–B2 seviyeleri açıldı.", "ok");
            fetchUsersAndAdmins().then(render);
          });
        } else if (action === "reset") {
          var b = bridge();
          var doReset = function () {
            client.rpc("admin_reset_user_progress", { target_user_id: uid }).then(function (res) {
              if (res.error) setStatus("Hata: " + res.error.message, "error");
              else setStatus((email || "Kullanıcı") + " ilerlemesi sıfırlandı.", "ok");
              fetchUsersAndAdmins().then(render);
            });
          };
          if (b && b.openModal) {
            b.openModal({
              title: "İlerlemeyi Sıfırla",
              message: (email || "Bu kullanıcı") + " için tüm çözülen sorular, hatalar ve seviye ilerlemeleri sıfırlanacak.",
              confirmText: "Sıfırla",
              danger: true,
              onConfirm: doReset
            });
          } else {
            doReset();
          }
        } else if (action === "make-admin") {
          client.rpc("admin_upsert_admin", { target_email: email, target_role: "admin" }).then(function (res) {
            if (res.error) setStatus("Hata: " + res.error.message, "error");
            else setStatus(email + " admin yapıldı.", "ok");
            fetchUsersAndAdmins().then(render);
          });
        } else if (action === "remove-admin") {
          client.rpc("admin_remove_admin", { target_email: email }).then(function (res) {
            if (res.error) setStatus("Hata: " + res.error.message, "error");
            else if (res.data && res.data.ok === false) setStatus(res.data.error || "Kaldırılamadı.", "error");
            else setStatus(email + " yönetici yetkisi kaldırıldı.", "ok");
            fetchUsersAndAdmins().then(render);
          });
        }
      });
    });

    // Content Studio
    document.querySelectorAll("[data-content-kind]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        adminState.contentKind = btn.getAttribute("data-content-kind") || "quiz";
        adminState.editingItemId = null;
        setStatus("", "ok");
        render();
      });
    });

    var cCancel = $("btn-admin-cancel-edit");
    if (cCancel) {
      cCancel.addEventListener("click", function () {
        adminState.editingItemId = null;
        render();
      });
    }

    var qPromptEl = $("adm-q-prompt");
    if (qPromptEl) {
      qPromptEl.addEventListener("input", updateLiveDialoguePreview);
      if ($("adm-q-context")) $("adm-q-context").addEventListener("input", updateLiveDialoguePreview);
      if ($("adm-q-unit")) $("adm-q-unit").addEventListener("change", updateLiveDialoguePreview);
    }

    var itemForm = $("admin-item-form");
    if (itemForm) {
      itemForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var Auth = authMod();
        var client = Auth && Auth.getClient ? Auth.getClient() : null;
        var user = Auth && Auth.getUser ? Auth.getUser() : null;
        if (!client) return;

        var kind = adminState.contentKind;
        var id = adminState.editingItemId || ("adm-" + kind.slice(0, 1) + "-" + Date.now().toString(36));
        var level = "A1";
        var unit = null;
        var payload = {};

        if (kind === "matching") {
          level = $("adm-m-level").value || "A1";
          payload = {
            id: id,
            level: level,
            en: ($("adm-m-en").value || "").trim(),
            tr: ($("adm-m-tr").value || "").trim(),
            example: ($("adm-m-ex").value || "").trim(),
            exampleTr: ($("adm-m-extr").value || "").trim()
          };
        } else if (kind === "translation") {
          level = $("adm-t-level").value || "A1";
          var accepted = ($("adm-t-answers").value || "").split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
          if (accepted.length === 0) {
            setStatus("En az bir kabul edilebilir cevap satırı yaz.", "error");
            render();
            return;
          }
          var model = accepted[0];
          var rawWb = ($("adm-t-hint").value || "").trim();
          var wordBank = rawWb
            ? rawWb.split(",").map(function (w) { return w.trim(); }).filter(Boolean)
            : model.replace(/[.,!?]/g, "").split(/\s+/).filter(Boolean);
          var keyTokens = model.toLowerCase().replace(/[.,!?'"]/g, "").split(/\s+/).filter(function (w) { return w.length >= 2; }).slice(0, 6);
          payload = {
            id: id,
            level: level,
            direction: $("adm-t-dir").value || "tr-en",
            source: ($("adm-t-prompt").value || "").trim(),
            model: model,
            accepted: accepted,
            keyTokens: keyTokens,
            wordBank: wordBank,
            grammarNote: ($("adm-t-note").value || "").trim()
          };
        } else {
          level = $("adm-q-level").value || "A1";
          unit = $("adm-q-unit").value || "general";
          payload = {
            id: id,
            level: level,
            unit: unit,
            difficulty: $("adm-q-diff").value || "Orta",
            context: ($("adm-q-context").value || "").trim(),
            prompt: ($("adm-q-prompt").value || "").trim(),
            options: [
              ($("adm-q-opt0").value || "").trim(),
              ($("adm-q-opt1").value || "").trim(),
              ($("adm-q-opt2").value || "").trim(),
              ($("adm-q-opt3").value || "").trim()
            ],
            correctIndex: parseInt($("adm-q-correct").value, 10) || 0,
            rule: ($("adm-q-rule").value || "").trim(),
            explanation: ($("adm-q-exp").value || "").trim()
          };
        }

        client.from("englistudy_custom_items").upsert({
          id: id,
          kind: kind,
          level: level,
          unit: unit,
          payload: payload,
          is_active: true,
          created_by: user ? user.id : null
        }, { onConflict: "id" }).then(function (res) {
          if (res.error) {
            setStatus("Kaydedilemedi: " + res.error.message, "error");
            render();
            return;
          }
          adminState.editingItemId = null;
          setStatus("Öğe kaydedildi ve havuza canlı eklendi (" + id + ").", "ok");
          toast("İçerik kaydedildi.");
          refreshAll();
        });
      });
    }

    var cSearch = $("admin-content-search");
    if (cSearch) {
      cSearch.addEventListener("input", function () {
        adminState.contentQuery = cSearch.value || "";
        render();
        var next = $("admin-content-search");
        if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
      });
    }
    var cLevel = $("admin-content-level");
    if (cLevel) {
      cLevel.addEventListener("change", function () {
        adminState.contentLevelFilter = cLevel.value || "all";
        render();
      });
    }
    var cSource = $("admin-content-source");
    if (cSource) {
      cSource.addEventListener("change", function () {
        adminState.contentSourceFilter = cSource.value || "all";
        render();
      });
    }

    document.querySelectorAll("[data-item-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var action = btn.getAttribute("data-item-action");
        var id = btn.getAttribute("data-item-id");
        var client = authMod().getClient();

        if (action === "edit") {
          adminState.editingItemId = id;
          render();
          root.scrollTo({ top: 140, behavior: "smooth" });
        } else if (action === "toggle-custom") {
          var isAct = btn.getAttribute("data-item-active") === "1";
          client.from("englistudy_custom_items").update({ is_active: !isAct }).eq("id", id).then(function (res) {
            if (res.error) setStatus("Hata: " + res.error.message, "error");
            else setStatus(id + (!isAct ? " aktifleştirildi." : " pasifleştirildi."), "ok");
            refreshAll();
          });
        } else if (action === "delete-custom") {
          client.from("englistudy_custom_items").delete().eq("id", id).then(function (res) {
            if (res.error) setStatus("Hata: " + res.error.message, "error");
            else setStatus(id + " kalıcı olarak silindi.", "ok");
            refreshAll();
          });
        } else if (action === "toggle-static") {
          var list = adminState.settings.disabled_static_ids.slice();
          var idx = list.indexOf(id);
          if (idx === -1) list.push(id);
          else list.splice(idx, 1);
          saveSettingsToDb({ disabled_static_ids: list }, idx === -1 ? (id + " gizlendi.") : (id + " yeniden gösterildi."));
        }
      });
    });

    // System tab
    var expBtn = $("btn-admin-export-json");
    if (expBtn) {
      expBtn.addEventListener("click", function () {
        var payload = JSON.stringify({
          exportedAt: new Date().toISOString(),
          settings: adminState.settings,
          customItems: adminState.customItems
        }, null, 2);
        var blob = new Blob([payload], { type: "application/json;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "englisheesh-admin-export.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast("JSON yedeği indirildi.");
      });
    }
    var clearBtn = $("btn-admin-clear-cache");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        refreshAll().then(function () {
          setStatus("Supabase verileri yeniden yüklendi.", "ok");
          render();
        });
      });
    }
  }

  // Bind dismiss button on announcement bar once
  function bindAnnouncementClose() {
    var closeBtn = $("btn-announcement-close");
    if (!closeBtn) return;
    closeBtn.addEventListener("click", function () {
      adminState.announcementDismissedText = (adminState.settings.announcement_text || "").trim();
      renderAnnouncementBar();
    });
  }

  var api = {
    snapshotStatics: snapshotStatics,
    applySiteBundle: applySiteBundle,
    refreshAll: refreshAll,
    open: open,
    render: render,
    bindAnnouncementClose: bindAnnouncementClose,
    getSettings: function () { return cloneObj(adminState.settings); }
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.Admin = api;
})(typeof window !== "undefined" ? window : globalThis);
