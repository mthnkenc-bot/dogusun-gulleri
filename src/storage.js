(function (root) {
  "use strict";

  var STORAGE_KEY = "englistudy_progress_v1";
  var LEGACY_STORAGE_KEY = "dogusun_gulleri_ing203_final_v1";
  var DRAFT_KEY = "englistudy_draft_v1";
  var B64URL_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

  function normalizeMastery(raw) {
    var M = root.INGStudio && root.INGStudio.Mastery;
    if (M && typeof M.normalizeMastery === "function") {
      return M.normalizeMastery(raw);
    }
    return raw && typeof raw === "object" ? raw : {
      A1: { unlocked: true, passed: false, skippedViaExam: false, quizBest: 0, matchingBest: 0, translationBest: 0 },
      A2: { unlocked: false, passed: false, skippedViaExam: false, quizBest: 0, matchingBest: 0, translationBest: 0 },
      B1: { unlocked: false, passed: false, skippedViaExam: false, quizBest: 0, matchingBest: 0, translationBest: 0 },
      B2: { unlocked: false, passed: false, skippedViaExam: false, quizBest: 0, matchingBest: 0, translationBest: 0 }
    };
  }

  function defaultState() {
    return {
      seenIds: [],
      mistakeIds: [],
      history: [],
      soundEnabled: true,
      guestTestsCompleted: 0,
      mastery: normalizeMastery(null)
    };
  }

  function sanitizeIds(list) {
    if (!Array.isArray(list)) return [];
    var seen = {};
    var clean = [];
    for (var i = 0; i < list.length; i++) {
      var id = list[i];
      if (typeof id === "string" && id && !seen[id]) {
        seen[id] = true;
        clean.push(id);
      }
    }
    return clean;
  }

  function load() {
    try {
      var raw = root.localStorage.getItem(STORAGE_KEY) || root.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) return defaultState();
      var parsed = JSON.parse(raw);
      return {
        seenIds: sanitizeIds(parsed.seenIds),
        mistakeIds: sanitizeIds(parsed.mistakeIds),
        history: Array.isArray(parsed.history) ? parsed.history.slice(-30) : [],
        soundEnabled: parsed.soundEnabled !== false,
        guestTestsCompleted: typeof parsed.guestTestsCompleted === "number" && parsed.guestTestsCompleted >= 0
          ? Math.floor(parsed.guestTestsCompleted)
          : 0,
        mastery: normalizeMastery(parsed.mastery)
      };
    } catch (e) {
      return defaultState();
    }
  }

  function save(state) {
    try {
      root.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // localStorage disabled or quota exceeded; keep running in memory
    }
    return state;
  }

  function recordResult(state, result, mode, options) {
    var isGuest = Boolean(options && options.isGuest);
    var next = {
      seenIds: sanitizeIds(state.seenIds),
      mistakeIds: sanitizeIds(state.mistakeIds),
      history: Array.isArray(state.history) ? state.history.slice(-29) : [],
      soundEnabled: state.soundEnabled !== false,
      guestTestsCompleted: (typeof state.guestTestsCompleted === "number" ? state.guestTestsCompleted : 0) + (isGuest ? 1 : 0),
      mastery: normalizeMastery(state.mastery)
    };

    var seenMap = {};
    for (var i = 0; i < next.seenIds.length; i++) {
      seenMap[next.seenIds[i]] = true;
    }

    var mistakeMap = {};
    for (var j = 0; j < next.mistakeIds.length; j++) {
      mistakeMap[next.mistakeIds[j]] = true;
    }

    var graduatedIds = [];

    for (var k = 0; k < result.items.length; k++) {
      var item = result.items[k];
      var qid = item.question.id;

      if (mode !== "mistakes" && !seenMap[qid]) {
        seenMap[qid] = true;
        next.seenIds.push(qid);
      }

      if (item.status === "wrong" || item.status === "blank") {
        if (!mistakeMap[qid]) {
          mistakeMap[qid] = true;
          next.mistakeIds.push(qid);
        }
      } else if (item.status === "correct" && mode === "mistakes" && mistakeMap[qid]) {
        delete mistakeMap[qid];
        graduatedIds.push(qid);
      }
    }

    if (graduatedIds.length > 0) {
      next.mistakeIds = next.mistakeIds.filter(function (id) {
        return Boolean(mistakeMap[id]);
      });
    }

    next.history.push({
      date: new Date().toISOString(),
      mode: mode,
      correct: result.correct,
      wrong: result.wrong,
      blank: result.blank,
      total: result.total,
      percent: result.percent,
      grade: result.grade,
      elapsedSeconds: result.elapsedSeconds
    });

    save(next);
    return {
      state: next,
      graduatedIds: graduatedIds
    };
  }

  function resetPool(state) {
    var next = {
      seenIds: [],
      mistakeIds: sanitizeIds(state.mistakeIds),
      history: Array.isArray(state.history) ? state.history.slice() : [],
      soundEnabled: state.soundEnabled !== false,
      guestTestsCompleted: typeof state.guestTestsCompleted === "number" ? state.guestTestsCompleted : 0,
      mastery: normalizeMastery(state.mastery)
    };
    return save(next);
  }

  function resetUnitPool(state, unitQuestionIds) {
    var removeMap = {};
    if (Array.isArray(unitQuestionIds)) {
      for (var i = 0; i < unitQuestionIds.length; i++) {
        removeMap[unitQuestionIds[i]] = true;
      }
    }
    var next = {
      seenIds: sanitizeIds(state.seenIds).filter(function (id) {
        return !removeMap[id];
      }),
      mistakeIds: sanitizeIds(state.mistakeIds),
      history: Array.isArray(state.history) ? state.history.slice() : [],
      soundEnabled: state.soundEnabled !== false,
      guestTestsCompleted: typeof state.guestTestsCompleted === "number" ? state.guestTestsCompleted : 0,
      mastery: normalizeMastery(state.mastery)
    };
    return save(next);
  }

  function updateMastery(state, nextMastery) {
    var next = {
      seenIds: sanitizeIds(state.seenIds),
      mistakeIds: sanitizeIds(state.mistakeIds),
      history: Array.isArray(state.history) ? state.history.slice(-30) : [],
      soundEnabled: state.soundEnabled !== false,
      guestTestsCompleted: typeof state.guestTestsCompleted === "number" ? state.guestTestsCompleted : 0,
      mastery: normalizeMastery(nextMastery)
    };
    return save(next);
  }

  function incrementGuestCount(state) {
    var next = {
      seenIds: sanitizeIds(state.seenIds),
      mistakeIds: sanitizeIds(state.mistakeIds),
      history: Array.isArray(state.history) ? state.history.slice(-30) : [],
      soundEnabled: state.soundEnabled !== false,
      guestTestsCompleted: (typeof state.guestTestsCompleted === "number" ? state.guestTestsCompleted : 0) + 1,
      mastery: normalizeMastery(state.mastery)
    };
    return save(next);
  }

  function resetAll(keepGuestCount) {
    clearDraft();
    var prevGuest = 0;
    if (keepGuestCount) {
      var cur = load();
      prevGuest = typeof cur.guestTestsCompleted === "number" ? cur.guestTestsCompleted : 0;
    }
    var fresh = defaultState();
    fresh.guestTestsCompleted = prevGuest;
    return save(fresh);
  }

  function clearDraft() {
    try {
      root.localStorage.removeItem(DRAFT_KEY);
    } catch (e) {
      // Ignore storage errors
    }
  }

  function saveDraft(quiz) {
    if (!quiz || !Array.isArray(quiz.questions) || quiz.questions.length === 0) {
      return null;
    }
    var base = typeof quiz.elapsedBase === "number" && quiz.elapsedBase >= 0 ? quiz.elapsedBase : 0;
    var sinceStart = typeof quiz.startedAt === "number"
      ? Math.max(0, Math.floor((Date.now() - quiz.startedAt) / 1000))
      : 0;
    var limitSeconds = typeof quiz.limitSeconds === "number" && quiz.limitSeconds >= 0 ? quiz.limitSeconds : 0;
    var elapsedSeconds = base + sinceStart;
    if (quiz.mode === "exam" && limitSeconds > 0 && elapsedSeconds > limitSeconds) {
      elapsedSeconds = limitSeconds;
    }
    var remainingSeconds = quiz.mode === "exam" && limitSeconds > 0
      ? Math.max(0, limitSeconds - elapsedSeconds)
      : (typeof quiz.remainingSeconds === "number" ? quiz.remainingSeconds : 0);

    var questionIds = [];
    for (var i = 0; i < quiz.questions.length; i++) {
      if (quiz.questions[i] && typeof quiz.questions[i].id === "string") {
        questionIds.push(quiz.questions[i].id);
      }
    }

    var cleanAnswers = {};
    if (quiz.answers && typeof quiz.answers === "object") {
      Object.keys(quiz.answers).forEach(function (k) {
        if (typeof quiz.answers[k] === "number" && !isNaN(quiz.answers[k])) {
          cleanAnswers[k] = quiz.answers[k];
        }
      });
    }

    var cleanFlagged = {};
    if (quiz.flagged && typeof quiz.flagged === "object") {
      Object.keys(quiz.flagged).forEach(function (k) {
        if (quiz.flagged[k]) {
          cleanFlagged[k] = true;
        }
      });
    }

    var payload = {
      mode: quiz.mode === "exam" || quiz.mode === "mistakes" ? quiz.mode : "practice",
      unitFilter: typeof quiz.unitFilter === "string" && quiz.unitFilter ? quiz.unitFilter : "all",
      questionIds: questionIds,
      index: typeof quiz.index === "number" && quiz.index >= 0 ? Math.floor(quiz.index) : 0,
      answers: cleanAnswers,
      flagged: cleanFlagged,
      elapsedSeconds: elapsedSeconds,
      limitSeconds: limitSeconds,
      remainingSeconds: remainingSeconds,
      savedAt: Date.now()
    };

    try {
      root.localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
    } catch (e) {
      // Ignore storage errors
    }
    return payload;
  }

  function loadDraft() {
    try {
      var raw = root.localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;
      if (typeof parsed.mode !== "string") return null;
      if (!Array.isArray(parsed.questionIds) || parsed.questionIds.length === 0) return null;
      for (var i = 0; i < parsed.questionIds.length; i++) {
        if (typeof parsed.questionIds[i] !== "string" || !parsed.questionIds[i]) return null;
      }
      if (typeof parsed.index !== "number" || isNaN(parsed.index)) return null;
      if (!parsed.answers || typeof parsed.answers !== "object" || Array.isArray(parsed.answers)) return null;
      if (!parsed.flagged || typeof parsed.flagged !== "object" || Array.isArray(parsed.flagged)) return null;
      if (typeof parsed.elapsedSeconds !== "number" || isNaN(parsed.elapsedSeconds)) return null;
      if (typeof parsed.limitSeconds !== "number" || isNaN(parsed.limitSeconds)) return null;
      if (typeof parsed.remainingSeconds !== "number" || isNaN(parsed.remainingSeconds)) return null;
      if (typeof parsed.savedAt !== "number" || isNaN(parsed.savedAt)) return null;

      return {
        mode: parsed.mode === "exam" || parsed.mode === "mistakes" ? parsed.mode : "practice",
        unitFilter: typeof parsed.unitFilter === "string" && parsed.unitFilter ? parsed.unitFilter : "all",
        questionIds: sanitizeIds(parsed.questionIds),
        index: Math.max(0, Math.floor(parsed.index)),
        answers: parsed.answers,
        flagged: parsed.flagged,
        elapsedSeconds: Math.max(0, Math.floor(parsed.elapsedSeconds)),
        limitSeconds: Math.max(0, Math.floor(parsed.limitSeconds)),
        remainingSeconds: Math.max(0, Math.floor(parsed.remainingSeconds)),
        savedAt: parsed.savedAt
      };
    } catch (e) {
      return null;
    }
  }

  function bytesToBase64Url(bytes) {
    var out = "";
    for (var i = 0; i < bytes.length; i += 3) {
      var b0 = bytes[i];
      var hasB1 = i + 1 < bytes.length;
      var hasB2 = i + 2 < bytes.length;
      var b1 = hasB1 ? bytes[i + 1] : 0;
      var b2 = hasB2 ? bytes[i + 2] : 0;
      var triple = (b0 << 16) | (b1 << 8) | b2;

      out += B64URL_ALPHABET.charAt((triple >> 18) & 63);
      out += B64URL_ALPHABET.charAt((triple >> 12) & 63);
      if (hasB1) out += B64URL_ALPHABET.charAt((triple >> 6) & 63);
      if (hasB2) out += B64URL_ALPHABET.charAt(triple & 63);
    }
    return out;
  }

  function base64UrlToBytes(str) {
    if (typeof str !== "string" || !str) return null;
    var rem = str.length % 4;
    if (rem === 1) return null;

    var bytes = [];
    for (var i = 0; i < str.length; i += 4) {
      var c0 = B64URL_ALPHABET.indexOf(str.charAt(i));
      var c1 = B64URL_ALPHABET.indexOf(str.charAt(i + 1));
      var c2 = i + 2 < str.length ? B64URL_ALPHABET.indexOf(str.charAt(i + 2)) : -1;
      var c3 = i + 3 < str.length ? B64URL_ALPHABET.indexOf(str.charAt(i + 3)) : -1;

      if (c0 === -1 || c1 === -1) return null;
      if (i + 2 < str.length && c2 === -1) return null;
      if (i + 3 < str.length && c3 === -1) return null;

      var v2 = c2 === -1 ? 0 : c2;
      var v3 = c3 === -1 ? 0 : c3;
      if (c2 === -1 && (c1 & 15) !== 0) return null;
      if (c2 !== -1 && c3 === -1 && (c2 & 3) !== 0) return null;
      var triple = (c0 << 18) | (c1 << 12) | (v2 << 6) | v3;

      bytes.push((triple >> 16) & 255);
      if (c2 !== -1) bytes.push((triple >> 8) & 255);
      if (c3 !== -1) bytes.push(triple & 255);
    }
    return bytes;
  }

  function exportProgress(state, questions) {
    var list = Array.isArray(questions) ? questions : [];
    var byteLen = Math.ceil(list.length / 8);
    var seenBytes = new Array(byteLen);
    var mistakeBytes = new Array(byteLen);
    for (var z = 0; z < byteLen; z++) {
      seenBytes[z] = 0;
      mistakeBytes[z] = 0;
    }

    var seenMap = {};
    var seenIds = sanitizeIds(state && state.seenIds);
    for (var s = 0; s < seenIds.length; s++) seenMap[seenIds[s]] = true;

    var mistakeMap = {};
    var mistakeIds = sanitizeIds(state && state.mistakeIds);
    for (var m = 0; m < mistakeIds.length; m++) mistakeMap[mistakeIds[m]] = true;

    for (var i = 0; i < list.length; i++) {
      var qid = list[i] && list[i].id;
      if (!qid) continue;
      var byteIdx = i >> 3;
      var bitMask = 1 << (i & 7);
      if (seenMap[qid]) seenBytes[byteIdx] |= bitMask;
      if (mistakeMap[qid]) mistakeBytes[byteIdx] |= bitMask;
    }

    var payload = [1, byteLen];
    for (var a = 0; a < byteLen; a++) payload.push(seenBytes[a]);
    for (var b = 0; b < byteLen; b++) payload.push(mistakeBytes[b]);

    var sum = 0;
    for (var c = 0; c < payload.length; c++) {
      sum = (sum + payload[c]) & 255;
    }
    payload.push(sum);

    return "ES1-" + bytesToBase64Url(payload);
  }

  function parseProgressCode(rawInput, questions) {
    var fail = { ok: false, error: "Geçersiz veya eksik ilerleme kodu." };
    if (typeof rawInput !== "string") return fail;

    var text = rawInput.trim();
    var hashIdx = text.indexOf("#save=");
    if (hashIdx !== -1) {
      text = text.slice(hashIdx + 6);
      var stopMatch = text.match(/^([^\s&#]+)/);
      text = stopMatch ? stopMatch[1] : "";
    }

    if (text.indexOf("ES1-") !== 0 && text.indexOf("DG1-") !== 0) return fail;
    var encoded = text.slice(4);
    var bytes = base64UrlToBytes(encoded);
    if (!bytes || bytes.length < 3) return fail;

    var version = bytes[0];
    var byteLen = bytes[1];
    if (version !== 1 || bytes.length !== 3 + byteLen * 2) return fail;

    var sum = 0;
    for (var c = 0; c < bytes.length - 1; c++) {
      sum = (sum + bytes[c]) & 255;
    }
    if (sum !== bytes[bytes.length - 1]) return fail;

    var list = Array.isArray(questions) ? questions : [];
    var seenIds = [];
    var mistakeIds = [];
    for (var i = 0; i < list.length; i++) {
      var byteIdx = i >> 3;
      if (byteIdx >= byteLen) break;
      var bitMask = 1 << (i & 7);
      var qid = list[i] && list[i].id;
      if (!qid) continue;
      if (bytes[2 + byteIdx] & bitMask) {
        seenIds.push(qid);
      }
      if (bytes[2 + byteLen + byteIdx] & bitMask) {
        mistakeIds.push(qid);
      }
    }

    return {
      ok: true,
      seenIds: seenIds,
      mistakeIds: mistakeIds,
      seenCount: seenIds.length,
      mistakeCount: mistakeIds.length
    };
  }

  function importProgress(rawInput, currentState, questions) {
    var parsed = parseProgressCode(rawInput, questions);
    if (!parsed.ok) return parsed;

    clearDraft();
    var next = {
      seenIds: sanitizeIds(parsed.seenIds),
      mistakeIds: sanitizeIds(parsed.mistakeIds),
      history: Array.isArray(currentState && currentState.history) ? currentState.history.slice(-30) : [],
      soundEnabled: currentState ? currentState.soundEnabled !== false : true,
      guestTestsCompleted: currentState && typeof currentState.guestTestsCompleted === "number" ? currentState.guestTestsCompleted : 0,
      mastery: normalizeMastery(currentState && currentState.mastery)
    };
    save(next);
    return {
      ok: true,
      state: next,
      seenCount: parsed.seenCount,
      mistakeCount: parsed.mistakeCount
    };
  }

  var api = {
    STORAGE_KEY: STORAGE_KEY,
    DRAFT_KEY: DRAFT_KEY,
    load: load,
    save: save,
    recordResult: recordResult,
    resetPool: resetPool,
    resetUnitPool: resetUnitPool,
    resetAll: resetAll,
    loadDraft: loadDraft,
    saveDraft: saveDraft,
    clearDraft: clearDraft,
    exportProgress: exportProgress,
    parseProgressCode: parseProgressCode,
    importProgress: importProgress,
    updateMastery: updateMastery,
    incrementGuestCount: incrementGuestCount
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.Storage = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
