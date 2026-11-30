/* =========================================================================
   STARTUP SURVIVOR — content
   Every number a student sees lives in this file.
   ========================================================================= */
const DATA = (function () {
  'use strict';

  const meta = {
    title: 'Startup Survivor',
    subtitle: 'The project management simulation',
    company: 'Relay',
    product: 'field-service scheduling for small trades',
    weeks: 26,
    budget: 480,
    capacityPoints: 34,
    valueTarget: 700
  };

  const start = { budget: 480, weeks: 26, team: 78, quality: 72, satisfaction: 64, debt: 26, value: 0 };

  const levels = [
    {
      n: 1, key: 'kickoff', title: 'Project kickoff',
      tag: 'Estimation & prioritisation',
      brief: 'You have one release, one team and 34 story points of room. Ten features are on the table and every stakeholder thinks theirs is essential.',
      question: 'What goes in version one, and what do you promise?',
      learn: 'Estimates are ranges, not numbers. Scope is a choice, not a list.'
    },
    {
      n: 2, key: 'sprint', title: 'Sprint planning',
      tag: 'Capacity & velocity',
      brief: 'Five people, ten working days, and a sprint to commit to. Nobody works at 100 percent, and the person who tests is also the person you are about to put on features.',
      question: 'How much can this team actually deliver, and what will you promise?',
      learn: 'Capacity is not headcount. A forecast you cannot defend is a promise you will break.'
    },
    {
      n: 3, key: 'creep', title: 'Scope creep',
      tag: 'Stakeholders & requirements',
      brief: 'Ten requests arrive during the build. Each one is small. None of them is free. The launch date does not move on its own — you move it.',
      question: 'Which requests do you accept, which do you trade, and which do you refuse?',
      learn: 'Saying yes to everything is a decision to be late. Saying no has a price too.'
    },
    {
      n: 4, key: 'crisis', title: 'Agile vs Kanban',
      tag: 'Process under pressure',
      brief: 'Six disruptions hit a live project. You will run them under Scrum or Kanban — and discover that each model makes a different decision expensive.',
      question: 'Which process do you choose, and what does it cost you when reality arrives?',
      learn: 'Scrum protects the sprint and taxes urgency. Kanban protects flow and taxes focus.'
    },
    {
      n: 5, key: 'cto', title: 'CTO simulator',
      tag: 'Strategy & the iron triangle',
      brief: 'You have the chair now. Four strategic calls decide whether this product ships on time, on budget, and in a state you can defend.',
      question: 'What do you sacrifice — scope, time, cost or quality — and who pays?',
      learn: 'You can move any one corner of the triangle. You cannot move all three.'
    }
  ];

  /* ------------------------------------------------------------- level 1 */
  const features = [
    { id: 'booking', name: 'Online booking', value: 180, opt: 8, real: 13, core: true, risk: 'low',
      why: 'Without it there is no product to sell.' },
    { id: 'dispatch', name: 'Dispatch board', value: 120, opt: 8, real: 13, core: true, risk: 'low',
      why: 'Dispatchers live in this screen all day.' },
    { id: 'mobile', name: 'Technician mobile app', value: 90, opt: 13, real: 21, core: false, risk: 'med',
      why: 'No technician will carry a laptop into a van.' },
    { id: 'invoicing', name: 'Xero invoicing', value: 70, opt: 5, real: 8, core: false, risk: 'low',
      why: 'Every finance team asks for it in the first demo.' },
    { id: 'sms', name: 'SMS reminders', value: 60, opt: 3, real: 5, core: false, risk: 'low',
      why: 'Cuts no-shows, which customers feel within a week.' },
    { id: 'reports', name: 'Reporting dashboard', value: 55, opt: 5, real: 8, core: false, risk: 'low',
      why: 'Owners want to see utilisation before they renew.' },
    { id: 'routing', name: 'Route optimisation', value: 110, opt: 13, real: 21, core: false, risk: 'high',
      why: 'The biggest differentiator, and the least understood.' },
    { id: 'sso', name: 'Enterprise SSO', value: 45, opt: 5, real: 8, core: false, risk: 'med',
      why: 'Two enterprise deals are blocked on it.' },
    { id: 'offline', name: 'Offline mode', value: 40, opt: 8, real: 13, core: false, risk: 'high',
      why: 'Rural sites lose signal, and the app loses the job.' },
    { id: 'brand', name: 'White-label branding', value: 35, opt: 3, real: 5, core: false, risk: 'low',
      why: 'Resellers ask for it. None have signed yet.' }
  ];

  /* ------------------------------------------------------------- level 2 */
  const people = [
    { id: 'priya', name: 'Priya', role: 'Backend', days: 10, note: 'Fastest on the API. Also reviews everyone else.' },
    { id: 'tom', name: 'Tom', role: 'Frontend', days: 6, note: 'Three days a week — childcare on Mondays and Fridays.' },
    { id: 'aisha', name: 'Aisha', role: 'Full-stack', days: 10, note: 'Carries the on-call pager one week in three.' },
    { id: 'marco', name: 'Marco', role: 'QA', days: 10, note: 'The only person who tests. Also the only one who can.' },
    { id: 'sam', name: 'Sam', role: 'Junior', days: 10, note: 'Joined on Monday. Everything they write needs review.' }
  ];

  const focusInfo = {
    build: { label: 'Build', hint: 'Ships features' },
    harden: { label: 'Harden', hint: 'Tests, fixes, pays down debt' },
    explore: { label: 'Explore', hint: 'Talks to users, shapes the next release' }
  };

  const interruptions = [
    { text: 'Aisha is on call all week and loses two days to production.', days: -6 },
    { text: 'A cloud outage costs the team a full day.', days: -5 },
    { text: 'Two days of interviews for the open role.', days: -4 },
    { text: 'The office move eats a morning and everyone\'s patience.', days: -2 }
  ];

  /* ------------------------------------------------------------- level 3 */
  const requests = [
    {
      from: 'Dana, CEO', power: 3, title: 'Analytics tab by Friday',
      text: 'Sales has a demo on Friday. They need something that looks like analytics. Can the team turn it around?',
      options: [
        { label: 'Build it by Friday', hint: 'The team works the weekend.', tag: 'accept',
          fx: { budget: -12, team: -6, quality: -3, satisfaction: 6, scope: 8 },
          result: 'It shipped, rough at the edges. The demo landed. Two engineers took Monday off sick.' },
        { label: 'Offer a read-only version in two weeks', hint: 'Half the scope, a real date.', tag: 'negotiate',
          fx: { satisfaction: 1, team: -1, scope: 4 },
          result: 'Sales showed a mock-up on Friday and a working read-only tab a fortnight later. Nobody complained.' },
        { label: 'Refuse — it is not in the plan', hint: 'Protect the sprint.', tag: 'refuse',
          fx: { satisfaction: -8, team: 2 },
          result: 'Sales built a spreadsheet. It worked. The CEO remembered that you said no.' }
      ]
    },
    {
      from: 'Northwind, enterprise customer', power: 3, title: 'SSO or we walk',
      text: 'Northwind is worth £180k a year. Their security team will not sign without single sign-on, and the renewal is in six weeks.',
      options: [
        { label: 'Build SSO now', hint: 'Eight points, and the quarter is yours.', tag: 'accept',
          fx: { budget: -18, team: -4, satisfaction: 10, scope: 8 },
          result: 'Northwind renewed. Two other enterprise prospects asked for the same thing the following week.' },
        { label: 'Commit to SSO next quarter', hint: 'Keep the account with a date.', tag: 'negotiate',
          fx: { satisfaction: 2, scope: 4, weeks: -1 },
          result: 'Northwind signed a six-month extension with SSO written into it. The clock is now public.' },
        { label: 'Decline — too big for this release', hint: 'Bet on the smaller customers.', tag: 'refuse',
          fx: { satisfaction: -12, value: -40 },
          result: 'Northwind churned in the spring. The case study went with them.' }
      ]
    },
    {
      from: 'Ravi, sales', power: 2, title: 'White-label branding',
      text: 'A reseller will sign at £60k if the product carries their logo. It is "just a theme", apparently.',
      options: [
        { label: 'Take the deal, build the theme', hint: 'Six points and a new revenue line.', tag: 'accept',
          fx: { budget: -10, team: -3, satisfaction: 4, scope: 6, value: 30 },
          result: 'The reseller signed. Their first request was a custom report you do not have.' },
        { label: 'Scope it properly, decide next month', hint: 'No promise yet.', tag: 'negotiate',
          fx: { scope: 3, satisfaction: -1 },
          result: 'Ravi was annoyed, then came back with a clearer brief. It cost three points to explore.' },
        { label: 'Refuse — it fragments the product', hint: 'One product, one roadmap.', tag: 'refuse',
          fx: { satisfaction: -4 },
          result: 'The reseller went to a competitor. Ravi stopped copying you on emails.' }
      ]
    },
    {
      from: 'Support team', power: 1, title: 'Bulk CSV import',
      text: 'Customers are adding their job history one row at a time. Support has done it by hand for three customers this month.',
      options: [
        { label: 'Build the importer', hint: 'Five points, immediate relief.', tag: 'accept',
          fx: { team: -2, satisfaction: 5, scope: 5 },
          result: 'Support reclaimed about two days a month. Nobody outside the company noticed, which is the point.' },
        { label: 'Document a workaround', hint: 'Cheap, and it does not scale.', tag: 'negotiate',
          fx: { satisfaction: 1, scope: 2 },
          result: 'The guide helped two customers. The third asked for a refund of their onboarding fee.' },
        { label: 'Backlog it', hint: 'Support will cope.', tag: 'refuse',
          fx: { satisfaction: -5, team: 1 },
          result: 'Support kept doing it by hand. Two of them started looking for other jobs.' }
      ]
    },
    {
      from: 'Martin, investor', power: 3, title: 'Add an AI assistant',
      text: 'The board meets in five weeks. Every competitor has an assistant. Can we show one?',
      options: [
        { label: 'Build a demo-grade assistant', hint: 'Ten points, shipped fast.', tag: 'accept',
          fx: { budget: -25, team: -5, quality: -6, satisfaction: 3, debt: 6, scope: 10, value: 10 },
          result: 'The board loved it. It answered three questions correctly and invented a fourth.' },
        { label: 'Prototype it behind a flag', hint: 'Three points, no promises.', tag: 'negotiate',
          fx: { satisfaction: -2, scope: 3, debt: 2 },
          result: 'You showed a prototype and said the word "experimental" four times. The board accepted it.' },
        { label: 'Say no — the product is not ready', hint: 'Protect quality.', tag: 'refuse',
          fx: { satisfaction: -6, team: 1 },
          result: 'Martin asked what the roadmap was for. You answered. He wrote something down.' }
      ]
    },
    {
      from: 'Legal / regulator', power: 3, title: 'Data export within 30 days',
      text: 'A customer has exercised their right to a data export. The regulator expects a repeatable process, not a favour.',
      options: [
        { label: 'Build the export properly', hint: 'Five points and a compliance box ticked.', tag: 'accept',
          fx: { budget: -8, satisfaction: 2, scope: 5 },
          result: 'The export ran in four minutes. Legal sent you a one-line thank-you, which is unprecedented.' },
        { label: 'Do this one by hand, build it later', hint: 'Buys a month, costs a promise.', tag: 'negotiate',
          fx: { satisfaction: -6, weeks: -2 },
          result: 'It took an engineer three days by hand. The next request arrived five weeks later.' },
        { label: 'Ignore it until it escalates', hint: 'Nothing has happened yet.', tag: 'refuse',
          fx: { satisfaction: -20, quality: -5 },
          result: 'It escalated. Legal is now involved, and the fine is measured in weeks of engineering.' }
      ]
    },
    {
      from: 'Priya, engineer', power: 1, title: 'The scheduler needs a rewrite',
      text: 'Every incident this quarter traces back to the scheduler. It will keep breaking until someone rebuilds it.',
      options: [
        { label: 'Give her two weeks to rebuild it', hint: 'Costs schedule, buys stability.', tag: 'accept',
          fx: { budget: -14, weeks: -1, debt: -15, quality: 8, team: 3 },
          result: 'Two weeks and no visible feature. Incidents dropped by two thirds the following month.' },
        { label: 'Fund a partial cleanup', hint: 'Six points of debt, not all of it.', tag: 'negotiate',
          fx: { debt: -6, quality: 3, scope: 2 },
          result: 'The worst of it went away. Priya wrote a note titled "the rest of it" and pinned it to the wall.' },
        { label: 'Not now — ship the roadmap', hint: 'The roadmap is the promise.', tag: 'refuse',
          fx: { debt: 6, quality: -4, team: -5 },
          result: 'Priya stopped raising it. The incidents kept coming, and so did the on-call rota.' }
      ]
    },
    {
      from: 'Partner team', power: 2, title: 'A public API',
      text: 'Two integration partners want to build on top of you. They need endpoints, docs and a sandbox.',
      options: [
        { label: 'Ship the API and docs', hint: 'Seven points, a new channel.', tag: 'accept',
          fx: { scope: 7, budget: -6, satisfaction: 4, value: 15 },
          result: 'One partner launched in six weeks. Their customers started arriving with the integration already chosen.' },
        { label: 'Give them read-only endpoints', hint: 'Half the work, half the promise.', tag: 'negotiate',
          fx: { scope: 3, satisfaction: 1 },
          result: 'Enough to unblock a pilot. Both partners asked when writes would be available.' },
        { label: 'Defer until after launch', hint: 'Focus on the core product.', tag: 'refuse',
          fx: { satisfaction: -3 },
          result: 'One partner moved on. The other waited, which is a form of patience you did not earn.' }
      ]
    },
    {
      from: 'Marketing', power: 1, title: 'A landing page with pricing',
      text: 'We cannot launch without somewhere to send people. It needs pricing, a sign-up form and a demo video.',
      options: [
        { label: 'Build it in-house', hint: 'Three points from the team.', tag: 'accept',
          fx: { scope: 3, satisfaction: 3, team: -1 },
          result: 'It went live a week before launch. The demo video was filmed on a laptop, and it worked.' },
        { label: 'Use a template, hand it to marketing', hint: 'Cheap and fast.', tag: 'negotiate',
          fx: { scope: 1, satisfaction: 0 },
          result: 'Marketing shipped it themselves in two days. You reviewed the copy once.' },
        { label: 'Launch without it', hint: 'The product is the marketing.', tag: 'refuse',
          fx: { satisfaction: -4 },
          result: 'Launch day had nowhere to point. The waitlist form lived in a spreadsheet.' }
      ]
    },
    {
      from: 'Kestrel, key customer', power: 2, title: 'Offline mode for rural crews',
      text: 'Half of Kestrel\'s crews work where there is no signal. The app loses the job when the connection drops.',
      options: [
        { label: 'Build offline mode', hint: 'Nine points, high risk.', tag: 'accept',
          fx: { scope: 9, budget: -8, team: -5, satisfaction: 7, quality: -2 },
          result: 'It worked in the car park and failed in a basement. Kestrel renewed anyway.' },
        { label: 'Cache the last job locally', hint: 'Four points, most of the benefit.', tag: 'negotiate',
          fx: { scope: 4, satisfaction: 2 },
          result: 'A pragmatic fix. Two crews stopped filing tickets; one wrote to say it saved their week.' },
        { label: 'Say it is on the roadmap', hint: 'It is not on the roadmap.', tag: 'refuse',
          fx: { satisfaction: -9 },
          result: 'Kestrel started a pilot with a competitor in the autumn.' }
      ]
    }
  ];

  /* ------------------------------------------------------------- level 4 */
  const models = [
    {
      id: 'scrum', name: 'Scrum', tag: 'Two-week sprints',
      line: 'Commit to a sprint. Protect it. Make urgency wait for the boundary.',
      rule: 'Breaking a sprint costs team health. Protecting it costs satisfaction when the urgent thing waits.'
    },
    {
      id: 'kanban', name: 'Kanban', tag: 'Continuous flow, WIP limit 3',
      line: 'Pull work when there is room. Expedite when you must, and pay for it in debt.',
      rule: 'Expediting breaks the WIP limit and adds debt. Deferring costs satisfaction, because nothing is batched.'
    }
  ];

  const disruptions = [
    {
      title: 'Production is down',
      text: 'Checkout has been failing for three hours. Support is on the phone with eleven customers.',
      options: [
        { label: 'All hands. Stop everything.', tag: 'protect', fx: { budget: -4, quality: 2, satisfaction: 4, team: -3 },
          result: 'Fixed in four hours. The sprint did not move, and neither did the team until Tuesday.' },
        { label: 'Fix it tonight, keep the sprint', tag: 'expedite', fx: { team: -5, quality: -2, debt: 3, satisfaction: 2 },
          result: 'Two engineers worked until midnight. Checkout came back; so did the bug, three weeks later.' },
        { label: 'Roll back, investigate tomorrow', tag: 'defer', fx: { satisfaction: -5, quality: 1, debt: 2 },
          result: 'The rollback worked. Eleven customers got an email, and two of them replied.' }
      ]
    },
    {
      title: 'A competitor ships your roadmap',
      text: 'A rival launched the feature you cut in kickoff. Their launch video has forty thousand views.',
      options: [
        { label: 'Pull it forward and ship it', tag: 'expedite', fx: { team: -4, budget: -8, satisfaction: 5, quality: -3 },
          result: 'It shipped three weeks early and felt like it. The demo was better than the product.' },
        { label: 'Hold the plan', tag: 'defer', fx: { satisfaction: -3, team: 1 },
          result: 'You held. Two prospects mentioned the competitor on calls. Neither left.' },
        { label: 'Reposition around what they cannot do', tag: 'protect', fx: { satisfaction: 1, budget: -3 },
          result: 'Marketing rewrote the homepage in a day. It was the most honest copy the company had ever shipped.' }
      ]
    },
    {
      title: 'Your senior engineer resigns',
      text: 'Priya has an offer from a company with a better title. She is the only person who understands the scheduler.',
      options: [
        { label: 'Counter-offer', tag: 'protect', fx: { budget: -20, team: 4, satisfaction: 0 },
          result: 'She stayed, with a raise and a title. The team noticed that leaving is how you get both.' },
        { label: 'Let her go, redistribute the work', tag: 'defer', fx: { team: -6, quality: -3, weeks: -1 },
          result: 'Her last two weeks were handover. Half of it stuck. The scheduler had no owner by Friday.' },
        { label: 'Backfill with a contractor', tag: 'expedite', fx: { budget: -15, quality: -2, team: 1 },
          result: 'The contractor started in three weeks and spent two of them reading. It was still the right call.' }
      ]
    },
    {
      title: 'An enterprise prospect wants SSO in two weeks',
      text: 'Northwind again, with a deadline this time. Their procurement cycle closes at the end of the month.',
      options: [
        { label: 'Build it now', tag: 'expedite', fx: { scope: 6, team: -4, satisfaction: 6, quality: -3 },
          result: 'SSO shipped in eleven days. It worked, and it was the least tested thing in the codebase.' },
        { label: 'Offer a manual workaround', tag: 'protect', fx: { satisfaction: 2, team: -1 },
          result: 'Their IT team ran it by hand for six weeks. Nobody loved it; nobody churned.' },
        { label: 'Decline and hold the roadmap', tag: 'defer', fx: { satisfaction: -6, value: -20 },
          result: 'Northwind waited for the next release. Their procurement cycle did not.' }
      ]
    },
    {
      title: 'The regulator asks for a data export',
      text: 'A customer has asked for everything you hold on them. The request is legal, dated, and has a deadline.',
      options: [
        { label: 'Comply now, build the process', tag: 'protect', fx: { budget: -6, scope: 4, satisfaction: 1 },
          result: 'Four days of work and a runbook. The next request took twenty minutes.' },
        { label: 'Do it by hand, delay the rest', tag: 'defer', fx: { satisfaction: -8, quality: -2 },
          result: 'An engineer spent a week in SQL. The deadline was met and the process still does not exist.' },
        { label: 'Buy a tool that does it', tag: 'expedite', fx: { budget: -10, quality: 3, debt: -2 },
          result: 'A vendor solved it in a week. You now have a data processor to audit every year.' }
      ]
    },
    {
      title: 'A small bug is systemic',
      text: 'A timezone bug in the booking form turns out to exist in four other places. Nobody knows how deep it goes.',
      options: [
        { label: 'Stop and fix the class of bug', tag: 'protect', fx: { weeks: -2, debt: -12, quality: 8, team: -2, satisfaction: -2 },
          result: 'Two weeks, no features. The bug never came back. The roadmap moved by exactly two weeks.' },
        { label: 'Patch the reported case', tag: 'expedite', fx: { debt: 6, quality: -4, satisfaction: 1 },
          result: 'One line changed. Three other cases stayed in the backlog, quietly.' },
        { label: 'Log it and move on', tag: 'defer', fx: { debt: 3, quality: -2, satisfaction: -3 },
          result: 'It went into the backlog with a label nobody filters by. It came back in the spring.' }
      ]
    }
  ];

  const modelRule = {
    scrum: { expedite: { team: -4 }, protect: { team: 1 }, defer: { satisfaction: -2 } },
    kanban: { expedite: { debt: 3 }, protect: { satisfaction: -1 }, defer: { satisfaction: -3 } }
  };

  /* ------------------------------------------------------------- level 5 */
  const cto = [
    {
      title: 'The launch date',
      text: 'Marketing has announced a date. Engineering says it needs three more weeks. Sales has pipeline against the date.',
      options: [
        { label: 'Hold the date, cut 20 percent of scope', tag: 'scope',
          fx: { value: -60, satisfaction: -4, quality: 4, team: 2 },
          result: 'You shipped on the day you said. Two features moved to the next release, and nobody outside the building noticed.' },
        { label: 'Delay three weeks, ship everything', tag: 'time',
          fx: { weeks: -3, budget: -25, satisfaction: 6, quality: 6, value: 40 },
          result: 'The date moved once, publicly. The product arrived whole. Sales rebooked four demos.' },
        { label: 'Launch beta now, fix in public', tag: 'quality',
          fx: { weeks: 2, quality: -8, satisfaction: -3, debt: 6, value: 30 },
          result: 'Two hundred accounts joined the beta. So did forty bug reports a week.' }
      ]
    },
    {
      title: 'The hiring decision',
      text: 'The board approved £120k of extra headcount for the quarter. You can spend it in three different ways.',
      options: [
        { label: 'Two contractors for eight weeks', tag: 'cost',
          fx: { budget: -120, weeks: 1, quality: -2, team: 2, value: 30 },
          result: 'They shipped a lot and left. The knowledge left with them, mostly in a Notion page.' },
        { label: 'One senior engineer, permanent', tag: 'team',
          fx: { budget: -70, quality: 4, team: 4, debt: -4 },
          result: 'Slower to hire, better by month three. She rewrote the deployment pipeline in her second week.' },
        { label: 'No hires — protect the runway', tag: 'budget',
          fx: { team: -8, weeks: -1, quality: -3 },
          result: 'The money stayed in the bank. The team stayed at five, and the roadmap stayed the same size.' }
      ]
    },
    {
      title: 'The quality bill',
      text: 'Defect escape rate has doubled. Every release costs a day of firefighting. The team wants three weeks to automate testing.',
      options: [
        { label: 'Three weeks of test automation', tag: 'quality',
          fx: { weeks: -3, budget: -30, quality: 12, debt: -18, team: 2 },
          result: 'Three weeks of no visible progress. The next release took a morning to verify instead of a week.' },
        { label: 'Ship as is, fix forward', tag: 'time',
          fx: { quality: -6, debt: 8 },
          result: 'You kept shipping. The firefighting became the job, and the roadmap became a suggestion.' },
        { label: 'Cut QA to hit the date', tag: 'scope',
          fx: { weeks: 1, quality: -12, debt: 10, satisfaction: -6 },
          result: 'You hit the date. The first three customers found the bugs you did not.' }
      ]
    },
    {
      title: 'The last scope call',
      text: 'One week before launch, the team asks what is actually in and what is not. You have the final word.',
      options: [
        { label: 'Cut reporting and white-label', tag: 'scope',
          fx: { value: -50, quality: 5, satisfaction: -3, weeks: 1 },
          result: 'The core product got a quiet week of polish. Two customers asked about reporting on launch day.' },
        { label: 'Keep everything, hold the date', tag: 'time',
          fx: { weeks: -2, team: -5, quality: -3 },
          result: 'Everything shipped. Nobody slept, and the release notes had a typo in the title.' },
        { label: 'Add the AI assistant as a headline', tag: 'quality',
          fx: { budget: -35, weeks: -2, value: 40, quality: -6, debt: 8, satisfaction: 2 },
          result: 'It was the first thing anyone saw and the first thing anyone broke. The demo was excellent.' }
      ]
    }
  ];

  const endings = [
    { min: 90, key: 'hero', title: 'Project Hero', line: 'You delivered the thing, kept the team, and left the codebase better than you found it. This is rare, and it was not luck.' },
    { min: 75, key: 'strong', title: 'Strong Delivery', line: 'The product shipped and the numbers held. Somewhere in the middle of the pressure, you made the right call more often than not.' },
    { min: 50, key: 'struggling', title: 'Struggling Manager', line: 'It shipped, or most of it did. The team is tired, the budget is thin, and the next release will inherit this one.' },
    { min: 0, key: 'disaster', title: 'Project Disaster', line: 'The project did not survive contact with reality. The useful question is not who to blame, but which decision you would take back first.' }
  ];

  const reflections = [
    'Where did your estimate and your actual diverge most? What would you have needed to know to see it coming?',
    'Which stakeholder did you refuse, and what did it cost? Would you refuse again?',
    'What did your process choice make expensive? Would the other model have been better for this team?',
    'If you had one more week, what would you spend it on — and what would you cut to get it?'
  ];

  return {
    meta, start, levels, features, people, focusInfo, interruptions,
    requests, models, disruptions, modelRule, cto, endings, reflections
  };
})();
