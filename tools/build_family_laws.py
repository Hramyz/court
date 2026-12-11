#!/usr/bin/env python3
"""Add the family and children's laws to app/civ/act.json, section by section,
from the library snapshot in app/lib-data (consolidated texts on mvlaw.gov.mv):

  fa    Family Act (Law No. 4/2000)
  crpa  Child Rights Protection Act (Law No. 19/2019)
  jja   Juvenile Justice Act (Law No. 18/2019)
  csa   Special Measures Against Child Sex Offenders Act (Law No. 12/2009)

Usage: python3 -I tools/build_family_laws.py

The texts are copied as published; the page converts them to the undotted
spelling when it shows them. Run again after the library is refreshed.
"""
import glob, json, os, re

LAWS = [
    # library key, act key, English name, whether its divisions are all numbered chapters
    ('4-2000', 'fa', 'Family Act (Law No. 4/2000)', True),
    ('19-2019', 'crpa', 'Child Rights Protection Act (Law No. 19/2019)', False),
    ('18-2019', 'jja', 'Juvenile Justice Act (Law No. 18/2019)', False),
    ('12-2009', 'csa', 'Special Measures Against Child Sex Offenders Act (Law No. 12/2009)', False),
]
# how later laws bear on a law, added to its note
NOTES = {
    'csa': ' Not repealed. Where it conflicts with the Sexual Offences Act (17/2014), that Act '
           'prevails (s.3(ރ) of that Act). It prevails over the Penal Code (9/2014), but the Penal '
           "Code's chapters 40, 50 and 60 on defences still apply (Penal Code s.18(ރ)).",
}
ORD = ['އެއްވަނަ', 'ދެވަނަ', 'ތިންވަނަ', 'ހަތަރުވަނަ', 'ފަސްވަނަ', 'ހަވަނަ', 'ހަތްވަނަ',
       'އަށްވަނަ', 'ނުވަވަނަ', 'ދިހަވަނަ', 'އެގާރަވަނަ', 'ބާރަވަނަ']
VERSION = {0: 'original text', 1: 'first amendment', 2: 'second amendment', 3: 'third amendment'}

app = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app')
lib = {}
for f in sorted(glob.glob(os.path.join(app, 'lib-data', 'l-*.json'))):
    with open(f, encoding='utf-8') as fh:
        lib.update(json.load(fh))


def build(lkey, key, en, numbered):
    law = lib.get(lkey)
    if not law:
        raise SystemExit(en + ' not found in app/lib-data')
    chapters, sections, cur = [], [], None
    for level, num, head, text, *_ in law['s']:
        if level == 0:
            # the snapshot does not say which divisions are parts and which are chapters,
            # so they are numbered only where every division is a chapter
            o = ORD[len(chapters)] + ' ބާބު' if numbered and len(chapters) < len(ORD) else ''
            chapters.append({'n': len(chapters) + 1, 'o': o, 't': head})
        elif level == 1:
            cur = {'n': int(num) if num.isdigit() else num, 'h': head, 'c': max(len(chapters), 1), 'p': []}
            if text:
                cur['p'].append(['', '', 0, text])
            sections.append(cur)
        elif cur is not None:
            mark = num.strip('()')
            body = text or head
            if level == 4 or not mark:
                cur['p'].append(['', '', max(level - 2, 0), body])  # an unnumbered item in a list
            elif re.fullmatch(r'\d+', mark):
                cur['p'].append(['', mark, 1 if level == 3 else 0, body])  # one level in under a letter
            else:
                cur['p'].append([mark, '', 0, body])
    latest = law['versions'][0]
    return {
        'key': key,
        'en': en,
        'dv': 'ޤާނޫނު ނަންބަރު ' + law['key'] + ' (' + law['t'] + ')',
        'full': True,
        'state': 'All %d sections of the %s (%s), as on mvlaw.gov.mv in the library snapshot '
                 'of %s. In force since %s. Check for later amendments before relying on a section.' % (
                     len(sections), 'original text, not amended since' if latest[1] == 0 else
                     'consolidated text with the ' + VERSION.get(latest[1], 'latest amendment'),
                     latest[3], law['at'], law['imp']) + NOTES.get(key, ''),
        'url': law['url'],
        'chapters': chapters,
        'sections': sections,
    }


path = os.path.join(app, 'civ', 'act.json')
with open(path, encoding='utf-8') as fh:
    acts = json.load(fh)
keys = {k for _, k, _, _ in LAWS}
acts['laws'] = [l for l in acts['laws'] if l['key'] not in keys]
for spec in LAWS:
    e = build(*spec)
    acts['laws'].append(e)
    print('%s: %d divisions, %d sections' % (e['en'], len(e['chapters']), len(e['sections'])))
with open(path, 'w', encoding='utf-8') as fh:
    json.dump(acts, fh, ensure_ascii=False, separators=(',', ':'))
