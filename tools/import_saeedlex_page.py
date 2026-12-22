#!/usr/bin/env python3
"""Add judgments to app/lib-data from their saved Saeed Lex pages.

Usage: python3 -I tools/import_saeedlex_page.py <app-folder> <category> <page.html> [...]

For the few judgments Saeed Lex adds between two library snapshots (sync_saeedlex.py).
The file name must start with the judgment's id (.../c/<id>/ saved as <id>.html).
Only the published page is read: number, parties, date, lower court, summary, headnotes
with their paragraphs, laws cited, judges, lawyers and the judgment text.
"""
import hashlib, html, json, re, runpy, sys
from pathlib import Path

app, cat = Path(sys.argv[1]), sys.argv[2]
lib = app / 'lib-data'
MON = {'ޖެނުއަރީ': 1, 'ފެބުރުއަރީ': 2, 'މާރިޗު': 3, 'މާޗް': 3, 'އެޕްރީލް': 4, 'މޭ': 5, 'މެއި': 5, 'ޖޫން': 6, 'ޖުލައި': 7,
       'އޮގަސްޓް': 8, 'ސެޕްޓެމްބަރު': 9, 'އޮކްޓޫބަރު': 10, 'ނޮވެމްބަރު': 11, 'ޑިސެމްބަރު': 12}
load = lambda n: json.loads((lib / n).read_text(encoding='utf-8'))
dump = lambda n, d: (lib / n).write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
clean = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()


def section(s, sid):
    m = re.search(r'<section id="%s".*?</section>' % sid, s, re.S)
    return m.group(0) if m else ''


ix = load('index.json')
info, have = ix['info'], {r[0] for r in ix['cases']}
for f in map(Path, sys.argv[3:]):
    cid, s = f.stem, f.read_text(encoding='utf-8')
    if cid in have:
        print('already in the library:', cid); continue
    title = clean(re.search(r'<title>(.*?)</title>', s, re.S).group(1))
    no, rest = title.split(' — ', 1)
    a, r = rest.rsplit(' · ', 1)[0].split(' ވ. ', 1)
    text = clean(re.sub(r'(</(?:p|h\d|li|div|section|span)>)', r'\1 ', s))
    d, mon, y = re.search(r'ހައިކޯޓު · (\d+) (\S+) (\d{4})', text).groups()
    date = '%s-%02d-%02d' % (y, MON[mon], int(d))
    dl = {clean(k): clean(v) for k, v in re.findall(r'<dt>(.*?)</dt><dd>(.*?)</dd>', s, re.S)}
    part = lambda h: dl.get(h, '')
    ppl = lambda h: [x.strip() for x in part(h).split('،') if x.strip()]
    outcome = clean((re.search(r'</span><p>(.*?)</p>', section(s, 'js-disp'), re.S) or [0, ''])[1])
    heads = []
    for h in re.findall(r'<div class="hn".*?<div class="hnf">.*?</span>', section(s, 'js-hn'), re.S):
        t = clean(re.search(r'<p><span class="hnn">HN\d+</span>(.*?)</p>', h, re.S).group(1))
        p = re.search(r'<span class="muted">(ޕެރ\..*?)</span>', h)
        heads.append(t + (' (%s)' % clean(p.group(1)) if p else ''))
    laws = [clean(x) for x in re.findall(r'<li>(.*?)</li>', section(s, 'js-law'), re.S)]
    body = re.search(r'<div class="jtx"[^>]*>(.*?)</div>', s, re.S).group(1)
    txt = []
    for tag, inner in re.findall(r'<(h3|h4|p|li)[^>]*>(.*?)</\1>', body, re.S):
        m = re.match(r'<a class="pn"[^>]*>(\d+)</a>', inner)
        t = clean(inner[m.end():] if m else inner)
        txt.append(['h', t] if tag[0] == 'h' else [tag, t] + ([int(m.group(1))] if m else []))
    pdf = re.search(r'href="(http[^"]+\.pdf)"', s)
    lower = re.search(r'ދަށު ކޯޓު:\s*(.*?)\s*(?:ބާވަތް|</p>)', text)
    kw = [clean(x) for x in re.findall(r'<a[^>]*>(.*?)</a>', section(s, 'js-kw'), re.S)]
    det = {'p': heads, 'l': laws, 'j': ppl('ބެންޗު'), 'vk': {'a': ppl('އިސްތިއުނާފުކުރި ފަރާތުގެ ވަކީލުން'), 'r': ppl('ޖަވާބުދާރީވި ފަރާތުގެ ވަކީލުން')},
           'sum': {'lower': part('ކޯޓަށް އައި ގޮތް'), 'facts': part('ވާޤިޢާ'), 'args': part('ޚަޞްމުންގެ ހުށަހެޅުންތައް'), 'reasons': part('ކޯޓުގެ ސަބަބުތައް')}}
    k = int(hashlib.md5(cid.encode()).hexdigest()[:6], 16) % info['dshards']
    ds = load('d-%02d.json' % k); ds[cid] = det
    ti = info['tshards'] - 1
    ts = load('t-%02d.json' % ti); ts[cid] = txt
    row = [cid, '', no, '', date, cat, a, r, 'ޙުކުމް', next((k for k in kw if k != cat), ''), outcome, '', part('ކޯޓުން ނިންމަން ޖެހުނު ސުވާލު'),
           ', '.join(kw), lower.group(1) if lower else '', k, ti, pdf.group(1) if pdf else '', 0, 0]
    assert heads and txt and laws and outcome and row[12] and det['j'], (cid, len(heads), len(txt), len(laws), outcome[:40], row[12][:40], det['j'])
    dump('d-%02d.json' % k, ds); dump('t-%02d.json' % ti, ts)
    ix['cases'].insert(0, row); have.add(cid)
    info['cases'] += 1; info['texts'] += 1; info['updated'] = max(info['updated'], date)
    syn = info.setdefault('syncs', [])
    # New judgments and Today show the latest batch: a page imported by hand joins it, so the unread ones stay in view
    if not syn:
        syn.append({'d': date, 'added': [], 'published': []})
    syn[0]['d'] = max(syn[0]['d'], date)
    syn[0]['added'].append(cid)
    print(json.dumps(row, ensure_ascii=False)); print(json.dumps(det, ensure_ascii=False)[:3500]); print(len(txt), txt[:2], txt[-1])
dump('index.json', ix)
for b in ('build_precedents.py', 'build_proc_precedents.py'):
    runpy.run_path(str(Path(__file__).with_name(b)))['build'](app)
