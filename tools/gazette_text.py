"""Rebuild Thaana text from gazette PDFs (Word exports with Faruma), v2.

Letters come out in the right order inside a word, but a word's fili (vowel
marks) are often emitted away from their letter. Each line is read in stream
order; fili sitting exactly on the letter before them stay; the rest are
placed on letters that have none, choosing the placement that makes known
words (vocabulary from the library's laws and judgments).
Used by tools/build_gazette.py (needs PyMuPDF).
"""
import sys, re, json, math, pymupdf

FILI = set(chr(c) for c in range(0x07A6, 0x07B1))
def is_cons(ch): return '\u0780' <= ch <= '\u07a5'
LTRC = re.compile(r'[0-9A-Za-z/\-.:%]')
MIRROR = {'(': ')', ')': '(', '[': ']', ']': '[', '<': '>', '>': '<', '{': '}', '}': '{'}
VOC = {}


def wscore(s):
    f = VOC.get(s, 0)
    return math.log(f + 1) if f >= 2 else -3.0


def stream_lines(page):
    raw = page.get_text('rawdict')
    chars = []
    for b in raw['blocks']:
        for l in b.get('lines', []):
            for s in l['spans']:
                for c in s['chars']:
                    x0, y0, x1, y1 = c['bbox']
                    chars.append({'c': c['c'], 'x0': x0, 'x1': x1, 'y': c['origin'][1], 'sz': s['size']})
    lines = []
    for i, c in enumerate(chars):
        c['i'] = i
        for L in lines:
            if abs(L['y'] - c['y']) <= max(2.0, c['sz'] * 0.3):
                L['c'].append(c); break
        else:
            lines.append({'y': c['y'], 'c': [c]})
    lines.sort(key=lambda L: L['y'])
    return lines


def build_line(cs):
    """returns list of items: dict(k='th'|'ltr'|'p', x0, x1, i, f=list of fili) and displaced fili list"""
    items, disp = [], []
    last = None
    for c in cs:
        ch = c['c']
        if ch in FILI:
            if last is not None and not last['f'] and abs(c['x0'] - last['x0']) < 0.7 and items and items[-1] is last:
                last['f'].append(ch)
            else:
                disp.append({'c': ch, 'x': c['x0'], 'i': c['i']})
            continue
        if ch in (' ', '\u00a0', '\t'):
            last = None; continue
        if is_cons(ch):
            u = {'k': 'th', 'c': ch, 'x0': c['x0'], 'x1': c['x1'], 'i': c['i'], 'f': []}
            items.append(u); last = u; continue
        last = None
        items.append({'k': 'ltr' if LTRC.match(ch) else 'p', 'c': ch, 'x0': c['x0'], 'x1': c['x1'], 'i': c['i'], 'f': []})
    return items, disp


def visual_words(items, rtl):
    """group Thaana letters into visual words by adjacency (right to left)."""
    th = sorted([u for u in items if u['k'] == 'th'], key=lambda u: -u['x1'])
    words = []
    for u in th:
        if words and abs(words[-1][-1]['x0'] - u['x1']) < 0.9:
            words[-1].append(u)
        else:
            words.append([u])
    return words


def wstr(w):
    return ''.join(u['c'] + ''.join(u['f']) for u in w)


def place(words, disp):
    """greedy: repeatedly put the displaced fili where it most improves word scores."""
    slot_word = {}
    for wi, w in enumerate(words):
        if len(w) == 1 and w[0].get('label'): continue
        for u in w:
            if not u['f']: slot_word[id(u)] = (wi, u)
    left = list(disp)
    while left and slot_word:
        best = None
        for fi, f in enumerate(left):
            for key, (wi, u) in slot_word.items():
                w = words[wi]
                before = wscore(wstr(w))
                u['f'].append(f['c']); after = wscore(wstr(w)); u['f'].pop()
                gain = after - before
                # prefer word-final letters and letters close in the stream
                final = u is w[-1]
                gain += (0.6 if final else 0) - min(abs(f['i'] - u['i']), 80) * 0.004
                if best is None or gain > best[0]:
                    best = (gain, fi, key)
        g, fi, key = best
        wi, u = slot_word.pop(key)
        u['f'].append(left.pop(fi)['c'])


def complete(words):
    # a letter still without a fili: give it the one that makes the most frequent known word
    for w in words:
        if len(w) == 1 and w[0].get('label'): continue
        for u in w:
            if u['f']: continue
            best = None
            for f in FILI:
                u['f'].append(f); s = wstr(w); u['f'].pop()
                n = VOC.get(s, 0)
                if n >= 5 and (best is None or n > best[0]): best = (n, f)
            if best: u['f'].append(best[1])


FL = sorted(FILI)
def fixword(s):
    if VOC.get(s, 0) >= 2 or len(s) < 3: return s
    pos = [i for i, ch in enumerate(s) if ch in FILI]
    best = (4, s)
    for i in pos:
        for f in FL:
            if f == s[i]: continue
            t = s[:i] + f + s[i + 1:]
            n = VOC.get(t, 0)
            if n > best[0]: best = (n, t)
    if best[1] == s and len(pos) >= 4:
        for a in range(len(pos)):
            for b in range(a + 1, len(pos)):
                i, j = pos[a], pos[b]
                for f in FL:
                    for g in FL:
                        if f == s[i] or g == s[j]: continue
                        t = s[:i] + f + s[i + 1:j] + g + s[j + 1:]
                        n = VOC.get(t, 0)
                        if n > max(best[0], 9): best = (n, t)
    return best[1]


def render(items, rtl, words_done=True):
    # tokens: visual Thaana words, LTR runs (in stream order), punctuation
    toks = []
    th = visual_words(items, rtl)
    for w in th:
        toks.append({'s': fixword(wstr(w)), 'x0': min(u['x0'] for u in w), 'x1': max(u['x1'] for u in w), 'k': 'th'})
    others = sorted([u for u in items if u['k'] != 'th'], key=lambda u: u['i'])
    cur = None
    for u in others:
        if u['k'] == 'ltr' and cur is not None and cur['k'] == 'ltr' and (abs(u['x0'] - cur['x1']) < 1.5 or abs(cur['x0'] - u['x1']) < 1.5):
            cur['s'] += u['c']; cur['x0'] = min(cur['x0'], u['x0']); cur['x1'] = max(cur['x1'], u['x1']); continue
        cur = {'s': u['c'], 'x0': u['x0'], 'x1': u['x1'], 'k': u['k']}
        toks.append(cur)
    return toks


def join(toks, rtl):
    toks = sorted(toks, key=lambda t: -(t['x0'] + t['x1']) / 2 if rtl else (t['x0'] + t['x1']) / 2)
    out = ''; prev = None
    for t in toks:
        s = t['s']
        if rtl and t['k'] == 'p': s = MIRROR.get(s, s)
        if prev is not None:
            gap = (prev['x0'] - t['x1']) if rtl else (t['x0'] - prev['x1'])
            if gap > 1.2: out += ' '
        out += s; prev = t
    return re.sub(r' +', ' ', out).strip()


def page_rows(page):
    res = []
    carry = []
    for L in stream_lines(page):
        items, disp = build_line(L['c'])
        if not items: continue
        nth = sum(1 for u in items if u['k'] == 'th')
        nlat = sum(1 for u in items if u['k'] == 'ltr' and u['c'].isalpha())
        rtl = nth >= nlat
        words = visual_words(items, rtl)
        br = [u for u in items if u['k'] == 'p' and u['c'] in '()']
        for w in words:
            if len(w) == 1:
                u = w[0]
                if any(abs(b['x0'] - u['x1']) < 1.5 for b in br) and any(abs(b['x1'] - u['x0']) < 1.5 for b in br):
                    u['label'] = True
        place(words, carry + disp)
        carry = []
        complete(words)
        toks = render(items, rtl)
        res.append({'y': L['y'], 'toks': toks, 'rtl': rtl})
    return res


def split_col(rows):
    """the column of article numbers: 'N.' with a margin heading on its right."""
    from collections import Counter
    xs = []
    for r in rows:
        T = r['toks']
        for t in T:
            if t['k'] != 'ltr' or not re.fullmatch(r'\d+(-\d+)?\.?', t['s']): continue
            dot = t['s'].endswith('.') or any(u['s'] == '.' and 0 <= t['x0'] - u['x1'] < 8 for u in T)
            if dot and any(u['k'] == 'th' and u['x0'] > t['x1'] + 2 for u in T):
                xs.append(t)
    if not xs: return None
    cnt = Counter(round(t['x1'] / 4) for t in xs)
    band, n = cnt.most_common(1)[0]
    return max(t['x1'] for t in xs if round(t['x1'] / 4) == band) + 1.5


def main(pdf, out, voc, first=None, last=None):
    global VOC
    VOC = json.load(open(voc))
    d = pymupdf.open(pdf)
    pages = []
    rng = range(len(d)) if first is None else range(first - 1, last)
    allrows = [(pi, page_rows(d[pi])) for pi in rng]
    sps = [split_col(r) for _, r in allrows]
    first_sp = next((x for x in sps if x), None)
    prev = first_sp
    for (pi, rows), own in zip(allrows, sps):
        sp = own or prev
        prev = sp
        out_rows = []
        for r in rows:
            if sp is not None and r['rtl']:
                head = [t for t in r['toks'] if t['x0'] >= sp]
                body = [t for t in r['toks'] if t['x0'] < sp]
            else:
                head, body = [], r['toks']
            out_rows.append([round(r['y'], 1), join(head, True), join(body, r['rtl']),
                             round(max([t['x1'] for t in body] or [0]), 1), round(min([t['x0'] for t in body] or [0]), 1)])
        pages.append({'page': pi + 1, 'split': sp, 'rows': out_rows})
    json.dump(pages, open(out, 'w'), ensure_ascii=False)


if __name__ == '__main__':
    a = sys.argv
    main(a[1], a[2], a[3], *(int(x) for x in a[4:6]))
