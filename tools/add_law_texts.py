#!/usr/bin/env python3
"""Add or renew single laws in the library (app/lib-data), with their rows in laws.json and index.json.

  python3 -I tools/add_law_texts.py                 rebuild every text below from sources/
  python3 -I tools/add_law_texts.py --fetch         first read the mvlaw ones again from mvlaw.gov.mv

Two kinds:
- TYPED: sources/typed/<key>.txt, a gazette text typed out by hand ("= n | heading", then one paragraph a line).
  They live in the gazette shard, l-20.json. tools/build_gazette.py rebuilds that shard whole and calls this at the end.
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
# key: (mvlaw id, date of the consolidation if known, date read)
MVLAW = {'13-2010': (204, '', '2026-12-22')}   # the site shows the 7th amendment's date for the 8th, so none is kept
KEEP = ('number', 'title', 'content', 'amendment_type', 'amendment_note')


def typed(key):
    num, title, date, kind = TYPED[key]
    S = []
    for l in open(os.path.join(SRC, 'typed', key + '.txt'), encoding='utf-8'):
        l = l.strip()
        if not l or l[0] == '#':
            continue
        m = re.match(r'= (\S+) \| (.+)$', l)
        if m:
            S.append([1, m.group(1), m.group(2), '', '', ''])
            continue
        m = re.match(r'(\(([^\s()]{1,3})\)|\d+\.\d+)\s+(.+)$', l)
        if not m:
            assert S[-1][0] == 1 and not S[-1][3], l
            S[-1][3] = l
        else:
            lv = 4 if not m.group(2) else 3 if m.group(2).isdigit() else 2
            S.append([lv, m.group(1), '', m.group(3), '', ''])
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


def main():
    dump = lambda d, p: json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    load = lambda p: json.load(open(p, encoding='utf-8'))
    lp, ip = os.path.join(LIB, 'laws.json'), os.path.join(LIB, 'index.json')
    laws, index = load(lp), load(ip)
    where = {r[2]: r[4] for r in laws}
    for key in list(TYPED) + list(MVLAW):
        shard = where.get(key, 20)
        sp = os.path.join(LIB, 'l-%02d.json' % shard)
        d = load(sp)
        if key in MVLAW and '--fetch' in sys.argv:
            fetch(key)
        d[key] = typed(key) if key in TYPED else mvlaw(key, d[key])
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
    dump(laws, lp)
    dump(index, ip)


if __name__ == '__main__':
    main()
