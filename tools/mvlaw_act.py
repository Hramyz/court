"""Read a law's latest consolidation from mvlaw.gov.mv (the Attorney General's site) into the section format of
app/act.json and app/civ/act.json: {n, h, c, p:[[letter, number, level, text]], en}.

  python3 -I tools/mvlaw_act.py LEGISLATION_ID OUT.json      (fetches https://mvlaw.gov.mv/dv/legislations/ID)
  python3 -I tools/mvlaw_act.py saved_page.html OUT.json     (a page saved earlier)

The page carries the consolidation as JSON (Inertia props): chapters at depth 0, sections ('27.') at depth 1,
paragraphs '(ހ)' at depth 2, numbered items '(1)' and sub-items '(i)' below them."""
import json, re, sys, html as H, urllib.request

ROMAN = re.compile(r'^[ivxl]+$')


def fetch(src):
    if src.isdigit():
        req = urllib.request.Request('https://mvlaw.gov.mv/dv/legislations/' + src, headers={'User-Agent': 'Mozilla/5.0'})
        s = urllib.request.urlopen(req, timeout=60).read().decode('utf-8')
    else:
        s = open(src, encoding='utf-8').read()
    i = s.find('{&quot;component&quot;')
    st = s.rfind('="', 0, i); en = s.find('"', i)
    return json.loads(H.unescape(s[st + 2:en]))['props']


def clean(x):
    x = re.sub(r'<br\s*/?>', ' ', x or '')
    return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', x))).replace('\u200c', '').strip()


def label(num):
    m = re.fullmatch(r'\((.+)\)', (num or '').strip())
    return m.group(1).strip() if m else (num or '').strip().rstrip('.')


def convert(props):
    chapters, sections = [], []

    def items(nodes, depth, out):
        for n in nodes:
            lab, txt = label(n.get('number')), clean(n.get('content'))
            if depth == 0 and re.fullmatch(r'[\u0780-\u07a5]', lab or 'x'):
                row = [lab, '', 0, txt]
            elif lab.isdigit() or ROMAN.match(lab or ''):
                row = ['', lab, depth if depth > 0 else 1, txt]
            elif lab and re.fullmatch(r'[\u0780-\u07a5]', lab):
                row = [lab, '', depth, txt]   # a lettered item under a numbered one
            else:
                row = ['', '', depth, txt]
            if txt or n.get('children'):
                out.append(row)
            items(n.get('children') or [], depth + 1, out)

    def walk(nodes, chap):
        for n in nodes:
            num = (n.get('number') or '').strip()
            m = re.fullmatch(r'(\d+(?:-\d+)?)\.?', num)
            ms = re.fullmatch(r'ޖަދުވަލު\s*(\d+)', num)
            if ms:
                # a schedule: one entry, its numbered items as level-0 rows and their letters below them
                p = []
                for c in n.get('children') or []:
                    lab, txt = label(c.get('number')), clean(c.get('content'))
                    if txt:
                        p.append(['', lab, 0, txt] if lab.isdigit() else ['', '', 0, txt])
                    items(c.get('children') or [], 1, p)
                sections.append({'n': 'sch' + ms.group(1), 'label': num, 'h': clean(n.get('title')), 'c': 0, 'p': p,
                                 'en': 'Schedule ' + ms.group(1)})
                continue
            if m and n.get('depth') == 1:
                p = []
                intro = clean(n.get('content'))
                if intro:
                    p.append(['', '', 0, intro])
                items(n.get('children') or [], 0, p)
                sections.append({'n': m.group(1), 'h': clean(n.get('title')), 'c': chap, 'p': p, 'en': 'Section ' + m.group(1)})
            else:
                chapters.append({'n': len(chapters) + 1, 'o': num, 't': clean(n.get('title'))})
                walk(n.get('children') or [], len(chapters))

    walk(props['sections'], 0)
    return {'name': props.get('consolidation_name'), 'amendment': props.get('islaahu_no'),
            'in_force': props.get('implemented_at'), 'consolidation_id': props.get('consolidation_id'),
            'legislation_id': props.get('legislation_id'), 'chapters': chapters, 'sections': sections}


if __name__ == '__main__':
    out = convert(fetch(sys.argv[1]))
    json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(out['name'], out['amendment'], len(out['chapters']), 'chapters', len(out['sections']), 'sections')
