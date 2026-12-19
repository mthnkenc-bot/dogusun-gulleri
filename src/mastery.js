(function (root) {
  "use strict";

  var LEVELS = ["A1", "A2", "B1", "B2"];
  var PILLARS = ["quiz", "matching", "translation", "speaking"];
  var PASS_THRESHOLD = 82;
  var TRANSLATION_PASS_THRESHOLD = 75;
  var TRANSLATION_PASS_POINTS = 750;
  var SPEAKING_SESSION_ITEMS = 6;
  var adminBypass = false;
  var MATCHING_SESSION_PAIRS = 12;
  var TRANSLATION_SESSION_ITEMS = 10;
  var PLACEMENT_CONFIG = {
    quizCount: 6,
    matchingPairs: 6,
    translationCount: 4
  };

  function getPillarThreshold(pillar) {
    return pillar === "translation" ? TRANSLATION_PASS_THRESHOLD : PASS_THRESHOLD;
  }

  function isPlainObject(value) {
    return Boolean(value) && typeof value === "object" && !Array.isArray(value);
  }

  function getLevelIndex(level) {
    if (typeof level !== "string") return -1;
    for (var i = 0; i < LEVELS.length; i++) {
      if (LEVELS[i] === level) return i;
    }
    return -1;
  }

  function isValidLevel(level) {
    return getLevelIndex(level) !== -1;
  }

  function isValidPillar(pillar) {
    if (typeof pillar !== "string") return false;
    for (var i = 0; i < PILLARS.length; i++) {
      if (PILLARS[i] === pillar) return true;
    }
    return false;
  }

  function getNextLevel(level) {
    var idx = getLevelIndex(level);
    if (idx === -1 || idx >= LEVELS.length - 1) return null;
    return LEVELS[idx + 1];
  }

  function pillarScoreKey(pillar) {
    return pillar + "Best";
  }

  function clampPercent(value) {
    if (typeof value !== "number" || !isFinite(value)) return 0;
    if (value <= 0) return 0;
    if (value >= 100) return 100;
    return Math.floor(value);
  }

  function createDefaultLevel(unlocked) {
    var state = {
      unlocked: Boolean(unlocked),
      passed: false,
      skippedViaExam: false
    };
    for (var i = 0; i < PILLARS.length; i++) {
      state[pillarScoreKey(PILLARS[i])] = 0;
    }
    return state;
  }

  function defaultMastery() {
    var state = {};
    for (var i = 0; i < LEVELS.length; i++) {
      state[LEVELS[i]] = createDefaultLevel(i === 0);
    }
    return state;
  }

  function hasAllPillarsPassed(levelState) {
    for (var i = 0; i < PILLARS.length; i++) {
      var p = PILLARS[i];
      var key = pillarScoreKey(p);
      if (clampPercent(levelState[key]) < getPillarThreshold(p)) {
        return false;
      }
    }
    return true;
  }

  function countPillarsPassed(levelState) {
    var count = 0;
    for (var i = 0; i < PILLARS.length; i++) {
      var p = PILLARS[i];
      var key = pillarScoreKey(p);
      if (clampPercent(levelState[key]) >= getPillarThreshold(p)) {
        count++;
      }
    }
    return count;
  }

  function normalizeMastery(raw) {
    var src = isPlainObject(raw) ? raw : {};
    var clean = defaultMastery();
    var i;
    var j;

    for (i = 0; i < LEVELS.length; i++) {
      var lvl = LEVELS[i];
      var rawLevel = isPlainObject(src[lvl]) ? src[lvl] : null;
      var entry = clean[lvl];

      if (rawLevel) {
        for (j = 0; j < PILLARS.length; j++) {
          var key = pillarScoreKey(PILLARS[j]);
          entry[key] = clampPercent(rawLevel[key]);
        }
        entry.unlocked = lvl === "A1" ? true : rawLevel.unlocked === true;
        entry.skippedViaExam = rawLevel.skippedViaExam === true;
        entry.passed = rawLevel.passed === true || entry.skippedViaExam || hasAllPillarsPassed(entry);
      } else {
        entry.unlocked = lvl === "A1";
        entry.skippedViaExam = false;
        entry.passed = false;
      }
    }

    for (i = 0; i < LEVELS.length - 1; i++) {
      if (hasAllPillarsPassed(clean[LEVELS[i]])) {
        clean[LEVELS[i + 1]].unlocked = true;
      }
    }

    clean.A1.unlocked = true;
    return clean;
  }

  function setPassThreshold(val) {
    var num = parseInt(val, 10);
    if (isNaN(num)) return PASS_THRESHOLD;
    if (num < 50) num = 50;
    if (num > 100) num = 100;
    PASS_THRESHOLD = num;
    api.PASS_THRESHOLD = num;
    return PASS_THRESHOLD;
  }

  function setAdminBypass(enabled) {
    adminBypass = Boolean(enabled);
    return adminBypass;
  }

  function isAdminBypass() {
    return adminBypass;
  }

  function isLevelUnlocked(mastery, level) {
    if (!isValidLevel(level)) return false;
    if (adminBypass) return true;
    var m = normalizeMastery(mastery);
    return m[level].unlocked === true;
  }

  function isLevelPassed(mastery, level) {
    if (!isValidLevel(level)) return false;
    var m = normalizeMastery(mastery);
    return m[level].passed === true;
  }

  function getHighestUnlockedLevel(mastery) {
    if (adminBypass) return LEVELS[LEVELS.length - 1];
    var m = normalizeMastery(mastery);
    for (var i = LEVELS.length - 1; i >= 0; i--) {
      if (m[LEVELS[i]].unlocked) {
        return LEVELS[i];
      }
    }
    return "A1";
  }

  function getLevelSummary(mastery, level) {
    if (!isValidLevel(level)) return null;
    var m = normalizeMastery(mastery);
    var entry = m[level];
    var sum = 0;
    var i;

    for (i = 0; i < PILLARS.length; i++) {
      sum += entry[pillarScoreKey(PILLARS[i])];
    }

    return {
      level: level,
      unlocked: adminBypass ? true : entry.unlocked,
      passed: entry.passed,
      skippedViaExam: entry.skippedViaExam,
      pillarsPassed: countPillarsPassed(entry),
      totalPillars: PILLARS.length,
      quizBest: entry.quizBest,
      matchingBest: entry.matchingBest,
      translationBest: entry.translationBest,
      speakingBest: entry.speakingBest || 0,
      overallBestAvg: Math.round(sum / PILLARS.length),
      threshold: PASS_THRESHOLD,
      translationThreshold: TRANSLATION_PASS_THRESHOLD,
      translationPassPoints: TRANSLATION_PASS_POINTS
    };
  }

  function recordPillarScore(mastery, level, pillar, percent) {
    var next = normalizeMastery(mastery);
    var clamped = clampPercent(percent);

    if (!isValidLevel(level) || !isValidPillar(pillar)) {
      return {
        mastery: next,
        level: level,
        pillar: pillar,
        percent: clamped,
        best: 0,
        pillarPassed: false,
        levelJustMastered: false,
        newlyUnlockedLevel: null
      };
    }

    var entry = next[level];
    var key = pillarScoreKey(pillar);
    var prevBest = entry[key];
    var wasPassed = entry.passed === true;
    var best = Math.max(prevBest, clamped);
    var pillarPassed = clamped >= getPillarThreshold(pillar);
    var levelJustMastered = false;
    var newlyUnlockedLevel = null;

    entry[key] = best;

    if (hasAllPillarsPassed(entry)) {
      if (!wasPassed) {
        entry.passed = true;
        levelJustMastered = true;
      }
      var nextLevel = getNextLevel(level);
      if (nextLevel && !next[nextLevel].unlocked) {
        next[nextLevel].unlocked = true;
        newlyUnlockedLevel = nextLevel;
      }
    }

    return {
      mastery: next,
      level: level,
      pillar: pillar,
      percent: clamped,
      best: best,
      pillarPassed: pillarPassed,
      levelJustMastered: levelJustMastered,
      newlyUnlockedLevel: newlyUnlockedLevel
    };
  }

  function recordPlacementResult(mastery, targetLevel, compositePercent) {
    var next = normalizeMastery(mastery);
    var clamped = clampPercent(compositePercent);
    var targetIdx = getLevelIndex(targetLevel);
    var unlockedLevels = [];

    if (targetIdx === -1) {
      return {
        mastery: next,
        targetLevel: targetLevel,
        compositePercent: clamped,
        passed: false,
        unlockedLevels: unlockedLevels
      };
    }

    var passed = clamped >= PASS_THRESHOLD;

    if (passed) {
      for (var i = 0; i <= targetIdx; i++) {
        var lvl = LEVELS[i];
        var entry = next[lvl];

        if (!entry.unlocked) {
          entry.unlocked = true;
          unlockedLevels.push(lvl);
        }

        if (i < targetIdx && !entry.passed) {
          entry.passed = true;
          if (!hasAllPillarsPassed(entry)) {
            entry.skippedViaExam = true;
          }
        }
      }
    }

    return {
      mastery: next,
      targetLevel: targetLevel,
      compositePercent: clamped,
      passed: passed,
      unlockedLevels: unlockedLevels
    };
  }

  function mergeMastery(localM, cloudM) {
    var a = normalizeMastery(localM);
    var b = normalizeMastery(cloudM);
    var merged = defaultMastery();
    var i;
    var j;

    for (i = 0; i < LEVELS.length; i++) {
      var lvl = LEVELS[i];
      var out = merged[lvl];
      var la = a[lvl];
      var cb = b[lvl];

      for (j = 0; j < PILLARS.length; j++) {
        var key = pillarScoreKey(PILLARS[j]);
        out[key] = Math.max(la[key], cb[key]);
      }

      out.unlocked = lvl === "A1" ? true : Boolean(la.unlocked || cb.unlocked);
      out.skippedViaExam = Boolean(la.skippedViaExam || cb.skippedViaExam);
      out.passed = Boolean(la.passed || cb.passed || out.skippedViaExam || hasAllPillarsPassed(out));
    }

    for (i = 0; i < LEVELS.length - 1; i++) {
      if (hasAllPillarsPassed(merged[LEVELS[i]])) {
        merged[LEVELS[i + 1]].unlocked = true;
      }
    }

    merged.A1.unlocked = true;
    return merged;
  }

  var api = {
    LEVELS: LEVELS,
    PILLARS: PILLARS,
    PASS_THRESHOLD: PASS_THRESHOLD,
    TRANSLATION_PASS_THRESHOLD: TRANSLATION_PASS_THRESHOLD,
    TRANSLATION_PASS_POINTS: TRANSLATION_PASS_POINTS,
    SPEAKING_SESSION_ITEMS: SPEAKING_SESSION_ITEMS,
    MATCHING_SESSION_PAIRS: MATCHING_SESSION_PAIRS,
    TRANSLATION_SESSION_ITEMS: TRANSLATION_SESSION_ITEMS,
    PLACEMENT_CONFIG: PLACEMENT_CONFIG,
    getPillarThreshold: getPillarThreshold,
    setPassThreshold: setPassThreshold,
    setAdminBypass: setAdminBypass,
    isAdminBypass: isAdminBypass,
    defaultMastery: defaultMastery,
    normalizeMastery: normalizeMastery,
    isLevelUnlocked: isLevelUnlocked,
    isLevelPassed: isLevelPassed,
    getHighestUnlockedLevel: getHighestUnlockedLevel,
    getLevelSummary: getLevelSummary,
    recordPillarScore: recordPillarScore,
    recordPlacementResult: recordPlacementResult,
    mergeMastery: mergeMastery
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.Mastery = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
