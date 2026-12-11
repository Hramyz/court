#!/usr/bin/env python3
"""Add the Family Act (Law No. 4/2000) to app/civ/act.json, section by section,
from the library snapshot in app/lib-data (the consolidated text on mvlaw.gov.mv).

Usage: python3 -I tools/build_family_act.py

The text is copied as published; the page converts it to the undotted spelling
when it shows it. Run again after the library is refreshed.
"""
import glob, json, os, re

app = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app')
law = None
for f in sorted(glob.glob(os.path.join(app, 'lib-data', 'l-*.json'))):
    with open(f, encoding='utf-8') as fh:
        d = json.load(fh)
    if '4-2000' in d:
        law = d['4-2000']
        break
if not law:
    raise SystemExit('Family Act 4/2000 not found in app/lib-data')

ORD = ['އެއްވަނަ', 'ދެވަނަ', 'ތިންވަނަ', 'ހަތަރުވަނަ', 'ފަސްވަނަ', 'ހަވަނަ', 'ހަތްވަނަ',
       'އަށްވަނަ', 'ނުވަވަނަ', 'ދިހަވަނަ', 'އެގާރަވަނަ', 'ބާރަވަނަ']
chapters, sections, cur = [], [], None
for level, num, head, text, *_ in law['s']:
    if level == 0:
        chapters.append({'n': len(chapters) + 1, 'o': ORD[len(chapters)] + ' ބާބު', 't': head})
    elif level == 1:
        cur = {'n': int(num), 'h': head, 'c': max(len(chapters), 1), 'p': []}
        if text:
            cur['p'].append(['', '', 0, text])
        sections.append(cur)
    elif cur is not None:
        mark = num.strip('()')
        if re.fullmatch(r'\d+', mark):
            # a numbered item: under a lettered paragraph it is one level in
            cur['p'].append(['', mark, 1 if level == 3 else 0, text or head])
        else:
            cur['p'].append([mark, '', 0, text or head])

latest = law['versions'][0]
entry = {
    'key': 'fa',
    'en': 'Family Act (Law No. 4/2000)',
    'dv': 'ޤާނޫނު ނަންބަރު 4/2000 (' + law['t'] + ')',
    'full': True,
    'state': 'All %d sections of the consolidated text with the %s amendment (%s), as on '
             'mvlaw.gov.mv in the library snapshot of %s. In force since %s. Check for later '
             'amendments before relying on a section.' % (
                 len(sections), 'second' if latest[1] == 2 else 'latest', latest[3], law['at'], law['imp']),
    'url': law['url'],
    'chapters': chapters,
    'sections': sections,
}
path = os.path.join(app, 'civ', 'act.json')
with open(path, encoding='utf-8') as fh:
    acts = json.load(fh)
acts['laws'] = [l for l in acts['laws'] if l['key'] != 'fa'] + [entry]
with open(path, 'w', encoding='utf-8') as fh:
    json.dump(acts, fh, ensure_ascii=False, separators=(',', ':'))
print('Family Act: %d chapters, %d sections' % (len(chapters), len(sections)))
