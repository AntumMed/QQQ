/*!
 * Pediatric Mastery Module — core namespace
 * Plain browser scripts (no build step) so the site runs from GitHub Pages
 * and also by double-clicking index.html.
 */
(function () {
  'use strict';

  var PMM = (window.PMM = window.PMM || {});

  PMM.version = '1.1.0';
  PMM.chapters = [];
  PMM.questions = [];
  PMM.labs = [];

  /** Time allowed per question in Test Mode (seconds). */
  PMM.SECONDS_PER_QUESTION = 90;
  PMM.TEST_MIN = 20;
  PMM.TEST_MAX = 50;

  /* ---- deterministic option order --------------------------------------
   * Answer choices are displayed in a fixed pseudo-random order derived from
   * the question ID, so the correct letter is evenly spread across A–E and
   * never depends on how a question was typed. The order is identical on
   * every load (saved answers stay valid). Options that form a natural
   * sequence (numbers, ages, doses) keep their authored order; a question can
   * also opt out with `keepOrder: true`.
   */
  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededRandom(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function looksOrdered(opts) {
    var numeric = opts.filter(function (o) {
      return /^\s*(&lt;|&gt;|<|>|≤|≥)?\s*\d/.test(o);
    }).length;
    return numeric >= Math.ceil(opts.length * 0.75);
  }

  function arrange(q, id) {
    if (q.keepOrder || looksOrdered(q.opts)) return q;
    var rnd = seededRandom(hashString(id));
    var order = q.opts.map(function (_, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = order[i]; order[i] = order[j]; order[j] = t;
    }
    var out = Object.assign({}, q);
    out.opts = order.map(function (k) { return q.opts[k]; });
    out.ans = order.indexOf(q.ans);
    return out;
  }

  PMM._arrange = arrange; // exposed for the validator

  /* ---- question types ---------------------------------------------------- */
  PMM.qtypes = [
    { id: 'dx',   label: 'Diagnosis' },
    { id: 'next', label: 'Next best step' },
    { id: 'inv',  label: 'Investigation of choice' },
    { id: 'tx',   label: 'Treatment of choice' },
    { id: 'comp', label: 'Complications' },
    { id: 'sev',  label: 'Severity / classification' },
    { id: 'etio', label: 'Etiology / pathogenesis' },
    { id: 'fact', label: 'High-yield facts' }
  ];
  PMM.qtypeLabel = function (id) {
    for (var i = 0; i < PMM.qtypes.length; i++) if (PMM.qtypes[i].id === id) return PMM.qtypes[i].label;
    return 'High-yield facts';
  };

  /** Best-guess type for questions written without an explicit one. */
  function inferType(stem) {
    var t = String(stem).replace(/<[^>]+>/g, ' ').toLowerCase();
    var last = t.slice(-260);
    if (/next (best )?step|most appropriate (initial |immediate )?(next )?(step|action)|first step|immediate step/.test(last)) {
      return /test|diagnos|investigation|confirm|evaluation/.test(last) ? 'inv' : 'next';
    }
    if (/investigation|test (of choice|to confirm)|confirm the diagnosis|best test|diagnostic test|imaging|which test|initial test/.test(last)) return 'inv';
    if (/treatment|therapy|management|drug of choice|antibiotic|should be given|dose/.test(last)) return 'tx';
    if (/complication|sequela|risk of|watch for|screened for/.test(last)) return 'comp';
    if (/classif|severity|stage|grade|categor|definition|defined as|criteria/.test(last)) return 'sev';
    if (/cause|etiolog|organism|gene|mutation|mechanism|deficien|inheritance|pathogen|lesion/.test(last)) return 'etio';
    if (/diagnosis|most likely (condition|disorder)/.test(last)) return 'dx';
    return 'fact';
  }

  var chapterCount = {};

  function register(chapterId, q) {
    chapterCount[chapterId] = (chapterCount[chapterId] || 0) + 1;
    var id = 'C' + String(chapterId).padStart(2, '0') + '-' + String(chapterCount[chapterId]).padStart(3, '0');
    if (!q.type) q.type = inferType(q.stem);
    PMM.questions.push(Object.assign({ id: id, ch: chapterId }, arrange(q, id)));
  }

  /**
   * Register questions of one chapter (object format — see docs/QUESTION_FORMAT.md).
   * IDs continue across files of the same chapter ("C13-004"), in script order,
   * so always APPEND new questions (in a later file or at the end of a file).
   * Never refer to options by letter — display order is set by arrange().
   */
  PMM.addQuestions = function (chapterId, list) {
    list.forEach(function (q) { register(chapterId, q); });
  };

  /**
   * Compact (positional) format used by the larger chapter banks:
   *   [exam, type, stem, options, answerIndex, explanation, approach, highYield, ref?]
   *   exam: 'U' (Step 2 CK vignette) | 'P' (PG one-liner) | 'B' (both)
   *   options / highYield: arrays, or one string separated by '|'
   */
  var EXAM = { U: 'USMLE', P: 'PG', B: 'Both' };
  function split(v) {
    if (Array.isArray(v)) return v;
    return String(v || '').split('|').map(function (x) { return x.trim(); }).filter(Boolean);
  }
  PMM.addQ = function (chapterId, rows) {
    rows.forEach(function (r) {
      register(chapterId, {
        exam: EXAM[r[0]] || r[0], type: r[1], stem: /^\s*<p>/.test(r[2]) ? r[2] : '<p>' + r[2] + '</p>', opts: split(r[3]), ans: r[4],
        exp: r[5], app: r[6], hy: split(r[7]), ref: r[8] || ''
      });
    });
  };

  /** Reference shown when a question has none of its own. */
  PMM.defaultRef = function (chapterId) {
    var c = PMM.getChapter(chapterId);
    return c ? 'Nelson Textbook of Pediatrics 21e, ' + c.nelson + '; Ghai Essential Pediatrics, ' + c.ghai : '';
  };

  PMM.getChapter = function (id) {
    for (var i = 0; i < PMM.chapters.length; i++) {
      if (PMM.chapters[i].id === id) return PMM.chapters[i];
    }
    return null;
  };

  PMM.getQuestion = function (id) {
    if (!PMM._qIndex || PMM._qIndexSize !== PMM.questions.length) {
      PMM._qIndex = {};
      PMM.questions.forEach(function (q) { PMM._qIndex[q.id] = q; });
      PMM._qIndexSize = PMM.questions.length;
    }
    return PMM._qIndex[id] || null;
  };
})();
