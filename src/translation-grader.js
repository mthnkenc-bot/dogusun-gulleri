(function (root) {
  "use strict";

  var CONTRACTIONS = [
    ["\\bdon't\\b", "do not"],
    ["\\bdoesn't\\b", "does not"],
    ["\\bdidn't\\b", "did not"],
    ["\\bcan't\\b", "cannot"],
    ["\\bwon't\\b", "will not"],
    ["\\bi'm\\b", "i am"],
    ["\\byou're\\b", "you are"],
    ["\\bwe're\\b", "we are"],
    ["\\bthey're\\b", "they are"],
    ["\\bhe's\\b", "he is"],
    ["\\bshe's\\b", "she is"],
    ["\\bit's\\b", "it is"],
    ["\\bthat's\\b", "that is"],
    ["\\bthere's\\b", "there is"],
    ["\\bhere's\\b", "here is"],
    ["\\bwhat's\\b", "what is"],
    ["\\bwho's\\b", "who is"],
    ["\\bwhere's\\b", "where is"],
    ["\\blet's\\b", "let us"],
    ["\\bisn't\\b", "is not"],
    ["\\baren't\\b", "are not"],
    ["\\bwasn't\\b", "was not"],
    ["\\bweren't\\b", "were not"],
    ["\\bhaven't\\b", "have not"],
    ["\\bhasn't\\b", "has not"],
    ["\\bhadn't\\b", "had not"],
    ["\\bwouldn't\\b", "would not"],
    ["\\bshouldn't\\b", "should not"],
    ["\\bcouldn't\\b", "could not"],
    ["\\bmustn't\\b", "must not"],
    ["\\bi've\\b", "i have"],
    ["\\byou've\\b", "you have"],
    ["\\bwe've\\b", "we have"],
    ["\\bthey've\\b", "they have"],
    ["\\bi'll\\b", "i will"],
    ["\\byou'll\\b", "you will"],
    ["\\bwe'll\\b", "we will"],
    ["\\bthey'll\\b", "they will"],
    ["\\bhe'll\\b", "he will"],
    ["\\bshe'll\\b", "she will"],
    ["\\bit'll\\b", "it will"],
    ["\\bi'd\\b", "i would"],
    ["\\byou'd\\b", "you would"],
    ["\\bwe'd\\b", "we would"],
    ["\\bthey'd\\b", "they would"],
    ["\\bhe'd\\b", "he would"],
    ["\\bshe'd\\b", "she would"]
  ];

  var CONTRACTION_REGEXES = [];
  for (var c = 0; c < CONTRACTIONS.length; c++) {
    CONTRACTION_REGEXES.push({
      re: new RegExp(CONTRACTIONS[c][0], "g"),
      to: CONTRACTIONS[c][1]
    });
  }

  function levenshtein(a, b) {
    var s = a == null ? "" : String(a);
    var t = b == null ? "" : String(b);
    var m = s.length;
    var n = t.length;

    if (m === 0) return n;
    if (n === 0) return m;
    if (s === t) return 0;

    var prev = new Array(n + 1);
    var curr = new Array(n + 1);
    var i, j, cost, del, ins, sub, minVal;

    for (j = 0; j <= n; j++) {
      prev[j] = j;
    }

    for (i = 1; i <= m; i++) {
      curr[0] = i;
      for (j = 1; j <= n; j++) {
        cost = s.charAt(i - 1) === t.charAt(j - 1) ? 0 : 1;
        del = prev[j] + 1;
        ins = curr[j - 1] + 1;
        sub = prev[j - 1] + cost;
        minVal = del < ins ? del : ins;
        curr[j] = minVal < sub ? minVal : sub;
      }
      var tmp = prev;
      prev = curr;
      curr = tmp;
    }

    return prev[n];
  }

  function isAdjacentSwap(a, b) {
    if (a.length !== b.length || a.length < 2) return false;
    var diffs = [];
    for (var i = 0; i < a.length; i++) {
      if (a.charAt(i) !== b.charAt(i)) {
        diffs.push(i);
        if (diffs.length > 2) return false;
      }
    }
    if (diffs.length !== 2) return false;
    var i1 = diffs[0];
    var i2 = diffs[1];
    return i2 === i1 + 1 && a.charAt(i1) === b.charAt(i2) && a.charAt(i2) === b.charAt(i1);
  }

  function normalize(text, lang) {
    if (text == null) return "";
    var s = String(text);

    s = s.replace(/[\u2018\u2019\u02BC`]/g, "'");

    if (lang === "tr") {
      s = s.toLocaleLowerCase("tr-TR").replace(/\u0307/g, "");
    } else {
      s = s.toLowerCase();
      for (var i = 0; i < CONTRACTION_REGEXES.length; i++) {
        s = s.replace(CONTRACTION_REGEXES[i].re, CONTRACTION_REGEXES[i].to);
      }
    }

    s = s.replace(/'/g, "");

    if (lang === "tr") {
      s = s.replace(/[^a-z0-9\u00e7\u011f\u0131\u00f6\u015f\u00fc\u00e2\u00ee\u00fb\s]/g, " ");
    } else {
      s = s.replace(/[^a-z0-9\s]/g, " ");
    }

    s = s.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "");
    return s;
  }

  function tokenize(normalizedText) {
    if (!normalizedText) return [];
    return normalizedText.split(" ");
  }

  function matchSingleToken(userToken, targetToken) {
    if (userToken === targetToken) {
      return { matched: true, typo: false };
    }
    if (userToken.length >= 5 && targetToken.length >= 5) {
      if (levenshtein(userToken, targetToken) <= 1 || isAdjacentSwap(userToken, targetToken)) {
        return { matched: true, typo: true };
      }
    }
    return { matched: false, typo: false };
  }

  function computeTokenOverlap(userTokens, candTokens) {
    if (candTokens.length === 0 || userTokens.length === 0) {
      return { ratio: 0, recall: 0, matched: 0, typos: [] };
    }

    var usedUser = {};
    var usedCand = {};
    var matched = 0;
    var typos = [];
    var ci, ui, res;

    // Pass 1: exact matches first so they are preferred over fuzzy matches.
    for (ci = 0; ci < candTokens.length; ci++) {
      for (ui = 0; ui < userTokens.length; ui++) {
        if (!usedUser[ui] && userTokens[ui] === candTokens[ci]) {
          usedCand[ci] = true;
          usedUser[ui] = true;
          matched++;
          break;
        }
      }
    }

    // Pass 2: fuzzy matches (Levenshtein <= 1 or single adjacent swap for length >= 5).
    for (ci = 0; ci < candTokens.length; ci++) {
      if (usedCand[ci]) continue;
      for (ui = 0; ui < userTokens.length; ui++) {
        if (usedUser[ui]) continue;
        res = matchSingleToken(userTokens[ui], candTokens[ci]);
        if (res.matched) {
          usedCand[ci] = true;
          usedUser[ui] = true;
          matched++;
          if (res.typo) {
            typos.push({ typed: userTokens[ui], expected: candTokens[ci] });
          }
          break;
        }
      }
    }

    var recall = matched / candTokens.length;
    var f1 = (2 * matched) / (candTokens.length + userTokens.length);
    return {
      ratio: f1,
      recall: recall,
      matched: matched,
      typos: typos
    };
  }

  function matchPhraseTokens(userTokens, phraseTokens) {
    var plen = phraseTokens.length;
    if (plen === 0) return { matched: false, typos: [] };
    if (plen === 1) {
      for (var i = 0; i < userTokens.length; i++) {
        var r = matchSingleToken(userTokens[i], phraseTokens[0]);
        if (r.matched) {
          return {
            matched: true,
            typos: r.typo ? [{ typed: userTokens[i], expected: phraseTokens[0] }] : []
          };
        }
      }
      return { matched: false, typos: [] };
    }

    var bestTypos = null;
    for (var start = 0; start <= userTokens.length - plen; start++) {
      var allMatch = true;
      var localTypos = [];
      for (var k = 0; k < plen; k++) {
        var mr = matchSingleToken(userTokens[start + k], phraseTokens[k]);
        if (!mr.matched) {
          allMatch = false;
          break;
        }
        if (mr.typo) {
          localTypos.push({ typed: userTokens[start + k], expected: phraseTokens[k] });
        }
      }
      if (allMatch) {
        if (localTypos.length === 0) {
          return { matched: true, typos: [] };
        }
        if (!bestTypos || localTypos.length < bestTypos.length) {
          bestTypos = localTypos;
        }
      }
    }

    if (bestTypos) {
      return { matched: true, typos: bestTypos };
    }
    return { matched: false, typos: [] };
  }

  function formatTypoHint(typos) {
    if (!typos || typos.length === 0) return null;
    var parts = [];
    var seen = {};
    for (var i = 0; i < typos.length; i++) {
      var key = typos[i].typed + "->" + typos[i].expected;
      if (seen[key]) continue;
      seen[key] = true;
      parts.push("\"" + typos[i].typed + "\" \u2192 \"" + typos[i].expected + "\"");
    }
    return "K\u00fc\u00e7\u00fck yaz\u0131m ipucu: " + parts.join(", ");
  }

  function dedupeCandidates(item, targetLang) {
    var raw = [];
    var i;
    if (item && Array.isArray(item.accepted)) {
      for (i = 0; i < item.accepted.length; i++) {
        raw.push(item.accepted[i]);
      }
    }
    if (item && item.model) {
      raw.push(item.model);
    }

    var seen = {};
    var out = [];
    for (i = 0; i < raw.length; i++) {
      var norm = normalize(raw[i], targetLang);
      if (norm && !seen[norm]) {
        seen[norm] = true;
        out.push({
          raw: raw[i],
          norm: norm,
          tokens: tokenize(norm)
        });
      }
    }
    return out;
  }

  function checkKeyTokens(userTokens, keyTokens, targetLang) {
    var matchedCount = 0;
    var missing = [];
    var typos = [];

    for (var i = 0; i < keyTokens.length; i++) {
      var spec = String(keyTokens[i] || "");
      var alts = spec.split("|");
      var found = false;
      var matchedTypos = [];

      for (var a = 0; a < alts.length; a++) {
        var normAlt = normalize(alts[a], targetLang);
        if (!normAlt) continue;
        var altTokens = tokenize(normAlt);
        var res = matchPhraseTokens(userTokens, altTokens);
        if (res.matched) {
          found = true;
          if (res.typos.length === 0) {
            matchedTypos = [];
            break;
          }
          matchedTypos = res.typos;
        }
      }

      if (found) {
        matchedCount++;
        for (var t = 0; t < matchedTypos.length; t++) {
          typos.push(matchedTypos[t]);
        }
      } else {
        missing.push(spec);
      }
    }

    return {
      matchedCount: matchedCount,
      total: keyTokens.length,
      ratio: keyTokens.length > 0 ? matchedCount / keyTokens.length : 0,
      missing: missing,
      typos: typos
    };
  }

  function grade(userInput, item) {
    var safeItem = item || {};
    var targetLang = safeItem.direction === "tr-en" ? "en" : "tr";
    var sourceLang = safeItem.direction === "tr-en" ? "tr" : "en";
    var model = safeItem.model || "";
    var keyTokens = Array.isArray(safeItem.keyTokens) ? safeItem.keyTokens : [];
    var normUser = normalize(userInput, targetLang);

    if (!normUser) {
      return {
        tier: "wrong",
        score: 0,
        feedback: "Lütfen bir çeviri yaz. (0 / 100 puan)",
        missingTokens: keyTokens.slice(),
        typoHint: null,
        model: model
      };
    }

    // Anti-cheat: verbatim copy of source sentence scores 0
    if (safeItem.source) {
      var normSrc = normalize(safeItem.source, sourceLang);
      var normUserAsSrc = normalize(userInput, sourceLang);
      if (normSrc && normUserAsSrc === normSrc) {
        return {
          tier: "wrong",
          score: 0,
          feedback: "Kaynak cümleyi aynen yapıştırdın; hedef dile çevirmelisin. (0 / 100 puan)",
          missingTokens: keyTokens.slice(),
          typoHint: null,
          model: model
        };
      }
    }

    var candidates = dedupeCandidates(safeItem, targetLang);
    var userTokens = tokenize(normUser);
    var i;

    for (i = 0; i < candidates.length; i++) {
      if (normUser === candidates[i].norm) {
        return {
          tier: "exact",
          score: 100,
          feedback: "Kusursuz! %100 doğru çeviri. (100 / 100 puan)",
          missingTokens: [],
          typoHint: null,
          model: model
        };
      }
    }

    var keyCheck = checkKeyTokens(userTokens, keyTokens, targetLang);
    var bestOverlap = { ratio: 0, recall: 0, matched: 0, typos: [] };
    var bestCharSim = 0;
    var bestScoreRaw = 0;

    for (i = 0; i < candidates.length; i++) {
      var cand = candidates[i];
      var ov = computeTokenOverlap(userTokens, cand.tokens);
      var maxLen = Math.max(normUser.length, cand.norm.length);
      var charSim = maxLen > 0 ? Math.max(0, 1 - levenshtein(normUser, cand.norm) / maxLen) : 0;

      var blended = keyCheck.total > 0
        ? (0.45 * ov.ratio + 0.35 * keyCheck.ratio + 0.20 * charSim)
        : (0.65 * ov.ratio + 0.35 * charSim);

      // Damp random character overlap when zero meaningful tokens matched
      if (ov.matched === 0 && keyCheck.matchedCount === 0) {
        blended = blended * 0.25;
      }

      if (
        blended > bestScoreRaw ||
        (blended === bestScoreRaw && ov.typos.length < bestOverlap.typos.length)
      ) {
        bestScoreRaw = blended;
        bestOverlap = ov;
        bestCharSim = charSim;
      }
    }

    // Near-exact full match with tiny typo
    if (bestOverlap.ratio >= 0.94 && (keyCheck.total === 0 || keyCheck.missing.length === 0)) {
      var exactTypoHint = formatTypoHint(bestOverlap.typos);
      return {
        tier: "exact",
        score: 100,
        feedback: exactTypoHint
          ? "Harika! Çevirin doğru, sadece küçük bir yazım hatası var. (100 / 100 puan)"
          : "Harika! Çevirin doğru. (100 / 100 puan)",
        missingTokens: [],
        typoHint: exactTypoHint,
        model: model
      };
    }

    var allTypos = bestOverlap.typos.length > 0 ? bestOverlap.typos : keyCheck.typos;
    var typoPenalty = Math.min(6, allTypos.length * 2);
    var score = Math.round(bestScoreRaw * 100) - typoPenalty;
    if (score < 0) score = 0;
    if (score > 99) score = 99;

    var typoHint = formatTypoHint(allTypos);
    var tier = score >= 85 ? "exact" : (score >= 55 ? "close" : "wrong");
    var feedback;
    if (tier === "exact") {
      feedback = "Çok iyi! %" + score + " doğruluk. (" + score + " / 100 puan)";
    } else if (tier === "close") {
      feedback = "Yakın çeviri! %" + score + " doğruluk — örnek cümleyi incele. (" + score + " / 100 puan)";
    } else if (score > 0) {
      feedback = "Kısmi eşleşme: %" + score + " doğruluk. (" + score + " / 100 puan)";
    } else {
      feedback = "Çeviri hedef anlamla eşleşmedi. Örnek cevabı inceleyip tekrar dene. (0 / 100 puan)";
    }

    return {
      tier: tier,
      score: score,
      feedback: feedback,
      missingTokens: keyCheck.missing,
      typoHint: typoHint,
      model: model,
      charSim: Math.round(bestCharSim * 100)
    };
  }

  var api = {
    normalize: normalize,
    grade: grade,
    levenshtein: levenshtein
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.TranslationGrader = api;

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
