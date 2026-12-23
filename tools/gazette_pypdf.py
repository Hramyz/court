#!/usr/bin/env python3
"""Turn a gazette PDF whose text layer reads cleanly (most from 2023 on) into a library source text.

  python3 -I tools/gazette_pypdf.py IN.pdf OUT.txt "note for the first line"

Output is the format of sources/typed ("== n | chapter", "= n | heading", one paragraph a line) for tools/add_law_texts.py.
Needs pypdf. The contents list, page numbers, running headers and signature lines are dropped. Side headings the PDF
prints beside a sub-paragraph come out as plain words between paragraphs; they are left where they stand."""
import re, sys
from pypdf import PdfReader

ABC = 'ހށނރބޅކއވމފދތލގޏސޑޒޓޔޕޖޗ'
toc = {}   # article number: heading, from the contents list
ORD = 'އެއް|ދެ|ތިން|ހަތަރު|ފަސް|ހަ|ހަތް|އަށް|ނުވަ|ދިހަ|އެގާރަ|ބާރަ|ތޭރަ|ސާދަ|ފަނަރަ|ސޯޅަ|ސަތާރަ|އަށާރަ|ނަވާރަ|ވިހި'


def lines(pdf):
    for p in PdfReader(pdf).pages:
        for l in (p.extract_text() or '').split('\n'):
            l = re.sub(r' +(?=[\u07a6-\u07b0])', '', re.sub(r'\s+', ' ', l.replace('•', ' '))).strip()
            l = re.sub(r'(?<=[\u07a6-\u07b0])[\u07a6-\u07b0]+', '', l)
            m = re.match(r'(\d+) ?\. ?(.*?) ?\.{4,}', l)
            if m: toc[int(m.group(1))] = m.group(2)
            if not l or re.fullmatch(r'[\divxlc`"\' ]{1,5}', l) or '....' in l or re.search(r'ވޮލިއުމް ?\d+.*އަދަދު', l):
                continue
            yield l


def tidy(s):
    s = re.sub(r'\(([%s]{1,4}) (?=[^)]{0,3}[^\s)])' % ABC, r'(\1) ', s) if re.match(r'\([%s]{1,4} ' % ABC, s) else s
    s = re.sub(r' +([،؛؟.)])', r'\1', s)
    s = re.sub(r'(?<=[\u0780-\u07b1])(\d)', r' \1', s)
    s = re.sub(r'(?<=\d)(?=[\u0780-\u07b1])', ' ', s)
    s = re.sub(r'(?<![(\d])(\d{1,2})\) (?=ވަނަ|އާއި|އަދި)', r'(\1) ', s)
    return re.sub(r'  +', ' ', s).strip()


def parse(pdf):
    L = list(lines(pdf))
    # the body starts at the last "1." line that opens article 1
    starts = [i for i, l in enumerate(L) if re.match(r'(\S+ ){0,6}1 ?\. ', l)]
    out, want, buf, chap = [], 1, [], None
    i = 0
    first = next((i for i, l in enumerate(L) if re.search(r'(^| )1 ?\. ?(\([%s]|މި|އަންނަނިވި)' % ABC, l)), starts[0] if starts else 0)
    para = None
    head = []

    def push(s):
        nonlocal para
        para = [s]
        out.append(para)
    for l in L[first:]:
        if re.fullmatch(r'(%s)ވަނަ ބާބު' % ORD, l) or re.fullmatch(r'\d+ ވަނަ ބާބު', l):
            chap = l; para = None; head = []; continue
        if chap:
            out.append(['== %s | %s' % (chap, l)]); chap = None; continue
        m = re.match(r'(.{0,70}?)(?:^|(?<= ))%d ?\. ?(?=\D|$)(.*)$' % want, l)
        if m and not re.search(r'[.؛:]$', m.group(1).strip() or 'x'):
            h = ' '.join(head + [m.group(1).strip()]).strip()
            # heading words printed on the line(s) before: short lines after a full stop
            while para and len(out) > 1 and len(para) > 1 and not re.search(r'[.؛:،]$', para[-1]) and re.search(r'[.؛:]$', para[-2]) and len(para[-1]) < 45:
                h = para.pop() + ' ' + h
            if para and len(para) > 2 and re.search(r'[.؛]$', para[-3]) and max(map(len, para[-2:])) < 34 and not re.search(r'[.؛:]$', para[-1]):
                b, a = para.pop(), para.pop(); h = a + ' ' + b + ' ' + h
            h = tidy(h)
            t = tidy(toc.get(want, ''))
            if t:                       # the contents list has the full heading; words of it left at the end of the text go
                while para and len(para) > 1 and len(para[-1]) < 60 and para[-1].replace(' ', '') in t.replace(' ', ''):
                    para.pop()
                extra = h if h and h.replace(' ', '') not in t.replace(' ', '') and t.replace(' ', '') not in h.replace(' ', '') else ''
                if extra and para is not None: para.append(extra)
                h = t
            elif not h and para:        # no contents list: the heading runs on after the last full stop of the text before
                b = tidy(' '.join(para)); m2 = re.match(r'(.*[.؛])\s+([^.؛:]{3,90})$', b)
                if m2:
                    para[:] = [m2.group(1)]; h = m2.group(2)
            out.append(['= %d | %s' % (want, h or '-')]); want += 1; head = []; para = None
            if m.group(2).strip(): push(m.group(2).strip())
            continue
        if re.match(r'\((\d{1,2}|[%s]{1,2}|[ivx]+)[) ]' % ABC, l) or re.match(r'(\d{1,2}|[ivx]+)\) ', l):
            push(l if l[0] == '(' else '(' + l)
            continue
        if para is None: push(l)
        else: para.append(l)
    return [tidy(' '.join(p)) for p in out], want - 1


if __name__ == '__main__':
    t, n = parse(sys.argv[1])
    with open(sys.argv[2], 'w', encoding='utf-8') as fh:
        fh.write('# ' + sys.argv[3] + '\n' + '\n'.join(t) + '\n')
    print(sys.argv[2], n, 'articles', len(t), 'lines')
