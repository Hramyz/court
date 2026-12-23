#!/usr/bin/env python3
"""Add the text and a prepared summary of judgments the library lists without them.

Usage: python3 -I tools/add_judgment_texts.py <app-folder> <prepared.json>

<prepared.json>: {library id: {"row": {column: value}, "det": {...}, "text": [blocks], "note": {r, d, c}}}
("row" columns, "det" and "text" are as in lib-data; "note" goes to prec-notes.json).
For judgments whose text the user supplied because Saeed Lex has not summarised them. Their details carry "up": 1,
so the reader says where they came from and sync_saeedlex.py keeps them until Saeed Lex has its own.
Afterwards the generated precedent lists are rebuilt.
"""
import json, re, runpy, sys
from pathlib import Path

app, src = Path(sys.argv[1]), Path(sys.argv[2])
lib = app / 'lib-data'
load = lambda p: json.loads(p.read_text(encoding='utf-8'))
dump = lambda p, d: p.write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

ix, new, notes = load(lib / 'index.json'), load(src), load(app / 'prec-notes.json')
info, rows = ix['info'], {r[0]: r for r in ix['cases']}
ti = info['tshards'] - 1
ts = load(lib / ('t-%02d.json' % ti))
for cid, x in new.items():
    row, det = rows[cid], x['det']
    dp = lib / ('d-%02d.json' % row[15])
    ds = load(dp)
    if row[16] >= 0 and not ds.get(cid, {}).get('up'):
        sys.exit('%s already has a published text' % cid)
    assert det.get('up') == 1 and det['p'] and det['j'] and x['text'], cid
    if row[16] < 0:
        info['texts'] += 1
        row[16] = ti
    for k, v in x['row'].items():
        row[int(k)] = v
    row[18] = 0
    ds[cid] = det
    dump(dp, ds)
    if row[16] == ti:
        ts[cid] = x['text']
    else:
        tp = lib / ('t-%02d.json' % row[16]); o = load(tp); o[cid] = x['text']; dump(tp, o)
    if x.get('note'):
        notes['notes'][cid] = x['note']
    pub = info['syncs'][0]
    if cid not in pub['added'] + pub['published']:
        pub['published'].append(cid)
dump(lib / ('t-%02d.json' % ti), ts)
dump(lib / 'index.json', ix)
dump(app / 'prec-notes.json', notes)
for b in ('build_precedents.py', 'build_proc_precedents.py'):
    runpy.run_path(str(Path(__file__).with_name(b)))['build'](app)
print(len(new), 'judgments; texts now', info['texts'])
