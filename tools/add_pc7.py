#!/usr/bin/env python3
"""Law 33/2026 (7th amendment to the Penal Code 9/2014, in force 23 Dec 2026) in the judgment page's own copy of the
Penal Code (app/act.json, key 'pc'): articles 218, 310 and 616, from sources/gazette/pc-7th.txt.

Usage: python3 -I tools/add_pc7.py

218 and 310 show the new wording first and the earlier wording under it, each under a line with its dates, because the
earlier wording governs offences committed before 23 Dec 2026. The dates are lines of the text itself, so they also
reach the drafting. 616 keeps its earlier paragraphs and gains (n), (r) and (b). Only these three articles and the
description of the law change. 616's long definitions, (r)(3) to (10), go into an entry of their own right after it,
because the page gives the drafting at most 9,000 characters of law for one part and leaves out an article that does
not fit. A second run changes nothing.
"""
import json, os, re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'sources', 'gazette', 'pc-7th.txt')
ACT = os.path.join(ROOT, 'app', 'act.json')
NEW = '23 ޑިސެންބަރު 2026 އިން ފެށިގެން ހިންގާ ކުށްތަކަށް އަމަލުކުރާނެ ލަފުޒު (7 ވަނަ އިސްލާހު، ގާނޫނު ނަންބަރު 33/2026):'
OLD = '23 ޑިސެންބަރު 2026 ގެ ކުރިން ހިންގާފައިވާ ކުށްތަކަށް އަމަލުކުރާނެ ކުރީގެ ލަފުޒު:'
ADDED = '(ނ)، (ރ) އަދި (ބ) އަކުރު އިތުރުކޮށްފައިވަނީ 7 ވަނަ އިސްލާހު (ގާނޫނު ނަންބަރު 33/2026) ންނެވެ. އެ އަކުރުތަކަށް އަމަލުކުރާނީ 23 ޑިސެންބަރު 2026 އިން ފެށިގެން ހިންގާ ކުށްތަކަށެވެ:'
MORE = '(ރ) ގެ (3) އިން (10) އަށް (ޖުވާކުޅުމުގެ އާލާތާއި ޚިދުމަތުގެ މާނަ) މިތަނަކު ނުޖަހަމެވެ. މުޅި މާއްދާ ލައިބްރަރީގެ ގާނޫނު ނަންބަރު 9/2014 ގައި އެބަހުއްޓެވެ.'
NOTE = ('Changed by the 7th amendment (Law 33/2026), from the gazette of 23 Dec 2026. The new wording applies to offences '
        'committed on or after that day; for an earlier offence use the earlier wording, shown below it. The new text was '
        'read by computer from the gazette file: compare it with the gazette before quoting it.')
NOTE616 = ('Sub-sections (ނ), (ރ) and (ބ), on gambling, were added by the 7th amendment (Law 33/2026) and apply to acts '
           'committed on or after 23 Dec 2026. Their text was read by computer from the gazette file: compare it with the '
           'gazette before quoting it. (ރ)(3) to (10), the long definitions of gambling devices and services, are in '
           'the next entry (616-1) and in the Library.')
NOTE616B = ('Part of article 616, shown apart because of its length; the law has no article 616-1. Added by Law 33/2026 for '
            'acts on or after 23 Dec 2026. The drafting does not receive this entry by itself: when the judgment needs it, copy it from the Library into '
            '"Other law or precedent to cite". Read by computer from the gazette file: compare it with the gazette before quoting it.')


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
        r = next(i for i, p in enumerate(lines) if p[0] == 'ރ')
        a = next(i for i, p in enumerate(lines) if i > r and p[1] == '3')
        b = next(i for i, p in enumerate(lines) if p[0] == 'ބ')
        s['p'], s['note'] = s['p'] + [say(ADDED)] + lines[:a] + [say(MORE)] + lines[b:], NOTE616
        by['616-1'] = {'n': '616-1', 'h': 'ޖުވާކުޅުމުގެ އާލާތާއި ޚިދުމަތުގެ މާނަ', 'c': s['c'], 'p': lines[a:b],
                       'en': 'Section 616, sub-section (ރ)(3) to (10)',
                       'label': '616 ވަނަ މާއްދާގެ (ރ) ގެ (3) އިން (10) އަށް', 'note': NOTE616B}
        pc['sections'].insert(pc['sections'].index(s) + 1, by['616-1'])
    pc['state'] = pc['state'].replace('Amendments 1 to 5', 'Amendments 1 to 6').rstrip() + \
        ' Articles 218, 310 and 616 were brought up to the 7th amendment (Law 33/2026, in force 23 December 2026).'
    json.dump(d, open(ACT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    for n in ('218', '310', '616', '616-1'):
        print(n, len(by[n]['p']), 'lines', sum(len(p[3]) + 2 * p[2] + 6 for p in by[n]['p']), 'characters')


main()
