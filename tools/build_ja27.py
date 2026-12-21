"""Add Law 27/2026 (5th amendment to the Courts Act 22/2010; Gazette vol. 55 no. 198, 21 Dec 2026; in force that day)
to the library, from the text of the gazette file the magistrate uploaded (sources/typed/2026-L-27.docx, read into
sources/typed/2026-L-27.txt):
- app/civ/act.json: the amending Act itself, section by section, in place of the bill (key 'jab' removed);
- app/act.json: the Courts Act's Schedules 4 and 5 replaced with the new text (ss.84, 85). The Act's other
  amendments are not merged into its sections; the state line says so and points to Law 27/2026."""
import json, os, re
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
         "The new Schedules 4 and 5 are also in the Courts Act's entry; its other sections there are still the text before this Act.")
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
for s in d['laws'][i]['sections']:
    if s['n'] == 'sch5-1': s['p'] = [['', '', 0, s5[k1][3]]] + s5[k1 + 1:k2]; s['partial'] = False
    if s['n'] == 'sch5-2': s['p'] = [['', '', 0, s5[k2][3]]] + s5[k2 + 1:k3]; s['partial'] = False
    if s['n'] == 'sch5-3': s['p'] = [['', '', 0, s5[k3][3]]] + s5[k3 + 1:]; s['partial'] = False
d['laws'][i]['state'] = re.sub(r' Schedule 5 (is|can be).*$', '', d['laws'][i]['state']) + \
    " Schedule 5 is the new one made by Law 27/2026 (in force 21 Dec 2026). The Chief Justice can change it by decision, on the advice of the JSC and the Judicial Council (s.66(ށ) as amended); confirm that it is current for the court."
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

p = os.path.join(ROOT, 'app', 'act.json')
d = json.load(open(p, encoding='utf-8'))
for law_ in d['laws']:
    if law_['key'] == 'ja':
        for s in law_['sections']:
            if s['n'] == 'sch4': s['p'] = sched(84)
            if s['n'] == 'sch5': s['p'] = s5
        law_['state'] = re.sub(r' Schedules 4 and 5 .*$', '', law_['state']) + \
            " Schedules 4 and 5 are the new ones made by Law 27/2026 (in force 21 Dec 2026). Its other amendments (court tiers, magistrates, chief magistrates, registrars, the Department of Judicial Administration) are not merged here: read Law 27/2026 in the library."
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


def lsched(n):
    out = []
    for x in sched(n)[1:]:
        out.append([1, x[1], '', x[3], '', ''] if x[1] else ([2, '(' + x[0] + ')', '', x[3], '', ''] if x[0] else [1, '', '', x[3], '', '']))
    return out


for n, title in ((84, 'ޖަދުވަލު 4'), (85, 'ޖަދުވަލު 5')):
    i = next(j for j, x in enumerate(J) if x[0] == 0 and x[1] == title)
    k = next((j for j in range(i + 1, len(J)) if J[j][0] == 0), len(J))
    J[i + 1:k] = [[1, '', '', 'ނޯޓު: މި ޖަދުވަލަކީ ޤާނޫނު ނަންބަރު 27/2026 (5 ވަނަ އިޞްލާޙު) އިން އަލުން ލިޔުނު ޖަދުވަލު (21 ޑިސެމްބަރު 2026 އިން ފެށިގެން).', '', '']] + lsched(n)
d['22-2010']['cons'] = 'ހަތަރުވަނަ އިޞްލާޙާއެކު؛ ޖަދުވަލު 4 އާއި 5، ފަސްވަނަ އިޞްލާޙާއެކު (27/2026). ފަސްވަނަ އިޞްލާޙުގެ އެހެން ބަދަލުތައް: ޤާނޫނު 27/2026'
json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('library ok', row)
