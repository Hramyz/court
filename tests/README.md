# Qaziyya checks

Browser checks for the app in `app/`. They drive the real page in headless Chromium through Playwright.

## Running them

Serve the app folder on port 8765:

```bash
cd app && python3 -m http.server 8765 --bind 127.0.0.1
```

Then, from another terminal, run any check:

```bash
node tests/pages.cjs
```

Each check prints its results and a list of browser errors at the end; `[]` means none. `app/caselaw.json` is the magistrate's checked criminal precedent list, the same file as in the published artifact. When more precedents are checked in the app, download the lists (Settings, Backup) and commit them here.

| Check | What it covers |
|---|---|
| `pages.cjs` | Every page and every case tab opens with the samples loaded; the authority panel loads statute sections |
| `numbers.cjs` | Case numbers (2026-F10C-CRI-1 style) and the merge of the checked and generated precedent lists. |
| `land-owner.cjs` | A civil land case reminds the magistrate to check the registered owner; other cases do not |
| `form-email.cjs` | All 129 forms carry the court's email and none the old one |
| `forms-fill.cjs`, `forms-fill-civil.cjs` | Every form fills from case data without errors |
| `civil-flow.cjs` | A civil case from service to judgment, the enforcement case, tharika steps, hearing buttons, Settings targets, and the Today screen |
| `backup-checks.cjs` | Backup, wipe, restore (cases and document texts), and the checked-by-magistrate marks in the library |
| `checked-rank.cjs` | A judgment you mark as checked ranks first in search |
| `hearing-mode.cjs` | Hearing mode fills the screen, keeps the outcome as it is typed and on Esc, shows the clock, and leaves other windows normal |
| `handwriting.cjs` | Pencil strokes are drawn and saved, a finger does not draw, undo and new page work, notes reopen, show in the hearings list and download as a PDF |
| `ipad-mini.cjs` | Today, a case and hearing mode at iPad mini size, upright and on its side; screenshots go to the temp folder |
| `judgment-check.cjs` | The judgment checklist (outcomes, orders, costs, appeal period), the order-of-proceedings drawer, and the page preview in the hearings list |
| `notice-wording.cjs` | The notice wording panel in Settings: an edited notice is saved, used when printing, kept after reload, and the standard wording can be restored |
| `civil-walk.cjs` | Fixes found by walking civil cases through the screens: a finished task leaves the Next step card at once, holding the preliminary hearing moves the case to the track, tharika has no defence clocks, a default request or admission stops the defence clock, the application buttons open without errors, and the summons gives the response time on first service |
| `ipad-pen.cjs` | iPad mini size with real pen and finger input from the browser: the pen draws, a finger scrolls, nothing overflows sideways, buttons are finger-sized, the steps drawer opens, and the layout holds when turned |
| `hearing-scripts.cjs` | The words to say in hearing mode: every hearing kind, the status conference included, shows words under each step with the case details filled in, the draft pill shows until the script is reviewed, the toggle hides the words, and in Settings a script can be edited, saved, restored and marked reviewed |
| `juvenile-jurisdiction.cjs` | The jurisdiction box flags a criminal trial whose accused was under 18 (at arrest, or else at filing) for the Juvenile Court under s.21 of Act 18/2019; an adult accused and a child on remand are not flagged |
| `case-stages.cjs` | The case page by stage: the stage bar opens each stage with its own hearings and procedure, every section of the case is listed at the side, closing the hearings opens Ready for judgment, and filling the judgment's case file copies the record into empty boxes only (criminal and civil) |
| `nav-groups.cjs` | The sidebar keeps Today, Cases, Calendar, Library and Settings and folds the rest under More (open on one of its pages, red count of overdue items); the case register is grouped by what each case needs next (hearing today, judgment due, overdue, waiting, closed), with a plain list on request |
| `judgment-handoff.cjs` | The handoff, second part: the date of the offence decides the age (juvenile check and the judgment), custody time is worked out from the record, a verdict changed in the judgment flows back to the case while one set on Ready is kept, orders get Ready for the order and fill the order form's own fields, family cases show reconciliation and children, and Today lists the judgments and orders to write |
| `one-definition.cjs` | The code itself: every function is written once, and no file replaces or wraps a function of another |
| `judgment-pages.cjs` | The judgment pages against a stand-in account and AI: a draft (or the whole list) that could not be read is told, never taken as none or written over; a check does not get stuck when the draft is written again meanwhile; section 1006 keeps its number; and in the inheritance calculator a relative with nobody entered takes nothing. |
| `law-texts.cjs` | The Criminal Procedure Act, Civil Procedure Act, Family Act and Courts Act texts match the mvlaw consolidations (the Courts Act with Law 27/2026), and every procedure checklist reference opens a section |
| `contempt-2026.cjs` | Contempt follows Courts Act ch. 8 (Law 27/2026): where it happened, fine and jail limits, jail only for s.86(ށ) acts at a separate hearing, no s.76 or house detention, the checklist and the Dhivehi labels |
| `schedule5-2026.cjs` | The criminal page's jurisdiction warnings follow the new Schedule 5 (death-penalty drug trafficking, MVR 1 million for theft, rape as 2(ޅ)), with a note for cases filed before 21 Dec 2026 |
| `saeedlex-sync.cjs` | The library carries the latest Saeed Lex snapshot (date and counts from the index), new judgments open with their text, and civil cases search the generated civil list behind the checked one |
| `leading-cases.cjs` | Procedure steps list the judgments that cite their sections (with the headnote as the rule), each kind of case has its leading cases (Procedures page and case page), precedents can be marked checked without the list closing, and "New judgments" lists the last import (magistrate court appeals first) with read marks and a line on Today, in both languages |
| `overruled-warnings.cjs` | Later treatment is read the same way in Qaziyya and both judgment pages (overruled or set aside, partly varied, unclear, appeal pending); an overruled precedent in use is warned on its card and in the checks, is not offered by matching, and a set-aside case cited in the text is listed before finalising; both languages |
| `precedents-tab.cjs` | The Precedents tab: Supreme Court and High Court judgments by subject with search, court, explained-only and checked filters; a card opens to the rule, what it means and the change to earlier practice in English and Dhivehi; Write the explanation (Claude stubbed) saves the note in Settings; at iPad mini width the subject list becomes a select |
| `lookout.cjs` | What to look out for: the guide drawn from the precedents. Every point has both languages and explained, not-overruled judgments; the Precedents page switches to it with stage and search filters and a chip opens the judgment; the hearing screen, the hearings section and the Ready pages show the sections for that kind of case |
| `scripts-tab.cjs` | The Scripts page: every kind of case has a script with replies, references open articles, own wording is kept, search and situations work, print, both languages |
| `recusal.cjs` | Stepping aside: the JSC regulation 2026/R-35 and the current Judges Act are in the library, the script cites them, and the Recusals section shows who counts, what to do and the written permission |
| `by-law.cjs` | Precedents by law: the index points at real articles, judgments and headnotes, the notes have both languages and judgments on that article that are not overruled; pick a law and an article to see the text, the note and the judgments; the same shows in the law reader and under procedure steps; both languages, iPad mini and phone |
| `case-walk.cjs` | Every kind of case from New case onwards, in both languages: each hearing kind opens, each of its record buttons is pressed and the hearing saved as held, and each stage opens with every section; no errors and no broken text |
| `audit-fixes.cjs` | Faults found in the full check of December 2026: search finds a word in either spelling (ޚަރަދު / ހަރަދު), a new judgment starts in the format chosen in Settings and a started one keeps its own, every field has a name, an empty Add says what is missing, and countdowns never read "3h 60m" |
| `code-review.cjs` | Faults found by reading the code: a judgment part busy with one case is never shown or sent as another case's, heirs stay with their case and a new inheritance case starts empty, months end on the last day, custody changes are logged, a save with no answer is told, unreadable pen notes are not taken as empty, hidden characters do not break a Word file, and a file that does not arrive gives a message and a second try. |
| `save-failures.cjs` | Saving, loading, backup and restore when something goes wrong, against a stand-in for the artifact's database with its 256 KiB record limit: a refused write is held, shown in a bar and stored later; a text that cannot be read never opens as an empty page; long Dhivehi texts are stored; a backup carries the judgments being drafted, the register and the inbox texts and names what it could not read |
| `added-judgments.cjs` | Judgments added from the user's copies (`tools/add_judgment_texts.py`): text, outcome and principles are in, the reader says they are computer-read and unchecked, withheld names and ID numbers are hidden, and nothing is wrongly called "appeal pending"; the ten that only lacked their text keep Saeed Lex's details and hide anything that identifies a child; both languages |
| `practice-case.cjs` | The Practice case tick on New case (S- number, no court number used, removed with the sample cases while real cases stay), and the accused's address and acceptance date reaching the judgment's case file without overwriting what is there. |
| `divorce-types.cjs` | The husband's application to divorce (ވަރިކުރުމަށް އެދި, s.23) and the wife's to be divorced (ވަރިވުމަށް އެދި, s.24) are two case types with their own checklist, script and party names; older divorce cases open as the right one; khul' is found under both. |
| `split-types.cjs` | Cases saved as an older, wider kind (divorce, proof of divorce, domestic violence, custody, civil order, other order) open as the kind the law gives them, nothing lost, and do not change again; a new case keeps the kind picked |
| `syllabus.cjs` | The Attachment syllabus page: ten parts, each word on its own line in both languages, opening its own handbook heading; words that sound alike never share a case type, checklist or script; Start a case makes that type; no sideways scroll on a phone |
| `approval.cjs` | The approval of every draft: nothing is called a draft, every kind of case is held until its ordinary steps are done or excused, stages already passed do not hold a case back, an approval can be taken back and given again, and an urgent protection order still opens its form |
| `intake-files.cjs` | Reading a case from a file: long scans are read in small batches with no page left out, refused pictures are tried in smaller groups, photos become JPEGs, pages that cannot be read are named |
