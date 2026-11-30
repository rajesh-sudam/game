/* =========================================================================
   STARTUP SURVIVOR — boot and input
   ========================================================================= */
(function () {
  'use strict';

  function draw() { UI.render(G.state); }

  function handle(act, el) {
    const S = G.state;
    if (!S) return;

    switch (act) {
      case 'start':
      case 'restart':
        G.start();
        break;
      case 'begin':
        G.beginLevel();
        break;
      case 'toggle-feature':
        G.toggleFeature(el.dataset.id);
        break;
      case 'commit':
        G.commitScope();
        break;
      case 'focus':
        G.setFocus(el.dataset.p, el.dataset.f);
        break;
      case 'commit-delta':
        G.setCommitment(Number(el.dataset.d));
        break;
      case 'run-sprint':
        G.runSprint();
        break;
      case 'model':
        G.chooseModel(el.dataset.id);
        break;
      case 'choose': {
        const i = Number(el.dataset.i);
        if (S.level === 3) G.chooseRequest(i);
        else if (S.level === 4) G.chooseDisruption(i);
        else if (S.level === 5) G.chooseCto(i);
        break;
      }
      case 'next':
        if (S.level === 3) G.nextRequest();
        else if (S.level === 4) G.nextDisruption();
        else if (S.level === 5) G.nextCto();
        break;
      case 'continue':
        G.nextLevel();
        break;
      case 'print':
        window.print();
        return;
    }
    draw();
    window.scrollTo(0, 0);
  }

  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-act]');
    if (!el || el.disabled) return;
    e.preventDefault();
    handle(el.dataset.act, el);
  });

  function boot() {
    G.init();
    draw();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
