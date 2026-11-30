/* =========================================================================
   STARTUP SURVIVOR — interface
   One render pass per state change. No timers, no partial updates.
   ========================================================================= */
const UI = (function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const money = v => '£' + Math.round(v) + 'k';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function tone(key, v) {
    if (key === 'debt') return v > 60 ? 'bad' : v > 40 ? 'warn' : 'good';
    if (key === 'budget') return v < 150 ? 'bad' : v < 280 ? 'warn' : 'good';
    if (key === 'weeks') return v < 8 ? 'bad' : v < 14 ? 'warn' : 'good';
    return v < 40 ? 'bad' : v < 65 ? 'warn' : 'good';
  }

  /* ------------------------------------------------------------------ hud */
  function hud(S) {
    const m = S.m;
    const cell = (key, label, val) => `<div class="m ${tone(key, m[key])}"><label>${label}</label><b>${val}</b></div>`;
    const dots = DATA.levels.map(l => `<span class="dot ${S.level === l.n ? 'on' : S.level > l.n ? 'done' : ''}"></span>`).join('');
    return `<header class="hud">
      <div class="brand">
        <span class="mark">▲</span>
        <div><b>Startup Survivor</b><span class="sub">Relay · launch in ${Math.max(0, Math.round(m.weeks))} weeks</span></div>
      </div>
      <div class="steps">${dots}<span class="step-label">Level ${S.level} of 5</span></div>
      <div class="meters">
        ${cell('budget', 'Budget', money(m.budget))}
        ${cell('weeks', 'Weeks', Math.round(m.weeks))}
        ${cell('team', 'Team', Math.round(m.team))}
        ${cell('quality', 'Quality', Math.round(m.quality))}
        ${cell('satisfaction', 'Satisfaction', Math.round(m.satisfaction))}
        ${cell('debt', 'Debt', Math.round(m.debt))}
        <div class="m value"><label>Value</label><b>${money(m.value)}</b></div>
      </div>
    </header>`;
  }

  function shell(S, body, cls) {
    return `<div class="shell ${cls || ''}">${hud(S)}<main class="main">${body}</main></div>`;
  }

  function chips(fx) {
    if (!fx) return '';
    const map = [
      ['budget', 'Budget', v => (v > 0 ? '+' : '−') + '£' + Math.abs(v) + 'k'],
      ['weeks', 'Schedule', v => (v > 0 ? '+' : '−') + Math.abs(v) + ' wk'],
      ['team', 'Team', v => (v > 0 ? '+' : '−') + Math.abs(v)],
      ['quality', 'Quality', v => (v > 0 ? '+' : '−') + Math.abs(v)],
      ['satisfaction', 'Satisfaction', v => (v > 0 ? '+' : '−') + Math.abs(v)],
      ['debt', 'Debt', v => (v > 0 ? '+' : '−') + Math.abs(v)],
      ['value', 'Value', v => (v > 0 ? '+' : '−') + '£' + Math.abs(v) + 'k'],
      ['scope', 'Scope', v => (v > 0 ? '+' : '−') + Math.abs(v) + ' pts']
    ];
    return map.filter(([k]) => typeof fx[k] === 'number' && fx[k] !== 0)
      .map(([k, label, fmt]) => {
        const v = fx[k];
        const bad = (k === 'debt' || k === 'scope') ? v > 0 : v < 0;
        return `<span class="chip ${bad ? 'down' : 'up'}"><i>${label}</i>${fmt(v)}</span>`;
      }).join('');
  }

  /* ---------------------------------------------------------------- title */
  function title() {
    $('app').innerHTML = `<div class="title-screen">
      <div class="title-inner">
        <p class="kicker">A project management simulation</p>
        <h1>Startup Survivor</h1>
        <p class="tagline">You have one product, one team, twenty-six weeks and a budget that will not survive every decision you are about to make.</p>
        <div class="promise">
          <div><b>5 levels</b><span>Kickoff to CTO</span></div>
          <div><b>60 minutes</b><span>Play in one sitting</span></div>
          <div><b>No right answers</b><span>Only trade-offs</span></div>
        </div>
        <p class="lede-small">Every choice moves six numbers: budget, schedule, team health, quality, customer satisfaction and technical debt. You cannot maximise all of them. That is the simulation.</p>
        <button class="btn primary big" data-act="start">Become the project lead <span class="arrow">→</span></button>
        <p class="foot">Relay · field-service scheduling for small trades · Series A</p>
      </div>
    </div>`;
  }

  /* ---------------------------------------------------------------- intro */
  function intro(S) {
    const l = DATA.levels.find(x => x.n === S.level);
    const body = `<div class="intro">
      <p class="kicker">Level ${l.n} of 5 · ${esc(l.tag)}</p>
      <h1>${esc(l.title)}</h1>
      <p class="brief">${esc(l.brief)}</p>
      <div class="question"><span>Your decision</span><p>${esc(l.question)}</p></div>
      <div class="learn"><span>What this level is really about</span><p>${esc(l.learn)}</p></div>
      <button class="btn primary big" data-act="begin">Begin level ${l.n} <span class="arrow">→</span></button>
    </div>`;
    $('app').innerHTML = shell(S, body, 'narrow');
  }

  /* ------------------------------------------------------------ level one */
  function playL1(S) {
    const st = G.l1Stats();
    const cap = DATA.meta.capacityPoints;
    const scale = Math.max(cap, st.real, 1);
    const optPct = Math.min(100, (st.opt / scale) * 100);
    const realPct = Math.min(100, (st.real / scale) * 100);
    const capPct = Math.min(100, (cap / scale) * 100);
    const over = st.real - cap;

    const cards = DATA.features.map(f => {
      const on = S.l1.sel.indexOf(f.id) >= 0;
      return `<button class="feat ${on ? 'on' : ''} ${f.risk === 'high' ? 'risky' : ''}" data-act="toggle-feature" data-id="${f.id}">
        <div class="f-top">
          <span class="f-name">${esc(f.name)}</span>
          ${f.core ? '<span class="badge core">core</span>' : ''}
          ${f.risk === 'high' ? '<span class="badge risk">high risk</span>' : ''}
        </div>
        <p class="f-why">${esc(f.why)}</p>
        <div class="f-meta">
          <span class="f-val">${money(f.value)}</span>
          <span class="f-pts">${f.opt} pts <i>likely ${f.real}</i></span>
        </div>
      </button>`;
    }).join('');

    const body = `<div class="level-head">
        <div><p class="kicker">Kickoff</p><h1>What ships in version one?</h1></div>
        <div class="cap-box">
          <div class="cap-row"><span>Optimistic</span><b>${st.opt} / ${cap} pts</b></div>
          <div class="cap-bar"><i class="opt" style="width:${optPct}%"></i><i class="real" style="width:${realPct}%"></i><span class="cap-mark" style="left:${capPct}%"></span></div>
          <div class="cap-row small ${over > 0 ? 'over' : ''}"><span>If estimates run true</span><b>${st.real} pts${over > 0 ? ' · over by ' + over : ''}</b></div>
        </div>
      </div>
      <p class="hint-line">Pick features until the optimistic total fits ${cap} points. The amber bar shows what the work will probably take. Both are your estimate — one of them is honest.</p>
      <div class="feat-grid">${cards}</div>
      <div class="level-foot">
        <div class="foot-stats">
          <div><label>Selected</label><b>${st.sel.length}</b></div>
          <div><label>Value</label><b>${money(st.value)}</b></div>
          <div><label>Core features</label><b>${st.core} / 2</b></div>
        </div>
        <button class="btn primary" data-act="commit" ${st.sel.length ? '' : 'disabled'}>Commit scope →</button>
      </div>`;
    $('app').innerHTML = shell(S, body);
  }

  /* ------------------------------------------------------------ level two */
  function playL2(S) {
    const f = S.l2.focus;
    let build = 0, harden = 0, explore = 0, pts = 0;
    DATA.people.forEach(p => {
      const mode = f[p.id];
      if (mode === 'build') build += p.days;
      if (mode === 'harden') harden += p.days;
      if (mode === 'explore') explore += p.days;
      const eff = { build: { priya: 1, tom: 1, aisha: .85, marco: .55, sam: .45 },
                    harden: { priya: .7, tom: .7, aisha: .8, marco: 1, sam: .7 },
                    explore: { priya: .6, tom: .8, aisha: .7, marco: .6, sam: .9 } }[mode][p.id];
      pts += p.days * eff;
    });
    const low = Math.round(pts * 0.5), high = Math.round(pts * 0.62);

    const rows = DATA.people.map(p => `<div class="person">
      <div class="p-info">
        <div class="p-name">${esc(p.name)} <span class="p-role">${esc(p.role)}</span></div>
        <p>${esc(p.note)}</p>
      </div>
      <div class="p-days"><b>${p.days}</b><span>days</span></div>
      <div class="seg">
        ${['build', 'harden', 'explore'].map(m => `<button class="seg-btn ${f[p.id] === m ? 'on' : ''}" data-act="focus" data-p="${p.id}" data-f="${m}">${DATA.focusInfo[m].label}</button>`).join('')}
      </div>
    </div>`).join('');

    const body = `<div class="level-head">
        <div><p class="kicker">Sprint planning</p><h1>Commit to a number</h1></div>
        <div class="cap-box">
          <div class="cap-row"><span>Projected velocity</span><b>${low}–${high} pts</b></div>
          <div class="cap-bar"><i class="opt" style="width:${Math.min(100, low * 4)}%"></i><i class="real" style="width:${Math.min(100, high * 4)}%"></i></div>
          <div class="cap-row small"><span>Days allocated</span><b>${build} build · ${harden} harden · ${explore} explore</b></div>
        </div>
      </div>
      <p class="hint-line">Everyone starts on Build. Moving Marco off QA makes the sprint faster and the product worse. Moving Sam to Explore is often the best use of a junior in their first month.</p>
      <div class="people">${rows}</div>
      <div class="commit-box">
        <div>
          <label class="commit-label">What do you promise the CEO?</label>
          <p class="commit-hint">Deliver within two points of this and the room trusts your next forecast.</p>
        </div>
        <div class="stepper">
          <button class="step" data-act="commit-delta" data-d="-1">−</button>
          <b>${S.l2.commit}</b><span>pts</span>
          <button class="step" data-act="commit-delta" data-d="1">+</button>
        </div>
        <button class="btn primary" data-act="run-sprint">Run the sprint →</button>
      </div>`;
    $('app').innerHTML = shell(S, body);
  }

  /* ---------------------------------------------------------- level three */
  function scopeBar(S) {
    const pct = Math.min(100, (S.scope / S.capacity) * 100);
    const over = S.scope > S.capacity;
    return `<div class="scope">
      <div class="scope-row"><span>Committed scope</span><b class="${over ? 'over' : ''}">${S.scope} / ${S.capacity} pts</b></div>
      <div class="scope-bar"><i style="width:${pct}%" class="${over ? 'over' : ''}"></i></div>
    </div>`;
  }

  function decisionCard(S, item, fb, opts) {
    const optsHtml = item.options.map((o, i) => `<button class="opt" data-act="choose" data-i="${i}">
        <span class="opt-label">${esc(o.label)}</span>
        ${o.hint ? `<span class="opt-hint">${esc(o.hint)}</span>` : ''}
      </button>`).join('');

    const fbHtml = fb ? `<div class="outcome">
        <div class="out-head"><span>You chose</span><b>${esc(fb.opt.label)}</b></div>
        <p>${esc(fb.opt.result)}</p>
        <div class="chips">${chips(fb.fx || fb.opt.fx)}</div>
        ${fb.extra && Object.keys(fb.extra).length ? `<p class="model-cost">Your process made this costlier: ${chips(fb.extra)}</p>` : ''}
        <button class="btn primary" data-act="next">${opts.nextLabel || 'Continue'} →</button>
      </div>` : `<div class="opts">${optsHtml}</div>`;

    return `<div class="card">
      <div class="card-head">
        <span class="card-from">${esc(item.from || item.tag || '')}</span>
        ${opts.counter ? `<span class="counter">${opts.counter}</span>` : ''}
      </div>
      <h2>${esc(item.title)}</h2>
      <p class="card-text">${esc(item.text)}</p>
      ${fbHtml}
    </div>`;
  }

  function playL3(S) {
    const req = G.currentRequest();
    if (!req) return;
    const fb = S.l3.fb;
    const body = `<div class="level-head">
        <div><p class="kicker">Scope creep · request ${S.l3.i + 1} of ${DATA.requests.length}</p><h1>Ten small requests</h1></div>
        ${scopeBar(S)}
      </div>
      <p class="hint-line">Every acceptance adds points the team has to build. The bar does not move on its own — but the launch date does.</p>
      ${decisionCard(S, req, fb, { counter: `${S.l3.i + 1} / ${DATA.requests.length}`, nextLabel: S.l3.i === DATA.requests.length - 1 ? 'See the damage' : 'Next request' })}`;
    $('app').innerHTML = shell(S, body);
  }

  /* ----------------------------------------------------------- level four */
  function playL4(S) {
    if (!S.l4.model) {
      const cards = DATA.models.map(m => `<button class="model" data-act="model" data-id="${m.id}">
        <div class="model-tag">${esc(m.tag)}</div>
        <h2>${esc(m.name)}</h2>
        <p class="model-line">${esc(m.line)}</p>
        <p class="model-rule">${esc(m.rule)}</p>
        <span class="model-cta">Run the next six weeks this way →</span>
      </button>`).join('');
      const body = `<div class="intro wide">
        <p class="kicker">Level 4 · process under pressure</p>
        <h1>Pick the process you will defend</h1>
        <p class="brief">Both models work. They fail differently. Choose one, then handle six disruptions — the same six either way.</p>
        <div class="models">${cards}</div>
        <p class="hint-line">There is no neutral option. Not choosing is also a process, and it is the one where nobody knows what to protect.</p>
      </div>`;
      $('app').innerHTML = shell(S, body, 'narrow');
      return;
    }

    const dis = G.currentDisruption();
    const fb = S.l4.fb;
    const model = DATA.models.find(m => m.id === S.l4.model);
    const body = `<div class="level-head">
        <div><p class="kicker">${esc(model.name)} · disruption ${S.l4.i + 1} of ${DATA.disruptions.length}</p><h1>Six things that were not in the plan</h1></div>
        <div class="model-badge"><span>Running</span><b>${esc(model.name)}</b><p>${esc(model.rule)}</p></div>
      </div>
      ${decisionCard(S, dis, fb, { counter: `${S.l4.i + 1} / ${DATA.disruptions.length}`, nextLabel: S.l4.i === DATA.disruptions.length - 1 ? 'See what it cost' : 'Next disruption' })}`;
    $('app').innerHTML = shell(S, body);
  }

  /* ----------------------------------------------------------- level five */
  function playL5(S) {
    const dec = G.currentCto();
    const fb = S.l5.fb;
    const m = S.m;
    const launch = Math.max(0, Math.round(m.weeks));
    const burn = Math.max(0, Math.round((480 - m.budget) / Math.max(1, 26 - m.weeks) * 4));
    const body = `<div class="level-head">
        <div><p class="kicker">CTO simulator · decision ${S.l5.i + 1} of ${DATA.cto.length}</p><h1>The chair is yours</h1></div>
        <div class="projection">
          <div><label>Launch in</label><b>${launch} wk</b></div>
          <div><label>Budget left</label><b>${money(m.budget)}</b></div>
          <div><label>Risk</label><b>${Math.round(G.risk())}</b></div>
          <div><label>Health</label><b>${Math.round(G.health())}</b></div>
        </div>
      </div>
      <p class="hint-line">The projection updates after every decision. Watch the risk number: it is the one nobody puts on the slide.</p>
      ${decisionCard(S, dec, fb, { counter: `${S.l5.i + 1} / ${DATA.cto.length}`, nextLabel: S.l5.i === DATA.cto.length - 1 ? 'Face the board' : 'Next decision' })}`;
    $('app').innerHTML = shell(S, body);
  }

  function play(S) {
    if (S.level === 1) return playL1(S);
    if (S.level === 2) return playL2(S);
    if (S.level === 3) return playL3(S);
    if (S.level === 4) return playL4(S);
    return playL5(S);
  }

  /* -------------------------------------------------------------- results */
  function result(S) {
    const r = S.result || {};
    let body = '';

    if (r.kind === 'l1') {
      const rows = r.rows.map(x => `<tr><td>${esc(x.name)}</td><td class="num">${x.opt}</td><td class="num">${x.real}</td><td class="num ${x.delta > 0 ? 'over' : ''}">+${x.delta}</td></tr>`).join('');
      body = `<div class="result">
        <p class="kicker">Level 1 · result</p>
        <h1>${esc(r.title)}</h1>
        <p class="brief">${esc(r.line)}</p>
        <div class="table">
          <div class="tr th"><span>Feature</span><span>Estimate</span><span>Actual</span><span>Delta</span></div>
          ${rows}
          <div class="tr tf"><span>Total</span><span>${r.totals.opt}</span><span>${r.totals.real}</span><span class="over">+${r.totals.real - r.totals.opt}</span></div>
        </div>
        <div class="chips big">${chips(r.fx)}</div>
        ${r.missingCore ? '<p class="warn-line">You shipped without both core features. Customers had nothing to buy.</p>' : ''}
        <div class="takeaway"><span>What just happened</span><p>Every estimate was optimistic by 40 to 60 percent. Not because the team was wrong, but because nobody estimates the unknown. The teams that survive plan with the range and keep slack for the part they cannot see.</p></div>
        <button class="btn primary big" data-act="continue">Continue to sprint planning <span class="arrow">→</span></button>
      </div>`;
    }

    if (r.kind === 'l2') {
      const sp = r.sprint;
      body = `<div class="result">
        <p class="kicker">Level 2 · result</p>
        <h1>${esc(r.title)}</h1>
        <div class="big-numbers">
          <div><label>Promised</label><b>${sp.commit}</b><span>points</span></div>
          <div><label>Delivered</label><b>${sp.delivered}</b><span>points</span></div>
          <div><label>Difference</label><b class="${sp.diff < -2 ? 'over' : ''}">${sp.diff > 0 ? '+' : ''}${sp.diff}</b><span>points</span></div>
        </div>
        <div class="interrupt"><span>What happened</span><p>${esc(sp.interruption)}</p></div>
        <p class="brief">${esc(sp.verdict)}</p>
        <div class="chips big">${chips(sp.fx)}</div>
        <div class="takeaway"><span>What just happened</span><p>Velocity is a range, not a number. You had ${sp.buildDays} build days, ${sp.hardenDays} hardening days and ${sp.exploreDays} discovery days — and the interruption took points nobody planned for. A forecast you can defend beats a forecast that sounds impressive.</p></div>
        <button class="btn primary big" data-act="continue">Continue to scope creep <span class="arrow">→</span></button>
      </div>`;
    }

    if (r.kind === 'l3') {
      body = `<div class="result">
        <p class="kicker">Level 3 · result</p>
        <h1>${esc(r.title)}</h1>
        <div class="big-numbers">
          <div><label>Committed</label><b>${r.scope}</b><span>points</span></div>
          <div><label>Capacity</label><b>${r.capacity}</b><span>points</span></div>
          <div><label>Over</label><b class="${r.over > 0 ? 'over' : ''}">${r.over}</b><span>points</span></div>
        </div>
        <p class="brief">${esc(r.line)}</p>
        ${r.over > 0 ? `<div class="chips big">${chips(r.fx)}</div>` : ''}
        <div class="takeaway"><span>What just happened</span><p>Every request was reasonable on its own. Together they were a decision to be late — made ten times, by ten different people, none of whom owned the calendar. That is how scope creep actually works: not one big yes, but a hundred small ones.</p></div>
        <button class="btn primary big" data-act="continue">Continue to the crisis <span class="arrow">→</span></button>
      </div>`;
    }

    if (r.kind === 'l4') {
      const t = r.tags;
      body = `<div class="result">
        <p class="kicker">Level 4 · result</p>
        <h1>${esc(r.title)}</h1>
        <p class="brief">${esc(r.line)}</p>
        <div class="big-numbers">
          <div><label>Protected</label><b>${t.protect || 0}</b><span>times</span></div>
          <div><label>Expedited</label><b>${t.expedite || 0}</b><span>times</span></div>
          <div><label>Deferred</label><b>${t.defer || 0}</b><span>times</span></div>
        </div>
        <div class="compare">
          <div class="${r.model === 'scrum' ? 'on' : ''}"><b>Scrum</b><p>Protects the sprint. Makes urgency wait for the boundary. Breaks cost team health.</p></div>
          <div class="${r.model === 'kanban' ? 'on' : ''}"><b>Kanban</b><p>Protects flow. Makes urgency possible at any time. Expedites cost debt.</p></div>
        </div>
        <div class="takeaway"><span>What just happened</span><p>You did not pick the better process. You picked the one whose bill you were willing to pay. Scrum charges you in team morale when reality interrupts; Kanban charges you in technical debt when everything is urgent at once.</p></div>
        <button class="btn primary big" data-act="continue">Continue to the CTO chair <span class="arrow">→</span></button>
      </div>`;
    }

    body = `<div class="result">
      <p class="kicker">Level 5 · result</p>
      <h1>${esc(r.title || 'The last call is made')}</h1>
      <p class="brief">${esc(r.line || '')}</p>
      <div class="takeaway"><span>What just happened</span><p>Scope, time, cost, quality. You moved one corner every time you made a decision, and the other three moved with it. The job was never to hold all four — it was to choose which one the company could afford to lose.</p></div>
      <button class="btn primary big" data-act="continue">Face the board <span class="arrow">→</span></button>
    </div>`;

    $('app').innerHTML = shell(S, body, 'narrow');
  }

  /* ---------------------------------------------------------------- final */
  function sparkline(points) {
    if (points.length < 2) return '';
    const w = 420, h = 90;
    const step = w / (points.length - 1);
    const lo = Math.max(0, Math.min.apply(null, points) - 8);
    const hi = Math.min(100, Math.max.apply(null, points) + 8);
    const span = Math.max(24, hi - lo);
    const y = p => h - ((p - lo) / span) * h;
    const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${(i * step).toFixed(1)},${y(p).toFixed(1)}`).join(' ');
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
      <line x1="0" y1="${h * 0.5}" x2="${w}" y2="${h * 0.5}" class="grid"/>
      <path d="${path}" class="line"/>
      ${points.map((p, i) => `<circle cx="${(i * step).toFixed(1)}" cy="${y(p).toFixed(1)}" r="3" class="pt"/>`).join('')}
    </svg>`;
  }

  function final(S) {
    const sc = G.score();
    const end = G.ending(sc.total);
    const m = S.m;
    const health = S.snapshots.map(s => {
      const x = s.m;
      return clamp(x.quality * 0.4 + x.satisfaction * 0.3 + x.team * 0.3 - x.debt * 0.2, 0, 100);
    });
    if (health.length < 5) health.push(G.health());

    const parts = sc.parts.map(p => `<div class="part">
      <div class="part-row"><span>${esc(p.label)}</span><b>${p.pts.toFixed(1)} / ${p.max}</b></div>
      <div class="part-bar"><i style="width:${(p.pts / p.max) * 100}%"></i></div>
    </div>`).join('');

    const log = S.decisions.map(d => `<div class="log-row"><span class="lv">L${d.level}</span><div><b>${esc(d.title)}</b><p>${esc(d.choice)}</p></div></div>`).join('');

    const reflections = DATA.reflections.map(r => `<li>${esc(r)}</li>`).join('');

    $('app').innerHTML = `<div class="final">
      <div class="final-inner">
        <p class="kicker">Board report · Relay</p>
        <div class="score-row">
          <div class="score-big"><b>${sc.total}</b><span>Delivery Score</span></div>
          <div class="ending ${end.key}">
            <h1>${esc(end.title)}</h1>
            <p>${esc(end.line)}</p>
          </div>
        </div>

        <div class="final-metrics">
          <div><label>Business value</label><b>${money(m.value)}</b><span>of ${money(DATA.meta.valueTarget)} target</span></div>
          <div><label>Customer satisfaction</label><b>${Math.round(m.satisfaction)}</b><span>out of 100</span></div>
          <div><label>Budget performance</label><b>${money(m.budget)}</b><span>left of ${money(DATA.meta.budget)}</span></div>
          <div><label>Team health</label><b>${Math.round(m.team)}</b><span>out of 100</span></div>
          <div><label>Risk exposure</label><b>${Math.round(G.risk())}</b><span>lower is better</span></div>
          <div><label>Technical debt</label><b>${Math.round(m.debt)}</b><span>lower is better</span></div>
        </div>

        <div class="panel">
          <h2>Where the score came from</h2>
          <div class="parts">${parts}</div>
        </div>

        <div class="panel">
          <h2>Project health, level by level</h2>
          ${sparkline(health)}
          <div class="axis"><span>Kickoff</span><span>Sprint</span><span>Scope</span><span>Crisis</span><span>CTO</span></div>
          <p class="note">Quality, satisfaction and team health, minus the drag of technical debt. A line that falls late is a team paying for an earlier shortcut.</p>
        </div>

        <div class="panel">
          <h2>Every decision you made</h2>
          <div class="log">${log}</div>
        </div>

        <div class="panel reflect">
          <h2>Take this to the room</h2>
          <ol>${reflections}</ol>
        </div>

        <div class="final-actions">
          <button class="btn primary" data-act="restart">Run it again</button>
          <button class="btn ghost" data-act="print">Print / save report</button>
        </div>
        <p class="foot">Startup Survivor · a simulation about deciding what to build, when to build it, and what to sacrifice.</p>
      </div>
    </div>`;
  }

  function render(S) {
    if (!S) return;
    if (S.screen === 'title') return title();
    if (S.screen === 'intro') return intro(S);
    if (S.screen === 'play') return play(S);
    if (S.screen === 'result') return result(S);
    if (S.screen === 'final') return final(S);
  }

  return { render };
})();
