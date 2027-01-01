# Magistrate's handbook (Dhivehi)

Study book built from the Qaziyya data in `app/`. Not part of the artifact.
`src/ch/*.txt` holds the chapters; lines starting with `@` pull tables, checklists,
notes and hearing scripts from `app/` and the JSON files beside `build.py`.
To rebuild: copy `src/` to a scratch folder with `app/fonts/Faruma.ttf`, then run
`python3 build.py` twice (the second run fills in the contents page numbers).

Second edition, 23 December 2026: every citation re-checked against the law texts in `app/`.
After building, run `python3 chk.py`: it fails if the PDF converter dropped table rows.
23 December 2026, later: added checked points from judgments on remand, plea agreements,
drugs, penalty clauses, custody and witness protection.
24 December 2026: detention order table, arrest orders, chain of custody, agreed damages, disputed ownership in inheritance.

24 December 2026 (later): detention under s.60(ށ) corrected to a discretion, not a duty (2020/SC-A/61), in the table, note, quiz and remand script. Added points from 2012/SC-A/23, 2017/SC-A/10, 2019/SC-A/85 and 2020/HC-S-A/01.

Third edition, 24 December 2026: dotted Thaana letters throughout (`dots.py`, word list `dotfix.json`; the chapter files stay undotted and the build adds the dots). Added 2012/HC-A/91, 514/Cr-C/2019, 1429/Cr-C/2017, 931/Cv-C/2020 and 2018/HC-A/359, the magistrate's answers (s.60(ށ) case by case, defamation claims under MVR 10 million, under-18 cases to the Juvenile Court), and a study plan to 15 March 2027.

24 December 2026 (later): drugs checklist, added 2016/HC-A/451 (bag found on the road; broken chain of custody).

24 December 2026 (later): custody, added the assessment point from 2020/HC-S-A/01 (minority opinion, marked as such).

24 December 2026 (later): corrected the note on confessions denied in court (it may count as supporting evidence when other strong evidence backs it, 2020/SC-A/42). Added withdrawing a confession, tests for ss.45, 52 and 55, expert, forensic and electronic evidence checks, joinder and third parties (Civil Procedure Act ss.52, 53, 81, 82), negligence points, enforcement against State bodies, and three quiz questions.

24 December 2026 (third update): added tests for ss.46 and 31/54, island examples for each defence, third-party claims (Civil Procedure Act ss.154-162), working out compensation, evidence by video, and a note that s.389 does not protect State property from seizure.

24 December 2026 (fourth update, 4th edition): the short bench version is now part of the handbook, as the quick pages at the front. `bench.py` makes `ch/quick.txt` from the other chapters: after editing a chapter, run `bench.py`, then `build.py` twice.

24 December 2026 (fifth update, 5th edition): three repealed rules corrected: the 600 sq ft minimum for dividing a plot (removed by Law 25/2015), the State's 48-hour period to appeal an order (removed by Law 34/2024; now 10 working days, s.198-3) and the 4,000 rufiyaa violation class (removed by Law 6/2015). Added: habeas corpus with a sample release order, judicial review, claims under Constitution ss.58 and 65, boundary disputes, site visits, an heir who dies before the estate is divided, the financial examination and garnishee steps, urgent protection orders, registry checks, a list of official forms and five quiz questions.

25 December 2026: two wording slips corrected (chapters 3 and 6).

25 December 2026 (second update): the sentencing table (Penal Code s.1002) checked cell by cell against the gazette. Class 4 at −1 is 1y 12d, as printed in the 2014 gazette (vol. 43, no. 52, p. 165) and again in Law 6/2015, article 63, which replaced the whole table; do not "correct" it to 1y 2m 12d. (The 2014 print also differs at +5 for class 5 and misdemeanour 1; Law 6/2015 changed those two.) Added: seizing and selling property step by step (Civil Procedure Act ss.372-386), the two JSC travel circulars of 2024, and that Law 27/2026 transfers pending cases only for the abolished Hulhumalé court (s.88). The cover now shows the full date.

25 December 2026 (third update, 221 pages): added child protection orders under the Child Rights Protection Act (19/2019). Article 133 defines "court" as the Family Court or a magistrate court with jurisdiction. Chapter 7 has the assessment, protection and supervision orders, the steps, and fostering; chapters 2 and 10 have a pointer and the 5-day and 7-day limits.
- 25 December 2026: child protection hearing script added to chapter 12 (generated from Qaziyya's script `childprot`), with a pointer in chapter 7.
- 25 December 2026 (240 pages): compared item by item with Qaziyya. Added the criminal, detention/order and child protection checklists, a section on applications to enforce a criminal sentence, and two tables of stage-by-stage time limits in chapter 10. Interim civil orders and enforcement rulings: 7 days to appeal (Civil Procedure Act s.283(ބ)). Contempt: s.88 of the Courts Act names no period, so 10 days is counted as the safest.
- 25 December 2026 (249 pages): domestic violence protection orders brought level with the new Qaziyya case type. Chapter 4 has the rules from six High Court judgments, the steps of an ordinary order, and the appeal periods counted (7 days for an urgent order, 30 for others; Act 3/2012 names none, so confirm the court's practice). Chapter 7 has the checklist, chapter 10 the limits, chapter 12 the hearing script.
- 25 December 2026 (251 pages): added the High Court judgment 2026/HC-B12/34 on detention during an investigation. Chapter 4 has the third question (would conditions be enough?), with paragraph numbers, and the table and box on s.60 now say conditions are possible even where a ground exists. The open point with 2020/HC-A/202 (trafficking and s.63) is stated. The remand script, the remand checklist and the quick pages follow.
- 25 December 2026, sixth edition (309 pages): the book and Qaziyya now hold the same content. Added to the book: all 366 explained judgments by subject (chapter 11, `@precnotes`), the civil, family, child protection, domestic violence and sentence-enforcement hearing steps (`@runsheet`), and the list of official forms (chapter 3, `@forms`). Added to Qaziyya: the whole book as the Handbook page (`app/handbook.json`).
- 25 December 2026 (320 pages): 14 made-up practice cases added to chapter 14 (`ch/cases.txt`, printed by `@cases`; every line is English | Dhivehi, and each step names the law articles behind its answer). `ch/quiz-en.txt` holds the English of `ch/quiz.txt`, line by line. `tools/build_handbook.py` also writes `app/practice.json` from these files for Qaziyya's Practice page; `tests/practice.cjs` checks that every article, checklist and script named exists.
- 25 December 2026 (329 pages): the time limits and appeal period of each hearing (chapter 10, `ch/sheet.txt`, printed by `@sheets`) and the questions to ask at Dhuvaafaru (chapter 14, `ch/ask.txt`, printed by `@asks`). `tools/build_handbook.py` also writes `app/sheet.json` from them for Qaziyya's Hearing sheet and Still to check pages; `tests/sheet.cjs` checks that every article named opens and that every sheet fits one page.
- 27 December 2026 (342 pages): two civil case types added to both the book and Qaziyya: the sale of land or a building and a gift (hiba). Chapter 5 has the conditions, steps and leading judgments, chapter 12 the words to say, chapter 10 the time limits and chapter 14 the questions to ask. The announcement of 7 working days and the check for debts are the Civil Court's own regulation (2022/R-105) and are marked as guidance. 2019/HC-A/580 is marked as set aside ([2026] SC 37). The words and the two checklists are drafts for the magistrate to approve.
- 27 December 2026, seventh edition: the ten parts of the attachment syllabus are all covered, in both the book and Qaziyya. Chapter 14 has a map from each part to its place in the book and in Qaziyya. Added: the full recusal list, conduct and complaints (chapter 1); file order, summary and verbatim record, who does what in the court and tick-off lists (chapter 3, `ch/office.txt`, printed by `@office`, also `app/office.json` for the Court office page); the four main points on detention, the three questions for other orders, the stages of a criminal trial and evidence protection orders (chapter 4); uncontested matters, wills, land swaps and dividing a plot (chapter 5); ruju, proof of and doubt about a divorce, guardianship, the child's choice and temporary family orders (chapter 7); drafting steps, the 30-day limit in all three kinds of case and filled samples with made-up names (chapter 9); eleven questions (chapter 14).
- 1 January 2027: note taking was removed from Qaziyya; chapter 14 now points to its Still to check page for the questions to ask.

Build order: `node gen_data.cjs`, `node meta.cjs`, `node precnotes.cjs`, `node appdata.cjs`, `python3 bench.py`, `python3 build.py` twice, `python3 chk.py`;
copy `scripts.json`, `meta.json`, `appdata.json` and `ch/quick.txt` back here. Then run `python3 tools/build_handbook.py` for Qaziyya's page.
`tests/handbook.cjs` fails if either one has something the other lacks.
