"""What the magistrate changed: python3 -I read.py original.docx returned.docx  -> one entry for every code whose row differs."""
import sys,re,zipfile
from xml.etree import ElementTree as ET
W='{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
def rows(f):
    z=zipfile.ZipFile(f); R={}; loose=[]; last='start'
    def text(el): # deleted text (tracked changes) is w:delText, so it is left out
        return '\n'.join(re.sub('[\u200e\u200f]','',''.join(t.text or '' for t in q.iter(W+'t'))).strip() for q in el.iter(W+'p')).strip()
    for el in ET.fromstring(z.read('word/document.xml')).find(W+'body'):
        if el.tag==W+'tbl':
            for tr in el.iter(W+'tr'):
                c=[text(x) for x in tr.findall(W+'tc')]; m=re.match(r'([A-Z]\d+(?:\.\d+)?[a-z]?)\b',c[0]) if c else None
                if m: last=m.group(1); R.setdefault(last,[]).extend(c)
                else: loose.append((last,' | '.join(c)))
        elif text(el): loose.append((last,text(el)))
    com=[text(c) for c in ET.fromstring(z.read('word/comments.xml'))] if 'word/comments.xml' in z.namelist() else []
    return R,loose,com
A,la,_=rows(sys.argv[1]); B,lb,com=rows(sys.argv[2]); n=0
for k in list(A)+[k for k in B if k not in A]:
    if A.get(k)!=B.get(k):
        n+=1; print('##',k); a,b=A.get(k) or [],B.get(k) or []
        if not b: print('   (the row is gone)')
        for i in range(max(len(a),len(b))):
            x,y=(a[i] if i<len(a) else ''),(b[i] if i<len(b) else '')
            if x!=y and b: print('  - '+x.replace('\n','\n    ')+'\n  + '+y.replace('\n','\n    '))
s=set(t for _,t in la)
for k,t in lb:
    if t not in s: n+=1; print('## text after',k,'\n  + '+t)
for c in com: n+=1; print('## comment:',c)
print(n,'changes;',len(B),'codes read')
