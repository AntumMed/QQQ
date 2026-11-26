/*
 * UI layer — renders every view into #app and wires events via delegation.
 * Views: welcome · modes · practice setup · test setup · question interface
 *        (practice / test / review) · results · performance.
 */
(function () {
  'use strict';

  var $app = function () { return document.getElementById('app'); };
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  /* ------------------------------------------------------------------ *
   * Helpers
   * ------------------------------------------------------------------ */
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var mm = String(m).padStart(2, '0'), ss = String(s).padStart(2, '0');
    return h ? h + ':' + mm + ':' + ss : mm + ':' + ss;
  }

  function fmtDate(ts) {
    try {
      return new Date(ts).toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch (e) { return new Date(ts).toISOString(); }
  }

  function stars(n) {
    var out = '';
    for (var i = 0; i < 5; i++) out += '<span class="' + (i < n ? 'on' : 'off') + '">★</span>';
    return '<span class="stars" title="Yield rating ' + n + '/5">' + out + '</span>';
  }

  function chapterTitle(id) {
    var c = PMM.getChapter(id);
    return c ? c.title : 'Chapter ' + id;
  }

  function examLabel(e) {
    return e === 'USMLE' ? 'USMLE Step 2 CK' : e === 'PG' ? 'PG Entrance' : 'USMLE + PG';
  }

  var ICON = {
    flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4m0 0h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    flagFill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5 4h11l-2 4 2 4H5z" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    lab: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7.5 15h9" stroke="currentColor" stroke-width="2"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    stop: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cross: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
    strike: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6.5 17.5l11-11" stroke="currentColor" stroke-width="2"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16M7 16v-5M12 16V6M17 16v-8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v4l3 2M9 2h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  /* ------------------------------------------------------------------ *
   * Modal + toast
   * ------------------------------------------------------------------ */
  var modal = {
    open: function (opts) {
      var root = document.getElementById('modal-root');
      var buttons = (opts.buttons || [{ label: 'Close', action: 'modal-close', primary: true }]).map(function (b) {
        return '<button class="btn ' + (b.primary ? 'btn-primary' : b.danger ? 'btn-danger' : 'btn-ghost') + '" data-action="' + b.action + '">' + esc(b.label) + '</button>';
      }).join('');
      root.innerHTML =
        '<div class="modal-backdrop" data-action="modal-backdrop">' +
          '<div class="modal ' + (opts.wide ? 'modal-wide' : '') + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title) + '">' +
            '<div class="modal-head"><h3>' + esc(opts.title) + '</h3><button class="icon-btn" data-action="modal-close" aria-label="Close">' + ICON.cross + '</button></div>' +
            '<div class="modal-body">' + opts.body + '</div>' +
            '<div class="modal-foot">' + buttons + '</div>' +
          '</div>' +
        '</div>';
      modal.onAction = opts.onAction || null;
      var first = root.querySelector('.modal-foot .btn-primary, .modal-foot .btn');
      if (first) first.focus();
    },
    close: function () {
      document.getElementById('modal-root').innerHTML = '';
      modal.onAction = null;
    },
    isOpen: function () { return !!document.querySelector('#modal-root .modal'); }
  };

  function toast(msg) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 10);
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { t.remove(); }, 300); }, 2600);
  }

  function labsBody() {
    var html = '<input type="search" class="lab-search" placeholder="Search lab values…" data-input="lab-search" aria-label="Search lab values">';
    html += '<div class="lab-groups">';
    PMM.labs.forEach(function (g) {
      html += '<div class="lab-group"><h4>' + esc(g.group) + '</h4><table class="lab-table"><tbody>';
      g.rows.forEach(function (r) {
        html += '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>';
      });
      html += '</tbody></table></div>';
    });
    return html + '</div>';
  }

  /* ------------------------------------------------------------------ *
   * Shared chrome
   * ------------------------------------------------------------------ */
  function topNav(active) {
    function link(route, label, icon, key) {
      return '<a href="#/' + route + '" class="nav-link ' + (active === key ? 'active' : '') + '">' + icon + '<span>' + label + '</span></a>';
    }
    return '<header class="app-nav">' +
      '<a class="brand" href="#/modes"><span class="brand-mark">+</span><span class="brand-text">Pediatric Mastery Module</span></a>' +
      '<nav>' +
        link('modes', 'Home', ICON.home, 'modes') +
        link('practice', 'Practice', ICON.book, 'practice') +
        link('test', 'Test', ICON.clock, 'test') +
        link('performance', 'Performance', ICON.chart, 'performance') +
        '<button class="nav-link" data-action="open-labs">' + ICON.lab + '<span>Lab values</span></button>' +
        '<button class="nav-link" data-action="toggle-theme" aria-label="Toggle night mode">' + ICON.moon + '</button>' +
      '</nav>' +
    '</header>';
  }

  function page(active, inner) {
    return topNav(active) + '<main class="page">' + inner + '</main>' + footer();
  }

  function footer() {
    return '<footer class="app-foot">' +
      '<p>Original questions written for self-assessment, referenced to <em>Nelson Textbook of Pediatrics</em> (21e), <em>Ghai Essential Pediatrics</em>, <em>First Aid for the USMLE Step 2 CK</em> and current guidelines (AHA/AAP 2025, GINA 2025, WHO 2023, ISPAD 2022, AAP 2021–2022). Not a substitute for clinical judgment.</p>' +
      '<p class="muted">v' + PMM.version + ' · ' + PMM.questions.length + ' questions · ' + PMM.chapters.length + ' chapters' + (PMM.store.persistent ? '' : ' · progress is not being saved in this browser') + '</p>' +
    '</footer>';
  }

  /* ------------------------------------------------------------------ *
   * View: Welcome
   * ------------------------------------------------------------------ */
  function viewWelcome() {
    var hy = PMM.chapters.filter(function (c) { return c.stars === 5; }).length;
    return '<section class="welcome">' +
      '<div class="welcome-inner">' +
        '<p class="welcome-kicker">Welcome to the</p>' +
        '<button class="module-tile" data-action="enter-module">' +
          '<span class="tile-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="3" opacity=".35"/><path d="M32 16v32M16 32h32" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>' +
          '</span>' +
          '<span class="tile-title">PEDIATRIC MASTERY MODULE</span>' +
          '<span class="tile-sub">USMLE Step 2 CK · Postgraduate Entrance</span>' +
          '<span class="tile-cta">Tap to enter ' + ICON.next + '</span>' +
        '</button>' +
        '<ul class="welcome-stats">' +
          '<li><strong>' + PMM.questions.length + '</strong><span>high-yield MCQs</span></li>' +
          '<li><strong>' + PMM.chapters.length + '</strong><span>chapters</span></li>' +
          '<li><strong>' + hy + '</strong><span>five-star chapters</span></li>' +
          '<li><strong>90 s</strong><span>per question in tests</span></li>' +
        '</ul>' +
        '<p class="welcome-refs">Referenced to Nelson Textbook of Pediatrics · Ghai Essential Pediatrics · First Aid Step 2 CK · latest guidelines</p>' +
      '</div>' +
    '</section>';
  }

  /* ------------------------------------------------------------------ *
   * View: Mode selection
   * ------------------------------------------------------------------ */
  function viewModes() {
    var perf = PMM.engine.performance();
    var saved = PMM.store.session();
    var resume = '';
    if (saved && !saved.finished && saved.qids && saved.qids.length) {
      var answered = Object.keys(saved.answers || {}).length;
      resume = '<div class="resume-banner">' +
        '<div><strong>Unfinished ' + (saved.mode === 'test' ? 'test' : 'practice session') + '</strong> — ' +
        answered + ' of ' + saved.qids.length + ' answered' +
        (saved.mode === 'test' ? ' · ' + fmtTime(saved.timer.style === 'perq' ? saved.timer.perQRemaining : saved.timer.remaining) + ' left' : '') + '</div>' +
        '<div class="resume-actions"><button class="btn btn-ghost" data-action="discard-session">Discard</button>' +
        '<button class="btn btn-primary" data-action="resume-session">Resume</button></div>' +
      '</div>';
    }
    var pct = perf.used ? Math.round(perf.correct / perf.used * 100) : 0;
    return page('modes',
      '<div class="page-head"><h1>Pediatric Mastery Module</h1><p>Choose how you want to study.</p></div>' +
      resume +
      '<div class="mode-grid">' +
        '<a class="mode-card" href="#/practice">' +
          '<div class="mode-icon practice">' + ICON.book + '</div>' +
          '<h2>Practice Mode</h2>' +
          '<p>Untimed tutor mode. Pick chapters, answer, and see instantly whether you are right — with the explanation, approach and high-yield points below the question.</p>' +
          '<ul><li>Select any chapters</li><li>Instant correct / incorrect feedback</li><li>Filter unused, incorrect or marked questions</li></ul>' +
          '<span class="btn btn-primary">Start practising</span>' +
        '</a>' +
        '<a class="mode-card" href="#/test">' +
          '<div class="mode-icon test">' + ICON.clock + '</div>' +
          '<h2>Test Mode</h2>' +
          '<p>Timed block, 90 seconds per question, 20–50 questions. Chapter-wise or random from all chapters. Score at the end, then review your mistakes.</p>' +
          '<ul><li>Exam-like timed interface</li><li>Chapter-wise or random pool</li><li>Score report and mistake review</li></ul>' +
          '<span class="btn btn-primary">Build a test</span>' +
        '</a>' +
      '</div>' +
      '<div class="quick-stats">' +
        '<div><strong>' + perf.used + '<small>/' + PMM.questions.length + '</small></strong><span>questions used</span></div>' +
        '<div><strong>' + pct + '%</strong><span>correct (latest attempt)</span></div>' +
        '<div><strong>' + PMM.store.marked().length + '</strong><span>marked questions</span></div>' +
        '<div><strong>' + PMM.store.history().length + '</strong><span>blocks completed</span></div>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------ *
   * Chapter picker (shared by practice and test setup)
   * ------------------------------------------------------------------ */
  function chapterPicker(state, counts, disabled) {
    var stats = PMM.engine.performance().byChapter;
    var html = '<div class="chapter-picker ' + (disabled ? 'is-disabled' : '') + '">';
    PMM.sections.forEach(function (sec) {
      var chs = PMM.chapters.filter(function (c) { return c.section === sec.id; });
      html += '<div class="section-block">' +
        '<div class="section-head"><h3>' + esc(sec.title) + '</h3>' +
        '<div class="section-actions"><button class="link-btn" data-action="sec-all" data-sec="' + sec.id + '"' + (disabled ? ' disabled' : '') + '>Select all</button>' +
        '<button class="link-btn" data-action="sec-none" data-sec="' + sec.id + '"' + (disabled ? ' disabled' : '') + '>Clear</button></div></div>' +
        '<div class="chapter-grid">';
      chs.forEach(function (c) {
        var on = state.chapters.indexOf(c.id) !== -1;
        var n = counts[c.id] || 0;
        var st = stats[c.id];
        var prog = st.total ? Math.round(st.used / st.total * 100) : 0;
        html += '<label class="chapter-card ' + (on ? 'on' : '') + (n === 0 ? ' empty' : '') + '">' +
          '<input type="checkbox" data-action="toggle-chapter" data-ch="' + c.id + '"' + (on ? ' checked' : '') + (disabled ? ' disabled' : '') + '>' +
          '<span class="cc-num">' + c.id + '</span>' +
          '<span class="cc-body"><span class="cc-title">' + esc(c.title) + '</span>' +
          '<span class="cc-meta">' + stars(c.stars) + '<span class="cc-count">' + n + ' Q</span></span>' +
          '<span class="cc-prog" title="' + st.used + ' of ' + st.total + ' used"><span style="width:' + prog + '%"></span></span></span>' +
        '</label>';
      });
      html += '</div></div>';
    });
    return html + '</div>';
  }

  function segmented(name, value, options) {
    return '<div class="segmented" role="radiogroup">' + options.map(function (o) {
      return '<button role="radio" aria-checked="' + (o[0] === value) + '" class="' + (o[0] === value ? 'on' : '') + '" data-action="set-opt" data-name="' + name + '" data-value="' + o[0] + '">' + esc(o[1]) + '</button>';
    }).join('') + '</div>';
  }

  function typePicker(st, chapters) {
    var base = PMM.engine.pool({ chapters: chapters, style: st.style, status: st.status });
    var counts = {};
    base.forEach(function (q) { counts[q.type] = (counts[q.type] || 0) + 1; });
    var all = !st.types.length;
    return '<div class="type-chips">' +
      '<button class="tchip ' + (all ? 'on' : '') + '" data-action="types-all">All types</button>' +
      PMM.qtypes.map(function (t) {
        var on = st.types.indexOf(t.id) !== -1;
        return '<button class="tchip ' + (on ? 'on' : '') + '" data-action="toggle-type" data-type="' + t.id + '" aria-pressed="' + on + '">' +
          esc(t.label) + '<small>' + (counts[t.id] || 0) + '</small></button>';
      }).join('') +
    '</div>';
  }

  /* ------------------------------------------------------------------ *
   * View: Practice setup
   * ------------------------------------------------------------------ */
  var practiceState = { chapters: [], style: 'all', status: 'all', order: 'bank', types: [] };

  function viewPracticeSetup() {
    var st = practiceState;
    var counts = PMM.engine.countByChapter(st);
    var pool = st.chapters.length ? PMM.engine.pool(st) : [];
    return page('practice',
      '<div class="page-head"><h1>Practice Mode</h1><p>Select the chapters to practise. Feedback and explanations appear as soon as you pick an option.</p></div>' +
      '<div class="setup-layout">' +
        '<div class="setup-main">' + chapterPicker(st, counts, false) + '</div>' +
        '<aside class="setup-side">' +
          '<div class="panel">' +
            '<h3>Filters</h3>' +
            '<label class="field-label">Question style</label>' +
            segmented('style', st.style, [['all', 'All'], ['USMLE', 'Step 2 CK'], ['PG', 'PG Entrance']]) +
            '<label class="field-label">Question type</label>' +
            typePicker(st, st.chapters.length ? st.chapters : 'all') +
            '<label class="field-label">Question status</label>' +
            segmented('status', st.status, [['all', 'All'], ['unused', 'Unused'], ['incorrect', 'Incorrect'], ['marked', 'Marked']]) +
            '<label class="field-label">Order</label>' +
            segmented('order', st.order, [['bank', 'Chapter order'], ['random', 'Shuffled']]) +
          '</div>' +
          '<div class="panel start-panel">' +
            '<div class="big-count"><strong>' + pool.length + '</strong><span>questions selected</span></div>' +
            '<div class="row-actions"><button class="btn btn-ghost" data-action="all-chapters">All chapters</button><button class="btn btn-ghost" data-action="no-chapters">Clear</button></div>' +
            '<button class="btn btn-primary btn-block" data-action="start-practice"' + (pool.length ? '' : ' disabled') + '>Start practice</button>' +
            (st.chapters.length && !pool.length ? '<p class="hint warn">No questions match these filters.</p>' : '') +
            (!st.chapters.length ? '<p class="hint">Select at least one chapter.</p>' : '') +
          '</div>' +
        '</aside>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------ *
   * View: Test setup
   * ------------------------------------------------------------------ */
  var testState = { source: 'chapter', chapters: [], style: 'all', status: 'all', count: 20, timerStyle: null, types: [] };

  function testPool() {
    var f = { chapters: testState.source === 'random' ? 'all' : testState.chapters, style: testState.style, status: testState.status, types: testState.types };
    if (testState.source !== 'random' && !testState.chapters.length) return [];
    return PMM.engine.pool(f);
  }

  function viewTestSetup() {
    var st = testState;
    if (!st.timerStyle) st.timerStyle = PMM.store.prefs().timerStyle || 'block';
    var counts = PMM.engine.countByChapter(st);
    var pool = testPool();
    var max = Math.min(PMM.TEST_MAX, pool.length);
    var enough = pool.length >= PMM.TEST_MIN;
    if (enough) st.count = Math.min(Math.max(st.count, PMM.TEST_MIN), max);
    var n = enough ? st.count : 0;
    return page('test',
      '<div class="page-head"><h1>Test Mode</h1><p>Timed block · ' + PMM.SECONDS_PER_QUESTION + ' seconds per question · ' + PMM.TEST_MIN + '–' + PMM.TEST_MAX + ' questions.</p></div>' +
      '<div class="setup-layout">' +
        '<div class="setup-main">' +
          '<div class="panel">' +
            '<h3>Question source</h3>' +
            segmented('source', st.source, [['chapter', 'Chapter-wise'], ['random', 'Random — all chapters']]) +
            '<p class="hint">' + (st.source === 'random' ? 'Questions will be drawn at random from all ' + PMM.chapters.length + ' chapters.' : 'Choose one or more chapters below; questions are drawn at random from the selected chapters.') + '</p>' +
          '</div>' +
          chapterPicker(st, counts, st.source === 'random') +
        '</div>' +
        '<aside class="setup-side">' +
          '<div class="panel">' +
            '<h3>Settings</h3>' +
            '<label class="field-label">Question style</label>' +
            segmented('style', st.style, [['all', 'All'], ['USMLE', 'Step 2 CK'], ['PG', 'PG Entrance']]) +
            '<label class="field-label">Question type</label>' +
            typePicker(st, st.source === 'random' || !st.chapters.length ? 'all' : st.chapters) +
            '<label class="field-label">Question status</label>' +
            segmented('status', st.status, [['all', 'All'], ['unused', 'Unused'], ['incorrect', 'Incorrect'], ['marked', 'Marked']]) +
            '<label class="field-label">Timer</label>' +
            segmented('timerStyle', st.timerStyle, [['block', 'Block timer'], ['perq', 'Strict 90 s / question']]) +
            '<p class="hint">' + (st.timerStyle === 'block'
              ? 'Total time = 90 s × number of questions. Move freely between questions (NBME / Step 2 CK style).'
              : 'Each question gets its own 90 s countdown and advances automatically when time runs out. No going back.') + '</p>' +
            '<label class="field-label" for="q-count">Number of questions</label>' +
            '<div class="count-row">' +
              '<input id="q-count" type="range" min="' + PMM.TEST_MIN + '" max="' + Math.max(PMM.TEST_MIN, max) + '" value="' + (enough ? st.count : PMM.TEST_MIN) + '" data-input="count"' + (enough ? '' : ' disabled') + '>' +
              '<output>' + (enough ? st.count : '—') + '</output>' +
            '</div>' +
          '</div>' +
          '<div class="panel start-panel">' +
            '<div class="big-count"><strong>' + n + '</strong><span>questions · ' + fmtTime(n * PMM.SECONDS_PER_QUESTION) + ' allowed</span></div>' +
            '<p class="hint">Pool available: ' + pool.length + ' question' + (pool.length === 1 ? '' : 's') + '</p>' +
            '<button class="btn btn-primary btn-block" data-action="start-test"' + (enough ? '' : ' disabled') + '>Start test</button>' +
            (!enough ? '<p class="hint warn">A test needs at least ' + PMM.TEST_MIN + ' questions. ' + (st.source === 'random' ? 'Relax the filters.' : 'Select more chapters or relax the filters.') + '</p>' : '') +
          '</div>' +
        '</aside>' +
      '</div>'
    );
  }

  /* ------------------------------------------------------------------ *
   * View: Question interface (practice / test / review)
   * ------------------------------------------------------------------ */
  var S = null;          // active session (practice/test) or review object
  var ticker = null;
  var lastTick = 0;
  var tickCarry = 0;
  var sidebarOpen = false;

  function isReview() { return S && S.mode === 'review'; }
  function curQid() { return S.qids[S.current]; }

  function itemStatus(qid) {
    var choice = S.answers[qid];
    var answered = choice !== undefined && choice !== null;
    var q = PMM.getQuestion(qid);
    var reveal = isReview() || (S.mode === 'practice' && S.locked[qid]);
    if (reveal) return !answered ? 'omitted' : (choice === q.ans ? 'correct' : 'incorrect');
    if (S.mode === 'test' && S.locked[qid] && !answered) return 'omitted';
    return answered ? 'answered' : 'unanswered';
  }

  function sidebarHtml() {
    var marked = PMM.store.marked();
    var html = '<aside class="q-sidebar ' + (sidebarOpen ? 'open' : '') + '" aria-label="Question list"><ol>';
    S.qids.forEach(function (qid, i) {
      var st = itemStatus(qid);
      var m = marked.indexOf(qid) !== -1;
      html += '<li><button class="q-item ' + st + (i === S.current ? ' current' : '') + '" data-action="goto" data-index="' + i + '">' +
        '<span class="qi-num">' + (i + 1) + '</span>' +
        (st === 'correct' ? '<span class="qi-ic ok">' + ICON.check + '</span>' : st === 'incorrect' ? '<span class="qi-ic bad">' + ICON.cross + '</span>' : st === 'answered' ? '<span class="qi-dot"></span>' : '') +
        (m ? '<span class="qi-flag">' + ICON.flagFill + '</span>' : '') +
      '</button></li>';
    });
    return html + '</ol></aside>';
  }

  function timerHtml() {
    if (S.mode === 'test') {
      if (S.timer.style === 'perq') {
        return '<div class="timer ' + (S.timer.perQRemaining <= 15 ? 'low' : '') + '" id="timer"><span class="t-label">Question time</span><span class="t-val">' + fmtTime(S.timer.perQRemaining) + '</span></div>';
      }
      return '<div class="timer ' + (S.timer.remaining <= 60 ? 'low' : '') + '" id="timer"><span class="t-label">Block time remaining</span><span class="t-val">' + fmtTime(S.timer.remaining) + '</span></div>';
    }
    if (S.mode === 'practice') {
      return '<div class="timer" id="timer"><span class="t-label">Time on question</span><span class="t-val">' + fmtTime(S.spent[curQid()] || 0) + '</span></div>';
    }
    return '<div class="timer"><span class="t-label">Review</span><span class="t-val">' + (S.current + 1) + '/' + S.qids.length + '</span></div>';
  }

  function optionsHtml(q) {
    var qid = q.id;
    var choice = S.answers[qid];
    var reveal = isReview() || (S.mode === 'practice' && S.locked[qid]);
    var locked = reveal || (S.mode === 'test' && S.locked[qid]);
    var struck = S.struck[qid] || [];
    var html = '<div class="options" role="radiogroup" aria-label="Answer choices">';
    q.opts.forEach(function (text, i) {
      var cls = ['opt'];
      if (choice === i) cls.push('selected');
      if (struck.indexOf(i) !== -1) cls.push('struck');
      if (reveal && i === q.ans) cls.push('is-correct');
      if (reveal && choice === i && i !== q.ans) cls.push('is-wrong');
      if (locked) cls.push('locked');
      var mark = '';
      if (reveal && i === q.ans) mark = '<span class="opt-mark ok">' + ICON.check + '</span>';
      else if (reveal && choice === i) mark = '<span class="opt-mark bad">' + ICON.cross + '</span>';
      html += '<div class="' + cls.join(' ') + '" role="radio" aria-checked="' + (choice === i) + '" tabindex="0" data-action="choose" data-opt="' + i + '">' +
        '<span class="opt-radio"></span>' +
        '<span class="opt-letter">' + LETTERS[i] + '.</span>' +
        '<span class="opt-text">' + text + '</span>' +
        mark +
        (locked ? '' : '<button class="opt-strike" data-action="strike" data-opt="' + i + '" title="Strike out this option" aria-label="Strike out option ' + LETTERS[i] + '">' + ICON.strike + '</button>') +
      '</div>';
    });
    return html + '</div>';
  }

  function explanationHtml(q) {
    var choice = S.answers[q.id];
    var answered = choice !== undefined && choice !== null;
    var ok = answered && choice === q.ans;
    var state = !answered ? 'omitted' : ok ? 'correct' : 'incorrect';
    var head = state === 'correct' ? ICON.check + '<span>Correct</span>' : state === 'incorrect' ? ICON.cross + '<span>Incorrect</span>' : '<span>Omitted</span>';
    var hy = (q.hy || []).map(function (p) { return '<li>' + p + '</li>'; }).join('');
    return '<section class="explanation" id="explanation">' +
      '<div class="ex-head ' + state + '">' +
        '<div class="ex-verdict">' + head + '</div>' +
        '<div class="ex-meta">' +
          '<span><small>Correct answer</small><b>' + LETTERS[q.ans] + '</b></span>' +
          (answered ? '<span><small>Your answer</small><b>' + LETTERS[choice] + '</b></span>' : '') +
          '<span><small>Time spent</small><b>' + fmtTime(S.spent[q.id] || 0) + '</b></span>' +
          '<span><small>Chapter</small><b>' + esc(chapterTitle(q.ch)) + '</b></span>' +
        '</div>' +
      '</div>' +
      '<div class="ex-body">' +
        '<h4>Explanation</h4><div class="ex-text">' + q.exp + '</div>' +
        (q.app ? '<div class="ex-box approach"><h4>How to approach this question</h4><div>' + q.app + '</div></div>' : '') +
        (hy ? '<div class="ex-box hy"><h4>High-yield points</h4><ul>' + hy + '</ul></div>' : '') +
        (q.obj ? '<div class="ex-box objective"><h4>Educational objective</h4><div>' + q.obj + '</div></div>' : '') +
        '<p class="ex-ref"><b>References:</b> ' + (q.ref || esc(PMM.defaultRef(q.ch))) + '</p>' +
      '</div>' +
    '</section>';
  }

  function viewSession() {
    var qid = curQid();
    var q = PMM.getQuestion(qid);
    var n = S.qids.length;
    var marked = PMM.store.isMarked(qid);
    var reveal = isReview() || (S.mode === 'practice' && S.locked[qid]);
    var perq = S.mode === 'test' && S.timer.style === 'perq';
    var modeName = S.mode === 'practice' ? 'Practice' : S.mode === 'test' ? 'Test' : 'Review';
    var showChapter = S.mode !== 'test';

    var top =
      '<header class="q-top">' +
        '<div class="q-top-left">' +
          '<button class="icon-btn mobile-only" data-action="toggle-sidebar" aria-label="Question list">' + ICON.menu + '</button>' +
          '<div class="q-item-label"><b>Item ' + (S.current + 1) + ' of ' + n + '</b><span>Question Id: ' + esc(qid) + '</span></div>' +
          '<button class="mark-btn ' + (marked ? 'on' : '') + '" data-action="mark" aria-pressed="' + marked + '">' + (marked ? ICON.flagFill : ICON.flag) + '<span>Mark</span></button>' +
        '</div>' +
        '<div class="q-top-center">' +
          '<button class="nav-arrow" data-action="prev"' + (S.current === 0 || perq ? ' disabled' : '') + ' aria-label="Previous">' + ICON.prev + '<span>Previous</span></button>' +
          '<button class="nav-arrow" data-action="next"' + (S.current === n - 1 && !perq ? ' disabled' : '') + ' aria-label="Next"><span>Next</span>' + ICON.next + '</button>' +
        '</div>' +
        '<div class="q-top-right">' +
          timerHtml() +
          '<button class="tool-btn" data-action="open-labs">' + ICON.lab + '<span>Lab Values</span></button>' +
          '<button class="tool-btn" data-action="font-down" aria-label="Smaller text">A−</button>' +
          '<button class="tool-btn" data-action="font-up" aria-label="Larger text">A+</button>' +
          '<button class="tool-btn" data-action="toggle-theme" aria-label="Night mode">' + ICON.moon + '</button>' +
        '</div>' +
      '</header>';

    var chips = '<div class="q-chips">' +
      '<span class="chip mode-' + S.mode + '">' + modeName + '</span>' +
      '<span class="chip">' + examLabel(q.exam) + '</span>' +
      '<span class="chip type">' + esc(PMM.qtypeLabel(q.type)) + '</span>' +
      (showChapter ? '<span class="chip">Ch ' + q.ch + ' · ' + esc(chapterTitle(q.ch)) + '</span>' : '') +
      (q.topic && (showChapter || reveal) ? '<span class="chip subtle">' + esc(q.topic) + '</span>' : '') +
    '</div>';

    var helper = '';
    if (S.mode === 'practice' && !reveal) helper = '<p class="q-hint">Select an answer to see whether it is correct. Use <kbd>⊘</kbd> to strike out options you have ruled out.</p>';
    if (S.mode === 'test' && !S.locked[qid]) helper = '<p class="q-hint">Select an answer. You can change it ' + (perq ? 'until this question\'s timer ends or you press Next.' : 'until you end the block.') + '</p>';

    var body =
      '<div class="q-body">' +
        sidebarHtml() +
        '<main class="q-main" id="q-main">' +
          '<div class="q-card">' +
            chips +
            '<div class="q-stem">' + q.stem + '</div>' +
            optionsHtml(q) +
            helper +
          '</div>' +
          (reveal ? explanationHtml(q) : '') +
        '</main>' +
      '</div>';

    var bottom =
      '<footer class="q-bottom">' +
        '<div class="qb-left">' +
          (isReview()
            ? '<button class="qb-btn" data-action="back-results">' + ICON.chart + '<span>Back to results</span></button>'
            : '<button class="qb-btn" data-action="pause">' + ICON.pause + '<span>Pause</span></button>') +
        '</div>' +
        '<div class="qb-center">' +
          '<button class="qb-btn" data-action="prev"' + (S.current === 0 || perq ? ' disabled' : '') + '>' + ICON.prev + '<span>Previous</span></button>' +
          '<button class="qb-btn primary" data-action="next"' + (S.current === n - 1 && !perq ? ' disabled' : '') + '><span>' + (perq && S.current === n - 1 ? 'Finish' : 'Next') + '</span>' + ICON.next + '</button>' +
        '</div>' +
        '<div class="qb-right">' +
          (isReview()
            ? '<button class="qb-btn" data-action="go-home">' + ICON.home + '<span>Home</span></button>'
            : '<button class="qb-btn end" data-action="end-block">' + ICON.stop + '<span>' + (S.mode === 'test' ? 'End Block' : 'End Session') + '</span></button>') +
        '</div>' +
      '</footer>';

    var pauseOverlay = S.paused
      ? '<div class="pause-overlay"><div class="pause-card"><h2>Paused</h2><p>' + (S.mode === 'test' ? 'The timer is stopped. The question is hidden while paused.' : 'Session paused.') + '</p><button class="btn btn-primary" data-action="resume">Resume</button></div></div>'
      : '';

    return '<div class="q-shell">' + top + body + bottom + pauseOverlay + '</div>';
  }

  function renderSession(keepScroll) {
    var main = document.getElementById('q-main');
    var scroll = keepScroll && main ? main.scrollTop : 0;
    var sb = document.querySelector('.q-sidebar');
    var sbScroll = sb ? sb.scrollTop : 0;
    $app().innerHTML = viewSession();
    var m2 = document.getElementById('q-main');
    if (m2) m2.scrollTop = scroll;
    var sb2 = document.querySelector('.q-sidebar');
    if (sb2) {
      sb2.scrollTop = sbScroll;
      var cur = sb2.querySelector('.current');
      if (cur && cur.scrollIntoView) {
        var r = cur.getBoundingClientRect(), pr = sb2.getBoundingClientRect();
        if (r.top < pr.top || r.bottom > pr.bottom) cur.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  function updateTimerOnly() {
    var el = document.getElementById('timer');
    if (!el || !S) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = timerHtml();
    el.replaceWith(tmp.firstChild);
  }

  function persist() {
    if (S && S.mode !== 'review' && !S.finished) PMM.store.saveSession(S);
  }

  function startTicker() {
    stopTicker();
    lastTick = Date.now();
    tickCarry = 0;
    ticker = setInterval(tick, 250);
  }
  function stopTicker() { if (ticker) clearInterval(ticker); ticker = null; }

  function tick() {
    if (!S || S.mode === 'review' || S.finished) return stopTicker();
    var now = Date.now();
    tickCarry += (now - lastTick) / 1000;
    lastTick = now;
    if (S.paused || modal.isOpen() && S.mode === 'practice') { tickCarry = 0; return; }
    if (tickCarry < 1) return;
    var secs = Math.floor(tickCarry);
    tickCarry -= secs;

    var qid = curQid();
    var countSpent = !(S.mode === 'practice' && S.locked[qid]) && !(S.mode === 'test' && S.locked[qid]);
    if (countSpent) S.spent[qid] = (S.spent[qid] || 0) + secs;

    if (S.mode === 'test') {
      if (S.timer.style === 'perq') {
        S.timer.perQRemaining -= secs;
        S.timer.remaining = Math.max(0, S.timer.remaining - secs);
        if (S.timer.perQRemaining <= 0) {
          S.locked[qid] = true;
          if (S.current >= S.qids.length - 1) { finishSession(true); return; }
          S.current += 1;
          S.timer.perQRemaining = S.timer.perQ;
          persist();
          renderSession(false);
          return;
        }
      } else {
        S.timer.remaining -= secs;
        if (S.timer.remaining <= 0) { S.timer.remaining = 0; finishSession(true); return; }
      }
    }
    updateTimerOnly();
    if (Math.random() < 0.25) persist();
  }

  function openSession(session) {
    S = session;
    sidebarOpen = false;
    S.paused = S.mode === 'test' && S.paused; // practice resumes unpaused
    renderSession(false);
    if (S.mode !== 'review') startTicker(); else stopTicker();
  }

  function go(index) {
    if (!S) return;
    if (index < 0 || index >= S.qids.length) return;
    if (S.mode === 'test' && S.timer.style === 'perq') return; // strict mode: no free navigation
    S.current = index;
    sidebarOpen = false;
    persist();
    renderSession(false);
  }

  function next() {
    if (!S) return;
    if (S.mode === 'test' && S.timer.style === 'perq') {
      S.locked[curQid()] = true;
      if (S.current >= S.qids.length - 1) { confirmEnd(); return; }
      S.current += 1;
      S.timer.perQRemaining = S.timer.perQ;
      persist();
      renderSession(false);
      return;
    }
    go(S.current + 1);
  }

  function choose(i) {
    if (!S || S.paused) return;
    var qid = curQid();
    var q = PMM.getQuestion(qid);
    if (i < 0 || i >= q.opts.length) return;
    if (isReview() || S.locked[qid]) return;
    var struck = S.struck[qid] || [];
    if (struck.indexOf(i) !== -1) S.struck[qid] = struck.filter(function (x) { return x !== i; });
    if (S.mode === 'practice') {
      S.answers[qid] = i;
      S.locked[qid] = true;
      PMM.store.recordAnswer(qid, i, i === q.ans);
      persist();
      renderSession(true);
      // Keep the marked answer choices in view; the explanation starts right below them.
      var opts = document.querySelector('.q-main .options');
      var mainEl = document.getElementById('q-main');
      if (opts && mainEl) mainEl.scrollTo({ top: Math.max(0, opts.offsetTop - 24), behavior: 'smooth' });
    } else {
      S.answers[qid] = S.answers[qid] === i ? S.answers[qid] : i;
      persist();
      renderSession(true);
    }
  }

  function strike(i) {
    if (!S || isReview()) return;
    var qid = curQid();
    if (S.locked[qid]) return;
    var arr = (S.struck[qid] || []).slice();
    var k = arr.indexOf(i);
    if (k === -1) arr.push(i); else arr.splice(k, 1);
    S.struck[qid] = arr;
    if (S.answers[qid] === i && k === -1 && S.mode === 'test') delete S.answers[qid];
    persist();
    renderSession(true);
  }

  function confirmEnd() {
    var unanswered = S.qids.filter(function (qid) { var c = S.answers[qid]; return c === undefined || c === null; }).length;
    var isTest = S.mode === 'test';
    modal.open({
      title: isTest ? 'End this block?' : 'End practice session?',
      body: '<p>' + (unanswered
        ? 'You have <b>' + unanswered + '</b> unanswered question' + (unanswered === 1 ? '' : 's') + '. ' + (isTest ? 'Unanswered questions are scored as omitted.' : 'They will be shown as omitted in the summary.')
        : 'All questions have been answered.') + '</p>' +
        (isTest ? '<p>Your score and a full review of mistakes will be shown next.</p>' : ''),
      buttons: [{ label: 'Keep going', action: 'modal-close' }, { label: isTest ? 'End block' : 'End session', action: 'confirm-end', primary: true }]
    });
  }

  function finishSession(timeUp) {
    stopTicker();
    var entry = PMM.engine.finish(S);
    var id = entry.id;
    S = null;
    location.hash = '#/results/' + id;
    if (timeUp) setTimeout(function () { toast('Time is up — your block has been submitted.'); }, 50);
  }

  /* ------------------------------------------------------------------ *
   * View: Results
   * ------------------------------------------------------------------ */
  function ring(pct) {
    var r = 52, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    var cls = pct >= 70 ? 'good' : pct >= 50 ? 'mid' : 'low';
    return '<svg class="ring ' + cls + '" viewBox="0 0 120 120" role="img" aria-label="Score ' + pct + ' percent">' +
      '<circle cx="60" cy="60" r="' + r + '" class="ring-bg"/>' +
      '<circle cx="60" cy="60" r="' + r + '" class="ring-fg" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 60 60)"/>' +
      '<text x="60" y="58" text-anchor="middle" class="ring-pct">' + pct + '%</text>' +
      '<text x="60" y="78" text-anchor="middle" class="ring-sub">score</text>' +
    '</svg>';
  }

  function sessionFromHistory(h) {
    return { id: h.id, mode: h.mode, qids: h.qids, answers: h.answers || {}, spent: h.spent || {}, timer: h.timer, struck: {}, locked: {} };
  }

  function viewResults(id) {
    var h = PMM.store.getHistory(id);
    if (!h) return page('', '<div class="empty-state"><h2>Result not found</h2><p>This block may have been cleared.</p><a class="btn btn-primary" href="#/modes">Home</a></div>');
    var sc = PMM.engine.score(sessionFromHistory(h));
    var isTest = h.mode === 'test';
    var allowed = isTest ? h.timer.limit : 0;
    var avg = sc.total ? Math.round(sc.timeUsed / sc.total) : 0;

    var chRows = Object.keys(sc.byChapter).map(Number).sort(function (a, b) { return a - b; }).map(function (ch) {
      var b = sc.byChapter[ch];
      var p = Math.round(b.correct / b.total * 100);
      return '<tr><td>' + ch + '</td><td>' + esc(chapterTitle(ch)) + '</td><td>' + b.total + '</td><td>' + b.correct + '</td><td>' + b.incorrect + '</td><td>' + b.omitted + '</td>' +
        '<td><div class="bar"><span class="' + (p >= 70 ? 'good' : p >= 50 ? 'mid' : 'low') + '" style="width:' + p + '%"></span></div><small>' + p + '%</small></td></tr>';
    }).join('');

    var qRows = sc.items.map(function (it) {
      var q = PMM.getQuestion(it.qid);
      return '<tr class="row-' + it.status + '" data-action="review-one" data-index="' + it.index + '" tabindex="0">' +
        '<td>' + (it.index + 1) + '</td><td><code>' + esc(it.qid) + '</code></td><td>' + esc(chapterTitle(it.ch)) + '</td>' +
        '<td>' + (it.choice === undefined || it.choice === null ? '—' : LETTERS[it.choice]) + '</td><td>' + LETTERS[q.ans] + '</td>' +
        '<td><span class="pill ' + it.status + '">' + it.status + '</span></td><td>' + fmtTime(it.time) + '</td></tr>';
    }).join('');

    var wrong = sc.incorrect + sc.omitted;
    return page('',
      '<div class="page-head"><h1>' + (isTest ? 'Test Results' : 'Practice Summary') + '</h1><p>' + esc(h.label || '') + ' · ' + fmtDate(h.date) + '</p></div>' +
      '<div class="results-top">' +
        '<div class="panel score-panel">' + ring(sc.pct) +
          '<div class="score-lines">' +
            '<div class="sl correct"><b>' + sc.correct + '</b><span>Correct</span></div>' +
            '<div class="sl incorrect"><b>' + sc.incorrect + '</b><span>Incorrect</span></div>' +
            '<div class="sl omitted"><b>' + sc.omitted + '</b><span>Omitted</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="panel time-panel">' +
          '<div><small>Questions</small><b>' + sc.total + '</b></div>' +
          '<div><small>Time used</small><b>' + fmtTime(sc.timeUsed) + '</b></div>' +
          (isTest ? '<div><small>Time allowed</small><b>' + fmtTime(allowed) + '</b></div>' : '') +
          '<div><small>Average / question</small><b>' + fmtTime(avg) + '</b></div>' +
          (isTest ? '<div><small>Timer</small><b>' + (h.timer.style === 'perq' ? 'Strict 90 s' : 'Block') + '</b></div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="results-actions">' +
        '<button class="btn btn-primary" data-action="review" data-id="' + h.id + '" data-filter="mistakes"' + (wrong ? '' : ' disabled') + '>Review mistakes (' + wrong + ')</button>' +
        '<button class="btn btn-ghost" data-action="review" data-id="' + h.id + '" data-filter="all">Review all questions</button>' +
        '<a class="btn btn-ghost" href="#/' + (isTest ? 'test' : 'practice') + '">' + (isTest ? 'New test' : 'New practice session') + '</a>' +
        '<a class="btn btn-ghost" href="#/modes">Home</a>' +
      '</div>' +
      '<div class="panel"><h3>Performance by chapter</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>#</th><th>Chapter</th><th>Qs</th><th>Correct</th><th>Incorrect</th><th>Omitted</th><th>Score</th></tr></thead><tbody>' + chRows + '</tbody></table></div></div>' +
      '<div class="panel"><h3>Question breakdown</h3><p class="hint">Select a row to open that question with its explanation.</p><div class="table-wrap"><table class="data-table clickable"><thead><tr><th>#</th><th>ID</th><th>Chapter</th><th>Your answer</th><th>Correct</th><th>Result</th><th>Time</th></tr></thead><tbody>' + qRows + '</tbody></table></div></div>'
    );
  }

  function openReview(id, filter, startIndex) {
    var h = PMM.store.getHistory(id);
    if (!h) { location.hash = '#/modes'; return; }
    var base = sessionFromHistory(h);
    var qids = h.qids;
    if (filter === 'mistakes') {
      qids = h.qids.filter(function (qid) {
        var c = base.answers[qid];
        return c === undefined || c === null || !PMM.engine.isCorrect(qid, c);
      });
    }
    if (!qids.length) { toast('No mistakes to review — well done!'); qids = h.qids; filter = 'all'; }
    var r = { mode: 'review', historyId: id, filter: filter, qids: qids, answers: base.answers, spent: base.spent, struck: {}, locked: {}, current: 0, timer: {} };
    if (typeof startIndex === 'number') {
      var target = h.qids[startIndex];
      var k = qids.indexOf(target);
      r.current = k === -1 ? 0 : k;
    }
    openSession(r);
  }

  /* ------------------------------------------------------------------ *
   * View: Performance
   * ------------------------------------------------------------------ */
  function viewPerformance() {
    var perf = PMM.engine.performance();
    var pct = perf.used ? Math.round(perf.correct / perf.used * 100) : 0;
    var rows = PMM.chapters.map(function (c) {
      var b = perf.byChapter[c.id];
      var p = b.used ? Math.round(b.correct / b.used * 100) : 0;
      var usedPct = b.total ? Math.round(b.used / b.total * 100) : 0;
      return '<tr><td>' + c.id + '</td><td>' + esc(c.title) + '</td><td>' + stars(c.stars) + '</td><td>' + b.used + '/' + b.total + '<div class="bar thin"><span class="neutral" style="width:' + usedPct + '%"></span></div></td>' +
        '<td>' + (b.used ? '<div class="bar"><span class="' + (p >= 70 ? 'good' : p >= 50 ? 'mid' : 'low') + '" style="width:' + p + '%"></span></div><small>' + p + '%</small>' : '<span class="muted">—</span>') + '</td></tr>';
    }).join('');
    var hist = PMM.store.history();
    var hRows = hist.length ? hist.map(function (h) {
      return '<tr><td>' + fmtDate(h.date) + '</td><td>' + (h.mode === 'test' ? 'Test' : 'Practice') + '</td><td>' + esc(h.label || '') + '</td><td>' + h.score.correct + '/' + h.score.total + '</td><td><b>' + h.score.pct + '%</b></td>' +
        '<td><a class="link-btn" href="#/results/' + h.id + '">Open</a></td></tr>';
    }).join('') : '<tr><td colspan="6" class="muted">No completed blocks yet.</td></tr>';

    return page('performance',
      '<div class="page-head"><h1>Performance</h1><p>Based on your latest answer to each question.</p></div>' +
      '<div class="results-top">' +
        '<div class="panel score-panel">' + ring(pct) +
          '<div class="score-lines">' +
            '<div class="sl correct"><b>' + perf.correct + '</b><span>Correct</span></div>' +
            '<div class="sl incorrect"><b>' + (perf.used - perf.correct) + '</b><span>Incorrect</span></div>' +
            '<div class="sl omitted"><b>' + (PMM.questions.length - perf.used) + '</b><span>Unused</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="panel time-panel">' +
          '<div><small>Questions used</small><b>' + perf.used + ' / ' + PMM.questions.length + '</b></div>' +
          '<div><small>Total attempts</small><b>' + perf.attempts + '</b></div>' +
          '<div><small>Marked</small><b>' + PMM.store.marked().length + '</b></div>' +
          '<div><small>Blocks completed</small><b>' + hist.length + '</b></div>' +
        '</div>' +
      '</div>' +
      '<div class="panel"><h3>By chapter</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>#</th><th>Chapter</th><th>Yield</th><th>Used</th><th>Correct</th></tr></thead><tbody>' + rows + '</tbody></table></div></div>' +
      '<div class="panel"><h3>Previous blocks</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Date</th><th>Mode</th><th>Source</th><th>Score</th><th>%</th><th></th></tr></thead><tbody>' + hRows + '</tbody></table></div></div>' +
      '<div class="danger-zone"><button class="btn btn-danger" data-action="reset-progress">Reset all progress</button><span class="hint">Clears answers, marks and history stored in this browser.</span></div>'
    );
  }

  /* ------------------------------------------------------------------ *
   * Theme / font
   * ------------------------------------------------------------------ */
  function applyPrefs() {
    var p = PMM.store.prefs();
    document.documentElement.setAttribute('data-theme', p.theme === 'dark' ? 'dark' : 'light');
    document.documentElement.style.setProperty('--fs', String(p.font || 1));
  }

  /* ------------------------------------------------------------------ *
   * Event handling
   * ------------------------------------------------------------------ */
  function toggleIn(arr, v) {
    var i = arr.indexOf(v);
    if (i === -1) arr.push(v); else arr.splice(i, 1);
  }

  function currentSetupState() {
    return location.hash.indexOf('#/test') === 0 ? testState : practiceState;
  }

  function rerenderRoute() { PMM.app.route(); }

  var actions = {
    'enter-module': function () { location.hash = '#/modes'; },
    'open-labs': function () {
      modal.open({ title: 'Reference lab values', body: labsBody(), wide: true });
    },
    'toggle-theme': function () {
      var p = PMM.store.prefs();
      PMM.store.setPref('theme', p.theme === 'dark' ? 'light' : 'dark');
      applyPrefs();
    },
    'font-up': function () { var f = PMM.store.prefs().font || 1; PMM.store.setPref('font', Math.min(1.3, +(f + 0.1).toFixed(2))); applyPrefs(); },
    'font-down': function () { var f = PMM.store.prefs().font || 1; PMM.store.setPref('font', Math.max(0.85, +(f - 0.1).toFixed(2))); applyPrefs(); },
    'modal-close': function () { modal.close(); },
    'modal-backdrop': function (el, e) { if (e.target === el) modal.close(); },

    /* setup */
    'toggle-chapter': function (el) {
      var st = currentSetupState();
      toggleIn(st.chapters, Number(el.getAttribute('data-ch')));
      rerenderRoute();
    },
    'sec-all': function (el) {
      var st = currentSetupState(), sec = el.getAttribute('data-sec');
      PMM.chapters.forEach(function (c) { if (c.section === sec && st.chapters.indexOf(c.id) === -1) st.chapters.push(c.id); });
      rerenderRoute();
    },
    'sec-none': function (el) {
      var st = currentSetupState(), sec = el.getAttribute('data-sec');
      st.chapters = st.chapters.filter(function (id) { var c = PMM.getChapter(id); return c && c.section !== sec; });
      rerenderRoute();
    },
    'toggle-type': function (el) {
      var st = currentSetupState();
      toggleIn(st.types, el.getAttribute('data-type'));
      if (st.types.length === PMM.qtypes.length) st.types = [];
      rerenderRoute();
    },
    'types-all': function () { currentSetupState().types = []; rerenderRoute(); },
    'all-chapters': function () { practiceState.chapters = PMM.chapters.map(function (c) { return c.id; }); rerenderRoute(); },
    'no-chapters': function () { practiceState.chapters = []; rerenderRoute(); },
    'set-opt': function (el) {
      var st = currentSetupState();
      var name = el.getAttribute('data-name'), value = el.getAttribute('data-value');
      st[name] = value;
      if (name === 'timerStyle') PMM.store.setPref('timerStyle', value);
      rerenderRoute();
    },
    'start-practice': function () {
      var pool = PMM.engine.pool(practiceState);
      if (!pool.length) return;
      var label = practiceState.chapters.length === PMM.chapters.length ? 'All chapters' :
        practiceState.chapters.length === 1 ? chapterTitle(practiceState.chapters[0]) : practiceState.chapters.length + ' chapters';
      var s = PMM.engine.create({ mode: 'practice', questions: pool, order: practiceState.order, label: label });
      PMM.store.saveSession(s);
      S = s;
      location.hash = '#/session';
    },
    'start-test': function () {
      var pool = testPool();
      if (pool.length < PMM.TEST_MIN) return;
      var label = testState.source === 'random' ? 'Random — all chapters' :
        testState.chapters.length === 1 ? chapterTitle(testState.chapters[0]) : testState.chapters.length + ' chapters';
      var s = PMM.engine.create({ mode: 'test', questions: pool, order: 'random', count: testState.count, timerStyle: testState.timerStyle, label: label });
      var n = s.qids.length;
      modal.open({
        title: 'Ready to begin?',
        body: '<ul class="ready-list"><li><b>' + n + '</b> questions — ' + esc(label) + '</li>' +
          '<li>Time allowed: <b>' + fmtTime(n * PMM.SECONDS_PER_QUESTION) + '</b> (' + PMM.SECONDS_PER_QUESTION + ' s per question)</li>' +
          '<li>' + (s.timer.style === 'perq' ? 'Strict timing: each question auto-advances after 90 s; you cannot go back.' : 'Block timing: move freely and change answers until you end the block.') + '</li>' +
          '<li>Answers and explanations are shown after the test.</li></ul>',
        buttons: [{ label: 'Cancel', action: 'modal-close' }, { label: 'Start test', action: 'confirm-start-test', primary: true }],
        onAction: function (a) {
          if (a === 'confirm-start-test') { modal.close(); PMM.store.saveSession(s); S = s; location.hash = '#/session'; }
        }
      });
    },
    'resume-session': function () { S = PMM.store.session(); location.hash = '#/session'; },
    'discard-session': function () {
      modal.open({
        title: 'Discard unfinished session?',
        body: '<p>Answers in the unfinished session will be lost' + ' (practice answers already count in your statistics).</p>',
        buttons: [{ label: 'Cancel', action: 'modal-close' }, { label: 'Discard', action: 'confirm-discard', danger: true }],
        onAction: function (a) { if (a === 'confirm-discard') { PMM.store.clearSession(); S = null; modal.close(); rerenderRoute(); } }
      });
    },

    /* session */
    'choose': function (el, e) {
      if (e.target.closest('.opt-strike')) return;
      choose(Number(el.getAttribute('data-opt')));
    },
    'strike': function (el, e) { e.stopPropagation(); strike(Number(el.getAttribute('data-opt'))); },
    'goto': function (el) { go(Number(el.getAttribute('data-index'))); },
    'prev': function () { go(S.current - 1); },
    'next': function () { next(); },
    'mark': function () { var on = PMM.store.toggleMark(curQid()); renderSession(true); toast(on ? 'Question marked' : 'Mark removed'); },
    'toggle-sidebar': function () { sidebarOpen = !sidebarOpen; renderSession(true); },
    'pause': function () { S.paused = true; persist(); renderSession(true); },
    'resume': function () { S.paused = false; lastTick = Date.now(); tickCarry = 0; persist(); renderSession(true); },
    'end-block': function () { confirmEnd(); },
    'confirm-end': function () { modal.close(); finishSession(false); },
    'back-results': function () { var id = S.historyId; S = null; location.hash = '#/results/' + id; },
    'go-home': function () { S = null; location.hash = '#/modes'; },

    /* results */
    'review': function (el) {
      location.hash = '#/review/' + el.getAttribute('data-id') + '/' + el.getAttribute('data-filter');
    },
    'review-one': function (el) {
      var id = (location.hash.split('/')[2] || '');
      location.hash = '#/review/' + id + '/all/' + el.getAttribute('data-index');
    },
    'reset-progress': function () {
      modal.open({
        title: 'Reset all progress?',
        body: '<p>This permanently clears your answer history, marked questions and completed blocks in this browser. It cannot be undone.</p>',
        buttons: [{ label: 'Cancel', action: 'modal-close' }, { label: 'Reset everything', action: 'confirm-reset', danger: true }],
        onAction: function (a) { if (a === 'confirm-reset') { PMM.store.resetAll(); modal.close(); toast('Progress cleared'); rerenderRoute(); } }
      });
    }
  };

  function onClick(e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    if (el.disabled) return;
    var name = el.getAttribute('data-action');
    if (modal.onAction && el.closest('#modal-root') && !actions[name]) {
      e.preventDefault();
      modal.onAction(name);
      return;
    }
    var fn = actions[name];
    if (!fn) return;
    if (el.tagName === 'A') return; // let links navigate
    if (el.type !== 'checkbox') e.preventDefault();
    fn(el, e);
  }

  function onInput(e) {
    var el = e.target;
    var kind = el.getAttribute && el.getAttribute('data-input');
    if (kind === 'count') {
      testState.count = Number(el.value);
      var out = el.parentNode.querySelector('output');
      if (out) out.textContent = el.value;
      var big = document.querySelector('.start-panel .big-count');
      if (big) big.innerHTML = '<strong>' + el.value + '</strong><span>questions · ' + fmtTime(el.value * PMM.SECONDS_PER_QUESTION) + ' allowed</span>';
    } else if (kind === 'lab-search') {
      var term = el.value.trim().toLowerCase();
      document.querySelectorAll('.lab-table tr').forEach(function (tr) {
        tr.style.display = !term || tr.textContent.toLowerCase().indexOf(term) !== -1 ? '' : 'none';
      });
      document.querySelectorAll('.lab-group').forEach(function (g) {
        var any = Array.prototype.some.call(g.querySelectorAll('tr'), function (tr) { return tr.style.display !== 'none'; });
        g.style.display = any ? '' : 'none';
      });
    }
  }

  function onKey(e) {
    if (e.key === 'Escape' && modal.isOpen()) { modal.close(); return; }
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea') return;

    // Enter / Space on focusable rows
    if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('data-action') === 'choose') {
      e.preventDefault(); choose(Number(e.target.getAttribute('data-opt'))); return;
    }
    if (e.key === 'Enter' && e.target.getAttribute && e.target.getAttribute('data-action') === 'review-one') {
      actions['review-one'](e.target); return;
    }
    if (!S || location.hash.indexOf('#/session') !== 0 && location.hash.indexOf('#/review') !== 0) return;
    if (modal.isOpen() || e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key.toLowerCase();
    var letters = 'abcdef';
    if (letters.indexOf(k) !== -1 && k.length === 1) { choose(letters.indexOf(k)); }
    else if (/^[1-6]$/.test(k)) { choose(Number(k) - 1); }
    else if (k === 'arrowright' || k === 'n') { next(); }
    else if (k === 'arrowleft' || k === 'p') { go(S.current - 1); }
    else if (k === 'm' && !isReview()) { actions.mark(); }
  }

  PMM.ui = {
    esc: esc,
    fmtTime: fmtTime,
    applyPrefs: applyPrefs,
    toast: toast,
    modal: modal,
    bind: function () {
      document.addEventListener('click', onClick);
      document.addEventListener('input', onInput);
      document.addEventListener('keydown', onKey);
      window.addEventListener('beforeunload', persist);
      document.addEventListener('visibilitychange', function () { if (document.hidden) persist(); });
    },
    render: function (html, keepScroll) { stopTicker(); var y = window.scrollY; $app().innerHTML = html; window.scrollTo(0, keepScroll ? y : 0); },
    views: {
      welcome: viewWelcome,
      modes: viewModes,
      practice: viewPracticeSetup,
      test: viewTestSetup,
      results: viewResults,
      performance: viewPerformance
    },
    session: {
      get: function () { return S; },
      open: openSession,
      openReview: openReview,
      leave: function () { persist(); stopTicker(); }
    }
  };
})();
