# Startup Survivor

**The project management simulation.** Five levels, sixty minutes, one product launch.
Built for 3rd-year software engineering students.

You are the project lead at Relay, a Series A startup building field-service scheduling for
small trades. You have 26 weeks, £480k and five people. Every decision moves six numbers:
budget, schedule, team health, quality, customer satisfaction and technical debt.
You cannot maximise all of them.

No build step, no dependencies, no backend. Open `index.html` and play.

---

## Run it

**Locally:** double-click `index.html`.

**For a class:** drop the folder on GitHub Pages, Netlify, Cloudflare Pages or any static host.
Each student is a separate single-player session — there is nothing shared and nothing to install.

```
startup-survivor/
├── index.html
├── css/style.css
├── js/data.js      all content: features, people, requests, disruptions, decisions
├── js/game.js      state machine, effects, scoring
├── js/ui.js        rendering
├── js/app.js       input and boot
└── README.md
```

Progress is held in memory. Refreshing starts a new run — worth telling students before minute 40.

## The five levels

| Level | What the student does | What it teaches |
|---|---|---|
| **1. Kickoff** | Picks features to fit 34 story points of capacity, from ten candidates with optimistic and likely estimates | Estimation error, MVP scoping, planning with a range instead of a number |
| **2. Sprint planning** | Assigns five people to Build / Harden / Explore, then commits to a velocity | Capacity is not headcount; a forecast you can defend; QA is a person, not a phase |
| **3. Scope creep** | Answers ten stakeholder requests with accept / negotiate / refuse | Saying yes to everything is a decision to be late; refusing has a price too |
| **4. Agile vs Kanban** | Chooses Scrum or Kanban, then handles six disruptions under that model | Each process makes a different decision expensive; the bill is paid in morale or in debt |
| **5. CTO simulator** | Four strategic calls with a live projection of launch date, budget, risk and health | The iron triangle: you can move one corner, and the other three move with it |

Every level ends with a result screen that shows what the numbers did, and a short explanation of
the mechanism — not a score, a *reason*.

## Scoring

The final Delivery Score is a weighted composite out of 100:

| Component | Weight | Full marks at |
|---|---|---|
| Delivery value | 25 | £700k of business value |
| Budget | 15 | £300k or more left |
| Schedule | 15 | 16+ weeks remaining |
| Quality | 15 | 100 |
| Customer satisfaction | 15 | 100 |
| Team health | 10 | 100 |
| Low technical debt | 5 | 0 debt |

Endings: **Project Hero** above 90, **Strong Delivery** 75–90, **Struggling Manager** 50–75,
**Project Disaster** below 50. A first run that always takes the first option typically lands
around 65–75 — which is the point: the aggressive option is rarely the free one.

The report also shows risk exposure, the full decision log, and a project-health line across the
five levels, so a class can compare two runs and explain the gap.

## Running a 60-minute session

| Time | What happens |
|---|---|
| 0–5 | Frame it: six numbers, no right answers, the report at the end is the discussion material |
| 5–40 | Students play all five levels individually |
| 40–50 | Pairs compare reports: score, ending, and the two decisions that made the difference |
| 50–60 | Debrief with three questions: where did estimate and actual diverge; what did your process make expensive; what would you cut with one more week |

The reflection questions on the final screen are designed to be answered in pairs before the
room discussion.

## Tuning

Everything a student sees lives in `js/data.js`. To change the difficulty:

- `meta.capacityPoints` — room in the v1 scope (default 34)
- `meta.budget` / `meta.weeks` — the starting constraints (480, 26)
- `meta.valueTarget` — the value that earns full marks (700, also used in `game.js` scoring)
- `features[].opt` / `.real` — the gap between the optimistic and likely estimate
- `requests[].options[].fx` — the cost of every scope decision
- `modelRule` — what Scrum and Kanban each make expensive

The scoring weights are in `G.score()` in `js/game.js`, in one array, if you want to emphasise a
different metric for your module.

## Notes

- Vanilla JS, classic scripts, no bundler, works from `file://`.
- System fonts only, no images, no network calls.
- Responsive down to tablet; the HUD wraps under 1080px.
- Print / save report on the final screen produces a clean PDF via the browser.
- No accounts, no analytics, no storage.
