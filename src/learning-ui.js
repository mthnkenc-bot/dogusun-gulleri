(function (root) {
  "use strict";

  function $(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function bridge() {
    return root.INGStudio && root.INGStudio.AppBridge;
  }

  function masteryMod() {
    return root.INGStudio && root.INGStudio.Mastery;
  }

  function graderMod() {
    return root.INGStudio && root.INGStudio.TranslationGrader;
  }

  function playSound(kind, ok) {
    var b = bridge();
    var st = b ? b.getState() : null;
    var on = !st || st.soundEnabled !== false;
    var s = root.INGStudio && root.INGStudio.Effects && root.INGStudio.Effects.Sound;
    if (!s) return;
    if (kind === "click") s.click(on);
    else if (kind === "select") s.select(on);
    else if (kind === "finish") s.finish(on, ok);
  }

  function getActiveLevel() {
    var M = masteryMod();
    var b = bridge();
    var st = b ? b.getState() : null;
    var m = st && st.mastery;
    var preferred = b && b.getSelectedLevel ? b.getSelectedLevel() : "A1";
    if (preferred && preferred !== "all" && M && M.isLevelUnlocked(m, preferred)) {
      return preferred;
    }
    return M ? M.getHighestUnlockedLevel(m) : "A1";
  }

  function makeUnlockBannerHtml(levelJustMastered, newlyUnlockedLevel, level, pillarLabel, pct) {
    var M = masteryMod();
    var thr = M ? M.PASS_THRESHOLD : 82;
    if (newlyUnlockedLevel) {
      return (
        '<div class="level-unlock-banner">' +
          '<strong>' + esc(level) + ' tamamlandı · ' + esc(newlyUnlockedLevel) + ' kilidi açıldı!</strong>' +
          '<p>Dört beceride de (Test, Eşleştirme, Çeviri 750/1000 ve Telaffuz) barajı geçtin. Artık ' + esc(newlyUnlockedLevel) + ' seviyesine erişebilirsin.</p>' +
        '</div>'
      );
    }
    if (levelJustMastered) {
      return (
        '<div class="level-unlock-banner">' +
          '<strong>Tebrikler! ' + esc(level) + ' seviyesinde ustalaştın.</strong>' +
          '<p>' + esc(pillarLabel) + ' görevinde %' + pct + ' ile tüm eşikleri tamamladın.</p>' +
        '</div>'
      );
    }
    return "";
  }

  // =========================================================================
  // 1. CEFR MASTERY LADDER (Lobby)
  // =========================================================================
  function renderLadder() {
    var mount = $("cefr-ladder-mount");
    var M = masteryMod();
    var b = bridge();
    if (!mount || !M || !b) return;

    var st = b.getState();
    var mastery = st.mastery;
    var activeLvl = getActiveLevel();
    var highest = M.getHighestUnlockedLevel(mastery);

    var cardsHtml = M.LEVELS.map(function (lvl) {
      var sum = M.getLevelSummary(mastery, lvl);
      var cls = ["cefr-card"];
      if (sum.unlocked) cls.push("is-unlocked");
      else cls.push("is-locked");
      if (sum.passed) cls.push("is-passed");
      if (lvl === activeLvl && sum.unlocked) cls.push("is-active");

      var statusTag = sum.passed
        ? '<span class="pill" style="color:var(--correct);border-color:var(--correct-border);">' + (sum.skippedViaExam ? "Sınavla Açıldı" : "Tamamlandı ✓") + '</span>'
        : (sum.unlocked
          ? '<span class="pill pill-accent">Açık</span>'
          : '<span class="cefr-lock-badge">🔒 Kilitli</span>');

      var pillarRow = function (label, score, thresholdOverride, extraText) {
        var thr = typeof thresholdOverride === "number" ? thresholdOverride : M.PASS_THRESHOLD;
        var pass = score >= thr;
        return (
          '<div class="cefr-pillar-row' + (pass ? " is-pass" : "") + '">' +
            '<div class="cefr-pillar-row-head">' +
              '<span>' + esc(label) + '</span>' +
              '<span>' + (extraText ? esc(extraText) : ('%' + score + ' / %' + thr)) + (pass ? " ✓" : "") + '</span>' +
            '</div>' +
            '<div class="cefr-pillar-bar"><span class="cefr-pillar-bar-fill" style="width:' + Math.min(100, score) + '%"></span></div>' +
          '</div>'
        );
      };

      var actionsHtml;
      if (sum.unlocked) {
        actionsHtml =
          '<div class="cefr-card-actions" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;">' +
            '<button class="btn btn-secondary" type="button" data-ladder-action="quiz" data-ladder-level="' + lvl + '">Test</button>' +
            '<button class="btn btn-secondary" type="button" data-ladder-action="matching" data-ladder-level="' + lvl + '">Eşleştir</button>' +
            '<button class="btn btn-secondary" type="button" data-ladder-action="translation" data-ladder-level="' + lvl + '">Çeviri</button>' +
            '<button class="btn btn-secondary" type="button" data-ladder-action="speaking" data-ladder-level="' + lvl + '">Telaffuz</button>' +
          '</div>';
      } else {
        actionsHtml =
          '<div class="cefr-card-actions">' +
            '<button class="cefr-unlock-btn" type="button" data-ladder-action="placement" data-ladder-level="' + lvl + '">Hızlı Atlama Sınavı →</button>' +
          '</div>';
      }

      return (
        '<article class="' + cls.join(" ") + '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
            '<span class="cefr-level-tag">' + lvl + '</span>' +
            statusTag +
          '</div>' +
          '<div class="cefr-pillars-list">' +
            pillarRow("Test", sum.quizBest) +
            pillarRow("Kelime Eşleştirme", sum.matchingBest) +
            pillarRow("Cümle Çevirisi", sum.translationBest, sum.translationThreshold || 75, (sum.translationBest * 10) + " / 1000") +
            pillarRow("Sesli Telaffuz", sum.speakingBest || 0) +
          '</div>' +
          actionsHtml +
        '</article>'
      );
    }).join("");

    mount.innerHTML =
      '<div class="cefr-ladder">' +
        '<div class="cefr-ladder-head">' +
          '<div>' +
            '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>SEVİYE MERDİVENİ · 4 BECERİ</span></div>' +
            '<h2>A1\'den B2\'ye ilerle</h2>' +
            '<p>Bir üst seviyeyi açmak için <strong>Test (%' + M.PASS_THRESHOLD + ')</strong>, <strong>Kelime Eşleştirme (%' + M.PASS_THRESHOLD + ')</strong>, <strong>Cümle Çevirisi (750 / 1000 puan)</strong> ve <strong>Sesli Telaffuz (%' + M.PASS_THRESHOLD + ')</strong> eşiklerini geç.</p>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">' +
            '<span class="pill pill-accent">Aktif En Üst: ' + highest + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="cefr-ladder-grid">' + cardsHtml + '</div>' +
      '</div>';
  }

  // =========================================================================
  // 2. KELIME ESLESTIRME ARENA (#view-matching)
  // =========================================================================
  var matchState = {
    level: "A1",
    rounds: [],
    roundIndex: 0,
    leftItems: [],
    rightItems: [],
    selectedEnId: null,
    selectedTrId: null,
    matchedIds: {},
    attempts: 0,
    mistakes: 0,
    streak: 0,
    lastMatch: null,
    done: false,
    summaryBanner: ""
  };

  function getMatchingPool(level) {
    var packs = root.EngliStudyLearning && root.EngliStudyLearning.matching;
    return (packs && packs[level]) ? packs[level].slice() : [];
  }

  function startMatching(explicitLevel) {
    var b = bridge();
    var M = masteryMod();
    if (!b || !M) return;

    var level = explicitLevel || getActiveLevel();
    if (!M.isLevelUnlocked(b.getState().mastery, level)) {
      openPlacementPrompt(level);
      return;
    }

    if (!b.checkGuestGate(function () { startMatching(level); })) {
      return;
    }

    var pool = shuffle(getMatchingPool(level)).slice(0, M.MATCHING_SESSION_PAIRS || 12);
    if (pool.length < 6) {
      b.showToast(level + " için yeterli kelime çifti bulunamadı.");
      return;
    }

    matchState = {
      level: level,
      rounds: [pool.slice(0, 6), pool.slice(6, 12)].filter(function (r) { return r.length > 0; }),
      roundIndex: 0,
      leftItems: [],
      rightItems: [],
      selectedEnId: null,
      selectedTrId: null,
      matchedIds: {},
      attempts: 0,
      mistakes: 0,
      streak: 0,
      lastMatch: null,
      done: false,
      summaryBanner: ""
    };

    setupMatchRound(0);
    renderMatching();
    b.switchView("matching");
    playSound("click");
  }

  function setupMatchRound(idx) {
    matchState.roundIndex = idx;
    var items = matchState.rounds[idx] || [];
    matchState.leftItems = shuffle(items);
    matchState.rightItems = shuffle(items);
    matchState.selectedEnId = null;
    matchState.selectedTrId = null;
    matchState.matchedIds = {};
  }

  function renderMatchingLevelChips() {
    var b = bridge();
    var M = masteryMod();
    if (!b || !M) return "";
    var mastery = b.getState().mastery;
    return '<div class="level-filter-row" id="matching-level-chips">' +
      M.LEVELS.map(function (lvl) {
        var unlocked = M.isLevelUnlocked(mastery, lvl);
        var act = lvl === matchState.level;
        return '<button class="level-chip' + (act ? " is-active" : "") + '" type="button" data-match-level="' + lvl + '">' +
          (unlocked ? lvl : "🔒 " + lvl) + '</button>';
      }).join("") +
    '</div>';
  }

  function renderMatching() {
    var mount = $("view-matching");
    var M = masteryMod();
    if (!mount || !M) return;

    var totalPairs = matchState.rounds.reduce(function (acc, r) { return acc + r.length; }, 0);
    var accPct = matchState.attempts > 0
      ? Math.max(0, Math.round(((matchState.attempts - matchState.mistakes) / matchState.attempts) * 100))
      : 100;

    if (matchState.done) {
      var passed = accPct >= M.PASS_THRESHOLD;
      mount.innerHTML =
        '<div class="matching-shell">' +
          '<div class="mistakes-header">' +
            '<div>' +
              '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>KELİME EŞLEŞTİRME · ' + esc(matchState.level) + '</span></div>' +
              '<h1>Oturum Tamamlandı</h1>' +
              '<p>Doğruluk oranın <strong>%' + accPct + '</strong> (' + totalPairs + ' çift, ' + matchState.mistakes + ' hata). Eşik: %' + M.PASS_THRESHOLD + '.</p>' +
            '</div>' +
            '<div class="cta-row">' +
              '<button class="btn btn-primary" type="button" id="btn-match-restart">Tekrar Oyna</button>' +
              '<button class="btn btn-secondary" type="button" id="btn-match-goto-trans">Cümle Çevirisine Geç →</button>' +
              '<button class="btn btn-ghost" type="button" id="btn-match-back">Lobiye Dön</button>' +
            '</div>' +
          '</div>' +
          matchState.summaryBanner +
          '<div class="tilt-card" style="padding:24px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">' +
            '<div>' +
              '<div class="score-percent" style="font-size:3rem;">%' + accPct + '</div>' +
              '<div class="score-caption">' + (passed ? "Başarılı! Eşleştirme eşiği geçildi ✓" : "Eşik %" + M.PASS_THRESHOLD + " — biraz daha tekrar ederek geçebilirsin.") + '</div>' +
            '</div>' +
            '<div class="score-breakdown" style="min-width:260px;">' +
              '<div class="mini-stat"><div class="mini-stat-val c">' + totalPairs + '</div><div class="mini-stat-lbl">Çift</div></div>' +
              '<div class="mini-stat"><div class="mini-stat-val w">' + matchState.mistakes + '</div><div class="mini-stat-lbl">Hata</div></div>' +
            '</div>' +
          '</div>' +
        '</div>';
      return;
    }

    var contextHtml = matchState.lastMatch
      ? '<div class="match-context-bar">' +
          '<div class="match-context-en"><strong>' + esc(matchState.lastMatch.en) + '</strong> · ' + esc(matchState.lastMatch.example) + '</div>' +
          '<div class="match-context-tr">' + esc(matchState.lastMatch.exampleTr) + '</div>' +
        '</div>'
      : '<div class="match-context-bar">' +
          '<div class="match-context-en">Soldan bir İngilizce kelime, sağdan Türkçe karşılığını seç.</div>' +
          '<div class="match-context-tr">Her doğru eşleşmede gerçek örnek cümle burada görünür.</div>' +
        '</div>';

    var leftHtml = matchState.leftItems.map(function (it) {
      var matched = Boolean(matchState.matchedIds[it.id]);
      var sel = matchState.selectedEnId === it.id;
      return '<button type="button" class="match-tile' + (matched ? " is-matched" : "") + (sel ? " is-selected" : "") + '" data-en-id="' + esc(it.id) + '"' + (matched ? " disabled" : "") + '>' +
        '<span>' + esc(it.en) + '</span><span class="pill" style="font-size:0.7rem;padding:2px 7px;">' + esc(it.pos) + '</span>' +
      '</button>';
    }).join("");

    var rightHtml = matchState.rightItems.map(function (it) {
      var matched = Boolean(matchState.matchedIds[it.id]);
      var sel = matchState.selectedTrId === it.id;
      return '<button type="button" class="match-tile' + (matched ? " is-matched" : "") + (sel ? " is-selected" : "") + '" data-tr-id="' + esc(it.id) + '"' + (matched ? " disabled" : "") + '>' +
        '<span>' + esc(it.tr) + '</span>' +
      '</button>';
    }).join("");

    mount.innerHTML =
      '<div class="matching-shell">' +
        '<div class="mistakes-header">' +
          '<div>' +
            '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>KELİME EŞLEŞTİRME · TUR ' + (matchState.roundIndex + 1) + ' / ' + matchState.rounds.length + '</span></div>' +
            '<h1>' + esc(matchState.level) + ' Kelime Eşleştirme</h1>' +
            '<p>12 çiftlik oturumda en az <strong>%' + M.PASS_THRESHOLD + '</strong> doğruluk hedefle.</p>' +
          '</div>' +
          renderMatchingLevelChips() +
        '</div>' +
        '<div class="matching-hud">' +
          '<span class="pill pill-accent">Doğruluk: %' + accPct + '</span>' +
          '<span class="pill">Seri: ' + matchState.streak + '</span>' +
          '<span class="pill">Hata: ' + matchState.mistakes + '</span>' +
          '<button class="btn btn-ghost" type="button" id="btn-match-back" style="margin-left:auto;">Lobi</button>' +
        '</div>' +
        '<div class="matching-board">' +
          '<div class="match-column">' + leftHtml + '</div>' +
          '<div class="match-column">' + rightHtml + '</div>' +
        '</div>' +
        contextHtml +
      '</div>';
  }

  function evaluateMatchPair() {
    var enId = matchState.selectedEnId;
    var trId = matchState.selectedTrId;
    if (!enId || !trId) return;

    matchState.attempts += 1;
    if (enId === trId) {
      matchState.matchedIds[enId] = true;
      matchState.streak += 1;
      var roundItems = matchState.rounds[matchState.roundIndex] || [];
      for (var i = 0; i < roundItems.length; i++) {
        if (roundItems[i].id === enId) {
          matchState.lastMatch = roundItems[i];
          break;
        }
      }
      matchState.selectedEnId = null;
      matchState.selectedTrId = null;
      playSound("select");

      var matchedCount = Object.keys(matchState.matchedIds).length;
      if (matchedCount >= roundItems.length) {
        if (matchState.roundIndex + 1 < matchState.rounds.length) {
          renderMatching();
          setTimeout(function () {
            setupMatchRound(matchState.roundIndex + 1);
            renderMatching();
          }, 550);
          return;
        }
        finishMatchingSession();
        return;
      }
      renderMatching();
    } else {
      matchState.mistakes += 1;
      matchState.streak = 0;
      var enBtn = $("view-matching").querySelector('[data-en-id="' + enId + '"]');
      var trBtn = $("view-matching").querySelector('[data-tr-id="' + trId + '"]');
      if (enBtn) enBtn.classList.add("is-wrong");
      if (trBtn) trBtn.classList.add("is-wrong");
      setTimeout(function () {
        matchState.selectedEnId = null;
        matchState.selectedTrId = null;
        renderMatching();
      }, 420);
    }
  }

  function finishMatchingSession() {
    var b = bridge();
    var M = masteryMod();
    var accPct = matchState.attempts > 0
      ? Math.max(0, Math.round(((matchState.attempts - matchState.mistakes) / matchState.attempts) * 100))
      : 0;

    var st = b.getState();
    var res = M.recordPillarScore(st.mastery, matchState.level, "matching", accPct);
    st = root.INGStudio.Storage.updateMastery(st, res.mastery);
    b.saveState(st);
    b.markGuestActivityDone();
    b.syncCloud();

    matchState.done = true;
    matchState.summaryBanner = makeUnlockBannerHtml(res.levelJustMastered, res.newlyUnlockedLevel, matchState.level, "Kelime Eşleştirme", accPct);
    playSound("finish", accPct >= M.PASS_THRESHOLD);
    renderMatching();
    if (res.newlyUnlockedLevel) {
      b.showToast(res.newlyUnlockedLevel + " seviyesi açıldı!");
    }
  }

  // =========================================================================
  // 3. CUMLE CEVIRISI STUDYOSU (#view-translation)
  // =========================================================================
  var transState = {
    level: "A1",
    items: [],
    index: 0,
    scores: [],
    currentFeedback: null,
    showWordBank: false,
    draftText: "",
    done: false,
    summaryBanner: ""
  };

  function getTranslationPool(level) {
    var packs = root.EngliStudyLearning && root.EngliStudyLearning.translation;
    return (packs && packs[level]) ? packs[level].slice() : [];
  }

  function startTranslation(explicitLevel) {
    var b = bridge();
    var M = masteryMod();
    if (!b || !M) return;

    var level = explicitLevel || getActiveLevel();
    if (!M.isLevelUnlocked(b.getState().mastery, level)) {
      openPlacementPrompt(level);
      return;
    }

    if (!b.checkGuestGate(function () { startTranslation(level); })) {
      return;
    }

    var pool = getTranslationPool(level);
    var trEn = shuffle(pool.filter(function (i) { return i.direction === "tr-en"; })).slice(0, 5);
    var enTr = shuffle(pool.filter(function (i) { return i.direction === "en-tr"; })).slice(0, 5);
    var items = shuffle(trEn.concat(enTr));
    if (items.length === 0) {
      b.showToast(level + " için çeviri cümlesi bulunamadı.");
      return;
    }

    transState = {
      level: level,
      items: items,
      index: 0,
      scores: [],
      currentFeedback: null,
      showWordBank: false,
      draftText: "",
      done: false,
      summaryBanner: ""
    };

    renderTranslation();
    b.switchView("translation");
    playSound("click");
  }

  function renderTranslationLevelChips() {
    var b = bridge();
    var M = masteryMod();
    if (!b || !M) return "";
    var mastery = b.getState().mastery;
    return '<div class="level-filter-row" id="trans-level-chips">' +
      M.LEVELS.map(function (lvl) {
        var unlocked = M.isLevelUnlocked(mastery, lvl);
        var act = lvl === transState.level;
        return '<button class="level-chip' + (act ? " is-active" : "") + '" type="button" data-trans-level="' + lvl + '">' +
          (unlocked ? lvl : "🔒 " + lvl) + '</button>';
      }).join("") +
    '</div>';
  }

  function renderTranslation() {
    var mount = $("view-translation");
    var M = masteryMod();
    if (!mount || !M) return;

    var totalPoints = transState.scores.reduce(function (a, b) { return a + b; }, 0);
    var maxPoints = transState.items.length * 100;
    var passPoints = Math.round(maxPoints * 0.75);

    if (transState.done) {
      var passed = totalPoints >= passPoints;
      var pctDone = maxPoints > 0 ? Math.floor((totalPoints / maxPoints) * 100) : 0;
      mount.innerHTML =
        '<div class="translation-shell">' +
          '<div class="mistakes-header">' +
            '<div>' +
              '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>CÜMLE ÇEVİRİSİ · ' + esc(transState.level) + '</span></div>' +
              '<h1>Çeviri Oturumu Tamamlandı</h1>' +
              '<p>Toplam puanın <strong>' + totalPoints + ' / ' + maxPoints + '</strong> (%' + pctDone + '). Seviye geçme sınırı: <strong>' + passPoints + ' puan</strong>.</p>' +
            '</div>' +
            '<div class="cta-row">' +
              '<button class="btn btn-primary" type="button" id="btn-trans-restart">Yeni Set Çöz</button>' +
              '<button class="btn btn-ghost" type="button" id="btn-trans-back">Lobiye Dön</button>' +
            '</div>' +
          '</div>' +
          transState.summaryBanner +
          '<div class="tilt-card" style="padding:24px;">' +
            '<div class="score-percent" style="font-size:3rem;">' + totalPoints + ' / ' + maxPoints + '</div>' +
            '<div class="score-caption">' + (passed ? "Başarılı! " + passPoints + " puan barajını geçtin ✓" : "Baraj " + passPoints + " puan — " + (passPoints - totalPoints) + " puan daha gerekli.") + '</div>' +
          '</div>' +
        '</div>';
      return;
    }

    var item = transState.items[transState.index];
    var dirLabel = item.direction === "tr-en" ? "TR → EN · İngilizceye Çevir" : "EN → TR · Türkçeye Çevir";
    var fb = transState.currentFeedback;
    var fbHtml = "";
    if (fb) {
      var fbTitle = fb.tier === "exact"
        ? "Başarılı (+" + fb.score + " / 100 puan)"
        : (fb.tier === "close" ? "Yakın Çeviri (+" + fb.score + " / 100 puan)" : "Kısmi / Eksik (+" + fb.score + " / 100 puan)");
      fbHtml =
        '<div class="translation-feedback is-' + fb.tier + '">' +
          '<strong>' + fbTitle + '</strong>' +
          '<p>' + esc(fb.feedback) + (fb.typoHint ? " · " + esc(fb.typoHint) : "") + '</p>' +
          '<p style="margin-top:6px;"><strong>Örnek cevap:</strong> ' + esc(item.model) + '</p>' +
          '<p style="margin-top:4px;font-size:0.84rem;color:var(--text-secondary);">' + esc(item.grammarNote) + '</p>' +
        '</div>';
    }

    var bankChips = transState.showWordBank
      ? '<div class="word-bank-row">' +
          shuffle(item.wordBank || []).map(function (w) {
            return '<button type="button" class="word-bank-chip" data-wb-word="' + esc(w) + '">' + esc(w) + '</button>';
          }).join("") +
        '</div>'
      : "";

    mount.innerHTML =
      '<div class="translation-shell">' +
        '<div class="mistakes-header">' +
          '<div>' +
            '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>CÜMLE ÇEVİRİSİ · ' + (transState.index + 1) + ' / ' + transState.items.length + '</span></div>' +
            '<h1>' + esc(transState.level) + ' Çeviri Stüdyosu</h1>' +
            '<p>Her cümle doğruluk oranına göre <strong>0–100</strong> arası puanlanır. Toplam <strong>' + maxPoints + '</strong> puandan en az <strong>' + passPoints + ' puan</strong> topla.</p>' +
          '</div>' +
          renderTranslationLevelChips() +
        '</div>' +
        '<div class="matching-hud" style="margin-bottom:14px;">' +
          '<span class="pill pill-accent" id="trans-points-hud">Toplam: ' + totalPoints + ' / ' + maxPoints + ' puan</span>' +
          '<span class="pill">Hedef: ' + passPoints + ' puan</span>' +
        '</div>' +
        '<div class="translation-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
            '<span class="translation-dir-pill">' + dirLabel + '</span>' +
            '<button class="word-bank-toggle" type="button" id="btn-wb-toggle">' + (transState.showWordBank ? "İpuçlarını Gizle" : "Kelime İpucu Göster") + '</button>' +
          '</div>' +
          '<div class="translation-source">' + esc(item.source) + '</div>' +
          bankChips +
          '<textarea class="translation-input" id="trans-input" rows="2" placeholder="' + (item.direction === "tr-en" ? "İngilizce çevirini yaz..." : "Türkçe çevirini yaz...") + '"' + (fb ? " readonly" : "") + '>' + esc(transState.draftText) + '</textarea>' +
          fbHtml +
          '<div class="cta-row" style="justify-content:space-between;">' +
            '<button class="btn btn-ghost" type="button" id="btn-trans-back">Lobi</button>' +
            (fb
              ? '<button class="btn btn-primary" type="button" id="btn-trans-next">' + (transState.index + 1 < transState.items.length ? "Sonraki Cümle →" : "Sonucu Gör") + '</button>'
              : '<button class="btn btn-primary" type="button" id="btn-trans-check">Kontrol Et</button>') +
          '</div>' +
        '</div>' +
      '</div>';

    var inp = $("trans-input");
    if (inp && !fb) {
      inp.focus();
      inp.addEventListener("input", function () { transState.draftText = inp.value; });
      inp.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          checkCurrentTranslation();
        }
      });
    }
  }

  function checkCurrentTranslation() {
    var G = graderMod();
    var item = transState.items[transState.index];
    if (!G || !item || transState.currentFeedback) return;
    var inp = $("trans-input");
    var val = inp ? inp.value : transState.draftText;
    transState.draftText = val;
    var fb = G.grade(val, item);
    transState.currentFeedback = fb;
    transState.scores.push(fb.score);
    playSound("select");
    renderTranslation();
  }

  function advanceTranslation() {
    if (transState.index + 1 < transState.items.length) {
      transState.index += 1;
      transState.draftText = "";
      transState.currentFeedback = null;
      transState.showWordBank = false;
      renderTranslation();
      return;
    }

    var b = bridge();
    var M = masteryMod();
    var totalPts = transState.scores.reduce(function (a, b) { return a + b; }, 0);
    var maxPts = transState.items.length * 100;
    var pct = maxPts > 0 ? Math.floor((totalPts / maxPts) * 100) : 0;
    var st = b.getState();
    var res = M.recordPillarScore(st.mastery, transState.level, "translation", pct);
    st = root.INGStudio.Storage.updateMastery(st, res.mastery);
    b.saveState(st);
    b.markGuestActivityDone();
    b.syncCloud();

    transState.done = true;
    transState.summaryBanner = makeUnlockBannerHtml(res.levelJustMastered, res.newlyUnlockedLevel, transState.level, "Cümle Çevirisi", pct);
    playSound("finish", res.pillarPassed);
    renderTranslation();
    if (res.newlyUnlockedLevel) {
      b.showToast(res.newlyUnlockedLevel + " seviyesi açıldı!");
    }
  }

  // =========================================================================
  // 4. HIZLI SEVIYE ATLAMA SINAVI (#view-placement)
  // =========================================================================
  var placeState = {
    targetLevel: "A2",
    prereqLevel: "A1",
    phase: "quiz", // quiz -> matching -> translation -> result
    quizItems: [],
    quizIndex: 0,
    quizCorrect: 0,
    matchItems: [],
    matchLeft: [],
    matchRight: [],
    matchSelEn: null,
    matchSelTr: null,
    matchMatched: {},
    matchAttempts: 0,
    matchMistakes: 0,
    transItems: [],
    transIndex: 0,
    transScores: [],
    transFeedback: null,
    transDraft: "",
    composite: 0,
    passed: false
  };

  function openPlacementPrompt(targetLevel) {
    var b = bridge();
    var M = masteryMod();
    if (!b || !M) return;
    var idx = M.LEVELS.indexOf(targetLevel);
    var prereq = idx > 0 ? M.LEVELS[idx - 1] : "A1";
    b.openModal({
      title: targetLevel + " Seviyesi Kilitli",
      message: targetLevel + " seviyesini açmak için " + prereq + " seviyesinde Test, Eşleştirme ve Çeviri'de en az %" + M.PASS_THRESHOLD + " alabilir ya da şimdi tek oturuşluk Hızlı Seviye Atlama Sınavı (6 Test + 6 Eşleştirme + 4 Çeviri, %" + M.PASS_THRESHOLD + " baraj) çözebilirsin.",
      confirmText: "Atlama Sınavını Başlat →",
      onConfirm: function () { startPlacementExam(targetLevel); }
    });
  }

  function startPlacementExam(targetLevel) {
    var b = bridge();
    var M = masteryMod();
    if (!b || !M) return;

    if (!b.checkGuestGate(function () { startPlacementExam(targetLevel); })) {
      return;
    }

    var idx = M.LEVELS.indexOf(targetLevel);
    var prereq = idx > 0 ? M.LEVELS[idx - 1] : "A1";
    var allQs = root.INGStudioData.questions || [];
    var qPool = shuffle(allQs.filter(function (q) { return (q.level || "A2") === prereq; })).slice(0, M.PLACEMENT_CONFIG.quizCount);
    var mPool = shuffle(getMatchingPool(prereq)).slice(0, M.PLACEMENT_CONFIG.matchingPairs);
    var tAll = getTranslationPool(prereq);
    var tPool = shuffle(
      shuffle(tAll.filter(function (i) { return i.direction === "tr-en"; })).slice(0, 2)
        .concat(shuffle(tAll.filter(function (i) { return i.direction === "en-tr"; })).slice(0, 2))
    );

    placeState = {
      targetLevel: targetLevel,
      prereqLevel: prereq,
      phase: "quiz",
      quizItems: qPool,
      quizIndex: 0,
      quizCorrect: 0,
      matchItems: mPool,
      matchLeft: shuffle(mPool),
      matchRight: shuffle(mPool),
      matchSelEn: null,
      matchSelTr: null,
      matchMatched: {},
      matchAttempts: 0,
      matchMistakes: 0,
      transItems: tPool,
      transIndex: 0,
      transScores: [],
      transFeedback: null,
      transDraft: "",
      composite: 0,
      passed: false
    };

    renderPlacement();
    b.switchView("placement");
  }

  function renderPlacement() {
    var mount = $("view-placement");
    var M = masteryMod();
    var Ill = root.INGStudio && root.INGStudio.Illustrations;
    if (!mount || !M) return;

    var stepCls = function (name) {
      var order = ["quiz", "matching", "translation", "result"];
      var cur = order.indexOf(placeState.phase);
      var me = order.indexOf(name);
      if (me < cur) return "placement-step is-done";
      if (me === cur) return "placement-step is-active";
      return "placement-step";
    };

    var stepper =
      '<div class="placement-stepper">' +
        '<span class="' + stepCls("quiz") + '">1. Test (' + placeState.quizItems.length + ')</span>' +
        '<span class="' + stepCls("matching") + '">2. Eşleştirme (' + placeState.matchItems.length + ')</span>' +
        '<span class="' + stepCls("translation") + '">3. Çeviri (' + placeState.transItems.length + ')</span>' +
      '</div>';

    var bodyHtml = "";
    if (placeState.phase === "quiz") {
      var q = placeState.quizItems[placeState.quizIndex];
      var scene = Ill && Ill.renderQuestionScene ? Ill.renderQuestionScene(q) : { isDialogue: false, html: "", cueHtml: "" };
      var opts = q.options.map(function (o, oi) {
        return '<button type="button" class="option-card" data-place-opt="' + oi + '"><span class="option-key">' + ["A","B","C","D","E"][oi] + '</span><span class="option-text">' + esc(o) + '</span></button>';
      }).join("");
      bodyHtml =
        '<div class="question-card">' +
          '<div class="pill pill-accent" style="margin-bottom:12px;">Soru ' + (placeState.quizIndex + 1) + ' / ' + placeState.quizItems.length + ' · ' + esc(placeState.prereqLevel) + '</div>' +
          (scene.isDialogue ? scene.html : "") +
          '<h2 class="question-stem" style="margin-bottom:16px;">' + esc(scene.isDialogue ? (scene.remainingPrompt || "Boşluğa en uygun ifadeyi seç.") : q.prompt) + '</h2>' +
          '<div class="options-list">' + opts + '</div>' +
        '</div>';
    } else if (placeState.phase === "matching") {
      var lh = placeState.matchLeft.map(function (it) {
        var m = Boolean(placeState.matchMatched[it.id]);
        var s = placeState.matchSelEn === it.id;
        return '<button type="button" class="match-tile' + (m ? " is-matched" : "") + (s ? " is-selected" : "") + '" data-pm-en="' + esc(it.id) + '"' + (m ? " disabled" : "") + '><span>' + esc(it.en) + '</span></button>';
      }).join("");
      var rh = placeState.matchRight.map(function (it) {
        var m = Boolean(placeState.matchMatched[it.id]);
        var s = placeState.matchSelTr === it.id;
        return '<button type="button" class="match-tile' + (m ? " is-matched" : "") + (s ? " is-selected" : "") + '" data-pm-tr="' + esc(it.id) + '"' + (m ? " disabled" : "") + '><span>' + esc(it.tr) + '</span></button>';
      }).join("");
      bodyHtml = '<div class="matching-board"><div class="match-column">' + lh + '</div><div class="match-column">' + rh + '</div></div>';
    } else if (placeState.phase === "translation") {
      var ti = placeState.transItems[placeState.transIndex];
      bodyHtml =
        '<div class="translation-card">' +
          '<span class="translation-dir-pill">' + (ti.direction === "tr-en" ? "TR → EN" : "EN → TR") + ' · ' + (placeState.transIndex + 1) + '/' + placeState.transItems.length + '</span>' +
          '<div class="translation-source">' + esc(ti.source) + '</div>' +
          '<textarea class="translation-input" id="place-trans-input" rows="2" placeholder="Çevirini yaz...">' + esc(placeState.transDraft) + '</textarea>' +
          '<div class="cta-row" style="justify-content:flex-end;"><button type="button" class="btn btn-primary" id="btn-place-trans-submit">' + (placeState.transIndex + 1 < placeState.transItems.length ? "Gönder ve Devam →" : "Sınavı Bitir") + '</button></div>' +
        '</div>';
    } else {
      bodyHtml =
        (placeState.passed
          ? '<div class="level-unlock-banner"><strong>' + esc(placeState.targetLevel) + ' Seviyesi Açıldı!</strong><p>Karma başarı oranın <strong>%' + placeState.composite + '</strong> (%' + M.PASS_THRESHOLD + ' barajını geçtin).</p></div>'
          : '<div class="translation-feedback is-wrong"><strong>Henüz %' + M.PASS_THRESHOLD + ' Barajına Ulaşılamadı (%' + placeState.composite + ')</strong><p>' + esc(placeState.prereqLevel) + ' seviyesinde biraz daha pratik yaptıktan sonra tekrar deneyebilirsin.</p></div>') +
        '<div class="cta-row" style="margin-top:16px;">' +
          '<button type="button" class="btn btn-primary" id="btn-place-done">Lobiye Dön</button>' +
          (!placeState.passed ? '<button type="button" class="btn btn-secondary" id="btn-place-retry">Tekrar Dene</button>' : '') +
        '</div>';
    }

    mount.innerHTML =
      '<div class="placement-shell">' +
        '<div class="mistakes-header">' +
          '<div>' +
            '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>HIZLI SEVİYE ATLAMA SINAVI</span></div>' +
            '<h1>' + esc(placeState.targetLevel) + ' Kilidini Aç</h1>' +
            '<p>' + esc(placeState.prereqLevel) + ' düzeyinden 6 test + 6 eşleştirme + 4 çeviri sorusunda <strong>%' + M.PASS_THRESHOLD + '+</strong> ortalama al.</p>' +
          '</div>' +
          '<button class="btn btn-ghost" type="button" id="btn-place-done">İptal</button>' +
        '</div>' +
        stepper +
        bodyHtml +
      '</div>';

    var pt = $("place-trans-input");
    if (pt) {
      pt.focus();
      pt.addEventListener("input", function () { placeState.transDraft = pt.value; });
      pt.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          submitPlacementTranslation();
        }
      });
    }
  }

  function submitPlacementTranslation() {
    var G = graderMod();
    var ti = placeState.transItems[placeState.transIndex];
    if (!G || !ti) return;
    var val = $("place-trans-input") ? $("place-trans-input").value : placeState.transDraft;
    var fb = G.grade(val, ti);
    placeState.transScores.push(fb.score);
    placeState.transDraft = "";

    if (placeState.transIndex + 1 < placeState.transItems.length) {
      placeState.transIndex += 1;
      renderPlacement();
      return;
    }

    // Compute final weighted composite score
    var qPct = placeState.quizItems.length ? Math.round((placeState.quizCorrect / placeState.quizItems.length) * 100) : 0;
    var mPct = placeState.matchAttempts ? Math.max(0, Math.round(((placeState.matchAttempts - placeState.matchMistakes) / placeState.matchAttempts) * 100)) : 0;
    var tPct = placeState.transScores.length ? Math.round(placeState.transScores.reduce(function (a, b) { return a + b; }, 0) / placeState.transScores.length) : 0;
    var composite = Math.round(qPct * 0.4 + mPct * 0.3 + tPct * 0.3);

    var b = bridge();
    var M = masteryMod();
    var st = b.getState();
    var res = M.recordPlacementResult(st.mastery, placeState.targetLevel, composite);
    st = root.INGStudio.Storage.updateMastery(st, res.mastery);
    b.saveState(st);
    b.markGuestActivityDone();
    b.syncCloud();

    placeState.composite = composite;
    placeState.passed = res.passed;
    placeState.phase = "result";
    playSound("finish", res.passed);
    renderPlacement();
  }

  function bindEvents() {
    document.addEventListener("click", function (e) {
      // Lobby Ladder buttons
      var ladBtn = e.target.closest("[data-ladder-action]");
      if (ladBtn) {
        var act = ladBtn.getAttribute("data-ladder-action");
        var lvl = ladBtn.getAttribute("data-ladder-level");
        var b = bridge();
        if (!b) return;
        if (act === "quiz") b.startLevelQuiz(lvl);
        else if (act === "matching") startMatching(lvl);
        else if (act === "translation") startTranslation(lvl);
        else if (act === "speaking") {
          if (root.INGStudio.SpeakingUI && root.INGStudio.SpeakingUI.startSpeaking) {
            root.INGStudio.SpeakingUI.startSpeaking(lvl);
          }
        }
        else if (act === "placement") startPlacementExam(lvl);
        return;
      }

      // Matching view clicks
      var enTile = e.target.closest("[data-en-id]");
      if (enTile && !enTile.disabled) {
        matchState.selectedEnId = enTile.getAttribute("data-en-id");
        playSound("click");
        renderMatching();
        evaluateMatchPair();
        return;
      }
      var trTile = e.target.closest("[data-tr-id]");
      if (trTile && !trTile.disabled) {
        matchState.selectedTrId = trTile.getAttribute("data-tr-id");
        playSound("click");
        renderMatching();
        evaluateMatchPair();
        return;
      }
      var mLvl = e.target.closest("[data-match-level]");
      if (mLvl) {
        startMatching(mLvl.getAttribute("data-match-level"));
        return;
      }
      if (e.target.closest("#btn-match-restart")) { startMatching(matchState.level); return; }
      if (e.target.closest("#btn-match-goto-trans")) { startTranslation(matchState.level); return; }
      if (e.target.closest("#btn-match-back")) {
        var b1 = bridge();
        if (b1) { b1.renderLobby(); b1.switchView("lobby"); }
        return;
      }

      // Translation view clicks
      var tLvl = e.target.closest("[data-trans-level]");
      if (tLvl) { startTranslation(tLvl.getAttribute("data-trans-level")); return; }
      if (e.target.closest("#btn-wb-toggle")) {
        transState.showWordBank = !transState.showWordBank;
        renderTranslation();
        return;
      }
      var wbChip = e.target.closest("[data-wb-word]");
      if (wbChip) {
        var w = wbChip.getAttribute("data-wb-word");
        transState.draftText = (transState.draftText ? transState.draftText.trim() + " " : "") + w;
        wbChip.classList.add("is-used");
        var inp = $("trans-input");
        if (inp) { inp.value = transState.draftText; inp.focus(); }
        return;
      }
      if (e.target.closest("#btn-trans-check")) { checkCurrentTranslation(); return; }
      if (e.target.closest("#btn-trans-next")) { advanceTranslation(); return; }
      if (e.target.closest("#btn-trans-restart")) { startTranslation(transState.level); return; }
      if (e.target.closest("#btn-trans-back")) {
        var b2 = bridge();
        if (b2) { b2.renderLobby(); b2.switchView("lobby"); }
        return;
      }

      // Placement view clicks
      var pOpt = e.target.closest("[data-place-opt]");
      if (pOpt && placeState.phase === "quiz") {
        var chosen = parseInt(pOpt.getAttribute("data-place-opt"), 10);
        if (chosen === placeState.quizItems[placeState.quizIndex].correctIndex) {
          placeState.quizCorrect += 1;
        }
        playSound("select");
        if (placeState.quizIndex + 1 < placeState.quizItems.length) {
          placeState.quizIndex += 1;
        } else {
          placeState.phase = "matching";
        }
        renderPlacement();
        return;
      }
      var pmEn = e.target.closest("[data-pm-en]");
      if (pmEn && !pmEn.disabled) {
        placeState.matchSelEn = pmEn.getAttribute("data-pm-en");
        if (placeState.matchSelEn && placeState.matchSelTr) {
          placeState.matchAttempts += 1;
          if (placeState.matchSelEn === placeState.matchSelTr) {
            placeState.matchMatched[placeState.matchSelEn] = true;
            playSound("select");
          } else {
            placeState.matchMistakes += 1;
          }
          placeState.matchSelEn = null;
          placeState.matchSelTr = null;
          if (Object.keys(placeState.matchMatched).length >= placeState.matchItems.length) {
            placeState.phase = "translation";
          }
        }
        renderPlacement();
        return;
      }
      var pmTr = e.target.closest("[data-pm-tr]");
      if (pmTr && !pmTr.disabled) {
        placeState.matchSelTr = pmTr.getAttribute("data-pm-tr");
        if (placeState.matchSelEn && placeState.matchSelTr) {
          placeState.matchAttempts += 1;
          if (placeState.matchSelEn === placeState.matchSelTr) {
            placeState.matchMatched[placeState.matchSelEn] = true;
            playSound("select");
          } else {
            placeState.matchMistakes += 1;
          }
          placeState.matchSelEn = null;
          placeState.matchSelTr = null;
          if (Object.keys(placeState.matchMatched).length >= placeState.matchItems.length) {
            placeState.phase = "translation";
          }
        }
        renderPlacement();
        return;
      }
      if (e.target.closest("#btn-place-trans-submit")) { submitPlacementTranslation(); return; }
      if (e.target.closest("#btn-place-retry")) { startPlacementExam(placeState.targetLevel); return; }
      if (e.target.closest("#btn-place-done")) {
        var b3 = bridge();
        if (b3) { b3.renderLobby(); b3.switchView("lobby"); }
      }
    });
  }

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.LearningUI = {
    bindEvents: bindEvents,
    renderLadder: renderLadder,
    startMatching: startMatching,
    startTranslation: startTranslation,
    openPlacementPrompt: openPlacementPrompt,
    startPlacementExam: startPlacementExam,
    makeUnlockBannerHtml: makeUnlockBannerHtml
  };
})(typeof window !== "undefined" ? window : globalThis);
