# Code map

The app is plain HTML, CSS and JavaScript in `app/`, with no build step except the judgment pages. `app/index.html` loads the scripts in the order below; a later file may use, or extend, what an earlier one defines.

| File | What it holds |
|---|---|
| `core.js` | Helpers (`h`, `t`, dates, working days, downloads), holidays, kinds of case, stages, deadlines, case numbers, the libraries' loaders |
| `store.js` | All saving and loading: cases, document texts, AI inbox, settings |
| `ai.js` | Reading files and asking the AI |
| `views.js` | The page frame, routes, windows, cases, hearings, documents, AI inbox, calendar |
| `court.js` | Parties, charges, evidence, applications, court orders, detention |
| `embed.js` | Places the judgment pages and the inheritance calculator inside a case |
| `samples.js` | Made-up sample cases |
| `research.js`, `authorities.js` | Library, Settings page, Procedures page; statute texts beside a case |
| `flow.js` | Today, next step, people, the register, statistics, search box |
| `forms.js`, `reports.js`, `disposal.js` | Official forms, monthly returns, the disposal report |
| `civil.js` | Civil steps under Act 32/2021 and 2026/R-60 |
| `ink.js` | Handwritten hearing notes |
| `checks.js` | The check before a judgment is finalised |
| `say.js`, `scripts-data.js`, `scripts.js` | Hearing scripts |
| `journey.js` | The case page, stage by stage |
| `protect.js` | Backup, restore, checked marks |
| `leading.js`, `precs.js`, `lookout.js`, `bylaw.js` | Precedents |
| `guard.js` | The question about unsaved typing; wraps functions of the files before it |
| `start.js` | Starts the app; must stay last |

`app/embed/*.js` are made from `app/src-pages/` by `tools/build_embed.py`. Do not edit them by hand.

## Rules for saving

- Save only through `saveCase`, `saveSettings`, `putDocText`, `inboxPut`, `inboxDrop`, `regSave` and `deleteCase`. They use `keep()`, which queues writes to one record, holds a failed one, shows the red bar and tries again. They do not throw.
- `getDocText` throws when a text cannot be read and returns `null` when there is none. Never treat the first as the second: an empty editor would be saved over the real text.
- A database record holds at most 256 KiB, counted in bytes; a Dhivehi letter is two. `putDocText` drops old versions first and then splits the text.
- Every message on screen is written with `t(dhivehi, english)`.

## Extending an earlier file

Some files add to a function defined earlier by keeping the old one and assigning a new one (`const _x=x; x=function(){…}`). The load order decides which runs last. The functions extended this way are `viewToday`, `viewSettings`, `caseOverview`, `deadlines`, `nextStep`, `nextCard`, `datesFor`, `articleBox`, `sayFor`, `caseMenu`, `moveStage`, `embedSync`, `libSearch`, `resCur`, `viewResearch`, `route`, and, in `guard.js`, `openModal`, `closeModal`, `saveCase`, `saveSettings` and `regSave`.
