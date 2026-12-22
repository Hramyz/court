#!/usr/bin/env python3
"""Build app/law-cases.json: for every law in the library, article by article, the judgments that apply it.

Usage: python3 tools/build_law_cases.py [app-folder]

  {"built", "n", "laws": {file: {article: [[id, [headnote numbers that name the article], sc]]}}, "names": {file: [no, title]}, "more": {...}}

Two sources, both from the published lists: the laws a judgment is listed as citing (lib-data details, "l"), and the
headnotes, where an article number belongs to the last law named before it in the same headnote. A number is kept only
when the law in the library has that article. Judgments naming the article in a headnote come first, then the Supreme
Court, then the newest. Judgments in the app's precedent lists open as precedent cards; the others (employment, tax,
uncategorised) are in "more": {id: [number, court, date, subject, details shard]} and open from the library."""
import collections, datetime, glob, json, re, sys
from pathlib import Path

U = str.maketrans('ޤޢޙޚޞޟޠޡޣޛޘޥ', 'ގއހހސޒތޒގޒސވ')
undot = lambda s: str(s or '').translate(U)
ALIAS = [(undot(a), k, since) for a, k, since in [
    ('ޤާނޫނުއަސާސީ', 'constitution', 2008), ('ޤާނޫނުއަސާސީ', 'constitution', 2008),
    ('ޖިނާއީ އިޖުރާއަތުގެ ޤާނޫނު', '12-2016', 2016), ('މަދަނީ އިޖުރާއަތުގެ ޤާނޫނު', '32-2021', 2021),
    ('ޤާނޫނުލްޢުޤޫބާތު', '9-2014', 2016), ('ކޯޓުތަކުގެ ޤާނޫނު', '22-2010', 2010), ('ފަނޑިޔާރުންގެ ޤާނޫނު', '13-2010', 2010),
    ('އާއިލާއާބެހޭ ޤާނޫނު', '4-2000', 2001), ('އާއިލާއާ ބެހޭ ޤާނޫނު', '4-2000', 2001), ('ހެއްކާބެހޭ ޤާނޫނު', '11-2022', 2023), ('ހެއްކާ ބެހޭ ޤާނޫނު', '11-2022', 2023),
    ('ޖިންސީ ކުށުގެ ޤާނޫނު', '17-2014', 2014), ('މަސްތުވާތަކެއްޗާބެހޭ ޤާނޫނު', '17-2011', 2012),
    ('މަސްތުވާތަކެއްޗާ ބެހޭ ޤާނޫނު', '17-2011', 2012), ('ކޮންޓްރެކްޓާބެހޭ ޤާނޫނު', '4-91', 1991), ('ކޮންޓްރެކްޓާ ބެހޭ ޤާނޫނު', '4-91', 1991),
    ('ވަޒީފާއާބެހޭ ޤާނޫނު', '2-2008', 2008), ('ވަޒީފާއާ ބެހޭ ޤާނޫނު', '2-2008', 2008), ('ކުންފުންޏާބެހޭ ޤާނޫނު', '10-96', 1996), ('ކުންފުނީގެ ޤާނޫނު', '10-96', 1996),
    ('ބިމާބެހޭ ޤާނޫނު', '1-2002', 2002), ('މާނަކުރުމުގެ ހަމަތައް', '4-2011', 2011),
    ('ކުޑަކުދިންގެ ޙައްޤުތައް ރައްކާތެރިކުރުމުގެ ޤާނޫނު', '19-2019', 2019), ('ކުޑަކުދިންގެ ޢަދުލުގެ ޤާނޫނު', '18-2019', 2019)]]
OLD = {'9-2014': r'(?<!\d)(?:0?1/(?:19)?81|(?:19)?81/0?1)(?!\d)|(?:ކުރީގެ|ދިޔަ|ކުރިން އޮތް) (?:ގާނޫނުލްއުގޫބާތު|ދިވެހިރާއްޖޭގެ ގާނޫނުލްއުގޫބާތު)|ގާނޫނުލްއުގޫބާތުގެ 88 ވަނަ', '11-2022': r'(?<!\d)(?:24/(?:19)?76|(?:19)?76/24)(?!\d)',
       '17-2011': r'(?<!\d)(?:17/(?:19)?77|(?:19)?77/17)(?!\d)', '4-2000': r'$^'}
LAWNO = r'(?P<no>\d{1,4}\s*/\s*\d{1,4})'
ART = r'(?P<art>\d{1,3}(?:-\d{1,2})?(?:\s*(?:،|,|އަދި|އާއި|ން)\s*\d{1,3}(?:-\d{1,2})?)*)\s*(?:ވަނަ\s*)?މާއްދާ'
# "of the Act 118 (ހ)": a number straight after the law's name, with a paragraph but without the word article
ART2 = r'(?:(?<=ގާނޫނުގެ )|(?<=ގާނޫނުއަސާސީގެ )|(?<=ގާނޫނުލްއުގޫބާތުގެ ))(?P<art2>\d{1,3}(?:-\d{1,2})?)(?=\s*\([ހ-ޥ]\))'
GEN = r'(?P<gen>(?:(?:އެ|މި)\s+)?(?:ގާނޫނ|ގަވާއިދ|ގަވާއިދު|އުސޫލެ|މުއާހަދާ))'
TOK = re.compile('|'.join([ART, ART2, '(?P<name>' + '|'.join(sorted({re.escape(a) for a, _, _ in ALIAS}, key=len, reverse=True)) + ')', LAWNO, GEN]))


def build(app):
    lib = app / 'lib-data'
    laws = {r[2]: r for r in json.loads((lib / 'index.json').read_text())['laws']}
    arts = {}
    for f in glob.glob(str(lib / 'l-*.json')):
        for k, L in json.loads(Path(f).read_text()).items():
            arts[k] = {str(x[1]) for x in L.get('s') or [] if x[0] == 1}
    det = {}
    for f in glob.glob(str(lib / 'd-*.json')):
        det.update(json.loads(Path(f).read_text()))

    def by_no(no):
        a, b = re.split(r'\s*/\s*', no)
        for k in ('%d-%s' % (int(a), b), '%d-%s' % (int(b), a)):
            if k in arts and not (len(k.split('-')[1]) not in (2, 4)):
                return k
        return None

    def refs(text, year, old=()):
        """(law, article, tied) named in one text, tied when the number stands right after the law's name; and numbers with no law"""
        cur, last, out, loose, unk, named, near = None, None, [], [], -99, False, False
        for m in TOK.finditer(undot(text)):
            g = m.lastgroup
            tied, near = near, g not in ('art', 'art2')
            if g == 'name':
                n = m.group('name')
                named = True
                if m.start() - unk < 45:      # "Law 24/76 (the Evidence Act)": an older law of the same name
                    continue
                hit = next((k for a, k, since in ALIAS if a == n and year >= since and k not in old), None)
                cur, last = hit, hit or False
            elif g == 'no':
                k = by_no(m.group('no'))
                named = True
                cur, last = k, k or False
                if not k:
                    unk = m.end()
            elif g == 'gen':
                w = m.group('gen')
                if not re.match(r'(އެ|މި)\s', w):
                    cur = None                  # some other law or regulation, not known here
                    named = named or 'ގާނޫނ' not in w   # a regulation's article is never guessed to be the Act's
                elif 'ގާނޫނ' in w:
                    cur = last or None
                else:
                    cur = None
            else:
                for n in re.findall(r'\d{1,3}(?:-\d{1,2})?', m.group(g)):
                    k = cur
                    if k == '12-2016' and n == '49' and not tied and re.match(r'(?:ގެ|ގައިވާ)\s*ހާލަތ', undot(text)[m.end():m.end() + 14]):
                        k = 'constitution'      # "an art. 49 circumstance" is the Constitution's test for detention
                    if k and n in arts.get(k, ()):
                        out.append((k, n, tied))
                    elif not cur and not named:
                        loose.append(n)
        return out, loose

    D, seen = {}, {}
    for g in (('caselaw.json', 'caselaw-more.json'), ('civ/caselaw.json', 'civ/caselaw-more.json')):
        have = set()
        for f in g:
            for c in json.loads((app / f).read_text()):
                q = re.sub(r'\s+', '', str(c.get('no') or c.get('cite') or '')).upper()
                if f.endswith('more.json') and (not q or q in have):
                    continue
                have.add(q)
                if c.get('court') in ('SC', 'HC'):
                    D.setdefault(c['id'], c)
    rows = json.loads((lib / 'index.json').read_text())['cases']
    key = lambda v: re.sub(r'\s+', '', str(v or '')).upper()
    byno = {}
    for r in rows:
        for v in (r[2], r[1]):
            if v:
                byno.setdefault(key(v), r[0])
    held = set(D) | {byno[key(v)] for c in D.values() for v in (c.get('no'), c.get('cite')) if key(v) in byno}
    more = {}
    for r in rows:
        if r[0] in held or not (r[1] or r[2]):
            continue
        court = r[3] or ('SC' if re.search(r'/SC[-/]|\bSC\b', r[2] + ' ' + r[1]) else 'HC' if 'HC' in r[2] + r[1] else '')
        D[r[0]] = dict(id=r[0], no=r[2] or r[1], court=court, date=r[4], hn=(det.get(r[0]) or {}).get('p') or [])
        more[r[0]] = [r[2] or r[1], court, r[4], r[9] or r[5], r[15]]
    out = collections.defaultdict(lambda: collections.defaultdict(dict))
    no_l = 0
    for cid, c in D.items():
        ys = re.findall(r'(?:19|20)\d\d', str(c.get('date') or '')) or re.findall(r'20\d\d', c.get('no') or '')
        year = int(ys[0]) if ys else 2100
        lst = (det.get(cid) or det.get(byno.get(key(c.get('no')))) or det.get(byno.get(key(c.get('cite')))) or {}).get('l') or []
        # a judgment naming the old Penal Code (1/81), Evidence Act (24/76) or Drugs Act: the law's bare name means the old one
        whole = ' '.join(lst + [h[1] if isinstance(h, list) else h for h in c.get('hn') or []])
        old = {k for k, p in OLD.items() if re.search(p, undot(whole))}
        ny = re.search(r'(?<!\d)20\d\d', str(c.get('no') or ''))
        if ny and int(ny.group(0)) < 2017:
            old.add('9-2014')       # charged before the new Penal Code (July 2015) as a rule
        cited = []
        for s in lst:
            r, _ = refs(s, year, old)
            cited += r
        no_l += not cited
        rs = []
        for i, h in enumerate(c.get('hn') or []):
            t = h[1] if isinstance(h, list) else h
            r, loose = refs(t, year, old)
            for n in loose:             # "ނ މާއްދާ" with no law named: only when the judgment's list has it in one law
                ks = {k for k, m, _ in cited if m == n}
                if len(ks) == 1:
                    r.append((ks.pop(), n, True))
            rs.append((i, r))
        # a bare number that this judgment ties to one other law belongs to that law
        home = collections.defaultdict(set)
        for k, n, tied in cited + [x for _, r in rs for x in r]:
            if tied:
                home[n].add(k)
        fix = lambda k, n, tied: next(iter(home[n])) if not tied and len(home[n]) == 1 else k
        for k, n, tied in cited:
            out[fix(k, n, tied)][n].setdefault(cid, set())
        for i, r in rs:
            for k, n, tied in r:
                out[fix(k, n, tied)][n].setdefault(cid, set()).add(i)

    MON = {m: i + 1 for i, m in enumerate('Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split())}

    def when(c):
        d = str(c.get('date') or '')
        m = re.match(r'(\d{4})-(\d\d)-(\d\d)', d)
        if m:
            return tuple(map(int, m.groups()))
        m = re.search(r'(?:(\d{1,2})\s+)?([A-Z][a-z]{2})[a-z]*\s+(\d{4})', d)
        if m:
            return int(m.group(3)), MON.get(m.group(2), 0), int(m.group(1) or 0)
        m = re.search(r'(\d{4})', d + ' ' + (c.get('no') or ''))
        return (int(m.group(1)) if m else 0, 0, 0)
    res = {}
    for k, A in out.items():
        res[k] = {}
        for n in sorted(A, key=lambda x: [int(y) for y in x.split('-')]):
            L = sorted(A[n].items(), key=lambda kv: (not kv[1], D[kv[0]]['court'] != 'SC', [-x for x in when(D[kv[0]])]))
            res[k][n] = [[cid, sorted(h)] if h else [cid] for cid, h in L]
    order = sorted(res, key=lambda k: -sum(len(v) for v in res[k].values()))
    used = {x[0] for A in res.values() for v in A.values() for x in v}
    j = {'built': datetime.date.today().isoformat(), 'n': len(D), 'laws': {k: res[k] for k in order},
         'names': {k: laws[k][:2] for k in order},
         'more': {i: m for i, m in more.items() if i in used}}
    (app / 'law-cases.json').write_text(json.dumps(j, ensure_ascii=False, separators=(',', ':')))
    return j


if __name__ == '__main__':
    app = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).resolve().parents[1] / 'app')
    j = build(app)
    ids = {x[0] for A in j['laws'].values() for v in A.values() for x in v}
    print(j['n'], 'judgments;', len(j['more']), 'only in the library;', len(ids), 'name an article;', len(j['laws']), 'laws;', sum(len(A) for A in j['laws'].values()), 'articles')
    for k in list(j['laws'])[:16]:
        A = j['laws'][k]
        top = sorted(A, key=lambda n: -len(A[n]))[:10]
        print(k, len(A), ' '.join('%s:%d/%d' % (n, len(A[n]), sum(len(x) > 1 for x in A[n])) for n in top))
