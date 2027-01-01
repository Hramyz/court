#!/usr/bin/env python3
"""Writes app/handbook.json, the handbook inside Qaziyya, and app/practice.json, the questions and made-up cases of its
Practice page, and app/sheet.json, the time limits and questions of its Hearing sheet and Still to check pages, app/office.json, the lists of its Court office page, and app/syllabus.json, the words of its Attachment syllabus page, from the same chapter files and the same code as the Word book
(docs/handbook/src/build.py). Run it after changing a chapter or the data the book pulls in:
    python3 tools/build_handbook.py            write app/handbook.json
    python3 tools/build_handbook.py --check    fail if app/handbook.json is not what the chapters give now
Parts the app already shows live (checklists, hearing scripts, explained judgments, article notes, what to look out for)
are links to those pages here; in the Word book the same data is printed.
Blocks: ["h",level,text] ["l",mark,text] ["b",text] ["t",rows] ["p",text] ["go",page,keys]."""
import hashlib,json,os,sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SRC=ROOT+'/docs/handbook/src'; OUT=ROOT+'/app/handbook.json'; PRACT=ROOT+'/app/practice.json'; SHEET=ROOT+'/app/sheet.json'; OFFICE=ROOT+'/app/office.json'; SYLL=ROOT+'/app/syllabus.json'
os.environ['COURT']=ROOT; os.chdir(SRC); sys.path.insert(0,SRC); sys.dont_write_bytecode=True
code=open('build.py',encoding='utf-8').read(); cut=code.index('# ---- tools/build_handbook.py runs')
G={'__name__':'book','__file__':SRC+'/build.py'}; exec(compile(code[:cut],'build.py','exec'),G)
u,clean=G['u'],G['clean']; CH=[]
tx=lambda t,law=False: ' '.join((clean(t) if law else u(clean(t))).split())
add=lambda *b: CH[-1]['b'].append(list(b))
class Line:   # what para() gives: text added to it by rich() becomes one paragraph
    def __init__(s): s.x=['p','']; s.on=False; s.paragraph_format=s
    def put(s,t,bold):
        if not s.on: CH[-1]['b'].append(s.x); s.on=True
        s.x[1]+=('**'+t+'**' if bold else t)
def H(l,t,brk=True):
    if l==1: CH.append({'t':tx(t),'b':[]})
    else: add('h',l,tx(t))
def table(rows,widths=None,size=10,law_col=()):
    n=max(len(r) for r in rows)
    add('t',[[tx(str(r[c]),i>0 and c in law_col) if c<len(r) else '' for c in range(n)] for i,r in enumerate(rows)])
def li(mark,t,lv=0,**k): add('l',mark,tx(t)); return Line()
def quiz():
    for n,l in enumerate(open('ch/quiz.txt',encoding='utf-8').read().strip().split('\n'),1):
        q,a=l.split('|'); add('q',f'{n}.',tx(q),tx(a))
def say(keys=()):
    if keys: add('go','scripts',list(keys)); return
    for g,dv,en,ic,ks in G['ME']['GROUPS']: add('h',2,tx(dv)); add('go','scripts',list(ks))
def precs():
    add('go','prec',[])
G.update(H=H,li=li,table=table,para=lambda *a,**k:Line(),new_page=lambda:None,
  rich=lambda p,t,law=False,bold=False,**k:p.put(tx(t,law),bold),
  ANS='',box=lambda t,*a,law=False,**k:add('b',tx(t,law)))
G['DIR'].update(quiz=lambda a:quiz(),cases=lambda a:add('go','practice',[]),say=lambda a:say(a),step=lambda a:add('go','scripts',[a[0]]),proc=lambda a:add('go','procs',list(a)),office=lambda a:add('go','office',list(a)),map=lambda a:add('go','syllabus',[]),
  look=lambda a:add('go','look',[]),lawnotes=lambda a:add('go','law',[]),precnotes=lambda a:precs())
for d in ('grid','offences','scripts','glossary'): assert d in G['DIR']
G['chapters']()
EN=['How to use this book','Bench pages','1. The office of magistrate','2. Jurisdiction','3. Running the court','4. Criminal cases','5. Civil cases','6. Inheritance','7. Family cases',
  '8. Evidence','9. Writing judgments and orders','10. Appeals and time limits','11. Higher court rulings and article notes','12. What to say at hearings','13. Recent changes and personal duties','14. Self-test and study plan']
assert len(EN)==len(CH),len(CH)
for c,e in zip(CH,EN): c['en']=e
out=json.dumps({'ed':'ހަތްވަނަ ޗާޕު، 27 ޑިސެމްބަރު 2026','en':'Seventh edition, 27 December 2026','ch':CH},ensure_ascii=False,separators=(',',':'))
# the Practice page: the self-test questions (quiz.txt, with their English in quiz-en.txt, line by line) and the made-up cases
Q=[l.split('|') for l in open('ch/quiz.txt',encoding='utf-8').read().strip().split('\n')]; E=[l.split('|') for l in open('ch/quiz-en.txt',encoding='utf-8').read().strip().split('\n')]
assert len(Q)==len(E) and all(len(x)==2 for x in Q) and all(len(x)==3 for x in E),(len(Q),len(E))
two=lambda v:[v[0],tx(v[1])]
quizL=[{'k':hashlib.sha1(d[0].encode()).hexdigest()[:8],'s':e[0],'q':[e[1],tx(d[0])],'a':[e[2],tx(d[1])]} for d,e in zip(Q,E)]
caseL=[{**c,'t':two(c['t']),'f':two(c['f']),'steps':[{**q,'q':two(q['q']),'o':[two(o) for o in q['o']],'w':two(q['w'])} for q in c['steps']]} for c in G['practice']()]
SUB={'run','rem','crim','evid','civ','fam','app'}; assert {x['s'] for x in quizL+caseL}<=SUB and len({x['k'] for x in quizL})==len(quizL)
pract=json.dumps({'quiz':quizL,'cases':caseL},ensure_ascii=False,separators=(',',':'))
lim=lambda L:[{'t':two(x['t']),'refs':x['refs']} for x in L]
sheet=json.dumps({'sheets':{k:{'l':lim(v['l']),'a':lim(v['a'])} for k,v in G['sheets']().items()},'asks':[{**q,'t':two(q['t']),'k':hashlib.sha1(q['t'][0].encode()).hexdigest()[:8]} for q in G['asks']()]},ensure_ascii=False,separators=(',',':'))
office=json.dumps([{**x,'t':two(x['t']),'n':two(x['n']),'i':[{**r,'t':two(r['t']),'k':hashlib.sha1((x['k']+r['t'][0]).encode()).hexdigest()[:8]} for r in x['i']]} for x in G['officeLists']()],ensure_ascii=False,separators=(',',':'))
# the Attachment syllabus page: each word with its place in the book (chapter, block) and its checklist, script, case type and office list
PT=json.load(open(ROOT+'/app/proc.json',encoding='utf-8')); OK={G['ME']['KEYS'][i][0] for i in range(len(G['ME']['KEYS']))}|{k for g in G['ME']['GROUPS'] for k in g[4]}
def place(x):
    c=CH[x['c']+1]; f=[i for i,b in enumerate(c['b']) if b[0]=='h' and b[2]==tx(x['h'])]; assert len(f)==1,(x['c'],x['h'],f); return [x['c']+1,f[0]]
def goto(l):
    k,v=l.split(':'); assert v in {'t':set(PT['types'])|{'civenf'},'p':PT['tracks'],'s':OK,'o':{o['k'] for o in G['officeLists']()}}[k],l; return [k,v]
syll=json.dumps([{'k':p['k'],'t':two(p['t']),'g':[{'t':two(g['t']),'i':[{'t':two(x['t']),'w':two(x['w']),'r':x['r'],'h':place(x),'l':[goto(l) for l in x['l']]} for x in g['i']]} for g in p['g']]} for p in G['syllabus']()],ensure_ascii=False,separators=(',',':'))
if '--check' in sys.argv:
    ok=open(SYLL,encoding='utf-8').read()==syll and open(SHEET,encoding='utf-8').read()==sheet and open(OFFICE,encoding='utf-8').read()==office and open(OUT,encoding='utf-8').read()==out and open(PRACT,encoding='utf-8').read()==pract; print('handbook.json, practice.json, sheet.json, office.json and syllabus.json','match the chapters' if ok else 'OUT OF DATE: run tools/build_handbook.py'); sys.exit(0 if ok else 1)
open(OUT,'w',encoding='utf-8').write(out); open(PRACT,'w',encoding='utf-8').write(pract); open(SHEET,'w',encoding='utf-8').write(sheet); open(OFFICE,'w',encoding='utf-8').write(office); open(SYLL,'w',encoding='utf-8').write(syll); print('chapters',len(CH),'blocks',sum(len(c['b']) for c in CH),'KB',len(out.encode())//1024)
