(function (root) {
  "use strict";

  function normalizeText(text) {
    var G = root.INGStudio && root.INGStudio.TranslationGrader;
    if (G && typeof G.normalize === "function") {
      return G.normalize(text, "en");
    }
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function levenshtein(a, b) {
    var G = root.INGStudio && root.INGStudio.TranslationGrader;
    if (G && typeof G.levenshtein === "function") return G.levenshtein(a, b);
    var m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    var prev = [], curr = [];
    for (var j = 0; j <= n; j++) prev[j] = j;
    for (var i = 1; i <= m; i++) {
      curr[0] = i;
      for (var k = 1; k <= n; k++) {
        var cost = a[i - 1] === b[k - 1] ? 0 : 1;
        curr[k] = Math.min(prev[k] + 1, curr[k - 1] + 1, prev[k - 1] + cost);
      }
      var tmp = prev; prev = curr; curr = tmp;
    }
    return prev[n];
  }

  function evaluateOne(transcript, targetText, targetNorm, targetTokens, rawWords) {
    var spNorm = normalizeText(transcript);
    if (!spNorm) {
      return {
        score: 0,
        transcript: transcript || "",
        wordStates: rawWords.map(function (w) { return { word: w, ok: false }; })
      };
    }

    var spTokens = spNorm.split(" ").filter(Boolean);
    var usedSp = {};
    var matchedCount = 0;
    var wordStates = [];

    for (var i = 0; i < targetTokens.length; i++) {
      var tw = targetTokens[i];
      var foundIdx = -1;
      for (var j = 0; j < spTokens.length; j++) {
        if (usedSp[j]) continue;
        if (spTokens[j] === tw) {
          foundIdx = j;
          break;
        }
      }
      if (foundIdx === -1 && tw.length >= 4) {
        for (var k = 0; k < spTokens.length; k++) {
          if (usedSp[k]) continue;
          if (spTokens[k].length >= 4 && levenshtein(spTokens[k], tw) <= 1) {
            foundIdx = k;
            break;
          }
        }
      }
      if (foundIdx !== -1) {
        usedSp[foundIdx] = true;
        matchedCount++;
      }
      wordStates.push({ word: rawWords[i] || tw, ok: foundIdx !== -1 });
    }

    var recall = targetTokens.length ? matchedCount / targetTokens.length : 0;
    var f1 = (targetTokens.length + spTokens.length) > 0
      ? (2 * matchedCount) / (targetTokens.length + spTokens.length)
      : 0;
    var maxLen = Math.max(spNorm.length, targetNorm.length);
    var charSim = maxLen > 0 ? Math.max(0, 1 - levenshtein(spNorm, targetNorm) / maxLen) : 0;

    var rawScore = 0.55 * recall + 0.25 * f1 + 0.20 * charSim;
    if (matchedCount === 0) rawScore *= 0.2;
    var score = Math.round(Math.max(0, Math.min(1, rawScore)) * 100);
    if (spNorm === targetNorm) score = 100;

    return {
      score: score,
      transcript: transcript,
      wordStates: wordStates
    };
  }

  function grade(alternatives, targetText) {
    var list = Array.isArray(alternatives)
      ? alternatives
      : (typeof alternatives === "string" ? [alternatives] : []);
    var rawWords = String(targetText || "").trim().split(/\s+/).filter(Boolean);
    var targetNorm = normalizeText(targetText);
    var targetTokens = targetNorm ? targetNorm.split(" ").filter(Boolean) : [];

    var best = {
      score: 0,
      transcript: "",
      wordStates: rawWords.map(function (w) { return { word: w, ok: false }; })
    };

    for (var i = 0; i < list.length; i++) {
      var cand = evaluateOne(list[i], targetText, targetNorm, targetTokens, rawWords);
      if (cand.score > best.score) best = cand;
    }

    var passed = best.score >= 82;
    var feedback;
    if (best.score >= 92) feedback = "Harika telaffuz! Cümle neredeyse kusursuz algılandı.";
    else if (best.score >= 82) feedback = "Başarılı! Barajı geçtin, kırmızı kelimelere göz atarak daha da parlatabilirsin.";
    else if (best.score >= 55) feedback = "İyi deneme — kırmızı işaretli kelimeleri yavaşça dinleyip tekrar oku.";
    else if (best.transcript) feedback = "Algılanan ifade hedeften uzak kaldı. Önce 'Dinle' ile hızı takip et ve tekrar dene.";
    else feedback = "Mikrofondan net bir ses alınamadı. Tekrar deneyebilirsin.";

    return {
      score: best.score,
      passed: passed,
      bestTranscript: best.transcript,
      wordStates: best.wordStates,
      feedback: feedback
    };
  }

  var api = {
    grade: grade,
    normalizeText: normalizeText
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.SpeakingGrader = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
