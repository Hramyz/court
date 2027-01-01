# Code map

The app is plain HTML, CSS and JavaScript in `app/`, with no build step except the judgment pages. `app/index.html` loads the scripts in the order below; they share one scope, so any file may call a function of any other once `start.js` has started the app.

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
| `checks.js` | The check before a judgment is finalised |
| `say.js`, `scripts-data.js`, `scripts-matters.js`, `scripts.js` | Hearing scripts |
| `famorders.js` | Family temporary order, guardianship, child's choice; hearing steps of the court orders |
| `syllabus.js` | The attachment syllabus, word by word; `syllabus.json` is made from `docs/handbook/src/ch/syllabus.txt` |
| `journey.js` | The case page, stage by stage |
| `protect.js` | Backup, restore, checked marks |
| `leading.js`, `precs.js`, `lookout.js`, `bylaw.js` | Precedents |
| `sheet.js` | Hearing sheet and Still to check |
| `guard.js` | The question about unsaved typing |
| `start.js` | Starts the app; must stay last |

`app/embed/*.js` are made from `app/src-pages/` by `tools/build_embed.py`. Do not edit them by hand.

## Rules for saving

- Save only through `saveCase`, `saveSettings`, `putDocText`, `inboxPut`, `inboxDrop`, `regSave` and `deleteCase`. They use `keep()`, which queues writes to one record, holds a failed one, shows the red bar and tries again. They do not throw.
- `getDocText` throws when a text cannot be read and returns `null` when there is none. Never treat the first as the second: an empty editor would be saved over the real text.
- A database record holds at most 256 KiB, counted in bytes; a Dhivehi letter is two. `putDocText` drops old versions first and then splits the text.
- Every message on screen is written with `t(dhivehi, english)`.

## Where a function is put together

Every function is written once. A file never replaces or wraps a function of another file; `tests/one-definition.cjs` checks this. Where several files add to one thing, the function that owns it names the parts in the order they run:

| Function | In | Its parts |
|---|---|---|
| `nextStep` | `flow.js` | `NEXT_BY_TYPE`, `civNext` for civil cases, then `generalNext` |
| `doTask` | `flow.js` | `TASK_BY_TYPE`, then `generalTask` |
| `deadlines` | `core.js` | `lawDeadlines`, then `civDeadlines` |
| `caseOverview` | `flow.js` | `nextCard`, the panels for the kind of case, `overviewPanels` |
| `viewToday` | `flow.js` | `todayPage`, `todayToWrite`, `todayBackup`, `todayNewJudgments` |
| `viewSettings` | `research.js` | `settingsPage`, the civil, notice and script panels, `settingsBackup` |
| `articleBox` | `views.js` | `articleText`, `stepPrecBox`, `stepReadBox` |
| `libSearch` | `core.js` | `libMatch`, `rankChecked` |
| `resCur` | `research.js` | `curList`, `curMarks` |
| `embedSync` | `embed.js` | `detailSync`, `verdictSync` |
| `route` | `views.js` | `drawPage`, `drawBack` |
| `saveCase`, `saveSettings`, `regSave` | `store.js`, `flow.js` | `guarded` around `storeCase`, `storeSettings`, `storeReg` |

A new kind of case with its own steps: write its `…Next(c)` (return `null` for "the general steps") and `…Task(c,d)` (return `false` when the task has no form of its own), and add both to the two lists in `flow.js`.
