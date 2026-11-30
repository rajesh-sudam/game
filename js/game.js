/* =========================================================================
   STARTUP SURVIVOR — state machine
   No DOM. Every screen reads from G.state.
   ========================================================================= */
const G = (function () {
  'use strict';

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const round = n => Math.round(n);
  let S = null;

  const KEYS = ['budget', 'weeks', 'team', 'quality', 'satisfaction', 'debt', 'value'];

  function init() {
    S = {
      screen: 'title', level: 1, phase: '',
      m: Object.assign({}, DATA.start),
      scope: 0, capacity: 42, velocity: 0,
      decisions: [], snapshots: [],
      l1: { sel: [], committed: false, actual: 0, value: 0, overrun: 0, missingCore: false },
      l2: { focus: {}, commit: 20, res: null },
      l3: { i: 0, fb: null },
      l4: { model: null, i: 0, fb: null, tags: { protect: 0, expedite: 0, defer: 0 } },
      l5: { i: 0, fb: null },
      result: null
    };
    DATA.people.forEach(p => { S.l2.focus[p.id] = 'build'; });
    return S;
  }

  function applyFx(fx) {
    if (!fx) return;
    KEYS.forEach(k => {
      if (typeof fx[k] === 'number') S.m[k] += fx[k];
    });
    if (typeof fx.scope === 'number') S.scope += fx.scope;
    S.m.budget = Math.max(0, S.m.budget);
    S.m.weeks = Math.max(0, S.m.weeks);
    S.m.team = clamp(S.m.team, 0, 100);
    S.m.quality = clamp(S.m.quality, 0, 100);
    S.m.satisfaction = clamp(S.m.satisfaction, 0, 100);
    S.m.debt = clamp(S.m.debt, 0, 100);
    S.m.value = Math.max(0, S.m.value);
  }

  function logDecision(level, title, choice) {
    S.decisions.push({ level, title, choice });
  }

  function snapshot() {
    S.snapshots.push({ level: S.level, m: Object.assign({}, S.m), scope: S.scope });
  }

  /* ------------------------------------------------------------- screens */
  function start() {
    init();
    S.screen = 'intro';
    return S;
  }

  function beginLevel() {
    S.screen = 'play';
    S.phase = '';
    S.l1.committed = false;
    if (S.level === 3) { S.scope = 0; S.capacity = 30; }
    return S;
  }

  function nextLevel() {
    snapshot();
    if (S.level >= 5) {
      S.screen = 'final';
      return S;
    }
    S.level++;
    S.screen = 'intro';
    S.phase = '';
    return S;
  }

  /* ------------------------------------------------------------- level 1 */
  function toggleFeature(id) {
    if (S.l1.committed) return S;
    const i = S.l1.sel.indexOf(id);
    if (i >= 0) S.l1.sel.splice(i, 1);
    else S.l1.sel.push(id);
    return S;
  }

  function l1Stats() {
    const sel = S.l1.sel.map(id => DATA.features.find(f => f.id === id)).filter(Boolean);
    const opt = sel.reduce((a, f) => a + f.opt, 0);
    const real = sel.reduce((a, f) => a + f.real, 0);
    const value = sel.reduce((a, f) => a + f.value, 0);
    const core = sel.filter(f => f.core).length;
    return { sel, opt, real, value, core };
  }

  function commitScope() {
    const st = l1Stats();
    if (!st.sel.length) return S;
    const cap = DATA.meta.capacityPoints;
    const overrun = Math.max(0, st.real - cap);
    const missingCore = st.core < 2;

    S.l1.committed = true;
    S.l1.actual = st.real;
    S.l1.overrun = overrun;
    S.l1.missingCore = missingCore;

    let value = st.value;
    if (missingCore) value = Math.round(value * 0.55);
    S.l1.value = value;

    const fx = { value };
    if (overrun > 0) {
      fx.budget = -overrun * 3;
      fx.weeks = -Math.ceil(overrun / 8);
      fx.team = overrun > 8 ? -6 : -2;
      fx.quality = overrun > 8 ? -5 : -2;
    }
    if (missingCore) fx.satisfaction = -25;
    applyFx(fx);
    S.scope += st.real;

    logDecision(1, 'Release scope', st.sel.length + ' features, ' + st.opt + ' points estimated, ' + st.real + ' actual');
    S.screen = 'result';
    S.result = {
      kind: 'l1',
      title: overrun > 0 ? 'The estimate was optimistic' : 'You shipped inside your estimate',
      rows: st.sel.map(f => ({ name: f.name, opt: f.opt, real: f.real, delta: f.real - f.opt })),
      totals: { opt: st.opt, real: st.real, cap, overrun },
      missingCore, value, fx,
      line: overrun > 0
        ? 'You planned ' + st.opt + ' points against a capacity of ' + cap + '. The work was ' + st.real + '. The difference came out of the budget and the calendar, not out of the estimates.'
        : 'You planned ' + st.opt + ' points and the work took ' + st.real + '. That is what slack is for.'
    };
    return S;
  }

  /* ------------------------------------------------------------- level 2 */
  function setFocus(pid, focus) {
    if (!S.l2.focus.hasOwnProperty(pid)) return S;
    S.l2.focus[pid] = focus;
    return S;
  }

  function setCommitment(delta) {
    S.l2.commit = clamp(S.l2.commit + delta, 8, 34);
    return S;
  }

  const EFF = {
    build: { priya: 1.0, tom: 1.0, aisha: 0.85, marco: 0.55, sam: 0.45 },
    harden: { priya: 0.7, tom: 0.7, aisha: 0.8, marco: 1.0, sam: 0.7 },
    explore: { priya: 0.6, tom: 0.8, aisha: 0.7, marco: 0.6, sam: 0.9 }
  };

  function runSprint() {
    const f = S.l2.focus;
    let buildDays = 0, hardenDays = 0, exploreDays = 0, points = 0;
    DATA.people.forEach(p => {
      const mode = f[p.id] || 'build';
      const eff = EFF[mode][p.id] || 0.6;
      if (mode === 'build') buildDays += p.days;
      if (mode === 'harden') hardenDays += p.days;
      if (mode === 'explore') exploreDays += p.days;
      points += p.days * eff;
    });

    const interruption = DATA.interruptions[Math.floor(Math.random() * DATA.interruptions.length)];
    points += interruption.days * 0.55;
    const delivered = Math.max(0, round(points * 0.55));

    const commit = S.l2.commit;
    const diff = delivered - commit;

    const fx = {
      quality: round(hardenDays * 0.55 - buildDays * 0.18),
      debt: round(buildDays * 0.22 - hardenDays * 0.55),
      satisfaction: round(exploreDays * 0.3)
    };

    let verdict;
    if (Math.abs(diff) <= 2) {
      fx.satisfaction += 5; fx.team = 2;
      verdict = 'You forecast within two points. The team trusts the number you bring to planning.';
    } else if (diff < -2) {
      fx.satisfaction -= 8; fx.team = -4;
      verdict = 'You committed to ' + commit + ' and delivered ' + delivered + '. The room noticed, and so did the CEO.';
    } else {
      fx.satisfaction += 2; fx.team = -3;
      verdict = 'You delivered ' + (diff) + ' points more than you promised. Under-promising is a strategy, and the team felt it.';
    }

    applyFx(fx);
    S.velocity = delivered;

    logDecision(2, 'Sprint commitment', commit + ' points promised, ' + delivered + ' delivered');
    S.l2.res = {
      delivered, commit, diff, interruption: interruption.text,
      buildDays, hardenDays, exploreDays, fx, verdict
    };
    S.screen = 'result';
    S.result = {
      kind: 'l2', title: 'Sprint closed',
      line: verdict,
      sprint: S.l2.res
    };
    return S;
  }

  /* ------------------------------------------------------------- level 3 */
  function currentRequest() {
    return DATA.requests[S.l3.i] || null;
  }

  function chooseRequest(optIndex) {
    const req = currentRequest();
    if (!req || S.l3.fb) return S;
    const opt = req.options[optIndex];
    if (!opt) return S;
    applyFx(opt.fx);
    S.l3.fb = { opt, req };
    logDecision(3, req.title, opt.label);
    return S;
  }

  function nextRequest() {
    S.l3.fb = null;
    S.l3.i++;
    if (S.l3.i >= DATA.requests.length) {
      const over = Math.max(0, S.scope - S.capacity);
      let fx = {};
      if (over > 0) {
        fx = { weeks: -Math.ceil(over / 10), team: -3, satisfaction: -2 };
        applyFx(fx);
      }
      S.result = {
        kind: 'l3', title: over > 0 ? 'The scope outgrew the capacity' : 'The scope held',
        scope: S.scope, capacity: S.capacity, over, fx,
        line: over > 0
          ? 'You committed ' + S.scope + ' points against ' + S.capacity + ' of capacity. The launch moved ' + Math.ceil(over / 10) + ' week' + (Math.ceil(over / 10) === 1 ? '' : 's') + ', and nobody had to say no to your face.'
          : 'You held the scope inside capacity. Every request you refused has a name attached to it, and you will hear about it again.'
      };
      S.screen = 'result';
    }
    return S;
  }

  /* ------------------------------------------------------------- level 4 */
  function chooseModel(id) {
    if (S.l4.model) return S;
    S.l4.model = id;
    logDecision(4, 'Delivery model', id === 'scrum' ? 'Scrum' : 'Kanban');
    return S;
  }

  function currentDisruption() {
    return DATA.disruptions[S.l4.i] || null;
  }

  function chooseDisruption(optIndex) {
    const dis = currentDisruption();
    if (!dis || S.l4.fb) return S;
    const opt = dis.options[optIndex];
    if (!opt) return S;
    const extra = (DATA.modelRule[S.l4.model] || {})[opt.tag] || {};
    const fx = {};
    Object.keys(opt.fx).forEach(k => { fx[k] = opt.fx[k]; });
    Object.keys(extra).forEach(k => { fx[k] = (fx[k] || 0) + extra[k]; });
    applyFx(fx);
    S.l4.tags[opt.tag] = (S.l4.tags[opt.tag] || 0) + 1;
    S.l4.fb = { opt, dis, extra, fx };
    logDecision(4, dis.title, opt.label);
    return S;
  }

  function nextDisruption() {
    S.l4.fb = null;
    S.l4.i++;
    if (S.l4.i >= DATA.disruptions.length) {
      const t = S.l4.tags;
      S.result = {
        kind: 'l4', title: 'Six disruptions later',
        model: S.l4.model, tags: t,
        line: S.l4.model === 'scrum'
          ? 'You protected the sprint ' + t.protect + ' times and broke it ' + t.expedite + ' times. Every break bought urgency with team health.'
          : 'You protected flow ' + t.protect + ' times and expedited ' + t.expedite + ' times. Every expedite added debt, because the WIP limit is the only thing keeping you honest.'
      };
      S.screen = 'result';
    }
    return S;
  }

  /* ------------------------------------------------------------- level 5 */
  function currentCto() {
    return DATA.cto[S.l5.i] || null;
  }

  function chooseCto(optIndex) {
    const dec = currentCto();
    if (!dec || S.l5.fb) return S;
    const opt = dec.options[optIndex];
    if (!opt) return S;
    applyFx(opt.fx);
    S.l5.fb = { opt, dec };
    logDecision(5, dec.title, opt.label);
    return S;
  }

  function nextCto() {
    S.l5.fb = null;
    S.l5.i++;
    if (S.l5.i >= DATA.cto.length) {
      S.result = { kind: 'l5', title: 'The last call is made', line: 'The product is what it is. Now the numbers decide the story.' };
      S.screen = 'result';
    }
    return S;
  }

  /* -------------------------------------------------------------- scoring */
  function health() {
    return clamp(S.m.quality * 0.4 + S.m.satisfaction * 0.3 + S.m.team * 0.3 - S.m.debt * 0.2, 0, 100);
  }

  function risk() {
    return clamp(S.m.debt * 0.6 + (100 - S.m.quality) * 0.4 + (S.m.weeks < 6 ? 12 : 0), 0, 100);
  }

  function score() {
    const m = S.m;
    const parts = [
      { key: 'value', label: 'Delivery value', pts: clamp(m.value / 700, 0, 1) * 25, max: 25 },
      { key: 'budget', label: 'Budget', pts: clamp(m.budget / 300, 0, 1) * 15, max: 15 },
      { key: 'weeks', label: 'Schedule', pts: clamp(m.weeks / 16, 0, 1) * 15, max: 15 },
      { key: 'quality', label: 'Quality', pts: clamp(m.quality / 100, 0, 1) * 15, max: 15 },
      { key: 'satisfaction', label: 'Satisfaction', pts: clamp(m.satisfaction / 100, 0, 1) * 15, max: 15 },
      { key: 'team', label: 'Team health', pts: clamp(m.team / 100, 0, 1) * 10, max: 10 },
      { key: 'debt', label: 'Low debt', pts: clamp((100 - m.debt) / 100, 0, 1) * 5, max: 5 }
    ];
    const total = parts.reduce((a, p) => a + p.pts, 0);
    return { total: Math.round(total * 10) / 10, parts };
  }

  function ending(total) {
    return DATA.endings.find(e => total >= e.min) || DATA.endings[DATA.endings.length - 1];
  }

  function finish() {
    S.screen = 'final';
    return S;
  }

  return {
    get state() { return S; },
    init, start, beginLevel, nextLevel, finish,
    toggleFeature, l1Stats, commitScope,
    setFocus, setCommitment, runSprint,
    currentRequest, chooseRequest, nextRequest,
    chooseModel, currentDisruption, chooseDisruption, nextDisruption,
    currentCto, chooseCto, nextCto,
    health, risk, score, ending,
    applyFx
  };
})();
