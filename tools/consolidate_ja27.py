"""The Courts Act (22/2010) as amended by Law 27/2026 (5th amendment, in force 21 Dec 2026).

Base: the 4th-amendment consolidation on mvlaw.gov.mv (tools/mvlaw_act.py). Each of sections 1 to 85 of Law 27/2026
(sources/typed/2026-L-27.txt, from the gazette's Word file) is applied in order: a section, item, opening words or
heading replaced, added or removed; Part 3 of Chapter 4 added; Chapters 8 and 9 replaced, Chapter 10 added, the old
Chapter 10 renumbered 11 with ss.95-99 becoming 104, 108-111; the schedules amended. Every section touched carries
a note naming the section of Law 27/2026 that changed it. This is Qaziyya's own consolidation: mvlaw had not
published one when it was made.

  python3 -I tools/consolidate_ja27.py MVLAW_PAGE_OR_ID OUT.json [--report REPORT.txt]
"""
import json, re, sys, copy, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mvlaw_act import fetch, convert  # noqa: E402

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = os.path.join(ROOT, 'sources', 'typed', '2026-L-27.txt')
ORD = {8: 'އަށްވަނަ ބާބު', 9: 'ނުވަވަނަ ބާބު', 10: 'ދިހަވަނަ ބާބު', 11: 'އެގާރަވަނަ ބާބު'}
LET = 'ހށނރބޅކއވމފދތލގޏސޑޒޓޔޕޖޗ'
TERM = ('.', '؛', ':')
SECNUM = r'\d+(?:-\d+)?'


def amendments():
    L = [l.strip() for l in open(SRC, encoding='utf-8') if l.strip() and not re.match(r'^Page \d+$', l.strip())]
    out, cur = {}, 0
    for l in L:
        m = re.match(r'^(\d+)\. (.*)$', l)
        if m and int(m.group(1)) == cur + 1 and re.match(r'(ބުނެވިދިޔަ|މި ޤާނޫނ|\(ހ\) މި ޤާނޫނ)', m.group(2)):
            cur += 1
            out[cur] = {'instr': m.group(2), 'lines': []}
        elif cur:
            out[cur]['lines'].append(l)
    return out


def tokens(lines):
    """the inserted text as tokens: chap / title / head / sec / sub / item / para"""
    T = []
    split = []
    for l in lines:      # a heading and "N." on one line (the gazette's two columns run together)
        m = re.match(r'^([^\d.()]{3,90}?) (' + SECNUM + r'\. .*)$', l)
        split += [m.group(1), m.group(2)] if m else [l]
    for l in split:
        m = re.match(r'^(' + SECNUM + r')\.\s*(?:\(([^\s()]{1,3})\)\s*)?(.*)$', l)
        ms = re.match(r'^\(([\u0780-\u07a5])\)\s*(.*)$', l)
        mi = re.match(r'^\((\d+)\)\s*(.*)$', l)
        mr = re.match(r'^([ivx]+)\.\s*(.*)$', l)
        if re.fullmatch(r'\S+ވަނަ ބާބު', l) or re.match(r'^\d+ ވަނަ ބައި:', l) or re.fullmatch(r'ޖަދުވަލު \d+', l):
            T.append(['chap', l])
        elif T and T[-1][0] == 'chap' and not m and (re.fullmatch(r'\S+ވަނަ ބާބު', T[-1][1]) or T[-1][1].startswith('ޖަދުވަލު')):
            T.append(['title', l])
        elif m:
            T.append(['sec', m.group(1), m.group(2) or '', m.group(3)])
        elif ms:
            T.append(['sub', ms.group(1), ms.group(2)])
        elif mi:
            T.append(['item', mi.group(1), mi.group(2)])
        elif mr:
            T.append(['roman', mr.group(1), mr.group(2)])
        else:
            prev = T[-1] if T else None
            if prev and prev[0] in ('sec', 'sub', 'item', 'roman', 'para') and (not prev[-1].endswith(TERM) or l.startswith('އަދި ')):
                prev[-1] = prev[-1] + ' ' + l          # a paragraph carried over a page
            else:
                T.append(['para', l])
    # an unlabeled line just before a section is that section's heading
    for i, t in enumerate(T):
        nx = T[i + 1] if i + 1 < len(T) else None
        if t[0] == 'para' and nx and (nx[0] == 'sec' or (nx[0] == 'sub' and nx[1] == 'ހ' and i > 0)):
            t[0] = 'head'
    return T


def rows(T):
    out = []
    for t in T:
        if t[0] == 'sec':
            out.append([t[2], '', 0, t[3]] if t[2] else ['', '', 0, t[3]])
        elif t[0] == 'sub':
            out.append([t[1], '', 0, t[2]])
        elif t[0] == 'item':
            out.append(['', t[1], 1, t[2]])
        elif t[0] == 'roman':
            out.append(['', t[1], 2, t[2]])
        elif t[0] == 'para':
            out.append(['', '', 0, t[1]])
    return out


def new_sections(T, chap):
    """tokens that hold whole sections -> section dicts (a heading, then 'N.' and its items)"""
    S, head = [], ''
    for i, t in enumerate(T):
        if t[0] == 'head':
            head = t[1]
            # a heading followed by a bare item: the gazette left the section number out (s.106)
            if i + 1 < len(T) and T[i + 1][0] == 'sub' and S:
                n = str(int(S[-1]['n']) + 1)
                S.append({'n': n, 'h': head, 'c': chap, 'p': [], 'en': 'Section ' + n, 'gap': True})
                head = ''
        elif t[0] == 'sec':
            S.append({'n': t[1], 'h': head, 'c': chap, 'p': rows([t]), 'en': 'Section ' + t[1]})
            head = ''
        elif S and t[0] in ('sub', 'item', 'roman', 'para'):
            S[-1]['p'] += rows([t])
    return S


class Act:
    def __init__(self, conv):
        self.chapters = copy.deepcopy(conv['chapters'])
        self.secs = copy.deepcopy(conv['sections'])
        self.log = []
        self.flags = []

    def idx(self, n):
        for i, s in enumerate(self.secs):
            if s['n'] == n:
                return i
        raise KeyError('no section ' + n)

    def sec(self, n):
        return self.secs[self.idx(n)]

    def old(self, n):
        """a section of the old Chapter 10 (now 11), whose numbers the new Chapter 9 reuses"""
        c = next(c['n'] for c in self.chapters if c['o'] == ORD[11])
        return next(s for s in self.secs if s['c'] == c and s['n'] == n)

    def mark(self, s, k):
        s.setdefault('by', []).append(k)

    @staticmethod
    def block(p, letter, lvl=0):
        """the rows of item (letter) at level lvl: from its row to the next row at the same level"""
        i = next(j for j, r in enumerate(p) if r[0] == letter and r[2] == lvl)
        k = i + 1
        while k < len(p) and not (p[k][2] <= lvl and (p[k][0] or p[k][1] == '')):
            k += 1
        return i, k

    @staticmethod
    def nblock(p, num):
        """a numbered item (schedules): from its row to the next numbered row at level 0"""
        i = next(j for j, r in enumerate(p) if r[1] == num and not r[0])
        lv = p[i][2]
        k = i + 1
        while k < len(p) and not (p[k][2] <= lv and p[k][1]):
            k += 1
        return i, k


def apply(act, A):
    for k in range(1, 86):
        a = A[k]; ins = a['instr']; T = tokens(a['lines']); R = rows(T)
        head = next((t[1] for t in T if t[0] == 'head'), None)
        done = None
        m = re.match(r'ބުނެވިދިޔަ ޤާނޫނުގެ (' + SECNUM + r') ވަނަ މާއްދާ', ins)
        n = m.group(1) if m else None
        if k == 2:      # s.6 heading and (ހ)
            s = act.sec('6'); s['h'] = ' '.join(t[1] for t in T if t[0] in ('head', 'para')) or s['h']
            i, j = act.block(s['p'], 'ހ'); s['p'][i:j] = [r for r in R if r[0]]; act.mark(s, k); done = 'heading and (ހ) of s.6'
        elif k in (10, 25, 63):   # opening words
            s = act.sec(n); i = next(j for j, r in enumerate(s['p']) if not r[0] and not r[1])
            s['p'][i] = R[0]; act.mark(s, k); done = 'opening words of s.' + n
        elif k == 43:   # s.53 (ހ) and (ށ)
            s = act.sec('53'); i, _ = act.block(s['p'], 'ހ'); _, j = act.block(s['p'], 'ށ'); s['p'][i:j] = R
            act.mark(s, k); done = '(ހ) and (ށ) of s.53'
        elif k == 58:   # Part 3 of Chapter 4 after s.66-1
            act.chapters.append({'n': len(act.chapters) + 1, 'o': '', 't': next(t[1] for t in T if t[0] == 'chap')})
            c = len(act.chapters); new = new_sections(T, c)
            at = act.idx('66-1') + 1; act.secs[at:at] = new
            for s in new: act.mark(s, k); s['new'] = True
            done = 'Part 3 of Chapter 4: ' + ', '.join(s['n'] for s in new)
        elif k in (70, 71):   # Chapter 8 / 9 replaced
            num = 8 if k == 70 else 9
            ci = next(c['n'] for c in act.chapters if c['o'] == ORD[num])
            ch = next(c for c in act.chapters if c['n'] == ci)
            ch['t'] = next(t[1] for t in T if t[0] == 'title')
            old = [s['n'] for s in act.secs if s['c'] == ci]
            at = act.idx(old[0]); act.secs = [s for s in act.secs if s['c'] != ci]
            new = new_sections(T, ci); act.secs[at:at] = new
            for s in new: act.mark(s, k)
            done = 'Chapter %d replaced: ss.%s gone, ss.%s' % (num, '-'.join([old[0], old[-1]]), ', '.join(s['n'] for s in new))
        elif k == 72:   # new Chapter 10 after Chapter 9
            c9 = next(c['n'] for c in act.chapters if c['o'] == ORD[9])
            act.chapters.append({'n': len(act.chapters) + 1, 'o': ORD[10] + ' (އާ)', 't': next(t[1] for t in T if t[0] == 'title')})
            c = len(act.chapters); new = new_sections(T, c)
            at = max(i for i, s in enumerate(act.secs) if s['c'] == c9) + 1; act.secs[at:at] = new
            for s in new: act.mark(s, k); s['new'] = True
            done = 'Chapter 10 added: ' + ', '.join(s['n'] for s in new)
        elif k == 73:
            ch = next(c for c in act.chapters if c['o'] == ORD[10]); ch['o'] = ORD[11]
            nc = next(c for c in act.chapters if c['o'] == ORD[10] + ' (އާ)'); nc['o'] = ORD[10]
            done = 'old Chapter 10 is Chapter 11'
        elif k == 74:   # s.95 -> 104, then 105-107 added
            s = act.old('95'); s['n'] = '104'; s['en'] = 'Section 104'; s['was'] = '95'; act.mark(s, k)
            new = new_sections(T, s['c']); at = act.secs.index(s) + 1; act.secs[at:at] = new
            for x in new: act.mark(x, k); x['new'] = True
            done = 's.95 is s.104; added ' + ', '.join(x['n'] for x in new)
        elif k == 75:   # s.96 -> 108, replaced
            s = act.old('96'); new = new_sections(T, s['c'])[0]; new['was'] = '96'; act.secs[act.secs.index(s)] = new
            act.mark(new, k); done = 's.96 is s.108, new text'
        elif k == 76:   # 97-99 -> 109-111
            for o, nn in (('97', '109'), ('98', '110'), ('99', '111')):
                s = act.old(o); s['n'] = nn; s['en'] = 'Section ' + nn; s['was'] = o; act.mark(s, k)
            done = 'ss.97-99 are ss.109-111'
        elif 77 <= k <= 83:   # schedules
            sch = 'sch' + re.search(r'ޖަދުވަލު (\d)', ins).group(1); s = act.sec(sch)
            numT = [t for t in T if t[0] == 'sec']
            lv = next((r[2] for r in s['p'] if r[1] and not r[0]), 0)
            newrows = [['', t[1], lv, t[3]] for t in numT]
            mn = re.search(r'\((\d+)\) ވަނަ ނަންބަރު', ins)
            if 'ފެށޭ ޢިބާރާތް' in ins:
                i = next(j for j, r in enumerate(s['p']) if not r[0] and not r[1]); s['p'][i] = ['', '', 0, R[0][3]]
                done = sch + ' opening words'
            elif 'ފަހަތަށް' in ins:
                _, j = act.nblock(s['p'], mn.group(1)); s['p'][j:j] = newrows
                done = sch + ' added after (%s): %s' % (mn.group(1), ', '.join(r[1] for r in newrows))
            elif 'އުނިކުރުން' in ins:
                i, j = act.nblock(s['p'], mn.group(1)); del s['p'][i:j]; done = sch + ' (%s) removed' % mn.group(1)
            else:
                i, j = act.nblock(s['p'], mn.group(1)); s['p'][i:j] = newrows; done = sch + ' (%s) replaced' % mn.group(1)
            act.mark(s, k)
        elif k in (84, 85):   # Schedules 4 and 5 replaced
            sch = 'sch4' if k == 84 else 'sch5'; s = act.sec(sch)
            s['h'] = next(t[1] for t in T if t[0] == 'title')
            p = []
            for t in T:
                if t[0] == 'sec':
                    p.append(['', t[1], 0, t[3]])
                elif t[0] == 'sub':
                    p.append([t[1], '', 1, t[2]])
                elif t[0] in ('para', 'head'):
                    p.append(['', '', 0, t[1]])
            s['p'] = p; act.mark(s, k); done = sch + ' replaced'
        elif re.search(r'ވަނަ މާއްދާ އުނިކުރުން', ins):
            act.secs.pop(act.idx(n)); done = 's.%s removed' % n
            act.log.append((k, ins, done)); continue
        elif re.search(r'ވަނަ މާއްދާ އަންނަނިވި ގޮތަށް', ins):
            s = act.sec(n); new = new_sections(T, s['c'])
            if len(new) != 1: raise ValueError('s.%d: %d sections' % (k, len(new)))
            if not new[0]['h']: new[0]['h'] = s['h']
            act.secs[act.idx(n)] = new[0]; act.mark(new[0], k); done = 's.%s replaced' % n
        elif re.search(r'ވަނަ މާއްދާގެ ފަހަތަށް', ins):
            s = act.sec(n); new = new_sections(T, s['c']); at = act.idx(n) + 1; act.secs[at:at] = new
            for x in new: act.mark(x, k); x['new'] = True
            done = 'after s.%s added %s' % (n, ', '.join(x['n'] for x in new))
        else:
            ms = re.search(r'ވަނަ މާއްދާގެ \(([\u0780-\u07a5])\)', ins); y = ms.group(1); s = act.sec(n)
            if 'އުނިކުރުން' in ins:
                i, j = act.block(s['p'], y); del s['p'][i:j]; done = 's.%s (%s) removed' % (n, y)
            elif 'ފަހަތަށް' in ins:
                _, j = act.block(s['p'], y)
                if k == 12 and R[0][0] == 'ހ':   # gazette misprint: the new item after (ށ) is labelled (ހ)
                    nxt = '1-' + y
                    R[0][0] = nxt; act.flags.append('s.18: Law 27/2026 s.12 prints the new item as (ހ); placed as (%s), after (ށ)' % nxt)
                s['p'][j:j] = R; done = 's.%s: after (%s) added %s' % (n, y, ', '.join('(' + r[0] + ')' for r in R if r[0]))
            else:
                i, j = act.block(s['p'], y); s['p'][i:j] = R; done = 's.%s (%s) replaced' % (n, y)
            act.mark(s, k)
        act.log.append((k, ins, done))
    return act


def build(src=os.path.join(ROOT, 'sources', 'mvlaw', '119.json')):
    """src: the stored conversion (json), a saved mvlaw page or a consolidation id"""
    conv = json.load(open(src, encoding='utf-8')) if str(src).endswith('.json') else convert(fetch(src))
    act = apply(Act(conv), amendments())
    for s in act.secs:
        by = s.pop('by', None)
        if by:
            verb = ('އިތުރުކުރެވިފައި' if s.get('new') else
                    'ނަންބަރު ބަދަލުކުރެވިފައި' if s.get('was') and s['n'] != '108' else 'އިޞްލާޙުކުރެވިފައި')
            was = 'ކުރިން %s ވަނަ މާއްދާ. ' % s['was'] if s.get('was') else ''
            s['note'] = '(%sޤާނޫނު ނަންބަރު 27/2026 ގެ %s ވަނަ މާއްދާއިން %s)' % (was, '، '.join(map(str, by)), verb)
            s['amend'] = by
        s.pop('gap', None); s.pop('new', None)
    # chapters numbered in the order the sections now run
    order = []
    for x in act.secs:
        if x['c'] not in order: order.append(x['c'])
    order = [c for c in order if c]
    ren = {o: i + 1 for i, o in enumerate(order)}
    ren[0] = 0
    act.chapters = sorted([dict(c, n=ren[c['n']]) for c in act.chapters if c['n'] in ren], key=lambda c: c['n'])
    for x in act.secs: x['c'] = ren[x['c']]
    return act, conv


def main(src, out, report=None):
    act, conv = build(src)
    json.dump({'chapters': act.chapters, 'sections': act.secs, 'base': conv['name'], 'base_id': conv['consolidation_id']},
              open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    lines = ['%2d  %s' % (k, d) for k, _, d in act.log] + ['NOTE ' + f for f in act.flags]
    if report:
        open(report, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print(len(act.log), 'amendments applied;', len(act.secs), 'sections')


if __name__ == '__main__':
    a = sys.argv[1:]
    rep = a[a.index('--report') + 1] if '--report' in a else None
    main(a[0], a[1], rep)
