#!/usr/bin/env python3
"""Add procedure regulations, rules and notices from the Government Gazette
(gazette.gov.mv) to the library, as shard app/lib-data/l-20.json, with rows in
laws.json and index.json.

The gazette PDFs are Word exports whose Thaana text layer is scrambled; it is
rebuilt by tools/gazette_text.py (about 9 words in 10 come out exactly right),
so every text says it was machine-read and links the gazette item.

Where the magistrate has supplied a typed copy (sources/typed/<key>.docx), that text is used
instead (tools/docx_law.py) and the machine-read note is dropped.

Usage:
  python3 -I tools/build_gazette.py PDF_DIR
PDF_DIR holds <gazette item id>.pdf for each item in ITEMS (download from
https://www.gazette.gov.mv/gazette/<id>, the PDF link on that page).
"""
import json, os, re, sys, glob, tempfile
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(HERE, '..', 'app')
LIB = os.path.join(APP, 'lib-data')
SHARD = 20
sys.path.insert(0, HERE)
import gazette_text as GT  # noqa: E402
import docx_law  # noqa: E402

TYPED = os.path.join(HERE, '..', 'sources', 'typed')
# lines missing from a typed copy: {key: {start of the paragraph to put the article line before: (num, heading)}}
TYPED_NOTE = {
    '2010-R-3': 'ނޯޓު: ގަވާއިދު ނަންބަރު 2022/R-99 (ޢާއިލާއާބެހޭ ގަވާއިދު) ގެ 77 ވަނަ މާއްދާގެ ދަށުން، އެ ގަވާއިދާ ތަޢާރުޟުވާ ކުރީގެ އުސޫލުތައް ބާޠިލުވެއެވެ. '
                '2022/G-26 (މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ޢާއިލީ އިޖުރާއަތުގެ އުސޫލު) ގެ 47 އިން 54 އަށް މާއްދާތަކުގައި މި ގަވާއިދުގެ ބައެއް ކަންކަން އަލުން ބަޔާންކޮށްފައިވެއެވެ.',
}
TYPED_FIX = {
    '2025-R-116': {'(ހ) ގާނޫނުގެ 4 ވަނަ މާއްދާއާއި، 18': ('4', 'ބަންދާމެދު ގޮތެއް ނިންމުމުގައި ފަނޑިޔާރު ރިއާޔަތްކުރަންޖެހޭ ކަންތައްތައް')},
}

# id, key, number shown, title, date published, kind, ok (text readable)
ITEMS = [
    (7526, '2026-R-60', '2026/R-60', 'މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު', '2026-07-01', 'reg', True),
    (6437, '2022-R-99', '2022/R-99', 'ޢާއިލާއާބެހޭ ގަވާއިދު', '2022-06-15', 'reg', True),
    (6483, '2022-G-26', '2022/G-26', 'މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ޢާއިލީ އިޖުރާއަތުގެ އުސޫލު', '2022-08-22', 'rule', True),
    (6562, '2022-R-187', '2022/R-187', 'ޖިންސީ ކުށުގެ މައްސަލަތަކާގުޅޭ ޝަރީޢަތްކުރުމާބެހޭ ގަވާއިދު', '', 'reg', True),
    (7385, '2025-R-116', '2025/R-116', 'ގޭންގުތަކުން ހިންގާ ކުށްތަކާއި އެނޫންވެސް ނުރައްކާތެރި ކުށްތަކުގެ ޝަރީޢަތްކުރުމުގެ ގަވާއިދު', '', 'reg', True),
    (5824, '2020-R-72', '2020/R-72', 'ކުޑަކުދިންނާ ގުޅޭ މައްސަލަ ބެލުމުގެ އުސޫލުތައް ކަނޑައެޅުމުގެ ގަވާއިދު', '', 'reg', True),
    (7444, '2026-R-9', '2026/R-9', 'ގަވާއިދު ނަންބަރު 72-އާރ/2020 އަށް 1 ވަނަ އިޞްލާޙު ގެނައުމުގެ ގަވާއިދު', '', 'amend', True),
    (6204, '2021-R-117', '2021/R-117', 'ކުޑަކުދިންގެ ޢަދުލުގެ އާންމު ގަވާއިދު', '', 'reg', True),
    (6140, '2021-R-82', '2021/R-82', 'ކުޑަކުދިންގެ ޖިނާއީ މައްސަލަތައް ބެލުމުގައި ޖުވެނައިލް ކޯޓުން ޢަމަލުކުރާނެ ގޮތުގެ ގަވާއިދު', '', 'reg', True),
    (6139, '2021-R-81', '2021/R-81', 'ޤާނޫނާ ޚިލާފު ޢަމަލުތަކަށް ހުށަހެޅޭ ކުޑަކުދިންނާމެދު އަވަސް ފިޔަވަޅު އެޅުމުގެ ނިޒާމާ ގުޅޭ ގަވާއިދު', '', 'reg', True),
    (6170, '2021-R-94', '2021/R-94', 'ކުޑަކުދިންގެ އިޖުތިމާޢީ ހާލަތު ވަޒަންކުރާ ރިޕޯޓު ހެދުމާބެހޭ ގަވާއިދު', '', 'reg', True),
    (5799, '2020-N-198-2', '198/2020/2', 'ޖިނާއީ އިޖުރާއަތުގެ ޤާނޫނުގެ 29-1 ވަނަ ބާބަށް ޢަމަލުކުރަން އެންގުން (ކޮވިޑް-19)', '2020-07-22', 'notice', True),
    (0, '2010-R-3', '2010/R-3', 'ޢާއިލީ މައްސަލަތައް ހައްލުކުރުމުގައި ޢަމަލުކުރާނޭ ގޮތުގެ ގަވާއިދު', '2010-08-01', 'reg', True),
    (6440, '2022-R-102', '2022/R-102', 'ފެމިލީ ކޯޓުގެ ޢާއިލީ އިޖުރާއަތުގެ ގަވާއިދު', '', 'reg', True),
    (6443, '2022-R-105', '2022/R-105', 'ސިވިލް ކޯޓުގެ މަދަނީ އިޖުރާއަތުގެ ގަވާއިދު', '', 'reg', True),
    (6895, '2023-R-170', '2023/R-170', 'ގަވާއިދު ނަންބަރު 2023/R-106 އަށް 1 ވަނަ އިޞްލާޙު', '2023-11-08', 'amend', True),
    (6909, '2023-R-180', '2023/R-180', 'ގަވާއިދު ނަންބަރު 2023/R-106 އަށް 2 ވަނަ އިޞްލާޙު', '', 'amend', False),
    (5578, '2019-R-1052', '2019/R-1052', 'ޖިނާއީ މައްސަލަތައް ތަޙުޤީޤުކުރުމުގައި ފުލުހުން ޢަމަލުކުރާނެ އިޖުރާއަތުގެ ގަވާއިދު', '2019-09-02', 'reg', True),
    (6307, '2022-R-13', '2022/R-13', 'ޖަލު ބަންދު ފިޔަވައި ކަނޑައެޅޭ އިތުރު އަދަބުތައް ތަންފީޛު ކުރުމުގައި މޯލްޑިވްސް ކަރެކްޝަނަލް ސަރވިސްއިން ޢަމަލުކުރާނެ ގޮތުގެ ގަވާއިދު', '', 'reg', True),
    (6556, '2022-R-183', '2022/R-183', 'ޤައިދީންގެ ނުވަތަ ބަންދުމީހުންގެ އަތުގައި ހުންނަ މުދަލާމެދު ޢަމަލުކުރާނެގޮތުގެ ގަވާއިދު', '', 'reg', True),
    (6861, '2023-R-152', '2023/R-152', 'ގަވާއިދު ނަންބަރު 2022/R-100 (ސުޕްރީމް ކޯޓުގެ މަދަނީ އިޖުރާއަތުގެ ގަވާއިދު) އަށް އިޞްލާޙު', '', 'amend', False),
    (6615, '2022-R-235', '2022/R-235', 'ގަވާއިދު ނަންބަރު 2022/R-101 (ހައިކޯޓުގެ މަދަނީ އިޖުރާއަތުގެ ގަވާއިދު) އަށް އިޞްލާޙު', '', 'amend', True),
]
MONTHS = {'ޖެނުއަރީ': 1, 'ޖަނަވަރީ': 1, 'ފެބްރުއަރީ': 2, 'މާރިޗު': 3, 'މާރޗް': 3, 'އޭޕްރިލް': 4, 'މޭ': 5, 'ޖޫން': 6,
          'ޖުލައި': 7, 'އޮގަސްޓު': 8, 'އޯގަސްޓު': 8, 'ސެޕްޓެންބަރު': 9, 'ސެޕްޓެމްބަރު': 9, 'އޮކްޓޫބަރު': 10,
          'އޮކްޓޯބަރު': 10, 'ނޮވެންބަރު': 11, 'ނޮވެމްބަރު': 11, 'ޑިސެންބަރު': 12, 'ޑިސެމްބަރު': 12}

NOISE = re.compile(r'ގެޒެޓ|legalaffairs|gazette\.gov|ރައީސުލްޖުމްހޫރިއްޔާގެ އޮފީސ|ބޮޑުތަކުރުފާނުމަގ|^ފޯނު|^މޯބައިލް|^ފެކްސް|\.{6,}|^ވޮލިއުމ')
ART = re.compile(r'^(\d+(?:-\d+)?)\s?\.\s*(.*)$')
INL = re.compile(r'^([^\d()]{2,80}?)\s(\d+(?:-\d+)?)\s?\.\s+(.*)$')
SUB = re.compile(r'^\(([^\s()]{1,3})\)\s*(.*)$')
CHAP = re.compile(r'^(\S+\s?ވަނަ|ފުރަތަމަ|ފަހު)\s*(ބާބު|ބައި)(\s|:|$)|^(ބާބު|ބައި)\s*\d+|^(ޖަދުވަލު|ޖަދުވަލް|ޒަމީމާ)')


def vocab():
    V = Counter(); W = re.compile(r'[\u0780-\u07bf]+')
    for f in glob.glob(os.path.join(LIB, 'l-*.json')):
        if f.endswith('l-%02d.json' % SHARD): continue
        for v in json.load(open(f, encoding='utf-8')).values():
            for x in v['s']:
                V.update(W.findall(' '.join(str(y) for y in x[1:4])))
    for f in sorted(glob.glob(os.path.join(LIB, 't-*.json')))[:10]:
        for v in json.load(open(f, encoding='utf-8')).values():
            for b in v: V.update(W.findall(str(b[1])))
    return V


def fixline(s):
    s = re.sub(r'(?<!\S)\.(\d+(?:-\d+)?)(?=\s|$)', r'\1.', s)
    return s


def pages_of(pdf, V):
    GT.VOC = V
    out = tempfile.mktemp(suffix='.json')
    GT.VOC = V
    json.dump(V, open(out + '.v', 'w'), ensure_ascii=False)
    GT.main(pdf, out, out + '.v')
    P = json.load(open(out)); os.remove(out); os.remove(out + '.v')
    # brackets: in some PDFs they come out mirrored; check the (ހ) pattern
    txt = '\n'.join(r[2] for p in P for r in p['rows'])
    good = len(re.findall(r'\([\u0780-\u07a5]\u07a6?\)', txt))
    bad = len(re.findall(r'\)[\u0780-\u07a5]\u07a6?\(', txt))
    if bad > good:
        tr = str.maketrans('()', ')(')
        for p in P:
            for r in p['rows']:
                r[1] = r[1].translate(tr); r[2] = r[2].translate(tr)
    return P


def gdate(P):
    for p in P[:2]:
        for r in p['rows'][:6]:
            m = re.search(r'–\s*(\d{1,2})\s+(\S+)\s+(\d{4})', r[2])
            if m and m.group(2) in MONTHS:
                return '%s-%02d-%02d' % (m.group(3), MONTHS[m.group(2)], int(m.group(1)))
    return ''


def artno(n):
    a = n.split('-')
    return int(a[0]) + (0.5 if len(a) > 1 else 0)


def newart(n, head, last, edge=False):
    v = artno(n)
    if v == last[0] + 0.5 and '-' in n:
        return True
    if v > last[0] and v <= last[0] + 5 and (head or edge):
        return True
    if v == last[0] + 1 and not last[1]:
        return True
    return False


def parse(P, kind):
    """rows -> library sections [level, num, head, text, '', '']"""
    splits = [p['split'] for p in P if p['split']]
    S = []
    cur_art = None; cur = None; heads = []
    started = False
    last = [0, False]
    pend_head = []
    for p in P[1:] if len(P) > 1 else P:   # page 1 is the gazette cover
        rows = [r for r in p['rows'] if (r[1] + r[2]).strip()]
        if not rows: continue
        rows = [r for r in rows if not NOISE.search(r[1] + ' ' + r[2])]
        if not rows: continue
        rmax = max(r[3] for r in rows); lmin = min(r[4] for r in rows if r[4] > 0) if any(r[4] > 0 for r in rows) else 0
        for ri, r in enumerate(rows):
            head, body = r[1].strip(), fixline(r[2].strip())
            full = (head + ' ' + body).strip()
            if NOISE.search(full) or re.fullmatch(r'[\divxlc`]{1,6}|[a-z]|_+|-+', full.strip()):
                continue
            m = ART.match(body)
            if not m and not head:
                m2 = INL.match(body)
                if m2 and newart(m2.group(2), m2.group(1), last, True):
                    head, body = m2.group(1), m2.group(2) + '. ' + m2.group(3)
                    m = ART.match(body)
            if m and not started:
                started = True
            centered = r[3] < rmax - 30 and r[4] > lmin + 30 and not head
            if centered and CHAP.search(body) and len(body) < 90 and not m:
                S.append([0, '', body, '', '', '']); cur = None; cur_art = None; started = True
                continue
            if S and S[-1][0] == 0 and centered and len(body) < 90 and not m and cur_art is None:
                S[-1][2] = (S[-1][2] + ' ' + body).strip() if not S[-1][3] else S[-1][2]
                if ':' not in S[-1][2] and len(S[-1][2]) < 120:
                    pass
                continue
            if not started:
                continue
            if m and not newart(m.group(1), head or ''.join(pend_head), last, r[3] >= rmax - 4):
                # a numbered item inside an article (or a form after the last article)
                if cur_art is not None:
                    cur = [3, m.group(1) + '.', '', m.group(2), '', '']
                    S.append(cur)
                continue
            if m:
                if pend_head:
                    head = (' '.join(pend_head) + ' ' + head).strip(); pend_head.clear()
                last[0] = artno(m.group(1))
                if head or r[3] >= rmax - 4: last[1] = True
                cur_art = [1, m.group(1), head, '', '', '']
                S.append(cur_art); cur = None
                rest = m.group(2)
                sm = SUB.match(rest)
                if sm:
                    cur = [2 if not sm.group(1).isdigit() else 3, '(' + sm.group(1) + ')', '', sm.group(2), '', '']
                    S.append(cur)
                else:
                    cur_art[3] = rest
                continue
            if head and not body:
                nxt = rows[ri + 1] if ri + 1 < len(rows) else None
                if cur_art is not None and not pend_head and not (nxt and ART.match(fixline(nxt[2].strip())) and nxt[0] - r[0] < 6):
                    cur_art[2] = (cur_art[2] + ' ' + head).strip()
                else:
                    pend_head.append(head)
                continue
            if pend_head and cur_art is not None:
                cur_art[2] = (cur_art[2] + ' ' + ' '.join(pend_head)).strip(); pend_head.clear()
            if head and cur_art is not None:
                cur_art[2] = (cur_art[2] + ' ' + head).strip()
            sm = SUB.match(body)
            if sm and cur_art is not None:
                cur = [2 if not sm.group(1).isdigit() else 3, '(' + sm.group(1) + ')', '', sm.group(2), '', '']
                S.append(cur); continue
            if not body: continue
            if cur is not None:
                cur[3] = (cur[3] + ' ' + body).strip()
            elif cur_art is not None:
                cur_art[3] = (cur_art[3] + ' ' + body).strip()
            else:
                S.append([2, '', '', body, '', '']); cur = S[-1]
    # chapter titles with "ބައި: X" keep the whole title; fold lines that look like stray headers
    if not any(x[0] == 1 for x in S):
        # a notice or an unnumbered text: one section with the whole text
        body = ' '.join(fixline(r[2]) for p in P for r in p['rows'] if r[2].strip() and not NOISE.search(r[1] + ' ' + r[2]))
        S = [[1, '1', '', body, '', '']]
    return S


def paras(P):
    S = [[1, '1', '', '', '', '']]
    cur = None
    for p in P[1:] if len(P) > 1 else P:
        for r in p['rows']:
            t = fixline((r[1] + ' ' + r[2]).strip())
            if not t or NOISE.search(t) or re.fullmatch(r'[\divxlc`_\-]{1,6}|[a-z]', t): continue
            if cur is None or ART.match(t) or SUB.match(t):
                cur = [2, '', '', t, '', '']; S.append(cur)
            else:
                cur[3] += ' ' + t
    return S


def main(pdf_dir):
    V = vocab()
    shard, rows = {}, []
    for gid, key, num, title, date, kind, ok in ITEMS:
        pdf = os.path.join(pdf_dir, '%d.pdf' % gid)
        url = 'https://www.gazette.gov.mv/gazette/%d' % gid if gid else None
        typed = os.path.join(TYPED, key + '.docx')
        if os.path.exists(typed):
            S, info = docx_law.parse(typed, TYPED_FIX.get(key), V)
            if key in TYPED_NOTE:
                S.insert(0, [2, '', '', TYPED_NOTE[key], '', ''])
            for note in info['notes']:
                print('  ', key, note)
            imp = info['in_force'] or date
            cons = 'ކޮންސޮލިޑޭޓެޑް' if 'ކޮންސޮލިޑޭޓެޑް' in info['number'] else 'ދިވެހި ސަރުކާރުގެ ގެޒެޓު'
            shard[key] = {
                'key': num, 't': title, 'imp': imp, 'cons': cons, 'url': url, 'ab': None,
                'versions': [[gid, 0, 'ގެޒެޓު', date or imp]], 'at': '2026-12-18',
                'src': 'gazette', 'typed': True, 'machine': False, 'kind': kind, 's': S,
            }
            n = sum(1 for x in S if x[0] == 1)
            rows.append([num, title, key, n, SHARD])
            print(key, 'typed copy', n, 'articles')
            continue
        if not os.path.exists(pdf):
            raise SystemExit('missing ' + pdf)
        P = pages_of(pdf, V)
        date = date or gdate(P)
        if ok and kind in ('amend', 'notice'):
            S = paras(P)
        elif ok:
            S = parse(P, kind)
        else:
            S = [[1, '1', '', 'މި ލިޔުމުގެ ލަފުޒު ގެޒެޓުގެ PDF އިން ކިޔޭ ގޮތަކަށް ނުނެގުނު. ގެޒެޓުގައި ކިޔާލައްވާ: ' + url, '', '']]
        shard[key] = {
            'key': num, 't': title, 'imp': date, 'cons': 'ދިވެހި ސަރުކާރުގެ ގެޒެޓު',
            'url': url, 'ab': None, 'versions': [[gid, 0, 'ގެޒެޓު', date]], 'at': '2026-12-18',
            'src': 'gazette', 'machine': ok, 'kind': kind, 's': S,
        }
        n = sum(1 for x in S if x[0] == 1)
        rows.append([num, title, key, n, SHARD])
        print(key, len(P), 'pages', n, 'articles', len(json.dumps(S, ensure_ascii=False)) // 1024, 'KB')
    with open(os.path.join(LIB, 'l-%02d.json' % SHARD), 'w', encoding='utf-8') as fh:
        json.dump(shard, fh, ensure_ascii=False, separators=(',', ':'))
    keys = {r[2] for r in rows}
    for name in ('laws.json', 'index.json'):
        p = os.path.join(LIB, name)
        d = json.load(open(p, encoding='utf-8'))
        L = d if name == 'laws.json' else d['laws']
        L[:] = [r for r in L if r[2] not in keys] + rows
        with open(p, 'w', encoding='utf-8') as fh:
            json.dump(d, fh, ensure_ascii=False, separators=(',', ':'))


if __name__ == '__main__':
    main(sys.argv[1])
    import add_law_texts  # noqa: E402  (the hand-typed texts that share this shard)
    add_law_texts.main()
