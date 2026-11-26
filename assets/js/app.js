/*
 * App bootstrap + hash router.
 *   #/                      welcome
 *   #/modes                 mode selection
 *   #/practice              practice setup
 *   #/test                  test setup
 *   #/session               active practice/test
 *   #/results/:id           score report
 *   #/review/:id/:filter[/:index]   review (filter = mistakes | all)
 *   #/performance           cumulative performance
 */
(function () {
  'use strict';

  var lastHash = null;

  function route() {
    var hash = location.hash || '#/';
    var parts = hash.replace(/^#\/?/, '').split('/');
    var view = parts[0] || '';
    var ui = PMM.ui;
    var same = hash === lastHash;   // re-render of the same view: keep scroll position
    lastHash = hash;

    if (view !== 'session' && view !== 'review') ui.session.leave();

    switch (view) {
      case '':
        ui.render(ui.views.welcome());
        document.body.className = 'is-welcome';
        return;
      case 'modes':
        ui.render(ui.views.modes(), same);
        break;
      case 'practice':
        ui.render(ui.views.practice(), same);
        break;
      case 'test':
        ui.render(ui.views.test(), same);
        break;
      case 'performance':
        ui.render(ui.views.performance(), same);
        break;
      case 'results':
        ui.render(ui.views.results(parts[1]), same);
        break;
      case 'session': {
        var s = ui.session.get();
        if (!s || s.mode === 'review' || s.finished) s = PMM.store.session();
        if (!s || s.finished || !s.qids || !s.qids.length) { location.replace('#/modes'); return; }
        // drop questions that no longer exist in the bank
        s.qids = s.qids.filter(function (id) { return !!PMM.getQuestion(id); });
        if (!s.qids.length) { PMM.store.clearSession(); location.replace('#/modes'); return; }
        if (s.current >= s.qids.length) s.current = s.qids.length - 1;
        document.body.className = 'is-session';
        ui.session.open(s);
        return;
      }
      case 'review': {
        document.body.className = 'is-session';
        var idx = parts[3] !== undefined ? Number(parts[3]) : undefined;
        ui.session.openReview(parts[1], parts[2] || 'all', idx);
        return;
      }
      default:
        location.replace('#/modes');
        return;
    }
    document.body.className = '';
  }

  PMM.app = { route: route };

  function boot() {
    PMM.ui.applyPrefs();
    PMM.ui.bind();
    window.addEventListener('hashchange', route);
    route();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
