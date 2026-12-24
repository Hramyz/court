#!/usr/bin/env python3
"""Add the text and a prepared summary of judgments the library lists without them.

Usage: python3 -I tools/add_judgment_texts.py <app-folder> <prepared.json>

<prepared.json>: {library id: {"row": {column: value}, "det": {...}, "text": [blocks], "note": {r, d, c}}}
("row" columns, "det" and "text" are as in lib-data; "note" goes to prec-notes.json, under "noteId" when the checked
list (caselaw.json, civ/caselaw.json) has the judgment under its own id: the Precedents tab shows that entry, not the library's).
For judgments whose text the user supplied because Saeed Lex has not summarised them. Their details carry "up": 1,
so the reader says where they came from and sync_saeedlex.py keeps them until Saeed Lex has its own.
Where Saeed Lex has the details and only the text is missing, leave "det" out: its details stay and get "ut": 1
(the text is the user's copy). A lower court put right in "row" ("14") is kept in "lcfix" for later syncs.
A judgment the library does not list at all: give "new" instead of "row": the 14 columns after the id, up to the lower court
(HC and SC judgments then join the precedent lists; "CC"/"CV", Criminal and Civil Court, stay in the library only), with "det"
carrying "own": 1 (no Saeed Lex page to link to). "_notes" adds explanations to prec-notes.json: {note id: {r, d, c}}.
Afterwards the generated precedent lists are rebuilt.
"""
import hashlib, json, runpy, sys
from pathlib import Path

app, src = Path(sys.argv[1]), Path(sys.argv[2])
lib = app / 'lib-data'
load = lambda p: json.loads(p.read_text(encoding='utf-8'))
dump = lambda p, d: p.write_text(json.dumps(d, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')

ix, new, notes = load(lib / 'index.json'), load(src), load(app / 'prec-notes.json')
info, rows = ix['info'], {r[0]: r for r in ix['cases']}
ti = info['tshards'] - 1
ts = load(lib / ('t-%02d.json' % ti))
notes['notes'].update(new.pop('_notes', {}))
for cid, x in new.items():
    if 'new' in x and cid not in rows:
        assert len(x['new']) == 14 and x['det'].get('own') == 1, cid
        # same detail shard as build_library.py gives
        rows[cid] = [cid] + x['new'] + [int(hashlib.md5(cid.encode()).hexdigest()[:6], 16) % info['dshards'], -1, '', 0, 0]
        ix['cases'].append(rows[cid])
        info['cases'] += 1
        info['syncs'][0]['added'].append(cid)
    row, det = rows[cid], x.get('det')
    dp = lib / ('d-%02d.json' % row[15])
    ds = load(dp)
    old = ds.get(cid, {})
    if row[16] >= 0 and not (old.get('up') or old.get('ut')):
        sys.exit('%s already has a published text' % cid)
    if det is None:
        assert old.get('p') and row[10] and not old.get('up'), cid
        det = dict(old, ut=1)
        if '14' in x.get('row', {}):
            det['lcfix'] = [row[14], x['row']['14']] if 'lcfix' not in old else old['lcfix']
    else:
        assert det.get('up') == 1 and det['p'] and det['j'], cid
    assert x['text'], cid
    if row[16] < 0:
        info['texts'] += 1
        row[16] = ti
    for k, v in x.get('row', {}).items():
        row[int(k)] = v
    row[18] = 0
    ds[cid] = det
    dump(dp, ds)
    if row[16] == ti:
        ts[cid] = x['text']
    else:
        tp = lib / ('t-%02d.json' % row[16]); o = load(tp); o[cid] = x['text']; dump(tp, o)
    if x.get('note'):
        notes['notes'][x.get('noteId', cid)] = x['note']
    pub = info['syncs'][0]
    if cid not in pub['added'] + pub['published']:
        pub['published'].append(cid)
dump(lib / ('t-%02d.json' % ti), ts)
dump(lib / 'index.json', ix)
dump(app / 'prec-notes.json', notes)
for b in ('build_precedents.py', 'build_proc_precedents.py'):
    runpy.run_path(str(Path(__file__).with_name(b)))['build'](app)
print(len(new), 'judgments; texts now', info['texts'])
