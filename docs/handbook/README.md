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
