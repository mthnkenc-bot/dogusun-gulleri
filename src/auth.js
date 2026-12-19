(function (root) {
  "use strict";

  var PREVIEW_STORAGE_KEY = "englistudy_preview_user_v1";
  var PROGRESS_TABLE = "englistudy_progress";
  var MAX_HISTORY = 30;

  var supabaseClient = null;
  var authSubscription = null;
  var currentUser = null;
  var adminState = { isAdmin: false, role: null, checked: false };
  var adminCheckSeq = 0;
  var authListeners = [];
  var initialized = false;

  function getConfig() {
    var cfg = root && root.EngliStudyConfig;
    return cfg && typeof cfg === "object" ? cfg : {};
  }

  function isConfigured() {
    var cfg = getConfig();
    var url = typeof cfg.supabaseUrl === "string" ? cfg.supabaseUrl.trim() : "";
    var key = typeof cfg.supabaseAnonKey === "string" ? cfg.supabaseAnonKey.trim() : "";
    return url.indexOf("https://") === 0 && key.length > 20;
  }

  function hasSdk() {
    return Boolean(root && root.supabase && typeof root.supabase.createClient === "function");
  }

  function getRedirectUrl() {
    var cfg = getConfig();
    if (typeof cfg.redirectTo === "string" && cfg.redirectTo.trim()) {
      return cfg.redirectTo.trim();
    }
    if (root && root.location && root.location.origin && root.location.origin !== "null") {
      return root.location.origin + (root.location.pathname || "/");
    }
    return undefined;
  }

  function sanitizeIds(list) {
    if (!Array.isArray(list)) return [];
    var seen = {};
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var id = list[i];
      if (typeof id === "string" && id && !seen[id]) {
        seen[id] = true;
        out.push(id);
      }
    }
    return out;
  }

  function sanitizeHistory(list) {
    if (!Array.isArray(list)) return [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var entry = list[i];
      if (entry && typeof entry === "object" && !Array.isArray(entry)) {
        out.push(entry);
      }
    }
    return out;
  }

  function deriveNameFromEmail(email) {
    if (typeof email !== "string" || !email) return "Öğrenci";
    var local = email.split("@")[0] || "Öğrenci";
    return local.replace(/[._-]+/g, " ").trim() || "Öğrenci";
  }

  function normalizeSupabaseUser(rawUser) {
    if (!rawUser || !rawUser.id) return null;
    var meta = rawUser.user_metadata && typeof rawUser.user_metadata === "object"
      ? rawUser.user_metadata
      : {};
    var email = typeof rawUser.email === "string" ? rawUser.email : "";
    var displayName = meta.display_name || meta.full_name || meta.name || deriveNameFromEmail(email);
    return {
      id: String(rawUser.id),
      email: email,
      displayName: String(displayName).trim() || "Öğrenci",
      isPreview: false
    };
  }

  function loadPreviewUser() {
    try {
      if (!root || !root.localStorage) return null;
      var raw = root.localStorage.getItem(PREVIEW_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || !parsed.id) return null;
      return {
        id: String(parsed.id),
        email: typeof parsed.email === "string" ? parsed.email : "",
        displayName: typeof parsed.displayName === "string" && parsed.displayName.trim()
          ? parsed.displayName.trim()
          : deriveNameFromEmail(parsed.email),
        isPreview: true
      };
    } catch (e) {
      return null;
    }
  }

  function savePreviewUser(user) {
    try {
      if (!root || !root.localStorage) return;
      root.localStorage.setItem(PREVIEW_STORAGE_KEY, JSON.stringify({
        id: user.id,
        email: user.email,
        displayName: user.displayName,
        isPreview: true
      }));
    } catch (e) {
      // Ignore storage errors
    }
  }

  function clearPreviewUser() {
    try {
      if (!root || !root.localStorage) return;
      root.localStorage.removeItem(PREVIEW_STORAGE_KEY);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function localizeAuthError(error) {
    if (!error) return null;
    var msg = typeof error === "string" ? error : (error.message || "");
    var lower = msg.toLowerCase();

    if (lower.indexOf("invalid login credentials") !== -1) {
      return "E-posta veya şifre hatalı. Lütfen kontrol edip tekrar deneyin.";
    }
    if (lower.indexOf("email not confirmed") !== -1) {
      return "E-posta adresiniz henüz doğrulanmamış. Gelen kutunuzu kontrol edin.";
    }
    if (lower.indexOf("user already registered") !== -1 || lower.indexOf("already been registered") !== -1) {
      return "Bu e-posta adresi zaten kayıtlı. Giriş Yap sekmesini kullanın.";
    }
    if (lower.indexOf("password should be at least") !== -1 || lower.indexOf("weak password") !== -1) {
      return "Şifre en az 6 karakter olmalıdır.";
    }
    if (lower.indexOf("invalid format") !== -1 || lower.indexOf("unable to validate email") !== -1) {
      return "Lütfen geçerli bir e-posta adresi girin.";
    }
    if (lower.indexOf("rate limit") !== -1 || lower.indexOf("too many requests") !== -1) {
      return "Çok fazla deneme yapıldı. Lütfen biraz bekleyip tekrar deneyin.";
    }
    if (lower.indexOf("failed to fetch") !== -1 || lower.indexOf("network") !== -1) {
      return "Bağlantı kurulamadı. İnternet bağlantınızı kontrol edin.";
    }
    if (lower.indexOf("provider is not enabled") !== -1) {
      return "Bu giriş yöntemi Supabase panelinde henüz etkinleştirilmemiş.";
    }
    return msg || "Kimlik doğrulama sırasında bir hata oluştu.";
  }

  function notifyListeners(user) {
    currentUser = user || null;
    if (!currentUser || currentUser.isPreview) {
      adminState = { isAdmin: false, role: null, checked: true };
    }
    for (var i = 0; i < authListeners.length; i++) {
      try {
        authListeners[i](currentUser);
      } catch (e) {
        // Keep other listeners running
      }
    }
  }

  function resetAdminState() {
    adminCheckSeq++;
    adminState = { isAdmin: false, role: null, checked: true };
  }

  function refreshAdminStatus() {
    var seq = ++adminCheckSeq;
    if (!isConfigured() || !currentUser || currentUser.isPreview) {
      adminState = { isAdmin: false, role: null, checked: true };
      return Promise.resolve({ isAdmin: false, role: null, checked: true });
    }
    var client = ensureClient();
    if (!client) {
      adminState = { isAdmin: false, role: null, checked: true };
      return Promise.resolve({ isAdmin: false, role: null, checked: true });
    }
    return client.rpc("englistudy_check_admin")
      .then(function (result) {
        if (seq !== adminCheckSeq) return adminState;
        if (result && !result.error && result.data && result.data.is_admin) {
          adminState = {
            isAdmin: true,
            role: result.data.role || "admin",
            checked: true
          };
        } else {
          adminState = { isAdmin: false, role: null, checked: true };
        }
        for (var i = 0; i < authListeners.length; i++) {
          try {
            authListeners[i](currentUser);
          } catch (e) {}
        }
        return adminState;
      })
      .catch(function () {
        if (seq !== adminCheckSeq) return adminState;
        adminState = { isAdmin: false, role: null, checked: true };
        return adminState;
      });
  }

  function isAdmin() {
    return Boolean(currentUser && !currentUser.isPreview && adminState.isAdmin);
  }

  function getAdminRole() {
    return isAdmin() ? (adminState.role || "admin") : null;
  }

  function getClient() {
    return ensureClient();
  }

  function changePassword(newPassword) {
    var clean = typeof newPassword === "string" ? newPassword : "";
    if (clean.length < 6) {
      return Promise.resolve({ error: "Şifre en az 6 karakter olmalıdır." });
    }
    if (!isConfigured() || !currentUser || currentUser.isPreview) {
      return Promise.resolve({ error: "Şifre güncellemek için gerçek Supabase oturumu gerekli." });
    }
    var client = ensureClient();
    if (!client) {
      return Promise.resolve({ error: "Supabase istemcisi yüklenemedi." });
    }
    return client.auth.updateUser({ password: clean })
      .then(function (result) {
        if (result && result.error) {
          return { error: localizeAuthError(result.error) };
        }
        return { error: null };
      })
      .catch(function (err) {
        return { error: localizeAuthError(err) };
      });
  }

  function fetchPublicSiteBundle() {
    if (!isConfigured()) {
      return Promise.resolve({ settings: null, items: [], error: null });
    }
    var client = ensureClient();
    if (!client) {
      return Promise.resolve({ settings: null, items: [], error: null });
    }
    var settingsReq = client.from("englistudy_settings")
      .select("id, guest_free_tests, pass_threshold, hero_video_id, hero_video_start, announcement_text, announcement_active, disabled_static_ids, updated_at")
      .eq("id", 1)
      .maybeSingle();
    var itemsReq = client.from("englistudy_custom_items")
      .select("id, kind, level, unit, payload, is_active, created_at, updated_at")
      .order("created_at", { ascending: true });

    return Promise.all([settingsReq, itemsReq])
      .then(function (results) {
        var sRes = results[0] || {};
        var iRes = results[1] || {};
        return {
          settings: (!sRes.error && sRes.data) ? sRes.data : null,
          items: (!iRes.error && Array.isArray(iRes.data)) ? iRes.data : [],
          error: sRes.error || iRes.error || null
        };
      })
      .catch(function (err) {
        return { settings: null, items: [], error: err };
      });
  }

  function ensureClient() {
    if (!isConfigured()) return null;
    if (!hasSdk()) return null;
    if (!supabaseClient) {
      var cfg = getConfig();
      supabaseClient = root.supabase.createClient(
        cfg.supabaseUrl.trim(),
        cfg.supabaseAnonKey.trim(),
        {
          auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
          }
        }
      );
    }
    return supabaseClient;
  }

  function init(onAuthChange) {
    if (typeof onAuthChange === "function" && authListeners.indexOf(onAuthChange) === -1) {
      authListeners.push(onAuthChange);
    }

    if (initialized) {
      if (typeof onAuthChange === "function") {
        onAuthChange(currentUser);
      }
      return Promise.resolve(currentUser);
    }
    initialized = true;

    if (isConfigured()) {
      var client = ensureClient();
      if (!client) {
        var fallbackPreview = loadPreviewUser();
        notifyListeners(fallbackPreview);
        return Promise.resolve(fallbackPreview);
      }

      if (authSubscription && typeof authSubscription.unsubscribe === "function") {
        authSubscription.unsubscribe();
      }

      var listenerResult = client.auth.onAuthStateChange(function (_event, session) {
        var nextUser = session && session.user ? normalizeSupabaseUser(session.user) : null;
        if (nextUser) {
          clearPreviewUser();
          var prevId = currentUser ? currentUser.id : null;
          notifyListeners(nextUser);
          if (nextUser.id !== prevId || !adminState.checked) {
            refreshAdminStatus();
          }
        } else {
          resetAdminState();
          notifyListeners(null);
        }
      });

      if (listenerResult && listenerResult.data && listenerResult.data.subscription) {
        authSubscription = listenerResult.data.subscription;
      }

      return client.auth.getSession()
        .then(function (result) {
          var session = result && result.data ? result.data.session : null;
          var nextUser = session && session.user ? normalizeSupabaseUser(session.user) : null;
          notifyListeners(nextUser);
          if (nextUser) {
            return refreshAdminStatus().then(function () { return nextUser; });
          }
          return nextUser;
        })
        .catch(function () {
          resetAdminState();
          notifyListeners(null);
          return null;
        });
    }

    var previewUser = loadPreviewUser();
    notifyListeners(previewUser);
    return Promise.resolve(previewUser);
  }

  function getUser() {
    if (!currentUser) return null;
    return {
      id: currentUser.id,
      email: currentUser.email,
      displayName: currentUser.displayName,
      isPreview: Boolean(currentUser.isPreview)
    };
  }

  function isAuthenticated() {
    return Boolean(currentUser);
  }

  function signUp(email, password, displayName) {
    var cleanEmail = typeof email === "string" ? email.trim() : "";
    var cleanPassword = typeof password === "string" ? password : "";
    var cleanName = typeof displayName === "string" && displayName.trim()
      ? displayName.trim()
      : deriveNameFromEmail(cleanEmail);

    if (!cleanEmail || cleanEmail.indexOf("@") === -1) {
      return Promise.resolve({
        user: null,
        needsEmailConfirm: false,
        error: "Lütfen geçerli bir e-posta adresi girin."
      });
    }
    if (cleanPassword.length < 6) {
      return Promise.resolve({
        user: null,
        needsEmailConfirm: false,
        error: "Şifre en az 6 karakter olmalıdır."
      });
    }

    if (!isConfigured()) {
      return Promise.resolve({
        user: null,
        needsEmailConfirm: false,
        error: "Supabase anahtarları henüz tanımlanmadı. Yerel Önizleme modunu kullanabilirsiniz."
      });
    }

    var client = ensureClient();
    if (!client) {
      return Promise.resolve({
        user: null,
        needsEmailConfirm: false,
        error: "Supabase istemci kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edin."
      });
    }

    var redirectTo = getRedirectUrl();
    var options = {
      data: {
        display_name: cleanName
      }
    };
    if (redirectTo) {
      options.emailRedirectTo = redirectTo;
    }

    return client.auth.signUp({
      email: cleanEmail,
      password: cleanPassword,
      options: options
    })
      .then(function (result) {
        if (result.error) {
          return {
            user: null,
            needsEmailConfirm: false,
            error: localizeAuthError(result.error)
          };
        }
        var data = result.data || {};
        var normalized = data.user ? normalizeSupabaseUser(data.user) : null;
        var hasSession = Boolean(data.session && data.session.user);
        if (hasSession && normalized) {
          clearPreviewUser();
          notifyListeners(normalized);
          return refreshAdminStatus().then(function () {
            return {
              user: normalized,
              needsEmailConfirm: false,
              error: null
            };
          });
        }
        return {
          user: normalized,
          needsEmailConfirm: Boolean(normalized && !hasSession),
          error: null
        };
      })
      .catch(function (err) {
        return {
          user: null,
          needsEmailConfirm: false,
          error: localizeAuthError(err)
        };
      });
  }

  function signIn(email, password) {
    var cleanEmail = typeof email === "string" ? email.trim() : "";
    var cleanPassword = typeof password === "string" ? password : "";

    if (!cleanEmail || !cleanPassword) {
      return Promise.resolve({
        user: null,
        error: "E-posta ve şifre alanlarını doldurun."
      });
    }

    if (!isConfigured()) {
      return Promise.resolve({
        user: null,
        error: "Supabase anahtarları henüz tanımlanmadı. Yerel Önizleme modunu kullanabilirsiniz."
      });
    }

    var client = ensureClient();
    if (!client) {
      return Promise.resolve({
        user: null,
        error: "Supabase istemci kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edin."
      });
    }

    return client.auth.signInWithPassword({
      email: cleanEmail,
      password: cleanPassword
    })
      .then(function (result) {
        if (result.error) {
          return {
            user: null,
            error: localizeAuthError(result.error)
          };
        }
        var normalized = result.data && result.data.user
          ? normalizeSupabaseUser(result.data.user)
          : null;
        if (normalized) {
          clearPreviewUser();
          notifyListeners(normalized);
          return refreshAdminStatus().then(function () {
            return {
              user: normalized,
              error: null
            };
          });
        }
        return {
          user: normalized,
          error: null
        };
      })
      .catch(function (err) {
        return {
          user: null,
          error: localizeAuthError(err)
        };
      });
  }

  function signInWithGoogle() {
    if (!isConfigured()) {
      return Promise.resolve({
        error: "Google ile giriş için config/supabase-config.js dosyasına Supabase Project URL ve Anon Key ekleyin."
      });
    }

    var client = ensureClient();
    if (!client) {
      return Promise.resolve({
        error: "Supabase istemci kütüphanesi yüklenemedi. İnternet bağlantınızı kontrol edin."
      });
    }

    var redirectTo = getRedirectUrl();
    var params = {
      provider: "google"
    };
    if (redirectTo) {
      params.options = { redirectTo: redirectTo };
    }

    return client.auth.signInWithOAuth(params)
      .then(function (result) {
        if (result && result.error) {
          return { error: localizeAuthError(result.error) };
        }
        return { error: null };
      })
      .catch(function (err) {
        return { error: localizeAuthError(err) };
      });
  }

  function signInPreviewLocal(displayName, email) {
    var cleanEmail = typeof email === "string" && email.trim()
      ? email.trim()
      : "onizleme@englistudy.local";
    var cleanName = typeof displayName === "string" && displayName.trim()
      ? displayName.trim()
      : deriveNameFromEmail(cleanEmail);

    var previewUser = {
      id: "preview-" + cleanEmail.toLowerCase().replace(/[^a-z0-9]/g, "-").slice(0, 24),
      email: cleanEmail,
      displayName: cleanName,
      isPreview: true
    };
    savePreviewUser(previewUser);
    notifyListeners(previewUser);
    return previewUser;
  }

  function signOut() {
    clearPreviewUser();
    resetAdminState();

    if (isConfigured()) {
      var client = ensureClient();
      if (client) {
        return client.auth.signOut()
          .then(function () {
            notifyListeners(null);
            return { error: null };
          })
          .catch(function (err) {
            notifyListeners(null);
            return { error: localizeAuthError(err) };
          });
      }
    }

    notifyListeners(null);
    return Promise.resolve({ error: null });
  }

  function pullCloudProgress() {
    if (!isConfigured() || !currentUser || currentUser.isPreview) {
      return Promise.resolve(null);
    }

    var client = ensureClient();
    if (!client) {
      return Promise.resolve(null);
    }

    return client.from(PROGRESS_TABLE)
      .select("seen_ids, mistake_ids, history, mastery, preferences, updated_at")
      .eq("user_id", currentUser.id)
      .maybeSingle()
      .then(function (result) {
        if (result.error || !result.data) {
          return null;
        }
        return {
          seenIds: sanitizeIds(result.data.seen_ids),
          mistakeIds: sanitizeIds(result.data.mistake_ids),
          history: sanitizeHistory(result.data.history).slice(-MAX_HISTORY),
          mastery: result.data.mastery && typeof result.data.mastery === "object" ? result.data.mastery : null,
          preferences: result.data.preferences && typeof result.data.preferences === "object" ? result.data.preferences : null
        };
      })
      .catch(function () {
        return null;
      });
  }

  function pushCloudProgress(state) {
    if (!isConfigured() || !currentUser || currentUser.isPreview || !state) {
      return Promise.resolve(false);
    }

    var client = ensureClient();
    if (!client) {
      return Promise.resolve(false);
    }

    var payload = {
      user_id: currentUser.id,
      display_name: currentUser.displayName || null,
      seen_ids: sanitizeIds(state.seenIds),
      mistake_ids: sanitizeIds(state.mistakeIds),
      history: sanitizeHistory(state.history).slice(-MAX_HISTORY),
      mastery: state.mastery && typeof state.mastery === "object" ? state.mastery : {},
      updated_at: new Date().toISOString()
    };
    if (state.preferences && typeof state.preferences === "object") {
      payload.preferences = state.preferences;
    }

    return client.from(PROGRESS_TABLE)
      .upsert(payload, { onConflict: "user_id" })
      .then(function (result) {
        return !result.error;
      })
      .catch(function () {
        return false;
      });
  }

  function saveUserPreferences(prefs) {
    if (!isConfigured() || !currentUser || currentUser.isPreview || !prefs || typeof prefs !== "object") {
      return Promise.resolve(false);
    }
    var client = ensureClient();
    if (!client) return Promise.resolve(false);
    return client.from(PROGRESS_TABLE)
      .upsert({
        user_id: currentUser.id,
        display_name: currentUser.displayName || null,
        preferences: prefs,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id" })
      .then(function (result) { return !result.error; })
      .catch(function () { return false; });
  }

  function pullUserPreferences() {
    if (!isConfigured() || !currentUser || currentUser.isPreview) {
      return Promise.resolve(null);
    }
    var client = ensureClient();
    if (!client) return Promise.resolve(null);
    return client.from(PROGRESS_TABLE)
      .select("preferences")
      .eq("user_id", currentUser.id)
      .maybeSingle()
      .then(function (result) {
        if (result.error || !result.data || !result.data.preferences || typeof result.data.preferences !== "object") {
          return null;
        }
        return result.data.preferences;
      })
      .catch(function () { return null; });
  }

  function historyFingerprint(entry) {
    var date = typeof entry.date === "string" ? entry.date : "";
    var mode = typeof entry.mode === "string" ? entry.mode : "";
    var total = typeof entry.total === "number" ? entry.total : "";
    var correct = typeof entry.correct === "number" ? entry.correct : "";
    var wrong = typeof entry.wrong === "number" ? entry.wrong : "";
    var blank = typeof entry.blank === "number" ? entry.blank : "";
    var elapsed = typeof entry.elapsedSeconds === "number" ? entry.elapsedSeconds : "";
    return [date, mode, total, correct, wrong, blank, elapsed].join("|");
  }

  function parseHistoryTime(entry) {
    if (!entry || typeof entry.date !== "string") return 0;
    var ts = Date.parse(entry.date);
    return isNaN(ts) ? 0 : ts;
  }

  function mergeProgress(localState, cloudState) {
    var local = localState && typeof localState === "object" ? localState : {};
    var cloud = cloudState && typeof cloudState === "object" ? cloudState : {};

    // Union of seen IDs (local order first, then cloud additions)
    var seenIds = sanitizeIds(
      sanitizeIds(local.seenIds).concat(sanitizeIds(cloud.seenIds))
    );

    // Deduplicate and sort history chronologically, capped at MAX_HISTORY
    var combinedHistory = sanitizeHistory(local.history).concat(sanitizeHistory(cloud.history));
    var historyMap = {};
    var dedupedHistory = [];
    for (var i = 0; i < combinedHistory.length; i++) {
      var item = combinedHistory[i];
      var key = historyFingerprint(item);
      if (!historyMap[key]) {
        historyMap[key] = true;
        dedupedHistory.push(item);
      }
    }

    dedupedHistory.sort(function (a, b) {
      return parseHistoryTime(a) - parseHistoryTime(b);
    });

    // Track any question IDs explicitly graduated in recent history entries
    var graduatedLatest = {};
    for (var h = 0; h < dedupedHistory.length; h++) {
      var hEntry = dedupedHistory[h];
      if (Array.isArray(hEntry.graduatedIds)) {
        var hTime = parseHistoryTime(hEntry);
        for (var g = 0; g < hEntry.graduatedIds.length; g++) {
          var gid = hEntry.graduatedIds[g];
          if (typeof gid === "string" && gid) {
            if (!graduatedLatest[gid] || hTime >= graduatedLatest[gid]) {
              graduatedLatest[gid] = hTime;
            }
          }
        }
      }
    }

    // Track latest wrong/blank timestamp if present on history entries
    var missedLatest = {};
    for (var m = 0; m < dedupedHistory.length; m++) {
      var mEntry = dedupedHistory[m];
      if (Array.isArray(mEntry.missedIds)) {
        var mTime = parseHistoryTime(mEntry);
        for (var r = 0; r < mEntry.missedIds.length; r++) {
          var mid = mEntry.missedIds[r];
          if (typeof mid === "string" && mid) {
            if (!missedLatest[mid] || mTime >= missedLatest[mid]) {
              missedLatest[mid] = mTime;
            }
          }
        }
      }
    }

    // Union of mistake IDs, dropping only those graduated more recently than missed
    var rawMistakes = sanitizeIds(
      sanitizeIds(local.mistakeIds).concat(sanitizeIds(cloud.mistakeIds))
    );
    var mistakeIds = rawMistakes.filter(function (id) {
      if (!Object.prototype.hasOwnProperty.call(graduatedLatest, id)) return true;
      var lastMissed = Object.prototype.hasOwnProperty.call(missedLatest, id) ? missedLatest[id] : 0;
      return lastMissed > graduatedLatest[id];
    });

    var merged = {
      seenIds: seenIds,
      mistakeIds: mistakeIds,
      history: dedupedHistory.slice(-MAX_HISTORY)
    };

    var M = root.INGStudio && root.INGStudio.Mastery;
    if (M && typeof M.mergeMastery === "function") {
      merged.mastery = M.mergeMastery(local.mastery, cloud.mastery);
    } else if (local.mastery || cloud.mastery) {
      merged.mastery = local.mastery || cloud.mastery;
    }

    if (typeof local.soundEnabled === "boolean") {
      merged.soundEnabled = local.soundEnabled;
    } else if (typeof cloud.soundEnabled === "boolean") {
      merged.soundEnabled = cloud.soundEnabled;
    }

    return merged;
  }

  var api = {
    PREVIEW_STORAGE_KEY: PREVIEW_STORAGE_KEY,
    init: init,
    isConfigured: isConfigured,
    getClient: getClient,
    getUser: getUser,
    isAuthenticated: isAuthenticated,
    isAdmin: isAdmin,
    getAdminRole: getAdminRole,
    refreshAdminStatus: refreshAdminStatus,
    changePassword: changePassword,
    fetchPublicSiteBundle: fetchPublicSiteBundle,
    signUp: signUp,
    signIn: signIn,
    signInWithGoogle: signInWithGoogle,
    signInPreviewLocal: signInPreviewLocal,
    signOut: signOut,
    pullCloudProgress: pullCloudProgress,
    pushCloudProgress: pushCloudProgress,
    saveUserPreferences: saveUserPreferences,
    pullUserPreferences: pullUserPreferences,
    mergeProgress: mergeProgress
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.Auth = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
