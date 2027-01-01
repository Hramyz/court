"""The verification document: every open question, every decision already given, and every text in Qaziyya, each with a code,
so the magistrate can change the Word file and read.py can find what was changed.
  python3 build.py data.json prec.json out.docx    (data.json from dump.cjs; prec.json from docs/handbook/src/precnotes.cjs)"""
import json,re,sys,os,uuid,zipfile,io
from xml.sax.saxutils import escape
from docx import Document
from docx.shared import Pt,Cm,RGBColor
from docx.oxml import parse_xml
from docx.oxml.ns import qn,nsdecls
from questions import *
d=json.load(open(sys.argv[1])); PREC=json.load(open(sys.argv[2])); OUT=sys.argv[3]
FONT=os.path.expanduser('~/.fonts/Faruma.ttf')
NS=nsdecls('w'); INK,ACC,SOFT,ASK,MUT='1F2A37','0B5A5A','E6F0EF','FFF8DC','5B6770'
W=9860
LAW={'crpc':'Criminal Procedure Act','12-2016':'Criminal Procedure Act','reg':'Criminal Trial Regulation','con':'Constitution','constitution':'Constitution','cpa':'Civil Procedure Act','32-2021':'Civil Procedure Act','ea':'Evidence Act','11-2022':'Evidence Act','ja':'Courts Act','22-2010':'Courts Act','9-2014':'Penal Code','2026-R-60':'Magistrate Courts Regulation','2022-G-26':'Family Procedure Rules','4-2000':'Family Act','2022-R-99':'Family Regulation','9-68':'Transfer of Ownership Act','1-2002':'Land Act','2022-R-105':'Civil Court Regulation','19-2019':'Child Rights Protection Act','18-2019':'Juvenile Justice Act','3-2012':'Domestic Violence Act','2026-R-35':'Recusal Regulation','13-2010':'Judges Act','2024-G-2':"Judges' Attendance and Leave Rules",'2026-R-34':"Judges' Financial Statements Regulation",'2026-R-44':"Judges' Evaluation Regulation",'10-2008':'Judicial Service Commission Act'}
def refs(s): return '; '.join(LAW[p.split(':')[0]]+' '+p.split(':')[1].replace(',',', ') for p in (s or '').split())
def refl(L):
    o={}
    for l,a in L or []: o.setdefault(LAW[l],[]).append(a)
    return '; '.join(k+' '+', '.join(v) for k,v in o.items())
THA=re.compile('[\u0780-\u07bf]'); AR=re.compile('[\u0600-\u06ff\ufdf2]')
SEG=re.compile(r'(\u0628\u0633\u0645 \u0627\u0644\u0644\u0647 \u0627\u0644\u0631\u062d\u0645\u0646 \u0627\u0644\u0631\u062d\u064a\u0645)|(\{\{?[A-Za-z]+\}?\}|\d+/[A-Za-z0-9][A-Za-z0-9/-]*(?:/\d+)?|\d+(?:/\d+)+|[A-Za-z][A-Za-z0-9 .\-/\']*[A-Za-z0-9])')
def rpr(font,sz,b,col,rtl): return '<w:rPr><w:rFonts w:ascii="%s" w:hAnsi="%s" w:cs="%s"/>%s<w:color w:val="%s"/><w:sz w:val="%d"/><w:szCs w:val="%d"/>%s</w:rPr>'%(font,font,font,'<w:b/><w:bCs/>' if b else '',col,sz*2,sz*2,'<w:rtl/>' if rtl else '')
def r(t,font='Arial',sz=10,b=False,col=INK,rtl=False): return '<w:r>%s<w:t xml:space="preserve">%s</w:t></w:r>'%(rpr(font,sz,b,col,rtl),escape(t)) if t else ''
def runs(t,rtl,sz,b,col):
    o=''
    if rtl:
        i=0
        for m in SEG.finditer(t):
            o+=r(t[i:m.start()],'Faruma',sz,b,col,True)
            o+=r(m.group(),'Arial',sz,b,col,True) if m.group(1) else r('\u200e'+m.group()+'\u200e','Arial',sz-1,b,col)
            i=m.end()
        return o+r(t[i:],'Faruma',sz,b,col,True)
    for x in re.split('([\u0780-\u07bf\u060c][\u0780-\u07bf\u060c\u061b\u0020\u060c]*[\u0780-\u07bf]|[\u0780-\u07bf]+)',t): o+=r(x,'Faruma',sz,b,col,True) if THA.search(x) else r(x,'Arial',sz,b,col)
    return o
def p(t,rtl=False,sz=10,b=False,col=INK,after=40,ppr='',style=''):
    return '<w:p><w:pPr>%s%s%s<w:spacing w:before="0" w:after="%d" w:line="%d" w:lineRule="auto"/></w:pPr>%s</w:p>'%('<w:pStyle w:val="%s"/>'%style if style else '',ppr,'<w:bidi/>' if rtl else '',after,276 if rtl else 259,runs(t,rtl,sz,b,col))
def cell(w,body,fill=None): return '<w:tc><w:tcPr><w:tcW w:w="%d" w:type="dxa"/>%s</w:tcPr>%s</w:tc>'%(w,'<w:shd w:val="clear" w:color="auto" w:fill="%s"/>'%fill if fill else '',body)
def txt(t,rtl,sz=None,**k): return ''.join(p(l,rtl,sz or (11 if rtl else 9.5),**k) for l in str(t).split('\n')) or p('',rtl)
def code(c): return p(c,sz=8.5,b=True,col=ACC)
def tbl(ws,rows,head=None,keep=False):
    assert sum(ws)==W,sum(ws)
    x='<w:tbl %s><w:tblPr><w:tblW w:w="%d" w:type="dxa"/><w:tblBorders>%s</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:top w:w="50" w:type="dxa"/><w:left w:w="90" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>%s</w:tblGrid>'%(NS,W,''.join('<w:%s w:val="single" w:sz="4" w:space="0" w:color="C9D3D3"/>'%s for s in('top','left','bottom','right','insideH','insideV')),''.join('<w:gridCol w:w="%d"/>'%w for w in ws))
    if head: x+='<w:tr><w:trPr><w:cantSplit/><w:tblHeader/></w:trPr>'+''.join(cell(w,p(h,sz=9,b=True,col=ACC),SOFT) for w,h in zip(ws,head))+'</w:tr>'
    for z,R in enumerate(rows):
        if keep and z<len(rows)-1: R=[c.replace('<w:pPr>','<w:pPr><w:keepNext/>') for c in R]
        n=sum(len(re.sub('<[^>]+>','',c)) for c in R)
        x+='<w:tr>%s%s</w:tr>'%('<w:trPr><w:cantSplit/></w:trPr>' if n<700 else '',''.join(c if c.startswith('<w:tc>') else cell(w,c) for w,c in zip(ws,R)))
    add(x+'</w:tbl>'); add(p('',after=60).replace('<w:p>','<w:p %s>'%NS,1))
D=Document(); S=D.sections[0]; S.page_width,S.page_height=Cm(21),Cm(29.7); S.left_margin=S.right_margin=Cm(1.8); S.top_margin=Cm(1.9); S.bottom_margin=Cm(1.8)
for n,sz,bf,af in(('Normal',10.5,0,6),('Title',24,0,6),('Heading 1',19,0,8),('Heading 2',13.5,14,5),('Heading 3',11.5,10,4)):
    s=D.styles[n]; s.font.name='Arial'; s.font.size=Pt(sz); s.font.bold=n!='Normal'; s.font.color.rgb=RGBColor.from_string(INK if n in('Normal','Heading 3') else ACC)
    f=s.element.get_or_add_rPr().find(qn('w:rFonts')); [f.attrib.pop(a) for a in list(f.attrib)]; [f.set(qn('w:'+a),'Arial') for a in('ascii','hAnsi')]; f.set(qn('w:cs'),'Faruma')
    s.paragraph_format.space_before=Pt(bf); s.paragraph_format.space_after=Pt(af); s.paragraph_format.keep_with_next=n!='Normal'
body=D.element.body; end=body.sectPr
add=lambda x: end.addprevious(parse_xml(x if NS.split('"')[1] in x[:400] else x.replace('>',' '+NS+'>',1)))
bm=[0]
def H(l,t,mark=None,brk=False):
    bm[0]+=1; m='<w:bookmarkStart w:id="%d" w:name="%s"/><w:bookmarkEnd w:id="%d"/>'%(bm[0],mark,bm[0]) if mark else ''
    rs=''.join('<w:r><w:rPr><w:rFonts w:ascii="Faruma" w:hAnsi="Faruma" w:cs="Faruma"/><w:rtl/></w:rPr><w:t xml:space="preserve">%s</w:t></w:r>'%escape(x) if THA.search(x) else '<w:r><w:t xml:space="preserve">%s</w:t></w:r>'%escape(x) for x in re.split('([\u0780-\u07bf](?:[\u0780-\u07bf\u060c :()0-9]*[\u0780-\u07bf])?)',t) if x)
    add('<w:p %s><w:pPr><w:pStyle w:val="Heading%d"/>%s</w:pPr>%s%s</w:p>'%(NS,l,'<w:pageBreakBefore/>' if brk else '',m,rs))
def T(t,b=False,col=INK,after=100): add(p(t,sz=10.5,b=b,col=col,after=after).replace('<w:p>','<w:p %s>'%NS,1))
CODES={}
def C(c,what): assert c not in CODES,c; CODES[c]=what; return code(c)
# ---- contents worked out first
nS=sum(len(s['steps']) for s in d['scripts']); nR=sum(len(x['r']) for s in d['scripts'] for x in s['steps']); nC=sum(len(t['checks']) for t in d['tracks'].values())
nQ=sum(len(x[1]) for x in Q); asks=[a for a in d['sheets']['asks'] if a['kind']=='a']
nH=sum(len(s['l'])+len(s['a']) for s in d['sheets']['sheets'].values()); nO=sum(len(x['i']) for x in d['OF']); nG=sum(len(x['p']) for x in d['BG']['sections']); nL=sum(len(a) for L in d['LN']['laws'].values() for a in L.values()); nY=sum(len(g['i']) for x in d['SY'] for g in x['g']); nE=sum(len(s['L']) for s in PREC)
PARTS=[('p1','1','Waiting for your answer',[('Q','Questions for you',nQ),('D','Questions to ask at Dhuvaafaru',len(asks)),('J','Judgments to upload',len(FILES))]),
 ('p2','2','Decisions you have already given',[('A','Your decisions',sum(len(x[1]) for x in A))]),
 ('p3','3','Settings, periods and notices',[('B','Case types',len(d['types'])),('M','Targets and reminders',len(TARGETS)+len(OFFICE)),('U','Appeal periods',len(APPEAL)),('V','Public holidays',len(d['holidays'])),('N','Notices',len(d['notices']))]),
 ('p4','4','Texts you approved on 28 December 2026',[('S','Hearing scripts: words and replies',nS+nR),('C','Checklists',nC),('F','Order forms',len(d['tpl'])),('P','Practice cases',len(d['PR']['cases']))]),
 ('p5','5','Texts I wrote that you have not checked one by one',[('H','Hearing sheets',nH),('O','Court office lists',nO),('K','Practice questions',len(d['PR']['quiz'])),('G','What a lower court must look out for',nG),('L','Notes beside the law articles',nL),('Y','Attachment syllabus',nY),('E','Explained judgments',nE)])]
add(p('Qaziyya and the handbook: everything for your check',sz=18,b=True,col=ACC,after=60).replace('<w:p>','<w:p %s>'%NS,1))
T('Made on 1 January 2027. Part 1 is the only part that needs your answer. Parts 2 to 5 show everything else, including what you already approved. If you leave something as it is, it stays as it is.',after=160)
H(2,'How to use this document')
for t in ['Part 1: write in the yellow box. A letter, your own words or “don’t know” are all fine.','Parts 2 to 5: change the text itself, right where it is.','To take something out, write REMOVE in its box. To add something, write ADD and the new text in the row above its place.','Leave the codes, such as S8.2, as they are. I use them to find your changes.','When you are done, or partly done, save the file and upload it in our chat. I will show you the list of changes before I put them in both Qaziyya and the handbook.','Do not write names or details of real cases in this document.']:
    add('<w:p %s><w:pPr><w:pStyle w:val="ListBullet"/><w:spacing w:after="60"/></w:pPr>%s</w:p>'%(NS,r(t,sz=10.5)))
H(2,'What is inside')
rows=[]
for k,n,t,L in PARTS:
    link=lambda mk,tx,b: '<w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr><w:hyperlink w:anchor="%s" w:history="1">%s</w:hyperlink></w:p>'%(mk,r(tx,sz=9,b=b,col=ACC))
    rows.append([cell(1100,p('Part '+n,b=True,col=ACC,after=0,sz=9),SOFT),cell(7060,link(k,t,True),SOFT),cell(1700,p(''),SOFT)])
    for c,nm,x in L: rows.append([p(c,col=MUT,after=0,sz=9),link('s'+c,nm,False),p(str(x),after=0,sz=9)])
tbl([1100,7060,1700],rows,['Code','Part','Items'])
# ---- part 1
H(1,'Part 1. Waiting for your answer','p1',True)
i=0; bm1='sQ'
for g,L in Q:
    H(2,g,bm1); bm1=None
    for t,now,src,why,opt in L:
        i+=1; c='Q%d'%i; H(3,'%d. %s'%(i,t))
        lab=lambda x:p(x,sz=9,b=True,col=MUT)
        tbl([1500,8360],[[lab('Now'),txt(now,False,10)],[lab('Source'),txt(src,False,10)],[lab('Why I ask'),txt(why,False,10)],[lab('Choices'),''.join(p('%s) %s'%('abcd'[j],o),sz=10) for j,o in enumerate(opt))],[cell(1500,C(c,t)+p('Your answer',sz=9,b=True),ASK),cell(8360,p('',sz=11)+p('',sz=11),ASK)]],keep=True)
H(2,'Questions to ask at Dhuvaafaru','sD')
T('Your attachment ends on 7 January 2027. Write what you learn in the yellow boxes, and I will compare it with what the system says.')
rows=[]
for j,a in enumerate(asks,1): rows.append([C('D%d'%j,a['t'][0]),txt(a['t'][0]+('\n('+refl(a['refs'])+')' if a['refs'] else ''),False)+txt(a['t'][1],True),txt(NOW.get(j,'Nothing certain. Please ask.'),False),cell(3260,p('',sz=11),ASK)])
tbl([700,3900,2000,3260],rows,['Code','Question','What the system says now','Your answer'])
H(2,'Judgments to upload','sJ')
T('The library has these without their full text, or not at all. Upload the files in our chat when you have them; Word is best.')
tbl([900,5400,3560],[[C('J%d'%j,f),txt(f,False,10),cell(3560,p(''),ASK)] for j,f in enumerate(FILES,1)],['Code','Judgment','Uploaded, or can’t be found'])
# ---- part 2
H(1,'Part 2. Decisions you have already given','p2',True)
T('These are from your messages to me. Correct any that is wrong or has changed.')
j=0; mk='sA'
for g,L in A:
    H(2,g,mk); mk=None; rows=[]
    for t in L: j+=1; rows.append([C('A%d'%j,t),txt(t,False,10.5)])
    tbl([900,8960],rows)
# ---- part 3
H(1,'Part 3. Settings, periods and notices','p3',True)
H(2,'Case types','sB'); GN={'crim':'Criminal','ord':'Order','civ':'Civil','fam':'Family'}
tbl([900,1300,3830,3830],[[C('B%d'%j,v[2]),txt(GN[v[0]],False),txt(v[2],False),txt(v[1],True)] for j,v in enumerate(d['types'].values(),1)],['Code','Group','English','Dhivehi'])
H(2,'Targets and reminders','sM'); T('The civil targets were agreed with you earlier. The reminders for the office are mostly my own targets, not periods from the law.')
tbl([900,5400,3560],[[C('M%d'%j,t),txt(t,False),txt('%s %s'%(d['targets'][k],u),False)] for j,(k,t,u) in enumerate(TARGETS,1)],['Code','Civil target','Now'])
tbl([900,3300,3300,2360],[[C('M%d'%j,t),txt(t,False),txt(n,False),txt(s,False)] for j,(t,n,s) in enumerate(OFFICE,len(TARGETS)+1)],['Code','Reminder','Now','Where it comes from'])
H(2,'Appeal periods','sU')
tbl([900,3700,2200,3060],[[C('U%d'%j,t),txt(t,False),txt(n,False),txt(s,False)] for j,(t,n,s) in enumerate(APPEAL,1)],['Code','Decision','Period used','Source'])
H(2,'Public holidays','sV'); T('“To verify” means I worked the date out; the government’s announcement decides it.')
tbl([900,2200,4560,2200],[[C('V%d'%j,x['d']),txt(x['d'],False),txt(x['n'],True),txt('to verify' if x['verify'] else 'fixed date',False)] for j,x in enumerate(d['holidays'],1)],['Code','Date','Day','Status'])
H(2,'Notices','sN'); T('Words in {curly brackets} are filled in from the case. Leave them as they are.')
tbl([900,2000,6960],[[C('N%d'%j,k),txt(NOTICE[k],False),txt(v,True)] for j,(k,v) in enumerate(d['notices'].items(),1)],['Code','Notice','Words'])
# ---- part 4
H(1,'Part 4. Texts you approved on 28 December 2026','p4',True)
H(2,'Hearing scripts','sS'); T('Words in {curly brackets} are filled in from the case. A line in (brackets) is a note to you and is not read out. Replies have a letter, such as S1.2a.')
for a,s in enumerate(d['scripts'],1):
    H(3,'S%d. %s · %s'%(a,s['en'],s['dv'])); rows=[]
    for b,x in enumerate(s['steps'],1):
        c='S%d.%d'%(a,b); cite=refs(x['refs'])
        rows.append([cell(900,C(c,s['k']+'|'+x['t']),SOFT),cell(2400,txt(x['en'],False,b=True)+txt(x['t'],True,10)+(txt(cite,False,8,col=MUT) if cite else ''),SOFT),txt(x['say'],True,11.5)])
        for k,y in enumerate(x['r']): rows.append([C(c+chr(97+k),s['k']+'|'+x['t']+'|'+y[1]),txt('If: '+y[0],False)+txt(y[1],True,10),txt(y[2],True,11.5)])
    tbl([900,2400,6560],rows,['Code','Step or reply','What you say'])
H(2,'Checklists','sC')
for a,(k,t) in enumerate(d['tracks'].items(),1):
    H(3,'C%d. %s · %s'%(a,t['en'],t['dv']))
    tbl([900,4480,4480],[[C('C%d.%d'%(a,b),k+'|'+x['id']),txt(x['en'],False)+(txt(x['cite_en'],False,8,col=MUT) if x.get('cite_en') else ''),txt(x['dv'],True)] for b,x in enumerate(t['checks'],1)],['Code','English','Dhivehi'])
H(2,'Order forms','sF'); T('Words in {{double brackets}} are filled in when you make the order.')
rows=[]
for a,x in enumerate(d['tpl'],1):
    rows.append([C('F%d'%a,x['k']),txt(x['en'],False,b=True)+txt(x['dv'],True,10),txt(x['body'],True,11.5)])
    for b,f in enumerate(x['f']):
        if len(f)>3 and f[3]: rows.append([C('F%d%s'%(a,chr(97+b)),x['k']+'|'+f[0]),txt('Ready text for:',False)+txt(f[1],True,10),txt(f[3],True,11.5)])
tbl([900,2400,6560],rows,['Code','Form','Words'])
H(2,'Practice cases','sP'); T('All of these are made up.')
for a,c in enumerate(d['PR']['cases'],1):
    H(3,'P%d. %s · %s'%(a,c['t'][0],c['t'][1])); rows=[[C('P%d.0'%a,c['k']),txt(c['f'][0],False),txt(c['f'][1],True)]]
    for b,s in enumerate(c['steps'],1):
        f=lambda z,L,ok,why:'\n'.join([s['q'][z]]+['%s) %s'%(L[n],o[z]) for n,o in enumerate(s['o'])]+[ok+' '+L[s['r']],why+' '+s['w'][z]])
        rows.append([C('P%d.%d'%(a,b),c['k']+'|%d'%b),txt(f(0,'ABCD','Right answer:','Why:'),False)+(txt(refl(s['refs']),False,8,col=MUT) if s['refs'] else ''),txt(f(1,'ހށނރ','ރަނގަޅު ޖަވާބު:','ސަބަބު:'),True)])
    tbl([900,4480,4480],rows,['Code','English','Dhivehi'])
# ---- part 5
H(1,'Part 5. Texts I wrote that you have not checked one by one','p5',True)
T('I checked the law references against the law texts in Qaziyya. That is not the same as your check. The explained judgments were written mostly from summaries, so read the judgment itself before you rely on one.')
def two(pre,marks,title,groups,extra=lambda x:''):
    H(2,title,marks)
    for a,(h,L) in enumerate(groups,1):
        H(3,'%s%d. %s'%(pre,a,h)); tbl([900,4480,4480],[[C('%s%d.%d'%(pre,a,b),key),txt(en,False)+(txt(ct,False,8,col=MUT) if ct else ''),txt(dv,True)] for b,(key,en,dv,ct) in enumerate(L,1)],['Code','English','Dhivehi'])
SN={s['k']:s['en'] for s in d['scripts']}
two('H','sH','Hearing sheets',[(SN[k],[(k+'|'+x['t'][0],x['t'][0],x['t'][1],refl(x['refs'])) for x in s['l']+s['a']]) for k,s in d['sheets']['sheets'].items()])
two('O','sO','Court office lists',[(x['t'][0]+' · '+x['t'][1],[(x['k']+'|'+y['k'],y['t'][0],y['t'][1],refs(y.get('r'))) for y in x['i']]) for x in d['OF']])
H(2,'Practice questions','sK')
tbl([900,4480,4480],[[C('K%d'%j,q['k']),txt(q['q'][0],False,b=True)+txt(q['a'][0],False),txt(q['q'][1],True,b=True)+txt(q['a'][1],True)] for j,q in enumerate(d['PR']['quiz'],1)],['Code','English','Dhivehi'])
two('G','sG','What a lower court must look out for',[(x['t'][0]+' · '+x['t'][1],[(x['k']+'|%d'%n,y['r'][0],y['r'][1],'') for n,y in enumerate(x['p'])]) for x in d['BG']['sections']])
two('L','sL','Notes beside the law articles',[(LAW[k],[(k+'|'+art+'|%d'%n,'Article %s\n%s'%(art,y['r'][0]),y['r'][1],'') for art,Z in L.items() for n,y in enumerate(Z)]) for k,L in d['LN']['laws'].items()])
two('Y','sY','Attachment syllabus',[(x['t'][0]+' · '+x['t'][1],[('%s|%s'%(x['k'],y['t'][0]),y['t'][0]+'\n'+y['w'][0],y['t'][1]+'\n'+y['w'][1],refs(y.get('r'))) for g in x['g'] for y in g['i']]) for x in d['SY']])
H(2,'Explained judgments','sE'); T('Each has three parts: what it decided, what to do in your court and, where needed, a caution.')
PN=dict(d['pn']); j=0
for s in PREC:
    H(3,s['t']); rows=[]
    for x in s['L']:
        j+=1; n=PN[x['id']]; f=lambda z,L:'\n'.join(l+' '+n[k][z] for k,l in zip('rdc',L) if n[k][z])
        rows.append([C('E%d'%j,x['id']),txt(x['no'],False,9.5,b=True)+txt(f(0,('Decided:','Do:','Caution:')),False),txt(f(1,('ނިންމީ:','ކުރާނެ ކަން:','ރައްކާތެރިވުން:')),True)])
    tbl([900,4480,4480],rows,['Code','English','Dhivehi'])
# ---- footer with page number, then the font inside the file
S.footer.paragraphs[0]._p.addnext(parse_xml('<w:p %s><w:pPr><w:jc w:val="center"/></w:pPr>%s<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>'%(NS,r('Qaziyya: for your check · ',sz=8.5,col=MUT)))); f0=S.footer.paragraphs[0]._p; f0.getparent().remove(f0)
D.core_properties.title='Qaziyya and the handbook: everything for your check'; D.core_properties.author=''
B=io.BytesIO(); D.save(B)
g=str(uuid.uuid4()).upper(); key=bytes.fromhex(g.replace('-',''))[::-1]; ft=bytearray(open(FONT,'rb').read())
for i in range(32): ft[i]^=key[i%16]
zi=zipfile.ZipFile(B); zo=zipfile.ZipFile(OUT,'w',zipfile.ZIP_DEFLATED)
for n in zi.namelist():
    x=zi.read(n)
    if n=='word/fontTable.xml': x=re.sub(r'</w:fonts>',lambda m:'<w:font w:name="Faruma"><w:charset w:val="00"/><w:family w:val="auto"/><w:pitch w:val="variable"/><w:embedRegular r:id="rIdF1" w:fontKey="{%s}"/></w:font></w:fonts>'%g,x.decode()).encode(); x=x if b'xmlns:r=' in x[:2000] else x.replace(b'<w:fonts ',b'<w:fonts xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ',1)
    if n=='[Content_Types].xml': x=x.replace(b'<Default ',b'<Default Extension="odttf" ContentType="application/vnd.openxmlformats-officedocument.obfuscatedFont"/><Default ',1)
    if n=='word/settings.xml': x=re.sub(rb'(<w:settings[^>]*>(?:\s*<w:(?:writeProtection|view|zoom)[^>]*/>)*)',rb'\1<w:embedTrueTypeFonts/>',re.sub(rb'<w:zoom(?![^>]*percent)',b'<w:zoom w:percent="100"',x),count=1)
    zo.writestr(n,x)
zo.writestr('word/_rels/fontTable.xml.rels','<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdF1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" Target="fonts/font1.odttf"/></Relationships>')
zo.writestr('word/fonts/font1.odttf',bytes(ft)); zo.close()
json.dump(CODES,open(os.path.splitext(OUT)[0]+'.codes.json','w'),ensure_ascii=False,indent=0)
print(len(CODES),'items',os.path.getsize(OUT)//1024,'KB')
