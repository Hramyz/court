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
