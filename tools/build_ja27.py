"""Law 27/2026 (5th amendment to the Courts Act 22/2010; Gazette vol. 55 no. 198, 21 Dec 2026; in force that day),
from the text of the gazette file the magistrate uploaded (sources/typed/2026-L-27.docx, read into
sources/typed/2026-L-27.txt by tools/gazette_docx_text.py):
- app/civ/act.json: the amending Act itself, section by section (key 'ja27'); the Courts Act extracts the civil
  page uses (ss.36, 52, 66 and Schedule 5) taken from the consolidated text below;
- app/act.json and the library (lib-data l-09 '22-2010'): the Courts Act as amended, made by
  tools/consolidate_ja27.py from mvlaw's 4th-amendment consolidation (sources/mvlaw/119.json) and ss.1-85 of Law 27/2026;
- the library: a row for Law 27/2026 itself (shard 20).
"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from consolidate_ja27 import build  # noqa: E402
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'sources', 'typed', '2026-L-27.txt')
lines = [l.rstrip() for l in open(SRC, encoding='utf-8') if l.strip() and not re.match(r'^Page \d+$', l.strip())]

head, secs, cur = [], [], 0
for l in lines:
    m = re.match(r'^(\d+)\. (.*)$', l)
    if m and int(m.group(1)) == cur + 1 and re.match(r'(ބުނެވިދިޔަ|މި ޤާނޫނ|\(ހ\) މި ޤާނޫނ)', m.group(2)):
        cur += 1
        secs.append([cur, [m.group(2)]])
    elif secs:
        secs[-1][1].append(l)
    else:
        head.append(l)
assert cur == 94, cur


def para(l):
    m = re.match(r'^\(([^\s()]{1,3})\)\s*(.*)$', l)
    if m:
        return [m.group(1), '', 0, m.group(2)]
    m = re.match(r'^(\d+)\.\s+(.*)$', l)
    if m:
        return ['', m.group(1), 1, m.group(2)]
    return ['', '', 0, l]


def first_split(txt):
    """an amending section's first line may carry an item, e.g. '(ހ) މި ޤާނޫނަށް ...'"""
    return [para(txt)]


sections = [{'n': '0', 'h': 'ގެޒެޓު', 'p': [['', '', 0, x] for x in head if 'legalaffairs@' not in x]}]
for n, L in secs:
    if n <= 85:
        sections.append({'n': str(n), 'h': L[0], 'p': [para(x) for x in L[1:]], 'en': 'Section %d' % n})
    else:
        sections.append({'n': str(n), 'h': '', 'p': first_split(L[0]) + [para(x) for x in L[1:]], 'en': 'Section %d' % n})

STATE = ("In force from 21 December 2026, the day it was published in the Government Gazette (vol. 55, no. 198; s.94). "
         "Passed at the 30th sitting of the Majlis's third session of 2026 on 15 December 2026. All 94 sections, from the "
         "gazette file you uploaded on 21 December 2026. Sections 1 to 85 amend the Courts Act; 86 to 94 are the Act's own "
         "provisions (Hulhumale' Magistrate Court abolished, s.88; appointments within 3 months, ss.89 to 91; commencement, s.94). "
         "Its changes are merged into the Courts Act's entry.")
law = {'key': 'ja27', 'en': 'Law No. 27/2026: Fifth amendment to the Courts Act (22/2010)',
       'dv': 'ޤާނޫނު ނަންބަރު 27/2026 (ޤާނޫނު ނަންބަރު 22/2010 (ދިވެހިރާއްޖޭގެ ކޯޓުތަކުގެ ޤާނޫނު) އަށް 5 ވަނަ އިޞްލާޙު ގެނައުމުގެ ޤާނޫނު)',
       'full': True, 'state': STATE, 'chapters': [], 'sections': sections}


def sched(n):
    """the new schedule's own lines, without the amending line and the schedule number"""
    L = dict(secs)[n][1:]
    if L and re.match(r'^ޖަދުވަލު \d$', L[0]):
        L = L[1:]
    return [['', '', 0, L[0]]] + [para(x) for x in L[1:]]


p = os.path.join(ROOT, 'app', 'civ', 'act.json')
d = json.load(open(p, encoding='utf-8'))
d['laws'] = [x for x in d['laws'] if x.get('key') not in ('jab', 'ja27')]
i = [x['key'] for x in d['laws']].index('ja')
d['laws'].insert(i + 1, law)
s5 = sched(85)
k1, k2, k3 = [next(j for j, x in enumerate(s5) if x[1] == str(k)) for k in (1, 2, 3)]
JA, BASE = build()
JS = {x['n']: x for x in JA.secs}
for j, s in enumerate(d['laws'][i]['sections']):
    if str(s['n']) in JS and not str(s['n']).startswith('sch'):
        new = {k: v for k, v in JS[str(s['n'])].items() if k in ('h', 'p', 'note')}
        d['laws'][i]['sections'][j] = dict({k: v for k, v in s.items() if k not in ('h', 'p', 'note')}, **new)
    if s['n'] == 'sch5-1': s['p'] = [['', '', 0, s5[k1][3]]] + s5[k1 + 1:k2]; s['partial'] = False
    if s['n'] == 'sch5-2': s['p'] = [['', '', 0, s5[k2][3]]] + s5[k2 + 1:k3]; s['partial'] = False
    if s['n'] == 'sch5-3': s['p'] = [['', '', 0, s5[k3][3]]] + s5[k3 + 1:]; s['partial'] = False
d['laws'][i]['state'] = re.sub(r' Schedule 5 (is|can be).*$', '', d['laws'][i]['state']).replace(
    "read from the consolidated text on mvlaw.gov.mv on 14 November 2026 and compared with it word for word.",
    "as amended by Law 27/2026, from Qaziyya's consolidation (see the full Courts Act in the law panel).") + \
    " Schedule 5 is the new one made by Law 27/2026 (in force 21 Dec 2026). The Chief Justice can change it by decision, on the advice of the JSC and the Judicial Council (s.66(ށ) as amended); confirm that it is current for the court."
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

p = os.path.join(ROOT, 'app', 'act.json')
d = json.load(open(p, encoding='utf-8'))
for law_ in d['laws']:
    if law_['key'] == 'ja':
        law_['dv'] = 'ޤާނޫނު ނަންބަރު 22/2010 (ދިވެހިރާއްޖޭގެ ކޯޓުތަކުގެ ޤާނޫނު)'
        law_['chapters'] = JA.chapters
        law_['sections'] = [{k: v for k, v in x.items() if k in ('n', 'h', 'c', 'p', 'en', 'label', 'note')} for x in JA.secs]
        law_['state'] = ("As amended by Law 27/2026 (5th amendment, in force 21 Dec 2026). Qaziyya's own consolidation: the "
            "4th-amendment text on mvlaw.gov.mv (consolidation 963, read 21 Dec 2026, checked word for word) with sections 1 to 85 "
            "of Law 27/2026 applied from the gazette file; mvlaw had not published a 5th-amendment consolidation yet. Each "
            "section that Law 27/2026 changed says so under it. Law 27/2026 s.12 prints its new item in s.18 as (ހ); it is "
            "shown here as (1-ށ), after (ށ), where that section puts it. %d provisions." % len(law_['sections']))
    if law_['key'] == 'da':
        law_['state'] = law_['state'].replace("Magistrate courts cannot hear Drug Act cases (Judicature Act, Schedule 5).",
            "From 21 Dec 2026 magistrate courts cannot hear only drug trafficking that carries the death penalty (Courts Act, Schedule 5, 2(ށ), as amended by Law 27/2026).")
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('ok', len(sections))

# ---- the app's own library (Library > Laws): a row for Law 27/2026 in shard 20, and the Courts Act's
# Schedules 4 and 5 (shard 9, mvlaw consolidation with the 4th amendment) replaced with the new text.
# build_gazette.py rewrites shard 20: run this script again after it.
LIB = os.path.join(ROOT, 'app', 'lib-data')


def lrow(x):
    """[label, num, level, text] -> the library's [level, label, head, text, '', '']"""
    lab = '(' + x[0] + ')' if x[0] else (x[1] + '.' if x[1] else '')
    return [2 if x[0] or not x[1] else 3, lab, '', x[3], '', '']


S = [[0, '', 'ގެޒެޓު', '', '', '']] + [[2, '', '', x[3], '', ''] for x in sections[0]['p']]
for s in sections[1:]:
    if s['h']:
        S.append([1, s['n'], s['h'], '', '', ''])
        S += [lrow(x) for x in s['p']]
    else:
        S.append([1, s['n'], '', s['p'][0][3] if not s['p'][0][0] else '', '', ''])
        S += [lrow(x) for x in (s['p'][1:] if not s['p'][0][0] else s['p'])]
KEY = '27-2026'
p = os.path.join(LIB, 'l-20.json')
d = json.load(open(p, encoding='utf-8'))
d[KEY] = {'key': '27/2026', 't': law['dv'].split(' (', 1)[1][:-1], 'imp': '21 ޑިސެމްބަރު 2026', 'cons': 'ދިވެހި ސަރުކާރުގެ ގެޒެޓު (ވޮލިއުމް 55، އަދަދު 198)',
          'url': None, 'ab': None, 'versions': [[0, 0, 'ގެޒެޓު', '2026-12-21']], 'at': '2026-12-21',
          'src': 'gazette', 'typed': True, 'machine': False, 'kind': 'amend', 's': S}
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
row = ['27/2026', d[KEY]['t'], KEY, sum(1 for x in S if x[0] == 1), 20]
for name in ('laws.json', 'index.json'):
    p = os.path.join(LIB, name)
    d = json.load(open(p, encoding='utf-8'))
    L = d if name == 'laws.json' else d['laws']
    L[:] = [r for r in L if r[2] != KEY] + [row]
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

p = os.path.join(LIB, 'l-09.json')
d = json.load(open(p, encoding='utf-8'))
J = d['22-2010']['s']


def lib_rows(act):
    """the consolidated act -> the library's rows"""
    out, ch = [], None
    for x in act.secs:
        if x['c'] != ch and x['c']:
            ch = x['c']; c = next(c for c in act.chapters if c['n'] == ch)
            out.append([0, c['o'], c['t'], '', '', ''])
        if x['n'].startswith('sch'):
            out.append([0, x['label'], x['h'], '', '', ''])
            for r in x['p']:
                if r[0]:
                    out.append([2 + r[2], '(' + r[0] + ')', '', r[3], '', ''])
                else:
                    out.append([1 + r[2] if r[1] else 1, r[1], '', r[3], '', ''])
        else:
            p = x['p']
            first = p[0][3] if p and not p[0][0] and not p[0][1] else ''
            out.append([1, x['n'], x['h'], first, '', ''])
            for r in (p[1:] if first else p):
                lab = '(' + r[0] + ')' if r[0] else ('(' + r[1] + ')' if r[1].isdigit() else (r[1] + '.' if r[1] else ''))
                out.append([2 + r[2], lab, '', r[3], '', ''])
        if x.get('note'):
            out.append([2, '', '', x['note'], '', ''])
    return out


d['22-2010']['s'] = lib_rows(JA)
d['22-2010']['cons'] = 'ފަސްވަނަ އިޞްލާޙާއެކު (ޤާނޫނު 27/2026). ގަޒިއްޔާ އިން ގުޅާލި ޗާޕު: އެމްވީލޯގެ ހަތަރުވަނަ އިޞްލާޙާއެކު ޗާޕާއި ޤާނޫނު 27/2026 ގެ 1 އިން 85 އަށް މާއްދާ'
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('library ok', row)
