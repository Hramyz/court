"""Read a typed law or regulation from a Word file (.docx) into the library's section list.

Layout expected (as in the magistrate's corrected copies): Heading1 = title, Heading2 = number line,
centred lines = part/chapter titles, "N ވަނަ މާއްދާ - heading" = article, "(ހ) ..." = lettered item,
Word list paragraphs = numbered items (their numbers come from numbering.xml).
Sections: [level, num, head, text, '', ''] with 0 chapter, 1 article, 2 lettered item, 3+ numbered item.
"""
import re, sys, json, zipfile
from xml.etree import ElementTree as ET

W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
ART = re.compile(r'^(\d+(?:-\d+)?)\s*ވަނަ\s*މ\S*ދާ\s*[-–—:]?\s*(.*)$')
BARE = re.compile(r'^(\d+)\s+([^\d(].{2,100})$')     # "80 heading" with the words "ވަނަ މާއްދާ -" left out
SUB = re.compile(r'^\(([^\s()]{1,3})\)\s*(.*)$')
MONTHS = {'ޖަނަވަރީ': 1, 'ފެބުރުއަރީ': 2, 'ފެބްރުއަރީ': 2, 'މާރިޗު': 3, 'މާޗް': 3, 'އޭޕްރިލް': 4, 'އެޕްރީލް': 4, 'މެއި': 5, 'މޭ': 5,
          'ޖޫން': 6, 'ޖުލައި': 7, 'ޖުލާއި': 7, 'އޮގަސްޓު': 8, 'އޮގަސްޓް': 8, 'ސެޕްޓެމްބަރު': 9, 'ސެޕްޓެމްބަރ': 9,
          'އޮކްޓޫބަރު': 10, 'އޮކްޓޯބަރު': 10, 'ނޮވެމްބަރު': 11, 'ޑިސެމްބަރު': 12}


def numbering(z):
    """numId -> {ilvl: (fmt, lvlText, start)}"""
    try:
        root = ET.fromstring(z.read('word/numbering.xml'))
    except KeyError:
        return {}
    absn = {}
    for a in root.findall(W + 'abstractNum'):
        lv = {}
        for l in a.findall(W + 'lvl'):
            f = l.find(W + 'numFmt'); tx = l.find(W + 'lvlText'); st = l.find(W + 'start')
            lv[int(l.get(W + 'ilvl'))] = (f.get(W + 'val') if f is not None else 'decimal',
                                         tx.get(W + 'val') if tx is not None else '%1.',
                                         int(st.get(W + 'val')) if st is not None else 1)
        absn[a.get(W + 'abstractNumId')] = lv
    out = {}
    for n in root.findall(W + 'num'):
        a = n.find(W + 'abstractNumId').get(W + 'val'); lv = dict(absn.get(a, {}))
        for o in n.findall(W + 'lvlOverride'):
            s = o.find(W + 'startOverride')
            if s is not None and int(o.get(W + 'ilvl')) in lv:
                f, tx, _ = lv[int(o.get(W + 'ilvl'))]; lv[int(o.get(W + 'ilvl'))] = (f, tx, int(s.get(W + 'val')))
        out[n.get(W + 'numId')] = lv
    return out


def paragraphs(path):
    z = zipfile.ZipFile(path)
    nums = numbering(z)
    root = ET.fromstring(z.read('word/document.xml'))
    count = {}
    out = []
    for p in root.iter(W + 'p'):
        t = ''.join(x.text or '' for x in p.iter(W + 't')).strip()
        ppr = p.find(W + 'pPr')
        st = ppr.find(W + 'pStyle') if ppr is not None else None
        jc = ppr.find(W + 'jc') if ppr is not None else None
        np_ = ppr.find(W + 'numPr') if ppr is not None else None
        label, ilvl = '', None
        if np_ is not None and np_.find(W + 'numId') is not None and t:
            nid = np_.find(W + 'numId').get(W + 'val')
            il = np_.find(W + 'ilvl'); ilvl = int(il.get(W + 'val')) if il is not None else 0
            lv = nums.get(nid, {})
            if nid != '0' and ilvl in lv:
                c = count.setdefault(nid, {})
                fmt, tx, start = lv[ilvl]
                c[ilvl] = c.get(ilvl, start - 1) + 1
                for k in list(c):
                    if k > ilvl: del c[k]
                if fmt == 'bullet':
                    label = '•'
                else:
                    label = re.sub(r'%(\d)', lambda m: str(c.get(int(m.group(1)) - 1, lv.get(int(m.group(1)) - 1, ('', '', 1))[2])), tx)
            else:
                ilvl = None
        if t:
            out.append({'t': re.sub(r'\s+', ' ', t), 'style': st.get(W + 'val') if st is not None else '',
                        'center': jc is not None and jc.get(W + 'val') == 'center', 'label': label, 'ilvl': ilvl})
    return out


FILI = '\u07a6-\u07b0'
SWAP = re.compile(r'(^|\s)([' + FILI + r'])([\u0780-\u07a5])(?![' + FILI + r'])')


def unswap(t):
    """A vowel mark typed before its letter at the start of a word ("ިލބި" for "ލިބި"), as PDF-to-Word
    conversion leaves it: put it after the letter, where that letter has no mark of its own."""
    return SWAP.subn(lambda m: m.group(1) + m.group(3) + m.group(2), t)


def parse(path, insert=None, vocab=None):
    """-> (sections, info) ; info has title, number, in_force (ISO date or ''), notes (slips put right).
    insert: {text of the paragraph to put an article line before: (num, heading)} for a line missing from the file."""
    P = paragraphs(path)
    if is_gazette_layout(P):
        return parse_gazette(P, vocab)
    for before, (n, head) in (insert or {}).items():
        i = next(i for i, p in enumerate(P) if p['t'].startswith(before))
        P.insert(i, {'t': n + ' ވަނަ މާއްދާ - ' + head, 'style': '', 'center': False, 'label': '', 'ilvl': None})
    swapped = 0
    for p in P:
        p['t'], k = unswap(p['t']); swapped += k
    S, info = [], {'title': '', 'number': '', 'in_force': '', 'notes': []}
    if swapped:
        info['notes'].append('%d vowel marks typed before their letter were moved after it' % swapped)
    last = 0
    chap = []          # pending centred lines
    cur = None         # index of current article in S
    started = False

    def flush():
        nonlocal chap
        if chap:
            groups = []
            for c in chap:      # "ތިންވަނަ ބައި", "ފަސްވަނަ ބާބު" ... each start a heading of their own
                if re.search(r'(ބައި|ބާބު)\s*(:.*)?$', c) and len(c) < 40 or not groups:
                    groups.append([c])
                else:
                    groups[-1].append(c)
            for g in groups:
                S.append([0, g[0] if len(g) > 1 else '', ' · '.join(g[1:]) if len(g) > 1 else g[0], '', '', ''])
            chap = []

    for p in P:
        t = p['t']
        if p['style'] == 'Heading1' and not info['title']:
            info['title'] = t; continue
        if p['style'] == 'Heading2' and not info['number']:
            info['number'] = t.strip('()'); continue
        if p['center'] and not p['label']:
            m = re.search(r'(\d{1,2})\s+(\S+)\s+(\d{4})', t)
            if t.startswith('(') and m and MONTHS.get(m.group(2)):
                info['in_force'] = '%s-%02d-%02d' % (m.group(3), MONTHS[m.group(2)], int(m.group(1))); continue
            if t.startswith('(') and t.endswith(')') and not started:
                continue     # a note above the text
            chap.append(t); continue
        m = ART.match(t) if not p['label'] else None
        if not m and not p['label'] and started:
            b = BARE.match(t)
            if b and int(b.group(1)) == last + 1 and 'ވަނަ' not in b.group(2):
                m = b; info['notes'].append('article %s: the words "ވަނަ މާއްދާ -" are missing' % b.group(1))
        if m:
            n = m.group(1); v = int(n.split('-')[0])
            if '-' not in n and v <= last and v != last and str(last + 1).endswith(n):
                info['notes'].append('article %d is typed as "%s"' % (last + 1, n)); n = str(last + 1); v = last + 1
            flush(); started = True; last = max(last, v)
            S.append([1, n, m.group(2).strip(), '', '', '']); cur = len(S) - 1; continue
        if not started:
            if chap and p['style'] == '' and len(t) < 40 and not p['label']:
                chap.append(t); continue
            flush()
            if t in ('ގާނޫނީ ރަދީފު',):
                continue
        if chap:          # a centred line inside an article (e.g. a form heading) stays as text
            for c in chap: S.append([2, '', '', c, '', ''])
            chap = []
        if p['label']:
            S.append([3 + (p['ilvl'] or 0), p['label'], '', t, '', '']); continue
        m = SUB.match(t)
        if m:
            S.append([2, '(' + m.group(1) + ')', '', m.group(2), '', '']); continue
        if cur is not None and cur == len(S) - 1 and not S[cur][3]:
            S[cur][3] = t
        else:
            S.append([2, '', '', t, '', ''])
    flush()
    while S and S[-1][0] == 0:
        S.pop()
    return S, info


if __name__ == '__main__':
    S, info = parse(sys.argv[1])
    print(json.dumps(info, ensure_ascii=False))
    arts = [s for s in S if s[0] == 1]
    print(len(S), 'sections', len(arts), 'articles', sum(1 for s in S if s[0] == 0), 'chapters')
    nums = [int(a[1].split('-')[0]) for a in arts]
    print('gaps', [(a, b) for a, b in zip(nums, nums[1:]) if b != a + 1 and not (b == a)][:10])
    for s in S[:int(sys.argv[2]) if len(sys.argv) > 2 else 0]:
        print(s[:4])


# ---------- Word conversions of gazette PDFs: "Page N" markers, "1. (ހ) ..." articles, headings on their own lines ----------
NUMART = re.compile(r'^(\d+(?:-\d+)?)\s?\.\s*(.*)$')


def is_gazette_layout(P):
    return sum(1 for p in P if re.fullmatch(r'Page \d+', p['t'])) >= 2


def split_joined(t, vocab):
    """Put back spaces lost in conversion ("ކައިވެނީގެއެއްބަސްވުން" -> "ކައިވެނީގެ އެއްބަސްވުން"), by the vocabulary."""
    if not vocab:
        return t
    out = []
    for w in t.split(' '):
        if len(w) < 12 or w in vocab:
            out.append(w); continue
        n = len(w); best = [None] * (n + 1); best[0] = (0, [])
        for i in range(n):
            if best[i] is None: continue
            for j in range(i + 2, min(n, i + 24) + 1):
                piece = w[i:j]
                if piece in vocab and not re.match('[\u07a6-\u07b0]', w[j:j + 1] or 'x'):
                    sc = best[i][0] + 1
                    if best[j] is None or sc < best[j][0]:
                        best[j] = (sc, best[i][1] + [piece])
        out.append(' '.join(best[n][1]) if best[n] and len(best[n][1]) > 1 else w)
    return ' '.join(out)


def parse_gazette(P, vocab=None):
    S, info = [], {'title': '', 'number': '', 'in_force': '', 'notes': []}
    for p in P:
        m = re.search(r'ނަންބަރު\s*:\s*(\S+)', p['t'])
        if m and not info['number']: info['number'] = m.group(1)
    P = [dict(p, label='', ilvl=None) for p in P if not re.fullmatch(r'Page \d+', p['t'])]   # numbers are in the text
    stop = next((i for i, p in enumerate(P) if p['t'].startswith('ގެޒެޓް ލިބެން')), None)
    if stop is not None: P = P[:stop]
    Q = []
    for p in P:            # "22." / "(ހ)" on a line of their own: join to the line after; drop a repeated "1."
        if Q and re.fullmatch(r'\d+\.', p['t']) and Q[-1]['t'] == p['t']:
            continue
        if Q and re.fullmatch(r'\d+(?:-\d+)?\.|\([^\s()]{1,3}\)|(?:\d+\.\s*)?\([^\s()]{1,3}\)', Q[-1]['t']):
            Q[-1] = dict(p, t=Q[-1]['t'] + ' ' + p['t']); continue
        Q.append(p)
    P = Q
    first = next(i for i, p in enumerate(P) if NUMART.match(p['t']) and NUMART.match(p['t']).group(1) == '1')
    start = first
    while start > 0 and not P[start - 1]['label'] and len(P[start - 1]['t']) < 150 \
            and not re.search(r'[.،؛]$', P[start - 1]['t']) and not re.search(r'\d{4}|ބުދަ|ހޯމަ|ބުރާސްފަތި|ޖުމުޢާ|ހޮނިހިރު|އާދިއްތަ|އަންގާރަ', P[start - 1]['t']):
        start -= 1
    pend, last = [], 0
    if start < first:
        info['title'] = P[start]['t']; start += 1

    def heading_like(p):
        return (p['style'].startswith('Heading') or len(p['t']) < 150) and not re.search(r'[.،؛:]$', p['t']) \
            and not p['label'] and not SUB.match(p['t']) and not p['t'].startswith('-')

    def text(t):
        if S and S[-1][0] >= 1:
            if S[-1][0] == 1 and not S[-1][3]: S[-1][3] = t
            elif S[-1][0] == 1 or S[-1][3]: S.append([2, '', '', t, '', ''])
        else:
            S.append([2, '', '', t, '', ''])

    i = start
    while i < len(P):
        p = P[i]; t = p['t']
        m = NUMART.match(t) if not p['label'] else None
        if m and (int(m.group(1).split('-')[0]) in (last + 1, last) or '-' in m.group(1)) and not (m.group(2) and m.group(2)[0].isdigit()):
            n = m.group(1); last = int(n.split('-')[0])
            head = pend.pop() if pend else ''
            chap = [c for c in pend]; pend = []
            if chap:
                g = []
                for c in chap:
                    if re.search(r'(ބައި|ބާބު)', c) and len(c) < 40 or not g: g.append([c])
                    else: g[-1].append(c)
                for x in g:
                    S.append([0, '', split_joined(' · '.join(x), vocab), '', '', ''])
            S.append([1, n, split_joined(head, vocab), '', '', ''])
            body = m.group(2).strip()
            if not body and i + 1 < len(P) and not heading_like(P[i + 1]) is False:
                pass
            if body:
                sm = SUB.match(body)
                if sm: S.append([2, '(' + sm.group(1) + ')', '', sm.group(2), '', ''])
                else: S[-1][3] = body
            i += 1; continue
        if heading_like(p):
            # a heading only if an article follows before any body text
            j = i
            while j < len(P) and heading_like(P[j]) and not NUMART.match(P[j]['t']): j += 1
            nm = NUMART.match(P[j]['t']) if j < len(P) else None
            if nm and int(nm.group(1).split('-')[0]) in (last + 1,):
                pend.extend(q['t'] for q in P[i:j]); i = j; continue
        for c in pend: text(c)
        pend = []
        if m:                  # a numbered item inside an article: "1. ..."
            S.append([3, m.group(1) + '.', '', m.group(2), '', '']); i += 1; continue
        if p['label']:
            S.append([3 + (p['ilvl'] or 0), p['label'], '', t, '', ''])
        else:
            sm = SUB.match(t)
            if sm: S.append([2, '(' + sm.group(1) + ')', '', sm.group(2), '', ''])
            elif S and S[-1][0] >= 2 and S[-1][3] and not re.search(r'[.؛:]$', S[-1][3]):
                S[-1][3] += ' ' + t           # carried over a page break
            else: text(t)
        i += 1
    for c in pend: text(c)
    return S, info
