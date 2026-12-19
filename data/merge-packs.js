(function (root) {
  "use strict";

  var base = root.INGStudioData;
  if (!base) return;

  // Assign default CEFR levels to original A1–A2 questions that lacked a level field
  var unitDefaultLevel = {
    "comparatives": "A2",
    "describe": "A1",
    "can-places": "A1",
    "past": "A2",
    "future-grammar": "A1",
    "reading": "A2"
  };

  for (var i = 0; i < base.questions.length; i++) {
    var q = base.questions[i];
    if (!q.level) {
      if (q.difficulty === "İleri" && (q.unit === "past" || q.unit === "comparatives" || q.unit === "reading")) {
        q.level = "A2";
      } else if (q.difficulty === "Orta" && q.unit === "future-grammar") {
        q.level = "A2";
      } else {
        q.level = unitDefaultLevel[q.unit] || "A1";
      }
    }
  }

  // Merge external EngliStudy packs (general + dialogue)
  var packs = root.EngliStudyPacks || {};
  var packOrder = ["general", "dialogue"];
  var seenUnitIds = {};
  for (var u = 0; u < base.units.length; u++) {
    seenUnitIds[base.units[u].id] = true;
  }
  var seenQIds = {};
  for (var qi = 0; qi < base.questions.length; qi++) {
    seenQIds[base.questions[qi].id] = true;
  }

  for (var p = 0; p < packOrder.length; p++) {
    var pack = packs[packOrder[p]];
    if (!pack) continue;

    if (Array.isArray(pack.units)) {
      for (var pu = 0; pu < pack.units.length; pu++) {
        var unit = pack.units[pu];
        if (unit && unit.id && !seenUnitIds[unit.id]) {
          seenUnitIds[unit.id] = true;
          base.units.push(unit);
        }
      }
    }

    if (Array.isArray(pack.questions)) {
      for (var pq = 0; pq < pack.questions.length; pq++) {
        var nq = pack.questions[pq];
        if (nq && nq.id && !seenQIds[nq.id]) {
          seenQIds[nq.id] = true;
          base.questions.push(nq);
        }
      }
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
