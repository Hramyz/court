#!/usr/bin/env python3
"""Add or renew single laws in the library (app/lib-data), with their rows in laws.json and index.json.

  python3 -I tools/add_law_texts.py                 rebuild every text below from sources/
  python3 -I tools/add_law_texts.py --fetch         first read the mvlaw ones again from mvlaw.gov.mv

Three kinds:
- TYPED: sources/typed/<key>.txt, a gazette text typed out by hand ("= n | heading", then one paragraph a line).
  They live in the gazette shard, l-20.json. tools/build_gazette.py rebuilds that shard whole and calls this at the end.
- GAZ: sources/gazette/<key>.txt, read by machine from the gazette PDF. They live in l-21.json.
- MVLAW: a law's current consolidation on mvlaw.gov.mv, kept as a tree in sources/mvlaw/<id>-tree.json, for a law
  whose Saeed Lex copy is behind. Amendment marks and notes are kept."""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.join(HERE, '..', 'app', 'lib-data')
SRC = os.path.join(HERE, '..', 'sources')
sys.path.insert(0, HERE)
import mvlaw_act as M  # noqa: E402

# key: (number shown, title, gazette date, kind)
TYPED = {
    '2026-R-35': ('2026/R-35', 'ފަނޑިޔާރުންނާ ހަވާލުކުރެވޭ މައްސަލަތަކުން ތަނާޒުލުވުމުގައި ޢަމަލުކުރާނެ ގޮތުގެ ގަވާއިދު', '2026-05-11', 'reg'),
}
# key: (number shown, title, in force, kind, gazette item, gazette date): sources/gazette/<key>.txt, made by
# tools/gazette_pypdf.py. Machine-read, so the reader shows its note with the gazette link. They live in l-21.json.
Q = 'ޤާނޫނު ނަންބަރު '
GAZ = {
    '34-2026': ('34/2026', 'ނަމާއި އަބުރު ރައްކާތެރިކުރުމުގެ ޙައްޤުގެ ޤާނޫނު', '2027-01-22', 'law', 7629, '2026-12-23'),
    '33-2026': ('33/2026', Q + '9/2014 (ދިވެހިރާއްޖޭގެ ޤާނޫނުލްޢުޤޫބާތު) އަށް 7 ވަނަ އިޞްލާޙު ގެނައުމުގެ ޤާނޫނު', '2026-12-23', 'amend', 7628, '2026-12-23'),
    '32-2026': ('32/2026', 'މަރުގެ އަދަބު ތަންފީޛުކުރުމާބެހޭ ޤާނޫނު', '2026-12-23', 'law', 7626, '2026-12-23'),
    '31-2026': ('31/2026', 'ޒާތީ މަޢުލޫމާތު ރައްކާތެރިކުރުމުގެ ޤާނޫނު', '2027-06-23', 'law', 7627, '2026-12-23'),
    '30-2026': ('30/2026', 'ޑިޖިޓަލް އައިޑެންޓިޓީގެ ޤާނޫނު', '2027-12-23', 'law', 7625, '2026-12-23'),
    '29-2026': ('29/2026', 'މޯލްޑިވްސް 2.0 ޑިޖިޓަލް ޓްރާންސްފޮމޭޝަންގެ ޤާނޫނު', '2026-12-23', 'law', 7624, '2026-12-23'),
    '26-2026': ('26/2026', Q + '16/2026 (އެއްގަމު ދަތުރުފަތުރުގެ ޤާނޫނު) އަށް 1 ވަނަ އިޞްލާޙު ގެނައުމުގެ ޤާނޫނު', '2026-12-21', 'amend', 7621, '2026-12-21'),
    '24-2026': ('24/2026', 'ރިއަލް އެސްޓޭޓް ވިޔަފާރީގެ ޤާނޫނު', '2026-12-21', 'law', 7619, '2026-12-21'),
    '23-2026': ('23/2026', 'ދިވެހި ވަޠަނީ ޚިދުމަތުގެ ޤާނޫނު', '2026-12-21', 'law', 7618, '2026-12-21'),
    '22-2026': ('22/2026', 'ދިވެހިރާއްޖޭގެ އިމިގްރޭޝަންގެ ޤާނޫނު', '2027-03-21', 'law', 7617, '2026-12-21'),
    '2026-R-34': ('2026/R-34', 'ފަނޑިޔާރުންގެ މާލީ ބަޔާނާބެހޭ ގަވާއިދު', '2026-05-10', 'reg', 7491, '2026-05-10'),
    '2026-R-44': ('2026/R-44', 'ފަނޑިޔާރުންގެ މަސައްކަތުގެ ފެންވަރު ވަޒަންކުރުމުގެ އިޖުރާތުގެ ގަވާއިދު', '2026-05-17', 'reg', 7503, '2026-05-17'),
    '2026-R-32': ('2026/R-32', 'ފަނޑިޔާރަކު އައްޔަނުކޮށްފައިވާ ކޯޓު ފިޔަވައި އެހެން ކޯޓެއްގެ މައްސަލަތައް ބެލުމަށް ވަގުތީގޮތުން ހަވާލުކުރުމުގައި ޢަމަލުކުރާނެ ގޮތުގެ ގަވާއިދު', '2026-05-04', 'reg', 7487, '2026-05-04'),
    '2024-G-2': ('2024/G-2', 'ފަނޑިޔާރުންގެ ހާޒިރީއާއި ޗުއްޓީ ހަމަޖެއްސުމުގައި ޢަމަލުކުރާނެ ގޮތުގެ އުސޫލު', '2024-01-17', 'rule', 6938, '2024-01-10'),
    '2026-G-31': ('2026/G-31', 'އުސޫލު ނަންބަރު 2024/G-2 (ފަނޑިޔާރުންގެ ހާޒިރީއާއި ޗުއްޓީ) އަށް 1 ވަނަ އިޞްލާޙު ގެނައުމުގެ އުސޫލު', '2026-12-03', 'amend', 7608, '2026-12-03'),
    '2024-G-3': ('2024/G-3', 'ފަނޑިޔާރުން ވީއްލުމުގައި ޢަމަލުކުރާނެ ގޮތުގެ އުސޫލު', '2024-01-10', 'rule', 6939, '2024-01-10'),
    '2023-R-135': ('2023/R-135', 'ގެވެށި އަނިޔާގެ ޝިކާރައަކަށްވާ މީހުންގެ ތެރެއިން މާލީ ފުދުންތެރިކަން ނެތް މީހުންނަށް ޤާނޫނީ ވަކީލެއްގެ އެހީތެރިކަން ފޯރުކޮށްދިނުމާބެހޭ ގަވާއިދު', '2023-07-24', 'reg', 6833, '2023-07-24'),
    '2023-R-116': ('2023/R-116', 'ޙުކުމް ތަންފީޛުކުރާ މީހުން ކައިވެނިކުރުމާބެހޭ ގަވާއިދު', '2023-05-31', 'reg', 6807, '2023-05-31'),
}
GSHARD = 21
# key: (mvlaw id, date of the consolidation if known, date read)
MVLAW = {'13-2010': (204, '', '2026-12-22')}   # the site shows the 7th amendment's date for the 8th, so none is kept
KEEP = ('number', 'title', 'content', 'amendment_type', 'amendment_note')


def read(path):
    S = []
    for l in open(path, encoding='utf-8'):
        l = l.strip()
        if not l or l[0] == '#':
            continue
        m = re.match(r'(==?) (.+?) \| (.+)$', l)
        if m:
            S.append([2 - len(m.group(1)), m.group(2), '' if m.group(3) == '-' else m.group(3), '', '', ''])
            continue
        m = re.match(r'(\(([^\s()]{1,3})\)|\d+\.\d+)(?:\s+(.+))?$', l)
        if not m:
            if S[-1][0] == 1 and not S[-1][3]:
                S[-1][3] = l
            else:
                assert 'gazette' in path.split(os.sep), l
                S.append([2, '', '', l, '', ''])
        else:
            n = m.group(2)
            lv = 4 if not n or re.fullmatch('[ivx]+', n) else 3 if n.isdigit() else 5 if len(n) == 2 and n[0] == n[1] else 2
            S.append([lv, m.group(1), '', m.group(3) or '', '', ''])
    return S


def gaz(key):
    num, title, force, kind, item, date = GAZ[key]
    return {'key': num, 't': title, 'imp': force, 'cons': 'ދިވެހި ސަރުކާރުގެ ގެޒެޓު', 'url': 'https://www.gazette.gov.mv/gazette/%d' % item,
            'ab': None, 'versions': [[item, 0, 'ގެޒެޓު', date]], 'at': '2026-12-23', 'src': 'gazette', 'machine': True, 'kind': kind,
            's': read(os.path.join(SRC, 'gazette', key + '.txt'))}


def typed(key):
    num, title, date, kind = TYPED[key]
    S = read(os.path.join(SRC, 'typed', key + '.txt'))
    return {'key': num, 't': title, 'imp': date, 'cons': 'ދިވެހި ސަރުކާރުގެ ގެޒެޓު', 'url': None, 'ab': None,
            'versions': [[0, 0, 'ގެޒެޓު', date]], 'at': '2026-12-22', 'src': 'gazette', 'typed': True, 'machine': False,
            'kind': kind, 's': S}


def trim(n):
    o = {k: n[k] for k in KEEP if n.get(k)}
    if n.get('children'):
        o['children'] = [trim(c) for c in n['children']]
    return o


def fetch(key):
    p = M.fetch(str(MVLAW[key][0]))
    d = {k: p.get(k) for k in ('legislation_number', 'implemented_at', 'consolidation_id', 'consolidation_name')}
    d['sections'] = [trim(n) for n in p['sections']]
    with open(os.path.join(SRC, 'mvlaw', '%d-tree.json' % MVLAW[key][0]), 'w', encoding='utf-8') as fh:
        json.dump(d, fh, ensure_ascii=False, indent=0)


def mvlaw(key, old):
    lid, vdate, at = MVLAW[key]
    d = json.load(open(os.path.join(SRC, 'mvlaw', '%d-tree.json' % lid), encoding='utf-8'))
    S, texts, strays = [], set(), []

    def walk(nodes, depth):
        for n in nodes:
            num, head, text = M.clean(n.get('number')), M.clean(n.get('title')), M.clean(n.get('content'))
            if depth == 0 and num and not re.search(r'(ބާބު|ޖަދުވަލު\s*\d*)$', num):
                strays.append(M.clean(num + ' ' + head))   # a paragraph the site repeats as if it were a chapter
                continue
            if depth == 1:
                num = num.rstrip('.')
            if num or head or text:
                S.append([depth, num, head, text, n.get('amendment_type') or '', M.clean(n.get('amendment_note'))])
                texts.add(text)
            walk(n.get('children') or [], depth + 1)

    walk(d['sections'], 0)
    for s in strays:
        assert s in texts, 'not in the articles: ' + s
    v = [d['consolidation_id'], max([x[1] for x in old['versions'] if x[0] != d['consolidation_id']]) + 1, d['consolidation_name'], vdate]
    out = dict(old, cons=d['consolidation_name'], at=at, s=S,
               url='https://mvlaw.gov.mv/dv/legislations/%d/consolidations/%d' % (lid, d['consolidation_id']),
               versions=[v] + [x for x in old['versions'] if x[0] != d['consolidation_id']])
    return out


def penal7(d):
    """Law 33/2026 in the Penal Code: 218 and 310 replaced, 616 extended, from sources/gazette/pc-7th.txt. The wording
    before 23 Dec 2026 stays under the new one, because it governs offences committed before that day. Runs once: a copy
    already marked is left alone, and so is one the source has consolidated itself."""
    S = d['s']
    if any('33/2026' in x[3] + x[5] for x in S):
        return False
    new, cur = {}, None
    for x in read(os.path.join(SRC, 'gazette', 'pc-7th.txt')):
        if x[0] == 0:
            cur = new[x[1]] = [x[2], []]
        else:
            cur[1].append(x[:4] + ['modified', ''])
    say = lambda t: [2, '', '', t, 'modified', '']
    for no, (head, lines) in new.items():
        i = next(i for i, x in enumerate(S) if x[0] == 1 and x[1] == no)
        assert S[i - 1][0] == 0
        j = i + 1
        while S[j][0] != 0:
            j += 1
        S[i - 1] = [0, '', head, '', 'modified', '']
        if no == '616':
            S[i + 1:j] = [say('(ނ)، (ރ) އަދި (ބ) އަކުރު އިތުރުކޮށްފައިވަނީ ޤާނޫނު ނަންބަރު 33/2026 (7 ވަނަ އިޞްލާޙު) ންނެވެ. އެ އަކުރުތަކަށް ޢަމަލުކުރަން ފެށީ 23 ޑިސެންބަރު 2026 ގައެވެ.')] + S[i + 1:j] + lines
        else:
            old = [[max(x[0], 2), x[1], '', x[3] or x[2], x[4], x[5]] for x in S[i + 1:j]]
            S[i + 1:j] = ([say('މި މާއްދާ އިޞްލާޙުކޮށްފައިވަނީ ޤާނޫނު ނަންބަރު 33/2026 (7 ވަނަ އިޞްލާޙު) ންނެވެ. އެއަށް ޢަމަލުކުރަން ފެށީ 23 ޑިސެންބަރު 2026 ގައެވެ.')]
                          + lines + [say('ކުރީގެ ލަފުޒު (23 ޑިސެންބަރު 2026 ގެ ކުރިން ހިންގާފައިވާ ކުށްތަކަށް):')] + old)
    d['cons'] = 'ހަވަނަ އިޞްލާޙާއެކު، އަދި 7 ވަނަ އިޞްލާޙު (33/2026) ގެޒެޓުން'
    d['at'] = '2026-12-23'
    return True


def main():
    dump = lambda d, p: json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    load = lambda p: json.load(open(p, encoding='utf-8'))
    lp, ip = os.path.join(LIB, 'laws.json'), os.path.join(LIB, 'index.json')
    laws, index = load(lp), load(ip)
    where = {r[2]: r[4] for r in laws}
    for key in list(TYPED) + list(GAZ) + list(MVLAW):
        shard = GSHARD if key in GAZ else where.get(key, 20)
        sp = os.path.join(LIB, 'l-%02d.json' % shard)
        d = load(sp) if os.path.exists(sp) else {}
        if key in MVLAW and '--fetch' in sys.argv:
            fetch(key)
        d[key] = typed(key) if key in TYPED else gaz(key) if key in GAZ else mvlaw(key, d[key])
        dump(d, sp)
        n = sum(1 for x in d[key]['s'] if x[0] == 1)
        row = [d[key]['key'], d[key]['t'], key, n, shard]
        for L in (laws, index['laws']):
            i = next((i for i, r in enumerate(L) if r[2] == key), None)
            if i is None:
                L.append(row)
            else:
                L[i] = row
        print(key, d[key]['cons'], n, 'articles', len(d[key]['s']), 'lines')
    sp = os.path.join(LIB, 'l-%02d.json' % where['9-2014'])
    d = load(sp)
    if penal7(d['9-2014']):
        dump(d, sp)
        print('9-2014 with the 7th amendment')
    dump(laws, lp)
    dump(index, ip)


if __name__ == '__main__':
    main()
