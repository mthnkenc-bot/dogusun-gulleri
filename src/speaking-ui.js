(function (root) {
  "use strict";

  var state = {
    level: "A1",
    items: [],
    index: 0,
    scores: [],
    lastResult: null,
    interim: "",
    recording: false,
    done: false,
    errorMsg: "",
    summaryBanner: "",
    recognition: null,
    micStream: null,
    audioCtx: null,
    meterRaf: null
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

  function shuffle(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = out[i]; out[i] = out[j]; out[j] = t;
    }
    return out;
  }

  function bridge() { return root.INGStudio && root.INGStudio.AppBridge; }
  function masteryMod() { return root.INGStudio && root.INGStudio.Mastery; }
  function graderMod() { return root.INGStudio && root.INGStudio.SpeakingGrader; }

  function hasSpeechApi() {
    return Boolean(root.SpeechRecognition || root.webkitSpeechRecognition);
  }

  function speakPrompt(text, rate) {
    if (!root.speechSynthesis || typeof SpeechSynthesisUtterance !== "function") return;
    try {
      root.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = rate || 0.96;
      root.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function stopMeter() {
    if (state.meterRaf) {
      cancelAnimationFrame(state.meterRaf);
      state.meterRaf = null;
    }
    if (state.micStream) {
      try {
        state.micStream.getTracks().forEach(function (t) { t.stop(); });
      } catch (e) {}
      state.micStream = null;
    }
    if (state.audioCtx) {
      try { state.audioCtx.close(); } catch (e) {}
      state.audioCtx = null;
    }
  }

  function stopActiveMic() {
    if (state.recognition) {
      try { state.recognition.onresult = null; state.recognition.onerror = null; state.recognition.onend = null; state.recognition.stop(); } catch (e) {}
      state.recognition = null;
    }
    stopMeter();
    state.recording = false;
  }

  function startMeter() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      if (!state.recording) {
        stream.getTracks().forEach(function (t) { t.stop(); });
        return;
      }
      state.micStream = stream;
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      state.audioCtx = ctx;
      var src = ctx.createMediaStreamSource(stream);
      var analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      var data = new Uint8Array(analyser.frequencyBinCount);

      var tick = function () {
        if (!state.recording) return;
        analyser.getByteFrequencyData(data);
        var bars = document.querySelectorAll("#speaking-meter span");
        for (var i = 0; i < bars.length; i++) {
          var v = data[i % data.length] || 0;
          bars[i].style.height = Math.max(5, Math.round((v / 255) * 24)) + "px";
        }
        state.meterRaf = requestAnimationFrame(tick);
      };
      tick();
    }).catch(function () {});
  }

  function getPool(level) {
    var packs = root.EngliStudyLearning && root.EngliStudyLearning.speaking;
    return packs && Array.isArray(packs[level]) ? packs[level].slice() : [];
  }

  function startSpeaking(explicitLevel) {
    var b = bridge();
    var M = masteryMod();
    if (!b || !M) return;

    var preferred = explicitLevel || (b.getSelectedLevel ? b.getSelectedLevel() : "A1");
    var level = (preferred && preferred !== "all" && M.isLevelUnlocked(b.getState().mastery, preferred))
      ? preferred
      : M.getHighestUnlockedLevel(b.getState().mastery);

    if (explicitLevel && !M.isLevelUnlocked(b.getState().mastery, explicitLevel)) {
      if (root.INGStudio.LearningUI && root.INGStudio.LearningUI.openPlacementPrompt) {
        root.INGStudio.LearningUI.openPlacementPrompt(explicitLevel);
      }
      return;
    }

    if (!b.checkGuestGate(function () { startSpeaking(level); })) return;

    var count = M.SPEAKING_SESSION_ITEMS || 6;
    var items = shuffle(getPool(level)).slice(0, count);
    if (!items.length) {
      b.showToast(level + " için telaffuz cümlesi bulunamadı.");
      return;
    }

    stopActiveMic();
    state.level = level;
    state.items = items;
    state.index = 0;
    state.scores = [];
    state.lastResult = null;
    state.interim = "";
    state.errorMsg = "";
    state.done = false;
    state.summaryBanner = "";

    render();
    b.switchView("speaking");
  }

  function toggleRecording() {
    if (state.recording) {
      if (state.recognition) {
        try { state.recognition.stop(); } catch (e) {}
      }
      return;
    }
    var SR = root.SpeechRecognition || root.webkitSpeechRecognition;
    if (!SR) {
      state.errorMsg = "Bu tarayıcı yerleşik konuşma tanımayı (Web Speech API) desteklemiyor. Sesli telaffuz sınavı için güncel Google Chrome, Edge veya Safari kullanabilirsin.";
      render();
      return;
    }

    var item = state.items[state.index];
    if (!item) return;

    state.errorMsg = "";
    state.interim = "Dinliyorum... Cümleyi yüksek ve net oku.";
    state.recording = true;
    render();
    startMeter();

    var rec = new SR();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.maxAlternatives = 5;
    rec.continuous = false;
    state.recognition = rec;

    var finalAlts = [];
    rec.onresult = function (e) {
      var liveText = "";
      for (var i = e.resultIndex; i < e.results.length; i++) {
        var r = e.results[i];
        if (r.isFinal) {
          for (var a = 0; a < r.length; a++) {
            if (r[a] && r[a].transcript) finalAlts.push(r[a].transcript);
          }
        } else {
          liveText += (r[0] && r[0].transcript) || "";
        }
      }
      state.interim = liveText || finalAlts[0] || state.interim;
      var trEl = $("speaking-transcript");
      if (trEl) {
        trEl.textContent = state.interim;
        trEl.classList.remove("is-muted");
      }
    };

    rec.onerror = function (ev) {
      var code = ev && ev.error ? ev.error : "";
      if (code === "not-allowed" || code === "service-not-allowed") {
        state.errorMsg = "Mikrofon izni verilmedi. Tarayıcı adres çubuğundaki kilit/kamera simgesinden mikrofon iznini açıp tekrar dene.";
      } else if (code === "no-speech") {
        state.errorMsg = "Ses algılanamadı. Mikrofona biraz daha yakın konuşup tekrar dene.";
      } else if (code !== "aborted") {
        state.errorMsg = "Konuşma tanıma hatası (" + code + "). Tekrar dene.";
      }
    };

    rec.onend = function () {
      stopMeter();
      state.recording = false;
      state.recognition = null;
      if (finalAlts.length > 0 && graderMod()) {
        var res = graderMod().grade(finalAlts, item.text);
        state.lastResult = res;
        var prev = typeof state.scores[state.index] === "number" ? state.scores[state.index] : -1;
        if (res.score > prev) {
          state.scores[state.index] = res.score;
        }
      }
      render();
    };

    try {
      rec.start();
    } catch (err) {
      stopActiveMic();
      state.errorMsg = "Mikrofon başlatılamadı. Tekrar dene.";
      render();
    }
  }

  function advance() {
    stopActiveMic();
    if (state.index + 1 < state.items.length) {
      state.index++;
      state.lastResult = null;
      state.interim = "";
      state.errorMsg = "";
      render();
      return;
    }

    var b = bridge();
    var M = masteryMod();
    var sum = 0;
    for (var i = 0; i < state.items.length; i++) {
      sum += typeof state.scores[i] === "number" ? state.scores[i] : 0;
    }
    var avg = state.items.length ? Math.round(sum / state.items.length) : 0;
    var st = b.getState();
    var res = M.recordPillarScore(st.mastery, state.level, "speaking", avg);
    st = root.INGStudio.Storage.updateMastery(st, res.mastery);
    b.saveState(st);
    b.markGuestActivityDone();
    b.syncCloud();

    state.done = true;
    state.summaryBanner = res.newlyUnlockedLevel
      ? '<div class="level-unlock-banner"><strong>' + esc(state.level) + ' tamamlandı · ' + esc(res.newlyUnlockedLevel) + ' kilidi açıldı!</strong><p>Dört beceride de barajı geçtin!</p></div>'
      : (res.levelJustMastered
        ? '<div class="level-unlock-banner"><strong>Tebrikler! ' + esc(state.level) + ' seviyesinde ustalaştın.</strong></div>'
        : "");
    var s = root.INGStudio && root.INGStudio.Effects && root.INGStudio.Effects.Sound;
    if (s) s.finish(!st || st.soundEnabled !== false, avg >= M.PASS_THRESHOLD);
    render();
  }

  function renderLevelChips() {
    var b = bridge();
    var M = masteryMod();
    if (!b || !M) return "";
    var mastery = b.getState().mastery;
    return '<div class="level-filter-row">' + M.LEVELS.map(function (lv) {
      var open = M.isLevelUnlocked(mastery, lv);
      return '<button type="button" class="level-chip' + (lv === state.level ? " is-active" : "") + '" data-speak-level="' + lv + '">' + (open ? lv : "🔒 " + lv) + '</button>';
    }).join("") + '</div>';
  }

  function render() {
    var mount = $("view-speaking");
    var M = masteryMod();
    if (!mount || !M) return;

    if (state.done) {
      var sum = 0;
      for (var i = 0; i < state.items.length; i++) sum += typeof state.scores[i] === "number" ? state.scores[i] : 0;
      var avg = state.items.length ? Math.round(sum / state.items.length) : 0;
      var passed = avg >= M.PASS_THRESHOLD;
      mount.innerHTML =
        '<div class="speaking-shell">' +
          '<div class="mistakes-header">' +
            '<div>' +
              '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>SESLİ TELAFFUZ · ' + esc(state.level) + '</span></div>' +
              '<h1>Telaffuz Sınavı Tamamlandı</h1>' +
              '<p>Ortalama skorun <strong>%' + avg + '</strong> (Baraj: %' + M.PASS_THRESHOLD + ').</p>' +
            '</div>' +
            '<div class="cta-row">' +
              '<button type="button" class="btn btn-primary" id="btn-speak-restart">Tekrar Dene</button>' +
              '<button type="button" class="btn btn-ghost" id="btn-speak-back">Lobiye Dön</button>' +
            '</div>' +
          '</div>' +
          state.summaryBanner +
          '<div class="tilt-card" style="padding:24px;">' +
            '<div class="score-percent" style="font-size:3rem;">%' + avg + '</div>' +
            '<div class="score-caption">' + (passed ? "Başarılı! Sesli Telaffuz barajını geçtin ✓" : "Baraj %" + M.PASS_THRESHOLD + " — biraz daha tekrar ederek geçebilirsin.") + '</div>' +
          '</div>' +
        '</div>';
      return;
    }

    var item = state.items[state.index];
    if (!item) return;

    var sentenceHtml = state.lastResult && Array.isArray(state.lastResult.wordStates)
      ? state.lastResult.wordStates.map(function (ws) {
          return '<span class="sp-word ' + (ws.ok ? "is-ok" : "is-miss") + '">' + esc(ws.word) + '</span>';
        }).join(" ")
      : esc(item.text);

    var warnHtml = !hasSpeechApi()
      ? '<div class="speaking-warning">Tarayıcın yerleşik konuşma tanımayı (Web Speech API) desteklemiyor. Sesli telaffuz sınavını çözmek için güncel <strong>Google Chrome</strong>, <strong>Edge</strong> veya <strong>Safari</strong> kullanmalısın.</div>'
      : (state.errorMsg ? '<div class="speaking-warning">' + esc(state.errorMsg) + '</div>' : "");

    var fbHtml = state.lastResult
      ? '<div class="speaking-feedback ' + (state.lastResult.passed ? "is-pass" : "is-fail") + '">' +
          '<strong>Telaffuz Skoru: %' + state.lastResult.score + ' ' + (state.lastResult.passed ? "✓" : "") + '</strong>' +
          '<p style="margin:0;color:var(--text-secondary);font-size:0.9rem;">' + esc(state.lastResult.feedback) + '</p>' +
        '</div>'
      : "";

    var curBest = typeof state.scores[state.index] === "number" ? state.scores[state.index] : null;
    var meterHtml = state.recording
      ? '<div class="speaking-meter" id="speaking-meter" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span></div>'
      : "";

    mount.innerHTML =
      '<div class="speaking-shell">' +
        '<div class="mistakes-header">' +
          '<div>' +
            '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>SESLİ TELAFFUZ · ' + (state.index + 1) + ' / ' + state.items.length + '</span></div>' +
            '<h1>' + esc(state.level) + ' Telaffuz Sınavı</h1>' +
            '<p>Cümleyi önce dinle, sonra mikrofona yüksek ve net oku. Geçme barajı: <strong>%' + M.PASS_THRESHOLD + '+</strong></p>' +
          '</div>' +
          renderLevelChips() +
        '</div>' +
        warnHtml +
        '<article class="speaking-card">' +
          '<div class="speaking-sentence">' + sentenceHtml + '</div>' +
          '<div class="speaking-tr">' + esc(item.tr) + '</div>' +
          '<div class="speaking-hints"><span>Telaffuz: <code>' + esc(item.ipaHint) + '</code></span><span>· ' + esc(item.focusTip) + '</span></div>' +
          '<div class="speaking-controls-row">' +
            '<button type="button" class="btn btn-secondary" id="btn-speak-listen">🔊 Dinle</button>' +
            '<button type="button" class="btn btn-secondary" id="btn-speak-slow">🐢 Yavaş</button>' +
            '<button type="button" class="speaking-mic-btn' + (state.recording ? " is-recording" : "") + '" id="btn-speak-mic">' +
              (state.recording ? "⏹ Durdur" : (curBest !== null ? "🎙️ Tekrar Oku" : "🎙️ Mikrofonu Aç & Oku")) +
            '</button>' +
            meterHtml +
          '</div>' +
          '<div class="speaking-transcript' + (!state.interim && !state.lastResult ? " is-muted" : "") + '" id="speaking-transcript">' +
            esc(state.recording ? state.interim : (state.lastResult && state.lastResult.bestTranscript ? 'Algılanan: "' + state.lastResult.bestTranscript + '"' : "Mikrofona tıklayıp cümleyi okuduğunda algılanan metin burada görünür.")) +
          '</div>' +
          fbHtml +
          '<div class="cta-row" style="justify-content:space-between;">' +
            '<button type="button" class="btn btn-ghost" id="btn-speak-back">Lobiye Dön</button>' +
            '<button type="button" class="btn btn-primary" id="btn-speak-next"' + (curBest === null ? " disabled" : "") + '>' +
              (state.index + 1 < state.items.length ? "Sonraki Cümle →" : "Sınavı Bitir") +
            '</button>' +
          '</div>' +
        '</article>' +
      '</div>';
  }

  function bindEvents() {
    document.addEventListener("click", function (e) {
      var lvl = e.target.closest("[data-speak-level]");
      if (lvl) { startSpeaking(lvl.getAttribute("data-speak-level")); return; }
      if (e.target.closest("#btn-speak-listen")) {
        var it = state.items[state.index];
        if (it) speakPrompt(it.text, 0.96);
        return;
      }
      if (e.target.closest("#btn-speak-slow")) {
        var it2 = state.items[state.index];
        if (it2) speakPrompt(it2.text, 0.72);
        return;
      }
      if (e.target.closest("#btn-speak-mic")) { toggleRecording(); return; }
      if (e.target.closest("#btn-speak-next")) { advance(); return; }
      if (e.target.closest("#btn-speak-restart")) { startSpeaking(state.level); return; }
      if (e.target.closest("#btn-speak-back")) {
        stopActiveMic();
        var b = bridge();
        if (b) { b.renderLobby(); b.switchView("lobby"); }
      }
    });
  }

  var api = {
    startSpeaking: startSpeaking,
    bindEvents: bindEvents,
    stopActiveMic: stopActiveMic,
    render: render
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.SpeakingUI = api;
})(typeof window !== "undefined" ? window : globalThis);
