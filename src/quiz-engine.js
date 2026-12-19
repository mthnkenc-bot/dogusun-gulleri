(function (root) {
  "use strict";

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function toLookup(list) {
    var map = {};
    if (!Array.isArray(list)) return map;
    for (var i = 0; i < list.length; i++) {
      map[list[i]] = true;
    }
    return map;
  }

  function getPoolStats(questions, seenIds, mistakeIds, unitFilter, levelFilter) {
    var seenMap = toLookup(seenIds);
    var mistakeMap = toLookup(mistakeIds);
    var byUnit = {};
    var byLevel = { A1: 0, A2: 0, B1: 0, B2: 0 };
    var total = 0;
    var seen = 0;
    var remaining = 0;
    var mistakes = 0;
    var lvl = levelFilter && levelFilter !== "all" ? levelFilter : null;

    for (var i = 0; i < questions.length; i++) {
      var q = questions[i];
      var qLevel = q.level || "A2";
      if (byLevel[qLevel] !== undefined) byLevel[qLevel]++;

      if (!byUnit[q.unit]) {
        byUnit[q.unit] = { total: 0, seen: 0, remaining: 0, mistakes: 0 };
      }

      var isSeen = Boolean(seenMap[q.id]);
      var isMistake = Boolean(mistakeMap[q.id]);

      if (!lvl || qLevel === lvl) {
        byUnit[q.unit].total++;
        if (isSeen) byUnit[q.unit].seen++;
        else byUnit[q.unit].remaining++;
        if (isMistake) byUnit[q.unit].mistakes++;
      }

      if ((!unitFilter || unitFilter === "all" || q.unit === unitFilter) && (!lvl || qLevel === lvl)) {
        total++;
        if (isSeen) seen++;
        else remaining++;
        if (isMistake) mistakes++;
      }
    }

    return {
      total: total,
      seen: seen,
      remaining: remaining,
      mistakes: mistakes,
      byUnit: byUnit,
      byLevel: byLevel
    };
  }

  function buildQuiz(opts) {
    var questions = opts.questions || [];
    var seenMap = toLookup(opts.seenIds);
    var mistakeMap = toLookup(opts.mistakeIds);
    var mode = opts.mode || "practice";
    var unitFilter = opts.unitFilter || "all";
    var levelFilter = opts.levelFilter || "all";
    var count = typeof opts.count === "number" && opts.count > 0 ? opts.count : 10;

    var candidates = questions.filter(function (q) {
      if (unitFilter !== "all" && q.unit !== unitFilter) {
        return false;
      }
      if (levelFilter !== "all" && (q.level || "A2") !== levelFilter) {
        return false;
      }
      if (mode === "mistakes") {
        return Boolean(mistakeMap[q.id]);
      }
      return !seenMap[q.id];
    });

    return shuffle(candidates).slice(0, count);
  }

  function computeGrade(percent) {
    if (percent >= 90) return "S";
    if (percent >= 80) return "A";
    if (percent >= 65) return "B";
    if (percent >= 50) return "C";
    return "D";
  }

  function gradeQuiz(quizQuestions, answers, elapsedSeconds) {
    var items = [];
    var correct = 0;
    var wrong = 0;
    var blank = 0;

    for (var i = 0; i < quizQuestions.length; i++) {
      var q = quizQuestions[i];
      var userIndex = answers && typeof answers[q.id] === "number" ? answers[q.id] : null;
      var status;

      if (userIndex === null || userIndex === undefined) {
        status = "blank";
        blank++;
      } else if (userIndex === q.correctIndex) {
        status = "correct";
        correct++;
      } else {
        status = "wrong";
        wrong++;
      }

      items.push({
        question: q,
        userIndex: userIndex,
        status: status
      });
    }

    var total = quizQuestions.length;
    var percent = total > 0 ? Math.round((correct / total) * 100) : 0;

    return {
      correct: correct,
      wrong: wrong,
      blank: blank,
      total: total,
      percent: percent,
      grade: computeGrade(percent),
      elapsedSeconds: Math.max(0, Math.round(elapsedSeconds || 0)),
      items: items
    };
  }

  function formatDuration(seconds) {
    var s = Math.max(0, Math.round(seconds || 0));
    var mins = Math.floor(s / 60);
    var secs = s % 60;
    return String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
  }

  function formatShareText(result, meta) {
    var brand = (meta && meta.brand) || "Englisheesh";
    var course = (meta && meta.course) || "A1–B2 Pratik";
    return [
      brand + " · " + course,
      "Not: " + result.grade + " (%" + result.percent + ") — " + result.correct + "/" + result.total + " Doğru",
      "Doğru: " + result.correct + " · Yanlış: " + result.wrong + " · Boş: " + result.blank + " · Süre: " + formatDuration(result.elapsedSeconds)
    ].join("\n");
  }

  var api = {
    shuffle: shuffle,
    getPoolStats: getPoolStats,
    buildQuiz: buildQuiz,
    gradeQuiz: gradeQuiz,
    formatDuration: formatDuration,
    formatShareText: formatShareText
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.Engine = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
