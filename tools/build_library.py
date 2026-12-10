#!/usr/bin/env python3
"""Build Qaziyya's legal-library files (app/lib-data/) from a Saeed Lex snapshot.

Usage: python3 -I tools/build_library.py <qaziyya-folder> <app-folder>

<qaziyya-folder> is the self-hosted Qaziyya project that holds .legal-library/
(catalog.json.gz, laws/*.json.gz, judgments/*.json.gz) and the uploaded laws
(src/imported-laws.json, public|dist/imported-laws/*.txt).

The texts are copied as published. The page converts law texts to the
Dhivehi Academy's undotted spelling when it shows them.
"""
import gzip, json, os, sys, glob, hashlib

src, app = sys.argv[1], sys.argv[2]
out = os.path.join(app, 'lib-data')
os.makedirs(out, exist_ok=True)
for f in glob.glob(os.path.join(out, '*.json')):
    os.remove(f)

def load(p):
    with gzip.open(p) as f:
        return json.load(f)

def dump(name, data):
    with open(os.path.join(out, name), 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
    return os.path.getsize(os.path.join(out, name))

lib = os.path.join(src, '.legal-library')
cat = load(os.path.join(lib, 'catalog.json.gz'))

# ---- judgment texts, packed into shards of about 4 MB ----
texts = {}
for p in glob.glob(os.path.join(lib, 'judgments', '*.json.gz')):
    d = load(p)
    texts[d['id']] = d.get('b') or []
shard_of_text, shards, cur, size = {}, [], {}, 0
for cid in sorted(texts):
    blob = len(json.dumps(texts[cid], ensure_ascii=False).encode())
    if cur and size + blob > 4_000_000:
        shards.append(cur); cur, size = {}, 0
    cur[cid] = texts[cid]; size += blob
if cur:
    shards.append(cur)
for i, s in enumerate(shards):
    for cid in s:
        shard_of_text[cid] = i
    dump('t-%02d.json' % i, s)

# ---- details (headnotes, laws cited, treatment, bench, summaries): 48 shards by hash ----
NDET = 48
det = [dict() for _ in range(NDET)]
hsh = lambda s: int(hashlib.md5(s.encode()).hexdigest()[:6], 16) % NDET
summ = cat.get('summaries') or {}
rows = []
for x in cat['cases']:
    cid = x['id']
    k = hsh(cid)
    d = {key: x[key] for key in ('p', 'l', 'tr', 'j', 'n', 'en', 'hc', 'fi', 'vk', 'wt', 'wp', 'wd', 'wo', 'qa', 'sca', 'scl', 'lt', 'tp') if x.get(key) not in (None, '', [], {})}
    s = summ.get(cid)
    if s:
        d['sum'] = s
    det[k][cid] = d
    # compact index row: what the search reads and the list shows
    rows.append([
        cid, x.get('cit') or '', x.get('c') or '', x.get('court') or '', x.get('d') or '',
        x.get('cat') or '', x.get('a') or '', x.get('r') or '', x.get('t') or '', x.get('s') or '',
        x.get('o') or '', x.get('he') or '', x.get('i') or '', x.get('kw') or '', x.get('lc') or '',
        k, shard_of_text.get(cid, -1), x.get('u') or '', 1 if x.get('pending') else 0,
        len(x.get('tr') or []),
    ])
for i, d in enumerate(det):
    dump('d-%02d.json' % i, d)

# ---- laws, packed into shards of about 1.5 MB ----
laws = {}
for p in glob.glob(os.path.join(lib, 'laws', '*.json.gz')):
    d = load(p)
    laws[os.path.basename(p)[:-8]] = d
lshard, lcur, lsize, lrows, li = [], {}, 0, [], 0
order = sorted(laws)
for f in order:
    blob = len(json.dumps(laws[f], ensure_ascii=False).encode())
    if lcur and lsize + blob > 1_500_000:
        lshard.append(lcur); lcur, lsize = {}, 0
    lcur[f] = laws[f]; lsize += blob
if lcur:
    lshard.append(lcur)
where = {}
for i, s in enumerate(lshard):
    for f in s:
        where[f] = i
    dump('l-%02d.json' % i, s)
for l in cat['laws']:
    f = l.get('f')
    lrows.append([l.get('k'), l.get('t'), f, l.get('n', 0), where.get(f, -1)])

# ---- uploaded laws (extracted text only) ----
up = []
idx = json.load(open(os.path.join(src, 'src', 'imported-laws.json'), encoding='utf-8'))
for e in idx:
    txt = ''
    for d in ('public', 'dist'):
        p = os.path.join(src, d, 'imported-laws', e['id'] + '.txt')
        if os.path.exists(p):
            txt = open(p, encoding='utf-8', errors='replace').read(); break
    up.append({'id': e['id'], 'title': e.get('title') or e.get('name'), 'number': e.get('number') or '', 'note': e.get('note') or '', 'file': e.get('name') or '', 'text': txt})
dump('uploaded.json', up)

info = {'updated': cat.get('updated'), 'synced': cat.get('synced'), 'cases': len(rows), 'texts': len(texts),
        'laws': len(lrows), 'tshards': len(shards), 'dshards': NDET, 'lshards': len(lshard), 'uploaded': len(up)}
n = dump('index.json', {'info': info, 'cases': rows, 'laws': lrows})
dump('laws.json', lrows)  # the small list the procedure checklists read to find a law's text
print(json.dumps(info), 'index bytes', n)
tot = sum(os.path.getsize(p) for p in glob.glob(os.path.join(out, '*.json')))
print('files', len(glob.glob(os.path.join(out, '*.json'))), 'total MB', round(tot / 1e6, 1))

# Keep the criminal bench desk and research library on the same snapshot.
import runpy
from pathlib import Path
runpy.run_path(str(Path(__file__).with_name('build_precedents.py')))['build'](Path(app))
