import json,re,sys,os,uuid,zipfile,subprocess
from docx import Document
from docx.shared import Pt,Cm,RGBColor
from docx.oxml import OxmlElement as OE
from docx.oxml.ns import qn
from lawlib import u,arts
from dots import dot
from pypdf import PdfReader
A=os.path.abspath(os.environ.get('COURT','/home/user/court'))+'/app/'; J=lambda p:json.load(open(p))
RULES=J(A+'rules.json')['SCRIPTS']; PROC=J(A+'proc.json')['tracks']; BG=J(A+'bench-guide.json')['sections']; LN=J(A+'law-notes.json')['laws']
SC=J('scripts.json'); ME=J('meta.json'); OFF=J('off.json')
INK='1F2A37'; ACC='0B5A5A'; SOFT='E6F0EF'; WARN='FBF3E0'; GREY='F4F5F6'
STG=dict(filed='ހުށަހެޅުން',served='ރައްދުކުރުން',reply='ޖަވާބު',prelim='އިބްތިދާއީ އަޑުއެހުން',disc='ހެކި ހިއްސާކުރުން',ptm='ޝަރީއަތުގެ ކުރިން',recon='ސުލްހަކުރުވުން',app='އެދި ހުށަހެޅުން',hear='އަޑުއެހުން',evid='ހެކި',trial='ޝަރީއަތް',judg='ހުކުމް',decided='ނިންމުން',appeal='އިސްތިއުނާފު')
def clean(s):
    s=(s or '').replace('ﷲ','ﷲ').replace('−','–').replace('\u200e','').replace('\u200f','').replace('\xa0',' ').replace('’','\'').replace('→','،').replace('·','،')
    return s
TOK=re.compile(r'(\d{4}/[A-Z]{1,3}-\d+|\d+/\d+/?\d*|[–+]\d+|بسم الله الرحمن الرحيم|[A-Za-z][A-Za-z0-9 .\-/\']*[A-Za-z0-9])')
def run(p,t,size=None,bold=False,color=None,ital=False,ltr=False,font='Faruma'):
    r=OE('w:r'); pr=OE('w:rPr'); f=OE('w:rFonts')
    for a in('ascii','hAnsi','cs','eastAsia'): f.set(qn('w:'+a),font)
    pr.append(f)
    if bold: pr.append(OE('w:b')); pr.append(OE('w:bCs'))
    if color: c=OE('w:color'); c.set(qn('w:val'),color); pr.append(c)
    if size:
        for n in('w:sz','w:szCs'): z=OE(n); z.set(qn('w:val'),str(int(size*2))); pr.append(z)
    if not ltr: pr.append(OE('w:rtl'))
    r.append(pr)
    x=OE('w:t'); x.text=t; x.set(qn('xml:space'),'preserve'); r.append(x); p._p.append(r); return r
CASE=re.compile(r'(\d{1,4}/[A-Z][A-Za-z0-9-]*/\d+)')
def rich(p,t,law=False,**k):
    t=dot(clean(t if law else u(t)))
    if '[' in t:
        for part in re.split(r'(\[[^\]]+\])',t):
            if part.startswith('['): run(p,part[1:-1],**{**k,'color':'1D5FA8','bold':True})
            elif part: rich(p,part,law=True,**k)
        return
    for i,seg in enumerate(re.split(r'\*\*',t)):
        b=k.get('bold',False) or i%2==1; kk={**k,'bold':b}
        for tk in [y for x in CASE.split(seg) for y in ([x] if CASE.fullmatch(x) else TOK.split(x))]:
            if not tk: continue
            if tk.startswith('بسم'): run(p,tk,font='Arial',**kk)
            elif CASE.fullmatch(tk): run(p,'\u200e'+tk+'\u200e',ltr=True,**kk)
            elif TOK.fullmatch(tk) and re.search(r'[A-Za-z]|^[–+]|/',tk): run(p,'\u200e'+tk+'\u200e',ltr=True,**kk)
            else: run(p,tk,**kk)
def shade(pr,fill):
    s=OE('w:shd'); s.set(qn('w:val'),'clear'); s.set(qn('w:color'),'auto'); s.set(qn('w:fill'),fill); pr.append(s)
D=Document(); S=D.sections[0]
S.page_width,S.page_height=Cm(21),Cm(29.7); S.left_margin=S.right_margin=Cm(2); S.top_margin=Cm(2); S.bottom_margin=Cm(1.9)
st=D.styles
def sty(n,sz,b=False,col=INK,before=0,after=4,keep=False,ls=1.25):
    s=st[n]; s.font.name='Faruma'; s.font.size=Pt(sz); s.font.bold=b; s.font.italic=False; s.font.color.rgb=RGBColor.from_string(col)
    rp=s.element.get_or_add_rPr(); f=rp.find(qn('w:rFonts'))
    for a in list(f.attrib): del f.attrib[a]
    for a in('ascii','hAnsi','cs','eastAsia'): f.set(qn('w:'+a),'Faruma')
    for t in ('w:szCs',): 
        for o in rp.findall(qn(t)): rp.remove(o)
        z=OE(t); z.set(qn('w:val'),str(int(sz*2))); rp.append(z)
    if b and rp.find(qn('w:bCs')) is None: rp.append(OE('w:bCs'))
    pf=s.paragraph_format; pf.space_before=Pt(before); pf.space_after=Pt(after); pf.keep_with_next=keep; pf.line_spacing=ls
    pp=s.element.get_or_add_pPr()
    if pp.find(qn('w:bidi')) is None: 
        bd=OE('w:bidi'); sp=pp.find(qn('w:spacing')); (sp.addprevious(bd) if sp is not None else pp.append(bd))
sty('Normal',11.5); sty('Heading 1',22,True,ACC,0,12,True); sty('Heading 2',15,True,ACC,14,5,True); sty('Heading 3',12.5,True,INK,9,3,True)
lg=OE('w:lang'); lg.set(qn('w:bidi'),'dv-MV'); st['Normal'].element.get_or_add_rPr().append(lg)
bm=[0]; HEADS=[]
def para(style=None,ind=0,hang=0,after=None,keep=False):
    p=D.add_paragraph(style=style); 
    if ind: 
        i=OE('w:ind'); i.set(qn('w:right'),'0'); i.set(qn('w:left'),str(ind)); 
        if hang: i.set(qn('w:hanging'),str(hang))
        p._p.get_or_add_pPr().append(i)
    if after is not None: p.paragraph_format.space_after=Pt(after)
    if keep: p.paragraph_format.keep_with_next=True
    return p
def H(l,t,brk=True):
    p=para('Heading %d'%l)
    if l==1 and brk: p.paragraph_format.page_break_before=True
    bm[0]+=1; n='h%d'%bm[0]
    a=OE('w:bookmarkStart'); a.set(qn('w:id'),str(bm[0])); a.set(qn('w:name'),n); p._p.append(a)
    rich(p,t); e=OE('w:bookmarkEnd'); e.set(qn('w:id'),str(bm[0])); p._p.append(e)
    HEADS.append((l,dot(clean(u(t))),n))
def li(mark,t,lv=0,**k):
    p=para(ind=420+lv*380,hang=420,after=2.5); run(p,mark,color=ACC,bold=True); tb=OE('w:r'); tb.append(OE('w:tab')); p._p.append(tb); rich(p,t,**k); return p
def box(t,fill=WARN,color='B7791F',law=False,size=11):
    for i,l in enumerate(t.split('\n')):
        p=para(ind=170,after=6 if i==t.count('\n') else 0); pr=p._p.get_or_add_pPr(); b=OE('w:pBdr')
        e=OE('w:right'); [e.set(qn('w:'+a),v) for a,v in(('val','single'),('sz','18'),('space','6'),('color',color))]; b.append(e); pr.append(b); shade(pr,fill); rich(p,l,law=law,size=size)
def table(rows,widths=None,size=10,law_col=()):
    n=max(len(r) for r in rows); T=D.add_table(rows=0,cols=n); tp=T._tbl.tblPr
    tp.append(OE('w:bidiVisual')) ; w=OE('w:tblW'); 
    for o in tp.findall(qn('w:tblW')): tp.remove(o)
    w.set(qn('w:w'),'9640'); w.set(qn('w:type'),'dxa'); tp.append(w)
    lay=OE('w:tblLayout'); lay.set(qn('w:type'),'fixed')
    for o in tp.findall(qn('w:tblLayout')): tp.remove(o)
    tp.append(lay); b=OE('w:tblBorders')
    for s in('top','bottom','insideH'): e=OE('w:'+s); [e.set(qn('w:'+a),v) for a,v in(('val','single'),('sz','4'),('space','0'),('color','C9D3D3'))]; b.append(e)
    tp.append(b); m=OE('w:tblCellMar')
    for s in('top','left','bottom','right'): e=OE('w:'+s); e.set(qn('w:w'),'90' if s in('left','right') else '50'); e.set(qn('w:type'),'dxa'); m.append(e)
    tp.append(m)
    # order required by schema
    order=['tblStyle','tblpPr','tblOverlap','bidiVisual','tblStyleRowBandSize','tblStyleColBandSize','tblW','jc','tblCellSpacing','tblInd','tblBorders','shd','tblLayout','tblCellMar','tblLook']
    ch=sorted(list(tp),key=lambda e:order.index(e.tag.split('}')[1])); [tp.remove(c) for c in ch]; [tp.append(c) for c in ch]
    if not widths:
        mx=[max(min(len(str(r[i])) if i<len(r) else 0,60) for r in rows) for i in range(n)]; mx=[max(x,12 if any(re.search(r'\d\(',str(r[i])) for r in rows if i<len(r)) else 7) for i,x in enumerate(mx)]; widths=[x/sum(mx) for x in mx]
    W=[int(9640*x/sum(widths)) for x in widths]
    for g,x in zip(T._tbl.tblGrid.findall(qn('w:gridCol')),W): g.set(qn('w:w'),str(x))
    for ri,r in enumerate(rows):
        row=T.add_row(); tr=row._tr.get_or_add_trPr(); tr.append(OE('w:cantSplit'))
        if ri==0: tr.append(OE('w:tblHeader'))
        for ci in range(n):
            c=row.cells[ci]; tcp=c._tc.get_or_add_tcPr(); 
            for o in tcp.findall(qn('w:tcW')): tcp.remove(o)
            tw=OE('w:tcW'); tw.set(qn('w:w'),str(W[ci])); tw.set(qn('w:type'),'dxa'); tcp.append(tw)
            if ri==0: shade(tcp,SOFT)
            p=c.paragraphs[0]; p.paragraph_format.space_after=Pt(0); p.paragraph_format.line_spacing=1.12
            p.paragraph_format.keep_with_next=len(rows)<=11 and ri<len(rows)-1; rich(p,str(r[ci]) if ci<len(r) else '',law=ri>0 and ci in law_col,size=size,bold=ri==0,color=ACC if ri==0 else None)
    para(after=4).paragraph_format.line_spacing=0.6
GN=dict(F1='ޖިނާޔަތު 1',F2='ޖިނާޔަތު 2',F3='ޖިނާޔަތު 3',F4='ޖިނާޔަތު 4',F5='ޖިނާޔަތު 5',M1='ޖުނަހް 1',M2='ޖުނަހް 2',M3='ޖުނަހް 3')
def grid():
    s=open(A+'embed/crim.js').read(); rows=[['ދަރަޖަ','އެންމެ ގިނަ','+5','+4','+3','+2','+1','އަސާސީ','–1','–2','–3']]
    s=s[s.index('const GRID'):]; 
    for g in GN:
        m=re.search(r'\b'+g+r':\[(.*?)\]',s).group(1); c=[]
        for a in re.findall(r'YMD\(([\d,]+)\)',m):
            v=(list(map(int,a.split(',')))+[0,0])[:3]; c.append(' '.join('%d%s'%(x,k) for x,k in zip(v,('އ','މ','ދ')) if x))
        assert len(c)==10; rows.append([GN[g]]+c)
    table(rows,[13]+[9]*10,8.5)
def offences():
    rows=[['މާއްދާ','ކުށް','ދަރަޖަ (ގާނޫނުގެ އިބާރާތުން)']]; miss=[]
    for o in OFF:
        nm=o['ti'] if 'ކުށް ކަނޑައެޅުން' not in o['ti'] else o['h']
        if 'މާނަކުރުން' in u(o['ti']) : continue
        g=re.sub(r'\s+',' ',' '.join(o['g'])).strip()
        if o['no'] in('211','213','214','216'): g='210 ވަނަ މާއްދާގެ (ށ) ގައިވާ ގޮތަށް، މުދަލުގެ އަގުން.'
        elif not g:
            a=re.sub(r'\s+',' ',' '.join(o['all'])); m=[x.start() for x in re.finditer('ދަރަޖައިގެ ކުށެކެވެ',a)]
            if not m: miss.append(o['no']); continue
            i=re.search(r'\((ށ|ނ|ހ)\)\s*(\(1\)\s*)?(މިއީ|އަންނަނިވި)',a); g=a[(i.start() if i else 0):]
            if o['no']=='412': g=a
        if o['no']=='131' and 0: pass
        if len(nm)>150: nm=nm[:nm.find('،')] if '،' in nm else nm
        rows.append([o['no'],nm,g[:1700]+('…' if len(g)>1700 else '')])
    print('offence rows',len(rows)-1,'no grade',miss); table(rows,[8,27,65],9.5,law_col=(1,2))
def proc(ids):
    for i in ids:
        t=PROC[i]; H(3,'ޗެކްލިސްޓު: '+t['dv']); rows=[['','ފިޔަވަޅު','މާއްދާ']]; last=None
        for c in t['checks']:
            rows.append([STG[c['stage']] if c['stage']!=last else '',c['dv'],c.get('cite','')]); last=c['stage']
        table(rows,[15,58,27],9.5)
def scripts(ids):
    for i in ids:
        s=RULES[i]; H(3,'އަޑުއެހުން: '+s['t']); rich(para(),s['lead'])
        table([['#','މަރުހަލާ','ކުރަންވީ ކަންތައް','މާއްދާ']]+[[str(n+1),a,b,(c or '')] for n,(a,b,c) in enumerate(x[:3] for x in s['steps'])],[4,20,56,20],9.5)
        if s.get('tl'): rich(para(),'**މުއްދަތުތައް:** '+'؛ '.join(s['tl'])+'.')
        if s.get('forms'): rich(para(),'**ފޯމުތައް:** '+'؛ '.join(s['forms'])+'.')
        if s.get('tip'): box(s['tip'],SOFT,ACC)
def look():
    for s in BG:
        H(3,s['t'][1]); [li('•',p['r'][1]) for p in s['p']]
LK=['constitution','22-2010','13-2010','12-2016','11-2022','9-2014','32-2021','4-2000']
LNM={'constitution':'ގާނޫނުއަސާސީ','22-2010':'ކޯޓުތަކުގެ ގާނޫނު','13-2010':'ފަނޑިޔާރުންގެ ގާނޫނު','12-2016':'ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު','11-2022':'ހެއްކާބެހޭ ގާނޫނު','9-2014':'ގާނޫނުލްއުގޫބާތު','32-2021':'މަދަނީ އިޖުރާއަތުގެ ގާނޫނު','4-2000':'އާއިލާއާބެހޭ ގާނޫނު'}
def lawnotes():
    assert set(LK)==set(LN)
    for k in LK:
        H(3,LNM[k]); key=lambda a:[int(x) for x in re.findall(r'\d+',a)]
        table([['މާއްދާ','ނޯޓު']]+[[a,' '.join(x['r'][1] for x in LN[k][a])] for a in sorted(LN[k],key=key)],[10,90],10)
BL={'{'+k+'}':'['+v+']' for k,v in ME['BLANK'].items()}
def fill(t):
    for a,b in BL.items(): t=t.replace(a,b)
    assert not re.search(r'\{\w+\}',t),t[:200]
    return t
def words(t,ind=0,size=11.5):
    for l in fill(t).split('\n'):
        l=l.strip()
        if not l: continue
        note=None
        if l.startswith('#'): note=l[1:].split('||')[0]
        elif re.fullmatch(r'\(.*\)',l): note=l[1:-1]
        p=para(ind=300+ind,after=2.5)
        if note: rich(p,'('+note.strip()+')',size=9.5,color='6B7280')
        else: rich(p,l,size=size)
def cite(s):
    return '؛ '.join(ME['LAW'][x.split(':')[0]][0]+' '+x.split(':')[1].replace(',','، ') for x in s.split()) if s else ''
KN={k:dv for k,en,dv in ME['KEYS']}; KN.update(SC['SAY_KEY_DV'])
def say(only=()):
    done=set()
    for g,dv,en,ic,keys in ME['GROUPS']:
        if only and not set(only)&set(keys): continue
        if not only: H(2,dv)
        for k in keys:
            if only and k not in only: continue
            done.add(k); H(3,re.sub(r'^[^:]{2,14}:\s*','',KN[k]))
            if k in SC['SCR_NEW']: steps=[(x[0],x[2],x[3],x[4]) for x in SC['SCR_NEW'][k]]
            else:
                o=SC['SCR_OLD'][k]; z=list(SC['SAY0'][k].items()); assert len(o)==len(z),k; steps=[(a,b,c[1],c[2]) for (a,b),c in zip(z,o)]
            for n,(t,w,c,r) in enumerate(steps,1):
                p=para(after=2,keep=True); p.paragraph_format.space_before=Pt(7); rich(p,f'{n}. {t}',bold=True,color=ACC,size=11.5)
                if c: rich(p,'   '+cite(c),size=8.5,color='6B7280')
                words(w)
                for x in r or []:
                    q=para(ind=300,after=1,keep=True); rich(q,'ޖަވާބަކީ: '+x[1],bold=True,size=10.5,color='B7791F'); words(x[2],380,10.5)
    if only: return
    miss=(set(SC['SCR_NEW'])|set(SC['SAY0']))-done; print('scripts missing:',miss)
def step(a):
    x=SC['SCR_NEW'][a[0]][int(a[1])]; H(3,x[0]); 
    if x[3]: rich(para(after=2,keep=True),cite(x[3]),size=8.5,color='6B7280')
    words(x[2])
    for y in x[4] or []: rich(para(ind=300,after=1,keep=True),'ޖަވާބަކީ: '+y[1],bold=True,size=10.5,color='B7791F'); words(y[2],380,10.5)
def quiz():
    for n,l in enumerate(open('ch/quiz.txt').read().strip().split('\n'),1):
        q,a=l.split('|'); p=li(f'{n}.',q,bold=True); p.paragraph_format.keep_with_next=True; p.paragraph_format.space_before=Pt(5)
        p=para(ind=420); rich(p,'ޖަވާބު: ',color=ACC,bold=True); rich(p,a)
def practice():
    "the made-up practice cases of ch/cases.txt"
    out=[]; two=lambda t: [x.strip() for x in t.split(' | ')]
    for n,l in enumerate(open('ch/cases.txt',encoding='utf-8').read().split('\n'),1):
        if not l.strip() or l[0]=='#': continue
        k,t=l[0],l[2:].strip(); c=out[-1] if out else None; q=c['steps'][-1] if c and c['steps'] else None
        if k=='=': key,track,script,sub=[x.strip() for x in t.split(';')]; out.append(dict(k=key,track=track,script=script,s=sub,steps=[])); continue
        if k=='L': q['refs']=[x.split(':') for x in t.split()]; q['refs']=[[a,m] for a,ns in q['refs'] for m in ns.split(',')]; continue
        v=two(t); assert len(v)==2,(n,l)
        if k=='T': c['t']=v
        elif k=='F': c['f']=v
        elif k=='Q': c['steps'].append(dict(q=v,o=[],r=-1,w=None,refs=[]))
        elif k in '+-':
            if k=='+': assert q['r']<0,n; q['r']=len(q['o'])
            q['o'].append(v)
        elif k=='W': q['w']=v
        else: raise SystemExit('cases.txt line %d'%n)
    for c in out:
        assert c['steps'] and all(len(q['o'])==3 and q['r']>=0 and q['w'] for q in c['steps']),c['k']
    return out
def cases():
    mark=['ހ','ށ','ނ']
    for n,c in enumerate(practice(),1):
        H(3,f"{n}. {c['t'][1]}"); rich(para(),c["f"][1])
        for m,q in enumerate(c['steps'],1):
            p=li(f'{m}.',q['q'][1],bold=True); p.paragraph_format.keep_with_next=True; p.paragraph_format.space_before=Pt(5)
            for a,o in zip(mark,q['o']): li(f'({a})',o[1],1).paragraph_format.keep_with_next=True
            p=para(ind=420); rich(p,f"ޖަވާބު: ({mark[q['r']]}) ",color=ACC,bold=True); rich(p,q['w'][1])
def refsOf(t): return [[a,m] for a,ns in (x.rsplit(':',1) for x in t.split()) for m in ns.split(',')]
def sheets():
    "ch/sheet.txt: the time limits and appeal period of each hearing, by script key"
    out={}; cur=[]
    for n,l in enumerate(open('ch/sheet.txt',encoding='utf-8').read().split('\n'),1):
        if not l.strip() or l[0]=='#': continue
        if l[0]=='=':
            cur=l[1:].split()
            for k in cur: assert k not in out,k; out[k]=dict(l=[],a=[])
            continue
        en,dv,ref=[x.strip() for x in l[2:].split(' | ')]; assert l[0] in 'LA' and ref,n
        for k in cur: out[k][l[0].lower()].append(dict(t=[en,dv],refs=refsOf(ref)))
    return out
def asks():
    "ch/ask.txt: the questions for the attachment and the things to read or decide"
    out=[]
    for l in open('ch/ask.txt',encoding='utf-8').read().split('\n'):
        if not l.strip() or l[0]=='#': continue
        v=[x.strip() for x in l.split('|')]; assert v[0] in 'ar' and len(v) in (4,5),l
        out.append(dict(kind=v[0],s=v[1],t=[v[2],v[3]],refs=refsOf(v[4]) if len(v)>4 else []))
    return out
def sheetTable():
    S=sheets(); names=[k for g in ME['GROUPS'] for k in g[4] if k in S]
    rows=[['އަޑުއެހުން','މުއްދަތުތައް','އިސްތިއުނާފުގެ މުއްދަތު']]
    rows+=[[KN[k],'. '.join(x['t'][1].rstrip('.') for x in S[k]['l']),'. '.join(x['t'][1].rstrip('.') for x in S[k]['a'])] for k in names]
    table(rows,[22,50,28],9.5)
ANS='…'*70   # room to write the answer in the printed book
def askList():
    A=asks()
    for kind,head in (('a','ކޯޓުން އަހަންވީ ކަންކަން'),('r','އަމިއްލައަށް ކިޔަން ނުވަތަ ނިންމަންޖެހޭ ކަންކަން')):
        H(3,head)
        for n,q in enumerate([x for x in A if x['kind']==kind],1):
            li(f'{n}.',q['t'][1]).paragraph_format.keep_with_next=kind=='a' and bool(ANS)
            if kind=='a' and ANS: rich(para(ind=420),ANS)
def gloss(): table([['ދިވެހި','English','މާނަ']]+[l.split('|') for l in open('ch/gloss.txt').read().strip().split('\n')],[26,32,42],10.5)
def officeLists():
    "ch/office.txt: the work of the court office. Blocks of (key, kind, titles, notes, items)"
    out=[]
    for n,l in enumerate(open('ch/office.txt',encoding='utf-8').read().split('\n'),1):
        if not l.strip() or l[0]=='#': continue
        v=[x.strip() for x in l.split('|')]
        if l[0]=='=': assert len(v)==6 and v[1] in 'LWO',n; out.append(dict(k=v[0][1:].strip(),g=v[1],t=v[2:4],n=v[4:6],i=[])); continue
        assert len(v)==4 and v[0] in WHO,n
        for x in v[3].split(): assert x.split(':')[0] in ME['LAW'],(n,x)
        out[-1]['i'].append(dict(w=v[0],t=v[1:3],r=v[3]))
    return out
WHO=dict(c='އިސް މެޖިސްޓްރޭޓު',m='މެޖިސްޓްރޭޓު',r='ރަޖިސްޓްރާރު',a='އެޑްމިނިސްޓްރޭޓަރު',s='މުވައްޒަފުން',q='ދާއިރާގެ އިސް މެޖިސްޓްރޭޓު',x='')
def office(ids):
    for i in ids:
        x=next(o for o in officeLists() if o['k']==i); H(3,x['t'][1])
        if x['n'][1] and x['g']!='L' or i in('start','end'): rich(para(keep=True),x['n'][1])
        if x['g']=='L': table([['','ކުރާ ފަރާތް','ކުރަންޖެހޭ ކަންކަން','މާއްދާ']]+[['□',WHO[r['w']],r['t'][1],cite(r['r'])] for r in x['i']],[5,17,52,26],9.5)
        else: table([['ކަންކަން','މާއްދާ']]+[[r['t'][1],cite(r['r'])] for r in x['i']],[70,30],9.5)
def syllabus():
    "ch/syllabus.txt: every word of the attachment syllabus. Parts of (n, titles, groups of (titles, items)); each item names its heading in the book"
    out=[]
    for n,l in enumerate(open('ch/syllabus.txt',encoding='utf-8').read().split('\n'),1):
        if not l.strip() or l[0]=='#': continue
        v=[x.strip() for x in l.split('|')]
        if l.startswith('= '): assert len(v)==3,n; out.append(dict(k=v[0][2:],t=v[1:],g=[])); continue
        if l.startswith('- |'): assert len(v)==3,n; out[-1]['g'].append(dict(t=v[1:],i=[])); continue
        assert len(v)==7 and v[0] and v[1] and v[4],(n,len(v))
        for x in v[4].split(): assert x.split(':')[0] in ME['LAW'],(n,x)
        c,at=v[5].split(':',1); f=[x.lstrip('# ') for x in open(f'ch/{int(c):02d}.txt',encoding='utf-8').read().split('\n') if re.match('##+ ',x) and x.lstrip('# ').startswith(at)]
        assert len(f)==1,(n,'the heading is not in the chapter, or is there more than once',at,f)
        out[-1]['g'][-1]['i'].append(dict(t=[v[1],v[0]],w=[v[3],v[2]],r=v[4],c=int(c),h=f[0],l=v[6].split()))
    return out
def syllabusMap():
    for p in syllabus():
        H(3,p['k']+'. '+p['t'][1])
        for g in p['g']:
            if g['t'][1]: rich(para(keep=True),g['t'][1],bold=True)
            table([['ކަން','މިއީ ކޮބައިތޯ','މާއްދާ','މި ފޮތުގައި']]+[[x['t'][1],x['w'][1],cite(x['r']),f"{x['c']} ވަނަ ބައި: {x['h']}"] for x in g['i']],[24,30,22,24],9)
DIR=dict(map=lambda a:syllabusMap(),office=office,grid=lambda a:grid(),offences=lambda a:offences(),scripts=scripts,proc=proc,look=lambda a:look(),lawnotes=lambda a:lawnotes(),say=say,step=step,quiz=lambda a:quiz(),cases=lambda a:cases(),sheets=lambda a:sheetTable(),asks=lambda a:askList(),glossary=lambda a:gloss())
def precnotes():
    "every explained judgment (prec.json, made by precnotes.cjs), once each, by subject"
    n=0
    for g in J('prec.json'):
        H(2,'ހުކުމްތަކުގެ މާނަ: '+g['t'])
        for x in g['L']:
            n+=1; p=para(after=1,keep=True); p.paragraph_format.space_before=Pt(6); p.paragraph_format.line_spacing=1.1
            rich(p,x['no'],size=10.5,bold=True,color=ACC); rich(p,'  '+x['date'],size=8.5,color='6B7280')
            if x['later']: rich(p,'  ('+x['later']+')',size=9,bold=True,color='B7791F')
            for lab,k in (('','r'),('ކުރަންވީ ކަންތައް: ','d'),('އައި ބަދަލު: ','c')):
                if not x[k]: continue
                p=para(ind=200,after=1.5); p.paragraph_format.line_spacing=1.12
                if lab: rich(p,lab,size=10,bold=True)
                rich(p,x[k],size=10)
    print('explained judgments',n)
def runsheet(ids):
    "the steps of a civil or family hearing, as the hearing screen shows them (appdata.json, made by appdata.cjs)"
    for i in ids:
        x=J('appdata.json')['steps'][i]; H(3,'އަޑުއެހުން: '+x['t'])
        table([['#','މަރުހަލާ','ކުރަންވީ ކަންތައް','މާއްދާ']]+[[str(n),s[0],s[1],(s[2] if len(s)>2 else '') or ''] for n,s in enumerate(x['steps'],1)],[4,20,56,20],9.5)
def forms():
    F=J('appdata.json')['forms']; civ=lambda f:re.match(r'civ\d',f[0])
    for t,L in (('ޖިނާއީ ފޯމުތަކުގެ ލިސްޓު',[f for f in F if not civ(f)]),('މަދަނީ ފޯމުތަކުގެ ލިސްޓު',[f for f in F if civ(f)])):
        H(3,t); table([['ނަންބަރު','ފޯމު','ބާވަތް']]+[[f[1] or '–',f[2],f[3]] for f in L],[14,64,22],9.5)
DIR.update(precnotes=lambda a:precnotes(),runsheet=runsheet,forms=lambda a:forms())
def chapters():
    for f in [0,'quick']+list(range(1,15)):
        # quick.txt: the pages for use during a hearing, made by bench.py from the other chapters
        q=f=='quick'; L=open('ch/quick.txt' if q else f'ch/{f:02d}.txt').read().split('\n'); i=0
        while i<len(L):
            l=L[i].strip(); i+=1
            if not l: continue
            if l.startswith('# '): H(1,(f'{f}. ' if f and not q else '')+l[2:])
            elif l.startswith('## '):
                H(2,l[3:])
                if i<len(L) and '@offences' in ''.join(L[i:i+4]): new_page()
            elif l.startswith('### '): H(3,l[4:])
            elif l.startswith('- '): li('•',l[2:])
            elif re.match(r'\d+\. ',l): a,b=l.split('. ',1); li(a+'.',b)
            elif l.startswith('> '): box(l[2:])
            elif l.startswith('@'): a=l[1:].split(); DIR[a[0]](a[1:])
            elif l.startswith('|'):
                R=[l]
                while i<len(L) and L[i].strip().startswith('|'): R.append(L[i].strip()); i+=1
                table([[x.strip() for x in r.strip('|').split('|')] for r in R])
            else: rich(para(keep=i<len(L) and L[i].strip()[:1] in ('|','@')),l)
def new_page(): D.paragraphs[-1].paragraph_format.page_break_before=True
# ---- tools/build_handbook.py runs everything above this line with its own H, li, box, table and rich, to make app/handbook.json ----
def fld(p,code,txt):
    for t in('begin',None,'separate','T','end'):
        if t=='T': run(p,txt); continue
        r=OE('w:r')
        if t: f=OE('w:fldChar'); f.set(qn('w:fldCharType'),t); r.append(f)
        else: i=OE('w:instrText'); i.text=code; i.set(qn('xml:space'),'preserve'); r.append(i)
        p._p.append(r)
def main(pages):
    # cover
    for _ in range(7): para()
    def c(t,sz,**k): p=para(after=10); p.alignment=1; rich(p,t,size=sz,**k)
    c('މެޖިސްޓްރޭޓުގެ އަތްމަތީ ފޮތް',32,bold=True,color=ACC); c('މެޖިސްޓްރޭޓް ކޯޓުގެ އިހްތިސާސާއި، ޝަރީއަތް ހިންގުމާއި، ހުކުމްކުރުން',15); para(); c('ހަތްވަނަ ޗާޕު، 27 ޑިސެމްބަރު 2026',13); c('ކޯޓުތަކުގެ ގާނޫނަށް ގާނޫނު ނަންބަރު 27/2026 އިން، އަދި ގާނޫނުލްއުގޫބާތަށް 33/2026 އިން ގެނައި އިސްލާހުތަކާއެކު',11,color='6B7280')
    for _ in range(5): para()
    c('ކިޔެވުމުގެ އެހީއެއްގެ ގޮތުގައި އޭއައި އެހީތެރިއަކު ތައްޔާރުކޮށްފައިވާ ފޮތެކެވެ. މާއްދާއަކަށް ހަވާލާދިނުމުގެ ކުރިން ގެޒެޓުގެ އަސްލު ކިޔުއްވާށެވެ.',11,color='B7791F')
    p=para(); p.paragraph_format.page_break_before=True; rich(p,'ފިހުރިސްތު',size=20,bold=True,color=ACC); toc_at=p
    chapters()
    # contents
    E=[h for h in HEADS if h[0]<=2]; prev=toc_at._p
    for k,(l,t,b) in enumerate(E):
        p=para(ind=0 if l==1 else 400,after=1.5); p.paragraph_format.line_spacing=1.05
        if l==1: p.paragraph_format.space_before=Pt(6)
        pp=p._p.get_or_add_pPr(); ts=OE('w:tabs'); tb=OE('w:tab'); [tb.set(qn('w:'+a),v) for a,v in(('val','right'),('leader','dot'),('pos','9600'))]; ts.append(tb); pp.append(ts)
        h=OE('w:hyperlink'); h.set(qn('w:anchor'),b); 
        rich(p,t,size=11 if l==1 else 10,bold=l==1,color=ACC if l==1 else None); r=OE('w:r'); r.append(OE('w:tab')); p._p.append(r); run(p,str(pages.get(b,'')),size=10)
        for r in p._p.findall(qn('w:r')): h.append(r)
        p._p.append(h); prev.addnext(p._p); prev=p._p
    # paragraph property order
    O=['pStyle','keepNext','keepLines','pageBreakBefore','framePr','widowControl','numPr','suppressLineNumbers','pBdr','shd','tabs','suppressAutoHyphens','bidi','spacing','ind','contextualSpacing','jc','rPr']
    for pp in D.element.body.iter(qn('w:pPr')):
        c2=sorted(list(pp),key=lambda e:O.index(e.tag.split('}')[1])); [pp.remove(x) for x in c2]; [pp.append(x) for x in c2]
    f=S.footer.paragraphs[0]; f.style=st['Normal']; f.alignment=1; fld(f,'PAGE','1'); S.different_first_page_header_footer=True
    D.core_properties.title='މެޖިސްޓްރޭޓުގެ އަތްމަތީ ފޮތް'; D.core_properties.author=''; D.core_properties.comments=''
    D.save('tmp.docx'); embed('tmp.docx','magistrate-handbook.docx')
def embed(a,b):
    g=str(uuid.uuid4()).upper(); key=bytes.fromhex(g.replace('-',''))[::-1]; d=bytearray(open('Faruma.ttf','rb').read())
    for i in range(32): d[i]^=key[i%16]
    zi=zipfile.ZipFile(a); zo=zipfile.ZipFile(b,'w',zipfile.ZIP_DEFLATED); seen=False
    for n in zi.namelist():
        x=zi.read(n)
        if n=='word/fontTable.xml':
            s=x.decode(); s=s.replace('</w:fonts>','<w:font w:name="Faruma"><w:charset w:val="00"/><w:family w:val="auto"/><w:pitch w:val="variable"/><w:embedRegular r:id="rIdF1" w:fontKey="{%s}"/></w:font></w:fonts>'%g)
            if 'xmlns:r=' not in s[:2000]: s=s.replace('<w:fonts ','<w:fonts xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ',1)
            assert g in s; x=s.encode(); seen=True
        if n=='[Content_Types].xml': x=x.replace(b'<Default ',b'<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/><Default ',1)
        if n=='word/settings.xml': x=re.sub(rb'(<w:settings[^>]*>(?:<w:(?:writeProtection|view|zoom)[^>]*/>)*)',rb'\1<w:embedTrueTypeFonts/>',x,1)
        zo.writestr(n,x)
    assert seen and 'word/_rels/fontTable.xml.rels' not in zi.namelist()
    zo.writestr('word/_rels/fontTable.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdF1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" Target="fonts/font1.odttf"/></Relationships>')
    zo.writestr('word/fonts/font1.odttf',bytes(d)); zo.close()
main(json.load(open('pages.json')) if os.path.exists('pages.json') else {})
subprocess.run(['soffice','--headless','--convert-to','pdf','magistrate-handbook.docx'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,timeout=280)
R=PdfReader('magistrate-handbook.pdf'); L=[]; ids={pg.indirect_reference.idnum:n for n,pg in enumerate(R.pages,1)}
for pg in R.pages:
    for a in pg.get('/Annots') or []:
        a=a.get_object(); d=a.get('/Dest') or (a.get('/A') or {}).get('/D')
        if d is None: continue
        d=d.get_object() if hasattr(d,'get_object') else d; L.append((pg.indirect_reference.idnum and ids[pg.indirect_reference.idnum],-float(a['/Rect'][3]),ids[d[0].idnum] if hasattr(d[0],'idnum') else d.raw_get(0).idnum))
E=[h for h in HEADS if h[0]<=2]; Q=[]
for x in sorted(L):
    if not Q or abs(Q[-1][1]-x[1])>4 or Q[-1][0]!=x[0]: Q.append(x)
print('pages',len(R.pages),'links',len(L),len(Q),'heads',len(E))
if len(Q)==len(E): json.dump({h[2]:q[2] for h,q in zip(E,Q)},open('pages.json','w'))
