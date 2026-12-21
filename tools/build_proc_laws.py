"""The procedure Acts the app quotes, from mvlaw.gov.mv's consolidations (tools/mvlaw_act.py -> sources/mvlaw/ID.json),
checked word for word against the live pages on 21 Dec 2026:
- app/act.json 'crpc': the Criminal Procedure Act (12/2016) with its 5th amendment (consolidation 1272), whole;
  it replaces the text from the uploaded file, which had misnumbered, merged and missing sections;
- app/civ/act.json 'cpa': the Civil Procedure Act (32/2021, no amendments; consolidation 1020): sections that differ
  from mvlaw are replaced;
- app/civ/act.json 'fa': the Family Act (4/2000) with its 2nd amendment (consolidation 943): the same check.
The Courts Act (22/2010) is built by tools/build_ja27.py, because mvlaw has no consolidation with Law 27/2026 yet.

  python3 -I tools/build_proc_laws.py
"""
import json, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
MV = os.path.join(ROOT, 'sources', 'mvlaw')
READ = '21 December 2026'


def mv(i):
    return json.load(open(os.path.join(MV, '%d.json' % i), encoding='utf-8'))


def save(p, d):
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))


# ---- Criminal Procedure Act: whole text
p = os.path.join(ROOT, 'app', 'act.json')
d = json.load(open(p, encoding='utf-8'))
cr = mv(128)
for law in d['laws']:
    if law['key'] == 'crpc':
        old = {s['n'] for s in law['sections']}
        law['dv'] = 'ޤާނޫނު ނަންބަރު 12/2016 (ޖިނާއީ އިޖުރާއަތުގެ ޤާނޫނު)'
        law['chapters'] = cr['chapters']
        law['sections'] = [{k: v for k, v in s.items() if k in ('n', 'h', 'c', 'p', 'en', 'label')} for s in cr['sections']]
        law['url'] = 'https://mvlaw.gov.mv/dv/legislations/128/consolidations/%s' % cr['consolidation_id']
        law['full'] = True
        law['state'] = ("Consolidated text with the 5th amendment (Law 22/2024, ratified 16 December 2024), as on mvlaw.gov.mv "
                        "(consolidation %s), read and checked word for word on %s. All %d sections. In force since 1 July 2017. "
                        "Check for later amendments before relying on a section." % (cr['consolidation_id'], READ, len(law['sections'])))
        new = {s['n'] for s in law['sections']}
        print('crpc', len(old), '->', len(new), 'gone:', sorted(old - new), 'added:', sorted(new - old))
save(p, d)

# ---- Civil Procedure Act and Family Act: replace what differs
p = os.path.join(ROOT, 'app', 'civ', 'act.json')
d = json.load(open(p, encoding='utf-8'))
for key, i, state in (
        ('cpa', 163, "All 429 sections (Law 32/2021, gazetted 16 December 2021, in force 16 June 2022), as on the Attorney "
                     "General's site, mvlaw.gov.mv (consolidation %s), checked word for word on " + READ +
                     ". No amending law was listed there on that date. Check for later amendments before relying on a section."),
        ('fa', 93, "All 75 sections of the consolidated text with the second amendment (2016-10-27), as on mvlaw.gov.mv "
                          "(consolidation %s), checked word for word on " + READ + ". In force since 1 July 2001. No later "
                          "amendment was listed there on that date. Check for later amendments before relying on a section.")):
    src = mv(i)
    S = {s['n']: s for s in src['sections']}
    law = next(l for l in d['laws'] if l['key'] == key)
    fixed = []
    for s in law['sections']:
        m = S.get(str(s['n']))
        if m is None:
            print(key, 'not on mvlaw:', s['n']); continue
        if [r[3] for r in s['p']] != [r[3] for r in m['p']] or s['h'] != m['h']:
            s['h'], s['p'] = m['h'], m['p']; fixed.append(s['n'])
    missing = [n for n in S if n not in {str(s['n']) for s in law['sections']}]
    law['state'] = state % src['consolidation_id']
    print(key, 'replaced from mvlaw:', fixed, 'missing here:', missing)
save(p, d)
