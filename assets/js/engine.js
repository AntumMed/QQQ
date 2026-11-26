/*
 * Session engine — question pools, session lifecycle, scoring.
 * Pure logic, no DOM access.
 */
(function () {
  'use strict';

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function matchesStyle(q, style) {
    if (!style || style === 'all') return true;
    return q.exam === style || q.exam === 'Both';
  }

  function matchesStatus(q, status, stats, marked) {
    var s = stats[q.id];
    switch (status) {
      case 'unused': return !s;
      case 'incorrect': return !!s && s.ok === false;
      case 'correct': return !!s && s.ok === true;
      case 'marked': return marked.indexOf(q.id) !== -1;
      default: return true;
    }
  }

  var engine = {
    shuffle: shuffle,

    /**
     * @param {Object} f  { chapters: number[]|'all', style, status }
     * @returns {Array} matching questions (bank order)
     */
    pool: function (f) {
      var stats = PMM.store.stats();
      var marked = PMM.store.marked();
      var chs = f.chapters === 'all' ? null : f.chapters;
      var types = f.types && f.types.length ? f.types : null;
      return PMM.questions.filter(function (q) {
        return (!chs || chs.indexOf(q.ch) !== -1) &&
          (!types || types.indexOf(q.type) !== -1) &&
          matchesStyle(q, f.style) &&
          matchesStatus(q, f.status, stats, marked);
      });
    },

    countByChapter: function (f) {
      var counts = {};
      engine.pool({ chapters: 'all', style: f.style, status: f.status, types: f.types }).forEach(function (q) {
        counts[q.ch] = (counts[q.ch] || 0) + 1;
      });
      return counts;
    },

    /**
     * Create a new session.
     * opts: { mode: 'practice'|'test', questions: [], order: 'bank'|'random',
     *         count, timerStyle: 'block'|'perq', label }
     */
    create: function (opts) {
      var qs = opts.order === 'random' ? shuffle(opts.questions) : opts.questions.slice();
      if (opts.count) qs = qs.slice(0, opts.count);
      var n = qs.length;
      var session = {
        id: 'S' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        mode: opts.mode,
        label: opts.label || '',
        qids: qs.map(function (q) { return q.id; }),
        answers: {},
        struck: {},
        locked: {},
        spent: {},
        current: 0,
        createdAt: Date.now(),
        finished: false,
        paused: false,
        timer: { style: 'none', limit: 0, remaining: 0, perQ: PMM.SECONDS_PER_QUESTION, perQRemaining: PMM.SECONDS_PER_QUESTION }
      };
      if (opts.mode === 'test') {
        session.timer.style = opts.timerStyle === 'perq' ? 'perq' : 'block';
        session.timer.limit = n * PMM.SECONDS_PER_QUESTION;
        session.timer.remaining = session.timer.limit;
      }
      return session;
    },

    isCorrect: function (qid, choice) {
      var q = PMM.getQuestion(qid);
      return !!q && choice === q.ans;
    },

    /** Score a session (finished or not). */
    score: function (session) {
      var res = { total: session.qids.length, correct: 0, incorrect: 0, omitted: 0, byChapter: {}, items: [] };
      session.qids.forEach(function (qid, i) {
        var q = PMM.getQuestion(qid);
        if (!q) return;
        var choice = session.answers[qid];
        var status = choice === undefined || choice === null ? 'omitted' : (choice === q.ans ? 'correct' : 'incorrect');
        res[status] += 1;
        var b = res.byChapter[q.ch] || (res.byChapter[q.ch] = { total: 0, correct: 0, incorrect: 0, omitted: 0 });
        b.total += 1; b[status] += 1;
        res.items.push({ index: i, qid: qid, ch: q.ch, status: status, choice: choice, time: session.spent[qid] || 0 });
      });
      res.pct = res.total ? Math.round((res.correct / res.total) * 100) : 0;
      res.timeUsed = Object.keys(session.spent).reduce(function (s, k) { return s + session.spent[k]; }, 0);
      return res;
    },

    /** Finalise: write stats + history entry. Returns the history entry. */
    finish: function (session) {
      session.finished = true;
      session.finishedAt = Date.now();
      // Test answers are recorded at the end (practice answers are recorded on click).
      if (session.mode === 'test') {
        session.qids.forEach(function (qid) {
          var c = session.answers[qid];
          if (c !== undefined && c !== null) PMM.store.recordAnswer(qid, c, engine.isCorrect(qid, c));
        });
      }
      var sc = engine.score(session);
      var entry = {
        id: session.id,
        mode: session.mode,
        label: session.label,
        date: session.finishedAt,
        qids: session.qids,
        answers: session.answers,
        spent: session.spent,
        timer: session.timer,
        score: { total: sc.total, correct: sc.correct, incorrect: sc.incorrect, omitted: sc.omitted, pct: sc.pct }
      };
      if (sc.total > 0) PMM.store.addHistory(entry);
      PMM.store.clearSession();
      return entry;
    },

    /** Aggregate performance over all stored stats. */
    performance: function () {
      var stats = PMM.store.stats();
      var out = { used: 0, correct: 0, attempts: 0, byChapter: {} };
      PMM.chapters.forEach(function (c) { out.byChapter[c.id] = { total: 0, used: 0, correct: 0 }; });
      PMM.questions.forEach(function (q) {
        var b = out.byChapter[q.ch];
        if (!b) return;
        b.total += 1;
        var s = stats[q.id];
        if (s) {
          b.used += 1; out.used += 1;
          if (s.ok) { b.correct += 1; out.correct += 1; }
          out.attempts += s.n;
        }
      });
      return out;
    }
  };

  PMM.engine = engine;
})();
