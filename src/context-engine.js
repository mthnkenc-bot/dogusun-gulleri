(function (root) {
  "use strict";

  var HISTORY_KEY = "englistudy_ctx_history_v1";
  var MAX_HISTORY = 12;
  var TR_CHAR_RE = /[ğışöüçĞİŞÖÜÇ]/;
  var STOPWORDS = {
    a: 1, an: 1, the: 1, of: 1, in: 1, on: 1, at: 1, to: 1, for: 1,
    and: 1, or: 1, with: 1, by: 1, from: 1, is: 1, are: 1, was: 1, were: 1, be: 1, my: 1, your: 1
  };
  var QUICK_CHIPS = [
    "piece of cake",
    "cottagecore",
    "dark academia",
    "old money",
    "break a leg",
    "cold turkey",
    "red flag",
    "serendipity"
  ];

  var state = {
    mounted: false,
    dir: "auto", // auto | en-tr | tr-en
    query: "",
    loading: false,
    result: null,
    error: "",
    cache: {},
    abortCtrl: null,
    history: [],
    lightboxItem: null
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

  function safeHttpsUrl(url) {
    if (typeof url !== "string") return "";
    var trimmed = url.trim();
    if (trimmed.indexOf("https://") === 0) return trimmed;
    return "";
  }

  function normalizeKey(str) {
    return String(str || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function loadHistory() {
    try {
      if (!root.localStorage) return [];
      var raw = root.localStorage.getItem(HISTORY_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (x) { return typeof x === "string" && x.trim(); }).slice(0, MAX_HISTORY) : [];
    } catch (e) {
      return [];
    }
  }

  function saveHistory(query) {
    var clean = String(query || "").trim();
    if (!clean) return;
    var norm = normalizeKey(clean);
    var next = [clean];
    for (var i = 0; i < state.history.length; i++) {
      if (normalizeKey(state.history[i]) !== norm) next.push(state.history[i]);
      if (next.length >= MAX_HISTORY) break;
    }
    state.history = next;
    try {
      if (root.localStorage) root.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch (e) {}
  }

  function clearHistory() {
    state.history = [];
    try {
      if (root.localStorage) root.localStorage.removeItem(HISTORY_KEY);
    } catch (e) {}
    render();
  }

  function getPreset(key) {
    var map = root.EngliStudyContextPresets;
    if (!map) return null;
    return map[normalizeKey(key)] || null;
  }

  function getLocalMatchingEntry(enWord) {
    var learn = root.EngliStudyLearning && root.EngliStudyLearning.matching;
    if (!learn) return null;
    var target = normalizeKey(enWord);
    var levels = ["A1", "A2", "B1", "B2"];
    for (var l = 0; l < levels.length; l++) {
      var list = learn[levels[l]];
      if (!Array.isArray(list)) continue;
      for (var i = 0; i < list.length; i++) {
        if (list[i] && normalizeKey(list[i].en) === target) {
          return list[i];
        }
      }
    }
    return null;
  }

  function stripHtml(raw) {
    return String(raw || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }

  function getContentWords(phrase) {
    var parts = normalizeKey(phrase).replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean);
    var out = [];
    var seen = {};
    for (var i = 0; i < parts.length; i++) {
      var w = parts[i];
      if (w.length < 2 || STOPWORDS[w] || seen[w]) continue;
      seen[w] = true;
      out.push(w);
      if (out.length >= 4) break;
    }
    return out;
  }

  // ---- API Fetchers ----

  function fetchGoogleTranslate(text, sl, tl, signal) {
    var url = "https://translate.googleapis.com/translate_a/single?client=gtx" +
      "&sl=" + encodeURIComponent(sl) +
      "&tl=" + encodeURIComponent(tl) +
      "&dt=t&dt=bd&dt=at&q=" + encodeURIComponent(text);

    return fetch(url, { signal: signal })
      .then(function (r) {
        if (!r.ok) throw new Error("gtx_" + r.status);
        return r.json();
      })
      .then(function (data) {
        if (!Array.isArray(data)) return null;
        var primary = "";
        if (Array.isArray(data[0])) {
          primary = data[0].map(function (seg) { return Array.isArray(seg) ? (seg[0] || "") : ""; }).join("").trim();
        }
        var detected = typeof data[2] === "string" ? data[2] : sl;
        var alts = [];
        var seen = {};
        if (primary) seen[normalizeKey(primary)] = true;

        // Dictionary alternatives (data[1])
        if (Array.isArray(data[1])) {
          for (var i = 0; i < data[1].length; i++) {
            var group = data[1][i];
            if (Array.isArray(group) && Array.isArray(group[1])) {
              for (var j = 0; j < group[1].length; j++) {
                var cand = String(group[1][j] || "").trim();
                var ck = normalizeKey(cand);
                if (cand && !seen[ck]) {
                  seen[ck] = true;
                  alts.push({ text: cand, pos: group[0] || "" });
                  if (alts.length >= 8) break;
                }
              }
            }
            if (alts.length >= 8) break;
          }
        }
        // Sentence alternatives (data[5])
        if (alts.length < 4 && Array.isArray(data[5])) {
          for (var k = 0; k < data[5].length; k++) {
            var sGroup = data[5][k];
            if (Array.isArray(sGroup) && Array.isArray(sGroup[2])) {
              for (var m = 0; m < sGroup[2].length; m++) {
                var alt = Array.isArray(sGroup[2][m]) ? String(sGroup[2][m][0] || "").trim() : "";
                var ak = normalizeKey(alt);
                if (alt && !seen[ak]) {
                  seen[ak] = true;
                  alts.push({ text: alt, pos: "" });
                  if (alts.length >= 8) break;
                }
              }
            }
          }
        }

        if (!primary) return null;
        return { text: primary, detected: detected, alts: alts };
      });
  }

  function fetchMyMemory(text, sl, tl, signal) {
    var url = "https://api.mymemory.translated.net/get?q=" +
      encodeURIComponent(text) + "&langpair=" + encodeURIComponent(sl + "|" + tl);
    return fetch(url, { signal: signal })
      .then(function (r) {
        if (!r.ok) throw new Error("mm_" + r.status);
        return r.json();
      })
      .then(function (data) {
        var txt = data && data.responseData ? String(data.responseData.translatedText || "").trim() : "";
        if (!txt || /MYMEMORY WARNING/i.test(txt)) return null;
        return { text: txt, detected: sl, alts: [] };
      });
  }

  function fetchTranslation(text, sl, tl, signal) {
    return fetchGoogleTranslate(text, sl, tl, signal)
      .then(function (res) { return res || fetchMyMemory(text, sl, tl, signal); })
      .catch(function (err) {
        if (err && err.name === "AbortError") throw err;
        return fetchMyMemory(text, sl, tl, signal).catch(function () { return null; });
      });
  }

  function fetchDictionary(word, signal) {
    var clean = normalizeKey(word);
    if (!clean || clean.length > 48) return Promise.resolve(null);
    var url = "https://api.dictionaryapi.dev/api/v2/entries/en/" + encodeURIComponent(clean);
    return fetch(url, { signal: signal })
      .then(function (r) {
        if (!r.ok) return null;
        return r.json();
      })
      .then(function (data) {
        if (!Array.isArray(data) || !data[0]) return null;
        var entry = data[0];
        var phonetic = entry.phonetic || "";
        var audioUrl = "";
        if (Array.isArray(entry.phonetics)) {
          for (var p = 0; p < entry.phonetics.length; p++) {
            var ph = entry.phonetics[p];
            if (!phonetic && ph && ph.text) phonetic = ph.text;
            if (!audioUrl && ph && ph.audio && ph.audio.indexOf("https://") === 0) audioUrl = ph.audio;
          }
        }
        var meanings = [];
        var examples = [];
        var synonyms = [];
        var synSeen = {};
        if (Array.isArray(entry.meanings)) {
          for (var i = 0; i < entry.meanings.length; i++) {
            var m = entry.meanings[i];
            var defs = [];
            if (Array.isArray(m.definitions)) {
              for (var d = 0; d < m.definitions.length && defs.length < 2; d++) {
                var defObj = m.definitions[d];
                if (defObj && defObj.definition) {
                  defs.push(defObj.definition);
                  if (defObj.example && examples.length < 4) {
                    examples.push({ en: defObj.example, tr: "" });
                  }
                }
              }
            }
            if (Array.isArray(m.synonyms)) {
              for (var s = 0; s < m.synonyms.length && synonyms.length < 8; s++) {
                var sy = String(m.synonyms[s] || "").trim();
                if (sy && !synSeen[sy.toLowerCase()]) {
                  synSeen[sy.toLowerCase()] = true;
                  synonyms.push(sy);
                }
              }
            }
            if (defs.length) {
              meanings.push({ pos: m.partOfSpeech || "", defs: defs });
            }
          }
        }
        return {
          word: entry.word || word,
          phonetic: phonetic,
          audioUrl: audioUrl,
          meanings: meanings.slice(0, 4),
          examples: examples,
          synonyms: synonyms
        };
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") throw err;
        return null;
      });
  }

  function fetchRelatedConcepts(enQuery, signal) {
    var url = "https://api.datamuse.com/words?ml=" + encodeURIComponent(enQuery) + "&max=10";
    return fetch(url, { signal: signal })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (arr) {
        if (!Array.isArray(arr)) return [];
        var normQ = normalizeKey(enQuery);
        return arr
          .map(function (x) { return x && x.word ? String(x.word).trim() : ""; })
          .filter(function (w) { return w && normalizeKey(w) !== normQ; })
          .slice(0, 8);
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") throw err;
        return [];
      });
  }

  function fetchWikipediaContext(enQuery, signal) {
    var searchUrl = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" +
      encodeURIComponent(enQuery) + "&srlimit=3&format=json&origin=*";

    return fetch(searchUrl, { signal: signal })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var hits = data && data.query && Array.isArray(data.query.search) ? data.query.search : [];
        if (!hits.length) return null;
        var normQ = normalizeKey(enQuery);
        var qTokens = getContentWords(enQuery);
        var chosen = null;

        for (var i = 0; i < hits.length; i++) {
          var titleNorm = normalizeKey(hits[i].title);
          if (titleNorm === normQ || titleNorm.indexOf(normQ) !== -1) {
            chosen = hits[i];
            break;
          }
          // For multi-word queries ensure at least 1 strong token appears in title
          if (qTokens.length > 0 && qTokens.every(function (tk) { return titleNorm.indexOf(tk) !== -1; })) {
            chosen = hits[i];
            break;
          }
        }
        // For single word fall back to first hit
        if (!chosen && qTokens.length <= 1) chosen = hits[0];
        if (!chosen) return null;

        var sumUrl = "https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(chosen.title);
        return fetch(sumUrl, { signal: signal })
          .then(function (sr) { return sr.ok ? sr.json() : null; })
          .then(function (sum) {
            if (!sum || sum.type === "disambiguation" || !sum.extract) return null;
            var shortEn = sum.extract.length > 360 ? sum.extract.slice(0, 360).replace(/\s+\S*$/, "") + "…" : sum.extract;
            var imgUrl = (sum.thumbnail && safeHttpsUrl(sum.thumbnail.source)) || "";
            var fullImgUrl = (sum.originalimage && safeHttpsUrl(sum.originalimage.source)) || imgUrl;
            var pageUrl = (sum.content_urls && sum.content_urls.desktop && safeHttpsUrl(sum.content_urls.desktop.page)) || "";

            return fetchTranslation(shortEn, "en", "tr", signal).then(function (trRes) {
              return {
                title: sum.title || chosen.title,
                description: sum.description || "",
                extractEn: shortEn,
                extractTr: trRes ? trRes.text : "",
                pageUrl: pageUrl,
                imageUrl: imgUrl,
                fullImageUrl: fullImgUrl
              };
            });
          });
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") throw err;
        return null;
      });
  }

  function fetchWikimediaImages(query, label, limit, signal) {
    var url = "https://commons.wikimedia.org/w/api.php?action=query&generator=search" +
      "&gsrnamespace=6&gsrsearch=" + encodeURIComponent(query) +
      "&gsrlimit=" + (limit || 8) +
      "&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=640&format=json&origin=*";

    return fetch(url, { signal: signal })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        var pages = data && data.query && data.query.pages ? data.query.pages : null;
        if (!pages) return [];
        var items = [];
        Object.keys(pages).forEach(function (pid) {
          var page = pages[pid];
          var ii = page && Array.isArray(page.imageinfo) ? page.imageinfo[0] : null;
          if (!ii) return;
          var mime = String(ii.mime || "").toLowerCase();
          if (mime !== "image/jpeg" && mime !== "image/png" && mime !== "image/webp") return;
          if (ii.width && ii.height && (ii.width < 220 || ii.height < 160)) return;
          var ratio = ii.height ? (ii.width / ii.height) : 1;
          if (ratio > 3.2 || ratio < 0.35) return;

          var titleClean = String(page.title || "").replace(/^File:/i, "").replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
          var lowTitle = titleClean.toLowerCase();
          if (/(coat of arms|logo|icon|flag of|diagram|chart|map of|signature|seal of|stamp)/.test(lowTitle)) return;

          var thumb = safeHttpsUrl(ii.thumburl || ii.url);
          var full = safeHttpsUrl(ii.url || ii.thumburl);
          var descUrl = safeHttpsUrl(ii.descriptionurl);
          var descMeta = ii.extmetadata && ii.extmetadata.ImageDescription ? stripHtml(ii.extmetadata.ImageDescription.value) : "";
          if (!thumb) return;

          items.push({
            thumbUrl: thumb,
            fullUrl: full || thumb,
            sourceUrl: descUrl || full,
            caption: titleClean.length > 68 ? titleClean.slice(0, 68) + "…" : titleClean,
            description: descMeta.length > 140 ? descMeta.slice(0, 140) + "…" : descMeta,
            tag: label || query
          });
        });
        return items;
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") throw err;
        return [];
      });
  }

  function fetchVisualGallery(enQuery, preset, wiki, signal) {
    var tasks = [];
    if (preset && Array.isArray(preset.imageQueries) && preset.imageQueries.length) {
      preset.imageQueries.forEach(function (iq) {
        tasks.push(fetchWikimediaImages(iq, iq, 4, signal));
      });
    } else {
      tasks.push(fetchWikimediaImages(enQuery, "Genel", 6, signal));
    }

    return Promise.all(tasks).then(function (groups) {
      var merged = [];
      var seen = {};
      var pushUnique = function (img) {
        if (!img || !img.thumbUrl || seen[img.thumbUrl]) return;
        seen[img.thumbUrl] = true;
        merged.push(img);
      };

      if (wiki && wiki.imageUrl) {
        pushUnique({
          thumbUrl: wiki.imageUrl,
          fullUrl: wiki.fullImageUrl || wiki.imageUrl,
          sourceUrl: wiki.pageUrl || wiki.fullImageUrl || wiki.imageUrl,
          caption: wiki.title,
          description: wiki.description || "",
          tag: "Wikipedia"
        });
      }

      groups.forEach(function (g) {
        (g || []).forEach(pushUnique);
      });

      // Fallback: for multi-word phrases with < 4 images, fetch per component word so gallery stays rich
      var words = getContentWords(enQuery);
      if (merged.length < 4 && words.length >= 2 && !(preset && preset.imageQueries && preset.imageQueries.length)) {
        var extra = words.slice(0, 2).map(function (w) {
          return fetchWikimediaImages(w, w, 4, signal);
        });
        return Promise.all(extra).then(function (eGroups) {
          eGroups.forEach(function (g) {
            (g || []).forEach(pushUnique);
          });
          return merged.slice(0, 6);
        });
      }
      return merged.slice(0, 6);
    });
  }

  function fetchCompoundBreakdown(enQuery, signal) {
    var words = getContentWords(enQuery);
    if (words.length < 2) return Promise.resolve([]);
    return Promise.all(words.map(function (w) {
      return Promise.all([
        fetchTranslation(w, "en", "tr", signal),
        fetchDictionary(w, signal),
        fetchRelatedConcepts(w, signal)
      ]).then(function (res) {
        var tr = res[0];
        var dict = res[1];
        var rel = res[2] || [];
        var def = (dict && dict.meanings && dict.meanings[0] && dict.meanings[0].defs[0]) || "";
        return {
          word: w,
          tr: tr ? tr.text : w,
          pos: (dict && dict.meanings && dict.meanings[0] && dict.meanings[0].pos) || "",
          definition: def.length > 120 ? def.slice(0, 120) + "…" : def,
          related: rel.slice(0, 4)
        };
      });
    }));
  }

  // Optional future AI bridge (activates only when EngliStudyConfig.aiContextEndpoint is set)
  function fetchOptionalAiContext(query, dir, signal) {
    var cfg = root.EngliStudyConfig;
    var endpoint = cfg && typeof cfg.aiContextEndpoint === "string" ? cfg.aiContextEndpoint.trim() : "";
    if (!endpoint) return Promise.resolve(null);
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: query, dir: dir }),
      signal: signal
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .catch(function () { return null; });
  }

  // ---- Audio Helper ----
  function speak(text, audioUrl) {
    var safeAudio = safeHttpsUrl(audioUrl);
    if (safeAudio) {
      try {
        var a = new Audio(safeAudio);
        a.play().catch(function () { fallbackSpeech(text); });
        return;
      } catch (e) {}
    }
    fallbackSpeech(text);
  }

  function fallbackSpeech(text) {
    if (!root.speechSynthesis || typeof SpeechSynthesisUtterance !== "function") return;
    try {
      root.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.94;
      root.speechSynthesis.speak(u);
    } catch (e) {}
  }

  // ---- Orchestrated Search ----
  function search(rawQuery, explicitDir) {
    var clean = String(rawQuery || "").trim().replace(/\s+/g, " ");
    if (!clean) return;
    if (explicitDir) state.dir = explicitDir;
    state.query = clean;
    state.error = "";
    saveHistory(clean);

    var cacheKey = state.dir + "|" + normalizeKey(clean);
    if (state.cache[cacheKey]) {
      state.loading = false;
      state.result = state.cache[cacheKey];
      render();
      return;
    }

    if (state.abortCtrl) {
      try { state.abortCtrl.abort(); } catch (e) {}
    }
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    state.abortCtrl = ctrl;
    var signal = ctrl ? ctrl.signal : undefined;

    state.loading = true;
    state.result = null;
    render();

    var hasTrChars = TR_CHAR_RE.test(clean);
    var sl = state.dir === "tr-en" ? "tr" : (state.dir === "en-tr" ? "en" : (hasTrChars ? "tr" : "auto"));
    var tl = sl === "tr" ? "en" : (sl === "en" ? "tr" : (hasTrChars ? "en" : "tr"));

    fetchTranslation(clean, sl, tl, signal)
      .then(function (trRes) {
        var detected = trRes ? (trRes.detected || sl) : (hasTrChars ? "tr" : "en");
        if (sl === "auto" && detected === "tr" && tl === "tr") {
          // Input was Turkish without diacritics; re-translate TR -> EN
          return fetchTranslation(clean, "tr", "en", signal).then(function (tr2) {
            return { trRes: tr2 || trRes, from: "tr", to: "en" };
          });
        }
        return {
          trRes: trRes,
          from: detected === "tr" ? "tr" : "en",
          to: detected === "tr" ? "en" : "tr"
        };
      })
      .then(function (pair) {
        var from = pair.from;
        var to = pair.to;
        var trRes = pair.trRes;
        var enQuery = from === "en" ? clean : (trRes ? trRes.text : clean);
        var preset = getPreset(enQuery) || getPreset(clean);
        var localMatch = getLocalMatchingEntry(enQuery);

        return Promise.all([
          fetchDictionary(enQuery, signal),
          fetchWikipediaContext(enQuery, signal),
          fetchRelatedConcepts(enQuery, signal),
          fetchCompoundBreakdown(enQuery, signal),
          fetchOptionalAiContext(clean, from + "-" + to, signal)
        ]).then(function (parallel) {
          var dict = parallel[0];
          var wiki = parallel[1];
          var related = parallel[2] || [];
          var breakdown = parallel[3] || [];
          var aiExtra = parallel[4];

          return fetchVisualGallery(enQuery, preset, wiki, signal).then(function (images) {
            var payload = {
              query: clean,
              enQuery: enQuery,
              from: from,
              to: to,
              translation: preset ? preset.translation : (trRes ? trRes.text : clean),
              literalTranslation: trRes ? trRes.text : "",
              alts: trRes ? trRes.alts : [],
              preset: preset,
              localMatch: localMatch,
              dict: dict,
              wiki: wiki,
              related: preset && preset.related ? preset.related.concat(related.filter(function (w) { return preset.related.indexOf(w) === -1; })).slice(0, 10) : related,
              breakdown: breakdown,
              images: images,
              aiExtra: aiExtra
            };

            state.cache[cacheKey] = payload;
            if (state.abortCtrl === ctrl) {
              state.abortCtrl = null;
              state.loading = false;
              state.result = payload;
              render();
            }
          });
        });
      })
      .catch(function (err) {
        if (err && err.name === "AbortError") return;
        state.loading = false;
        state.error = "Bağlantı sırasında bir sorun oluştu. İnternet bağlantını kontrol edip tekrar dene.";
        render();
      });
  }

  // ---- Rendering ----

  function renderGalleryHtml(images, enQuery) {
    var gSearchUrl = "https://www.google.com/search?tbm=isch&q=" + encodeURIComponent(enQuery);
    var pinUrl = "https://www.pinterest.com/search/pins/?q=" + encodeURIComponent(enQuery);

    var gridHtml = "";
    if (images && images.length > 0) {
      gridHtml = '<div class="ctx-gallery-grid">' + images.map(function (img, idx) {
        return (
          '<button type="button" class="ctx-photo-card" data-ctx-photo="' + idx + '" aria-label="' + esc(img.caption) + '">' +
            '<img src="' + esc(img.thumbUrl) + '" alt="' + esc(img.caption) + '" loading="lazy" />' +
            '<span class="ctx-photo-tag">' + esc(img.tag) + '</span>' +
            '<span class="ctx-photo-caption">' + esc(img.caption) + '</span>' +
          '</button>'
        );
      }).join("") + '</div>';
    } else {
      gridHtml = '<div class="ctx-empty-visual">Bu ifade için Wikimedia arşivinde doğrudan fotoğraf bulunamadı. Aşağıdaki bağlantılardan gerçek stil/görsel örneklerini tek tıkla açabilirsin.</div>';
    }

    return (
      '<article class="ctx-card ctx-gallery-card">' +
        '<div class="ctx-card-head">' +
          '<h3>Görsel Bağlam</h3>' +
          '<span class="pill">' + (images ? images.length : 0) + ' görsel</span>' +
        '</div>' +
        gridHtml +
        '<div class="ctx-external-links">' +
          '<a class="ctx-ext-btn" href="' + gSearchUrl + '" target="_blank" rel="noopener noreferrer">Google Görseller\'de Aç ↗</a>' +
          '<a class="ctx-ext-btn" href="' + pinUrl + '" target="_blank" rel="noopener noreferrer">Pinterest Stil Ara ↗</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderResultHtml(r) {
    var dirLabel = r.from === "tr" ? "TR → EN" : "EN → TR";
    var audioUrl = r.dict && r.dict.audioUrl ? r.dict.audioUrl : "";
    var phonetic = r.dict && r.dict.phonetic ? r.dict.phonetic : "";

    var catsHtml = (r.preset && r.preset.categories)
      ? r.preset.categories.map(function (c) { return '<span class="pill pill-accent">' + esc(c) + '</span>'; }).join("")
      : "";

    var altsHtml = (r.alts && r.alts.length > 0)
      ? '<div class="ctx-alt-pills">' + r.alts.map(function (a) {
          return '<span class="ctx-alt-pill">' + esc(a.text) + (a.pos ? ' <em>' + esc(a.pos) + '</em>' : '') + '</span>';
        }).join("") + '</div>'
      : "";

    // Literal vs Contextual note if preset differs
    var litNote = (r.preset && r.literalTranslation && normalizeKey(r.literalTranslation) !== normalizeKey(r.preset.translation))
      ? '<div class="ctx-literal-note">Düz çeviri: <strong>' + esc(r.literalTranslation) + '</strong></div>'
      : "";

    // Translation Card
    var transCard =
      '<article class="ctx-card">' +
        '<div class="ctx-trans-head">' +
          '<div class="ctx-badges-row">' +
            '<span class="ctx-dir-badge">' + dirLabel + '</span>' +
            catsHtml +
          '</div>' +
          '<div class="ctx-trans-actions">' +
            '<button type="button" class="ctx-mini-btn" id="btn-ctx-speak" title="Telaffuzu dinle">🔊 Dinle</button>' +
            '<button type="button" class="ctx-mini-btn" id="btn-ctx-copy" title="Çeviriyi kopyala">Kopyala</button>' +
          '</div>' +
        '</div>' +
        '<div class="ctx-query-line"><strong>' + esc(r.query) + '</strong>' + (phonetic ? ' <span class="ctx-phonetic">' + esc(phonetic) + '</span>' : '') + '</div>' +
        '<div class="ctx-translation-main">' + esc(r.translation) + '</div>' +
        litNote +
        altsHtml +
      '</article>';

    // Context Card (Curated / AI / Wikipedia / Palette / Visual Cues / Breakdown)
    var ctxParts = [];
    if (r.aiExtra && r.aiExtra.aiContextTr) {
      ctxParts.push('<div class="ctx-block"><div class="ctx-block-label">YAPAY ZEKA BAĞLAMI</div><p>' + esc(r.aiExtra.aiContextTr) + '</p></div>');
    }
    if (r.preset) {
      ctxParts.push('<div class="ctx-block"><div class="ctx-block-label">GERÇEK KULLANIM &amp; KÜLTÜREL BAĞLAM</div><p>' + esc(r.preset.contextTr) + '</p></div>');
      if (Array.isArray(r.preset.palette) && r.preset.palette.length) {
        ctxParts.push(
          '<div class="ctx-block">' +
            '<div class="ctx-block-label">RENK PALETİ &amp; ATMOSFER</div>' +
            '<div class="ctx-palette-row">' + r.preset.palette.map(function (hex) {
              return '<span class="ctx-swatch-item"><span class="ctx-swatch" style="background:' + esc(hex) + ';"></span><small>' + esc(hex) + '</small></span>';
            }).join("") + '</div>' +
          '</div>'
        );
      }
      if (Array.isArray(r.preset.visualCues) && r.preset.visualCues.length) {
        ctxParts.push(
          '<div class="ctx-block">' +
            '<div class="ctx-block-label">GÖRSEL İPUÇLARI</div>' +
            '<ul class="ctx-cue-list">' + r.preset.visualCues.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join("") + '</ul>' +
          '</div>'
        );
      }
    }
    if (r.wiki && (r.wiki.extractTr || r.wiki.extractEn)) {
      ctxParts.push(
        '<div class="ctx-block">' +
          '<div class="ctx-block-label">WIKIPEDIA BAĞLAM ÖZETİ · ' + esc(r.wiki.title) + '</div>' +
          '<p>' + esc(r.wiki.extractTr || r.wiki.extractEn) + '</p>' +
          (r.wiki.pageUrl ? '<a class="ctx-inline-link" href="' + esc(r.wiki.pageUrl) + '" target="_blank" rel="noopener noreferrer">Kaynağı oku (Wikipedia) ↗</a>' : '') +
        '</div>'
      );
    }
    if (r.breakdown && r.breakdown.length >= 2) {
      ctxParts.push(
        '<div class="ctx-block">' +
          '<div class="ctx-block-label">KELİME BİLEŞİMİ &amp; KÖK ANALİZİ</div>' +
          '<div class="ctx-breakdown-grid">' + r.breakdown.map(function (b) {
            return (
              '<button type="button" class="ctx-breakdown-item" data-ctx-search="' + esc(b.word) + '">' +
                '<div class="ctx-bd-head"><strong>' + esc(b.word) + '</strong>' + (b.pos ? '<span>' + esc(b.pos) + '</span>' : '') + '</div>' +
                '<div class="ctx-bd-tr">' + esc(b.tr) + '</div>' +
                (b.definition ? '<div class="ctx-bd-def">' + esc(b.definition) + '</div>' : '') +
              '</button>'
            );
          }).join("") + '</div>' +
        '</div>'
      );
    }
    if (ctxParts.length === 0) {
      ctxParts.push('<p class="ctx-muted-note">Bu ifade için özel bir deyim/estetik notu veya Wikipedia özeti bulunamadı. Aşağıdaki sözlük anlamları, ilişkili kavramlar ve sağdaki görsel galerisinden yararlanabilirsin.</p>');
    }

    var contextCard =
      '<article class="ctx-card ctx-context-card">' +
        '<div class="ctx-card-head"><h2>Bağlam &amp; Anlam Katmanı</h2>' + (r.preset ? '<span class="pill" style="color:#8CF0B5;border-color:rgba(56,193,114,0.45);">Özel Bağlam</span>' : '<span class="pill">Canlı Analiz</span>') + '</div>' +
        ctxParts.join("") +
      '</article>';

    // Dictionary + Examples + Related Card
    var detailParts = [];
    if (r.preset && Array.isArray(r.preset.examples) && r.preset.examples.length) {
      detailParts.push(
        '<div class="ctx-block"><div class="ctx-block-label">ÖRNEK CÜMLELER</div>' +
        r.preset.examples.map(function (ex) {
          return '<div class="ctx-example-box"><div class="ctx-ex-en">' + esc(ex.en) + '</div><div class="ctx-ex-tr">' + esc(ex.tr) + '</div></div>';
        }).join("") + '</div>'
      );
    } else if (r.localMatch && r.localMatch.example) {
      detailParts.push(
        '<div class="ctx-block"><div class="ctx-block-label">ENGLISHEESH ÖRNEĞİ</div>' +
        '<div class="ctx-example-box"><div class="ctx-ex-en">' + esc(r.localMatch.example) + '</div><div class="ctx-ex-tr">' + esc(r.localMatch.exampleTr || "") + '</div></div></div>'
      );
    }
    if (r.dict && r.dict.meanings && r.dict.meanings.length) {
      detailParts.push(
        '<div class="ctx-block"><div class="ctx-block-label">SÖZLÜK TANIMLARI (EN)</div>' +
        r.dict.meanings.map(function (m) {
          return '<div class="ctx-def-group"><span class="ctx-pos-tag">' + esc(m.pos) + '</span><ul>' +
            m.defs.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join("") + '</ul></div>';
        }).join("") + '</div>'
      );
    }
    if (r.dict && r.dict.examples && r.dict.examples.length && !(r.preset && r.preset.examples)) {
      detailParts.push(
        '<div class="ctx-block"><div class="ctx-block-label">KULLANIM ÖRNEKLERİ</div>' +
        r.dict.examples.slice(0, 3).map(function (ex) {
          return '<div class="ctx-example-box"><div class="ctx-ex-en">' + esc(ex.en) + '</div></div>';
        }).join("") + '</div>'
      );
    }
    if (r.related && r.related.length) {
      detailParts.push(
        '<div class="ctx-block"><div class="ctx-block-label">İLİŞKİLİ KAVRAMLAR (TIKLA ARA)</div>' +
        '<div class="ctx-chips-row">' + r.related.map(function (w) {
          return '<button type="button" class="ctx-chip" data-ctx-search="' + esc(w) + '">' + esc(w) + '</button>';
        }).join("") + '</div></div>'
      );
    }

    var detailsCard = detailParts.length
      ? '<article class="ctx-card"><div class="ctx-card-head"><h3>Sözlük &amp; İlişkili Kavramlar</h3></div>' + detailParts.join("") + '</article>'
      : "";

    return (
      '<div class="ctx-results-grid">' +
        '<div class="ctx-col-main">' + transCard + contextCard + detailsCard + '</div>' +
        '<aside class="ctx-col-side">' + renderGalleryHtml(r.images, r.enQuery) + '</aside>' +
      '</div>'
    );
  }

  function renderLoadingHtml() {
    return (
      '<div class="ctx-results-grid">' +
        '<div class="ctx-col-main">' +
          '<div class="ctx-card"><div class="ctx-skel" style="width:40%;height:14px;"></div><div class="ctx-skel" style="width:76%;height:34px;margin-top:12px;"></div><div class="ctx-skel" style="width:55%;height:14px;margin-top:10px;"></div></div>' +
          '<div class="ctx-card"><div class="ctx-skel" style="width:50%;height:16px;"></div><div class="ctx-skel" style="width:100%;height:14px;margin-top:14px;"></div><div class="ctx-skel" style="width:92%;height:14px;margin-top:8px;"></div><div class="ctx-skel" style="width:70%;height:14px;margin-top:8px;"></div></div>' +
        '</div>' +
        '<div class="ctx-col-side">' +
          '<div class="ctx-card"><div class="ctx-skel" style="width:45%;height:16px;margin-bottom:12px;"></div><div class="ctx-gallery-grid">' +
            '<div class="ctx-skel ctx-photo-skel"></div><div class="ctx-skel ctx-photo-skel"></div>' +
            '<div class="ctx-skel ctx-photo-skel"></div><div class="ctx-skel ctx-photo-skel"></div>' +
          '</div></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderLightbox() {
    var box = $("ctx-lightbox");
    if (!box) {
      box = document.createElement("div");
      box.id = "ctx-lightbox";
      box.className = "ctx-lightbox hidden";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      document.body.appendChild(box);
      box.addEventListener("click", function (e) {
        if (e.target === box || e.target.closest("[data-ctx-lb-close]")) {
          state.lightboxItem = null;
          box.classList.add("hidden");
        }
      });
    }
    var it = state.lightboxItem;
    if (!it) {
      box.classList.add("hidden");
      return;
    }
    box.innerHTML =
      '<div class="ctx-lightbox-card">' +
        '<button type="button" class="ctx-lb-close" data-ctx-lb-close="1" aria-label="Kapat">×</button>' +
        '<img src="' + esc(it.fullUrl || it.thumbUrl) + '" alt="' + esc(it.caption) + '" />' +
        '<div class="ctx-lb-meta">' +
          '<strong>' + esc(it.caption) + '</strong>' +
          (it.description ? '<p>' + esc(it.description) + '</p>' : '') +
          (it.sourceUrl ? '<a class="ctx-inline-link" href="' + esc(it.sourceUrl) + '" target="_blank" rel="noopener noreferrer">Görsel kaynağını aç ↗</a>' : '') +
        '</div>' +
      '</div>';
    box.classList.remove("hidden");
  }

  function render() {
    var mount = $("view-translator");
    if (!mount) return;

    var quickHtml = QUICK_CHIPS.map(function (c) {
      return '<button type="button" class="ctx-chip' + (normalizeKey(state.query) === normalizeKey(c) ? " is-active" : "") + '" data-ctx-search="' + esc(c) + '">' + esc(c) + '</button>';
    }).join("");

    var histHtml = state.history.length
      ? '<div class="ctx-history-row"><span class="ctx-history-lbl">Son aramalar:</span>' +
          state.history.map(function (h) {
            return '<button type="button" class="ctx-chip is-history" data-ctx-search="' + esc(h) + '">' + esc(h) + '</button>';
          }).join("") +
          '<button type="button" class="ctx-history-clear" id="btn-ctx-clear-history">Temizle</button>' +
        '</div>'
      : "";

    var body = "";
    if (state.loading) body = renderLoadingHtml();
    else if (state.error) body = '<div class="ctx-card"><div class="ctx-muted-note" style="color:#FFAEA9;">' + esc(state.error) + '</div></div>';
    else if (state.result) body = renderResultHtml(state.result);
    else {
      body =
        '<div class="ctx-welcome-card">' +
          '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>DÜZ ÇEVİRİNİN ÖTESİNDE</span></div>' +
          '<h2>Sadece kelimeyi değil, neye benzediğini ve nerede kullanıldığını gör</h2>' +
          '<p>Oyun teması, moda estetiği (<em>cottagecore</em>, <em>dark academia</em>), deyim (<em>break a leg</em>) veya herhangi bir İngilizce/Türkçe ifadeyi yaz — kültürel bağlam, kelime kökü analizi ve gerçek görseller tek ekranda gelsin.</p>' +
        '</div>';
    }

    mount.innerHTML =
      '<div class="ctx-shell">' +
        '<header class="ctx-hero-box">' +
          '<div class="ctx-hero-head">' +
            '<div>' +
              '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span><span>BAĞLAMLI &amp; GÖRSEL ÇEVİRİ MOTORU</span></div>' +
              '<h1>Çeviri Motoru</h1>' +
            '</div>' +
            '<div class="ctx-dir-group" role="group" aria-label="Çeviri yönü">' +
              '<button type="button" class="ctx-dir-btn' + (state.dir === "auto" ? " is-active" : "") + '" data-ctx-dir="auto">Otomatik</button>' +
              '<button type="button" class="ctx-dir-btn' + (state.dir === "en-tr" ? " is-active" : "") + '" data-ctx-dir="en-tr">EN → TR</button>' +
              '<button type="button" class="ctx-dir-btn' + (state.dir === "tr-en" ? " is-active" : "") + '" data-ctx-dir="tr-en">TR → EN</button>' +
            '</div>' +
          '</div>' +
          '<form id="ctx-search-form" class="ctx-search-row">' +
            '<input class="ctx-search-input" id="ctx-search-input" type="search" placeholder="Örn: break a leg, cottagecore, dark academia, serendipity..." value="' + esc(state.query) + '" autocomplete="off" />' +
            '<button type="submit" class="btn btn-primary ctx-search-btn">Bağlam &amp; Görsel Ara</button>' +
          '</form>' +
          '<div class="ctx-chips-row"><span class="ctx-history-lbl">Dene:</span>' + quickHtml + '</div>' +
          histHtml +
        '</header>' +
        body +
      '</div>';

    bindEvents();
  }

  function bindEvents() {
    var form = $("ctx-search-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var val = ($("ctx-search-input") && $("ctx-search-input").value) || "";
        search(val);
      });
    }

    document.querySelectorAll("[data-ctx-dir]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.dir = btn.getAttribute("data-ctx-dir") || "auto";
        if (state.query) {
          delete state.cache[state.dir + "|" + normalizeKey(state.query)];
          search(state.query);
        } else {
          render();
        }
      });
    });

    document.querySelectorAll("[data-ctx-search]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var q = btn.getAttribute("data-ctx-search") || "";
        if (q) search(q, "en-tr");
      });
    });

    var clr = $("btn-ctx-clear-history");
    if (clr) clr.addEventListener("click", clearHistory);

    var speakBtn = $("btn-ctx-speak");
    if (speakBtn && state.result) {
      speakBtn.addEventListener("click", function () {
        speak(state.result.enQuery, state.result.dict ? state.result.dict.audioUrl : "");
      });
    }

    var copyBtn = $("btn-ctx-copy");
    if (copyBtn && state.result) {
      copyBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(state.result.translation).catch(function () {});
        }
        copyBtn.textContent = "Kopyalandı ✓";
        setTimeout(function () { if (copyBtn) copyBtn.textContent = "Kopyala"; }, 1400);
      });
    }

    document.querySelectorAll("[data-ctx-photo]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-ctx-photo"), 10);
        if (state.result && state.result.images && state.result.images[idx]) {
          state.lightboxItem = state.result.images[idx];
          renderLightbox();
        }
      });
    });
  }

  function openWithQuery(query) {
    var b = root.INGStudio && root.INGStudio.AppBridge;
    if (b && b.switchView) {
      b.switchView("translator");
    }
    if (query && String(query).trim()) {
      search(String(query).trim(), "auto");
    } else {
      render();
      var inp = $("ctx-search-input");
      if (inp) inp.focus();
    }
  }

  function init() {
    if (state.mounted) return;
    state.mounted = true;
    state.history = loadHistory();
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.lightboxItem) {
        state.lightboxItem = null;
        renderLightbox();
      }
    });
    render();
  }

  var api = {
    init: init,
    render: render,
    search: search,
    openWithQuery: openWithQuery
  };

  root.INGStudio = root.INGStudio || {};
  root.INGStudio.ContextEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
