#!/usr/bin/env python3
"""Bring a newer Saeed Lex snapshot into app/lib-data without rebuilding it.

Usage: python3 -I tools/sync_saeedlex.py <legal-library-folder> <app-folder>

<legal-library-folder> is a folder made by the Qaziyya sync (sync-library.mjs):
catalog.json.gz, judgments/*.json.gz, laws/*.json.gz.

Only the judgments change here: new ones are added, the index rows and details
of changed ones are replaced, and texts not yet held go into new text shards.
The law shards and the index's law rows are left as they are, because later
builders (gazette laws, the Courts Act consolidation, the family laws) replaced
some of them with checked texts. Laws whose Saeed Lex text differs from the
library's are only listed, for a person to look at.
Afterwards the generated precedent lists are rebuilt (build_precedents.py), and the
precedents linked to procedure steps (build_proc_precedents.py). info.syncs records what each import added.
"""
import glob, gzip, hashlib, json, os, sys
from pathlib import Path

src, app = sys.argv[1], sys.argv[2]
out = os.path.join(app, 'lib-data')
NDET = 48
DET_KEYS = ('p', 'l', 'tr', 'j', 'n', 'en', 'hc', 'fi', 'vk', 'wt', 'wp', 'wd', 'wo', 'qa', 'sca', 'scl', 'lt', 'tp')
hsh = lambda s: int(hashlib.md5(s.encode()).hexdigest()[:6], 16) % NDET  # same as build_library.py


def load_gz(p):
    with gzip.open(p) as f:
        return json.load(f)


def load(name):
    with open(os.path.join(out, name), encoding='utf-8') as f:
        return json.load(f)


def dump(name, data):
    with open(os.path.join(out, name), 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, separators=(',', ':'))


cat = load_gz(os.path.join(src, 'catalog.json.gz'))
ix = load('index.json')
info = ix['info']
old_rows = {r[0]: r for r in ix['cases']}
dets = [load('d-%02d.json' % i) for i in range(info['dshards'])]
assert info['dshards'] == NDET

# texts held now, by shard
held = {}
for i in range(info['tshards']):
    for cid in load('t-%02d.json' % i):
        held[cid] = i

# texts to add: in the snapshot but not yet held
new_texts = {}
for p in glob.glob(os.path.join(src, 'judgments', '*.json.gz')):
    d = load_gz(p)
    if d['id'] not in held:
        new_texts[d['id']] = d.get('b') or []
shards, cur, size = [], {}, 0
for cid in sorted(new_texts):
    blob = len(json.dumps(new_texts[cid], ensure_ascii=False).encode())
    if cur and size + blob > 4_000_000:
        shards.append(cur); cur, size = {}, 0
    cur[cid] = new_texts[cid]; size += blob
if cur:
    shards.append(cur)
for n, s in enumerate(shards):
    i = info['tshards'] + n
    dump('t-%02d.json' % i, s)
    for cid in s:
        held[cid] = i

summ = cat.get('summaries') or {}
rows, touched, added, changed, published = [], set(), [], [], []
for x in cat['cases']:
    cid = x['id']
    k = hsh(cid)
    # a judgment added from the user's copy (add_judgment_texts.py) stays as it is until Saeed Lex has its own details
    if x.get('pending') and cid in old_rows and dets[k].get(cid, {}).get('up'):
        rows.append(old_rows[cid])
        continue
    d = {key: x[key] for key in DET_KEYS if x.get(key) not in (None, '', [], {})}
    if summ.get(cid):
        d['sum'] = summ[cid]
    # the text is still the user's copy: keep saying so, and keep a lower court put right until Saeed Lex changes it
    was = dets[k].get(cid, {})
    if was.get('up') or was.get('ut'):
        d['ut'] = 1
    if was.get('lcfix') and was['lcfix'][0] == (x.get('lc') or ''):
        d['lcfix'] = was['lcfix']
    if dets[k].get(cid) != d:
        dets[k][cid] = d
        touched.add(k)
    row = [cid, x.get('cit') or '', x.get('c') or '', x.get('court') or '', x.get('d') or '',
           x.get('cat') or '', x.get('a') or '', x.get('r') or '', x.get('t') or '', x.get('s') or '',
           x.get('o') or '', x.get('he') or '', x.get('i') or '', x.get('kw') or '', d['lcfix'][1] if 'lcfix' in d else x.get('lc') or '',
           k, held.get(cid, -1), x.get('u') or '', 1 if x.get('pending') else 0, len(x.get('tr') or [])]
    rows.append(row)
    if cid not in old_rows:
        added.append(cid)
    elif old_rows[cid] != row:
        changed.append(cid)
        if (old_rows[cid][18] and not row[18]) or (old_rows[cid][16] < 0 <= row[16]):
            published.append(cid)
kept = [r for cid, r in old_rows.items() if cid not in {r[0] for r in rows}]
rows += kept  # nothing is dropped: a judgment Saeed Lex no longer lists stays in the library
for k in sorted(touched):
    dump('d-%02d.json' % k, dets[k])

# laws: report only
law_diff = []
lshard_cache = {}
for l in cat['laws']:
    f = l.get('f')
    p = os.path.join(src, 'laws', '%s.json.gz' % f)
    row = next((r for r in ix['laws'] if r[2] == f), None)
    if not row or not os.path.exists(p) or row[4] < 0:
        continue
    if row[4] not in lshard_cache:
        lshard_cache[row[4]] = load('l-%02d.json' % row[4])
    if lshard_cache[row[4]].get(f) != load_gz(p):
        law_diff.append(f)

info.update(updated=cat.get('updated'), synced=cat.get('synced'), cases=len(rows),
            texts=sum(1 for r in rows if r[16] >= 0), tshards=info['tshards'] + len(shards))
# what each import brought, for the app's "New judgments" list (the last 12 imports)
if added or published:
    info['syncs'] = ([{'d': cat.get('updated'), 'added': added, 'published': published}] +
                     [x for x in info.get('syncs', []) if x.get('d') != cat.get('updated')])[:12]
ix['cases'] = rows
dump('index.json', ix)
print(json.dumps({'info': info, 'added': len(added), 'changed': len(changed), 'kept': len(kept),
                  'new_text_shards': len(shards), 'new_texts': len(new_texts), 'detail_shards': len(touched),
                  'laws_differing_from_saeedlex': len(law_diff)}, ensure_ascii=False))
if law_diff:
    print('Laws in the library that differ from Saeed Lex (left as they are):', ' '.join(law_diff))

import runpy
runpy.run_path(str(Path(__file__).with_name('build_precedents.py')))['build'](Path(app))
runpy.run_path(str(Path(__file__).with_name('build_proc_precedents.py')))['build'](Path(app))
