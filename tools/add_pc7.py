#!/usr/bin/env python3
"""Law 33/2026 (7th amendment to the Penal Code 9/2014, in force 23 Dec 2026) in the judgment page's own copy of the
Penal Code (app/act.json, key 'pc'): articles 218, 310 and 616, from sources/gazette/pc-7th.txt.

Usage: python3 -I tools/add_pc7.py

218 and 310 show the new wording first and the earlier wording under it, each under a line with its dates, because the
earlier wording governs offences committed before 23 Dec 2026. The dates are lines of the text itself, so they also
reach the drafting. 616 keeps its earlier paragraphs and gains (n), (r) and (b). Only these three articles and the
description of the law change. A second run changes nothing.
"""
import json, os, re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'sources', 'gazette', 'pc-7th.txt')
ACT = os.path.join(ROOT, 'app', 'act.json')
NEW = '23 ޑިސެންބަރު 2026 އިން ފެށިގެން ހިންގާ ކުށްތަކަށް އަމަލުކުރާނެ ލަފުޒު (7 ވަނަ އިސްލާހު، ގާނޫނު ނަންބަރު 33/2026):'
OLD = '23 ޑިސެންބަރު 2026 ގެ ކުރިން ހިންގާފައިވާ ކުށްތަކަށް އަމަލުކުރާނެ ކުރީގެ ލަފުޒު:'
ADDED = '(ނ)، (ރ) އަދި (ބ) އަކުރު އިތުރުކޮށްފައިވަނީ 7 ވަނަ އިސްލާހު (ގާނޫނު ނަންބަރު 33/2026) ންނެވެ. އެ އަކުރުތަކަށް އަމަލުކުރާނީ 23 ޑިސެންބަރު 2026 އިން ފެށިގެން ހިންގާ ކުށްތަކަށެވެ:'
NOTE = ('Changed by the 7th amendment (Law 33/2026), from the gazette of 23 Dec 2026. The new wording applies to offences '
        'committed on or after that day; for an earlier offence use the earlier wording, shown below it. The new text was '
        'read by computer from the gazette file: compare it with the gazette before quoting it.')
NOTE616 = ('Sub-sections (ނ), (ރ) and (ބ), on gambling, were added by the 7th amendment (Law 33/2026) and apply to acts '
           'committed on or after 23 Dec 2026. Their text was read by computer from the gazette file: compare it with the '
           'gazette before quoting it.')


def read():
    """{article: (heading, [[letter, number, level, text]])}, in act.json's own form"""
    out, cur = {}, None
    for line in open(SRC, encoding='utf-8'):
        line = line.strip()
        if not line or line.startswith('#'):
            continue
        m = re.match(r'== (\d+) \| (.*)$', line)
        if m:
            cur = out[m.group(1)] = (m.group(2), [])
            continue
        m = re.match(r'\(([^)]{1,4})\)\s*(.*)$', line)
        assert m, line[:80]
        mark, text = m.groups()
        if re.fullmatch(r'\d+', mark):
            cur[1].append(['', mark, 1, text])
        elif re.fullmatch(r'[ivx]+', mark):
            cur[1].append(['', mark, 2, text])
        elif len(re.findall('[ހ-ޥ]', mark)) == 2:      # doubled letters: a level below the roman numerals
            cur[1].append(['', mark, 3, text])
        else:
            cur[1].append([mark, '', 0, text])
    return out


def main():
    d = json.load(open(ACT, encoding='utf-8'))
    pc = next(x for x in d['laws'] if x['key'] == 'pc')
    by = {str(s['n']): s for s in pc['sections']}
    if any('33/2026' in p[3] for p in by['218']['p']):
        print('already done')
        return
    say = lambda t: ['', '', 0, t]
    for n, (head, lines) in read().items():
        s = by[n]
        s['h'] = head
        if n != '616':
            s['p'], s['note'] = [say(NEW)] + lines + [say(OLD)] + s['p'], NOTE
            continue
        s['p'], s['note'] = s['p'] + [say(ADDED)] + lines, NOTE616
    pc['state'] = pc['state'].replace('Amendments 1 to 5', 'Amendments 1 to 6').rstrip() + \
        ' Articles 218, 310 and 616 were brought up to the 7th amendment (Law 33/2026, in force 23 December 2026).'
    json.dump(d, open(ACT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    for n in ('218', '310', '616'):
        print(n, len(by[n]['p']), 'lines', sum(len(p[3]) + 2 * p[2] + 6 for p in by[n]['p']), 'characters')


main()
