/*
 * Persistence layer — localStorage with graceful fallback to memory
 * (private browsing / storage disabled never breaks the app).
 */
(function () {
  'use strict';

  var PREFIX = 'pmm.v1.';
  var memory = {};
  var available = (function () {
    try {
      var k = PREFIX + '__test';
      window.localStorage.setItem(k, '1');
      window.localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  })();

  function read(key, fallback) {
    try {
      var raw = available ? window.localStorage.getItem(PREFIX + key) : memory[key];
      if (raw === null || raw === undefined) return fallback;
      return JSON.parse(raw);
    } catch (e) { return fallback; }
  }

  function write(key, value) {
    var raw = JSON.stringify(value);
    try {
      if (available) window.localStorage.setItem(PREFIX + key, raw);
      else memory[key] = raw;
    } catch (e) { memory[key] = raw; }
  }

  function remove(key) {
    try { if (available) window.localStorage.removeItem(PREFIX + key); } catch (e) { /* ignore */ }
    delete memory[key];
  }

  var HISTORY_LIMIT = 40;

  PMM.store = {
    persistent: available,

    /* ---- preferences ---- */
    prefs: function () {
      return Object.assign({ theme: 'light', font: 1, timerStyle: 'block' }, read('prefs', {}));
    },
    setPref: function (key, value) {
      var p = this.prefs(); p[key] = value; write('prefs', p);
    },

    /* ---- per-question statistics ---- */
    stats: function () { return read('stats', {}); },
    recordAnswer: function (qid, choice, correct) {
      var s = this.stats();
      var r = s[qid] || { n: 0, c: 0 };
      r.n += 1;
      if (correct) r.c += 1;
      r.last = choice;
      r.ok = !!correct;
      r.t = Date.now();
      s[qid] = r;
      write('stats', s);
    },

    /* ---- marked (flagged) questions ---- */
    marked: function () { return read('marked', []); },
    isMarked: function (qid) { return this.marked().indexOf(qid) !== -1; },
    toggleMark: function (qid) {
      var m = this.marked();
      var i = m.indexOf(qid);
      if (i === -1) m.push(qid); else m.splice(i, 1);
      write('marked', m);
      return i === -1;
    },

    /* ---- in-progress session (resume after refresh) ---- */
    session: function () { return read('session', null); },
    saveSession: function (s) { write('session', s); },
    clearSession: function () { remove('session'); },

    /* ---- completed blocks ---- */
    history: function () { return read('history', []); },
    addHistory: function (entry) {
      var h = this.history().filter(function (x) { return x.id !== entry.id; });
      h.unshift(entry);
      if (h.length > HISTORY_LIMIT) h.length = HISTORY_LIMIT;
      write('history', h);
    },
    getHistory: function (id) {
      var h = this.history();
      for (var i = 0; i < h.length; i++) if (h[i].id === id) return h[i];
      return null;
    },

    resetAll: function () {
      ['stats', 'marked', 'session', 'history'].forEach(remove);
    }
  };
})();
