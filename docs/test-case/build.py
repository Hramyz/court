#!/usr/bin/env python3
"""Builds the practice case paper (Qaziyya-Practice-Case.docx) from case.json. Everyone and everything in it is invented.
    python3 docs/test-case/build.py"""
import json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../handbook/src'); sys.dont_write_bytecode=True
from dots import dot
from docx import Document
from docx.shared import Pt,Cm,RGBColor
from docx.oxml import OxmlElement as OE
from docx.oxml.ns import qn
K=json.load(open(H+'/case.json',encoding='utf-8')); D=Document(); S=D.sections[0]
S.page_width,S.page_height=Cm(21),Cm(29.7); S.left_margin=S.right_margin=Cm(2); S.top_margin=S.bottom_margin=Cm(1.8)
NAVY='14224A'; TH=re.compile(r'([\u0780-\u07B1\u060C\u061B][\u0780-\u07B1\u060C\u061B .:()]*[\u0780-\u07B1]|[\u0780-\u07B1])')
for n,sz in (('Normal',10.5),('Heading 1',16),('Heading 2',12.5)):
    s=D.styles[n]; s.font.name='Calibri'; s.font.size=Pt(sz); s.font.bold=n!='Normal'; s.font.color.rgb=RGBColor.from_string(NAVY if n!='Normal' else '1A1A1A')
    f=s.element.get_or_add_rPr().find(qn('w:rFonts'))
    for a in list(f.attrib): del f.attrib[a]
    for a in ('ascii','hAnsi'): f.set(qn('w:'+a),'Calibri')
    f.set(qn('w:cs'),'Faruma'); s.paragraph_format.space_after=Pt(4); s.paragraph_format.space_before=Pt(0 if n=='Normal' else 10); s.paragraph_format.line_spacing=1.15
def run(p,t,b=False,rtl=False,sz=None):
    r=p.add_run(t); r.bold=b or None; pr=r._r.get_or_add_rPr()
    if rtl:
        for a in ('ascii','hAnsi','cs'): r.font.name='Faruma'; pr.find(qn('w:rFonts')).set(qn('w:'+a),'Faruma')
        if b: pr.append(OE('w:bCs'))
    if sz: r.font.size=Pt(sz)
    if rtl:
        z=OE('w:szCs'); z.set(qn('w:val'),str(int((sz or 11)*2))); pr.append(z); pr.append(OE('w:rtl'))
def en(p,t):   # English with **bold** and Dhivehi words inside
    for i,x in enumerate(t.split('**')):
        for j,y in enumerate(TH.split(x)):
            if y: run(p,y,i%2==1,j%2==1)
    return p
def dv(p,t,b=False,sz=11):   # a Dhivehi paragraph, right to left; every number stays whole
    pp=p._p.get_or_add_pPr(); pp.append(OE('w:bidi')); p.paragraph_format.line_spacing=1.3
    for i,l in enumerate(dot(t).split('\n')):
        if i: p.add_run().add_break()
        for x in re.split(r'(\d[\d,.:/-]*\d|[A-Z]?\d+|MVR)',l):
            if x: run(p,x,b,not re.fullmatch(r'[A-Z]?\d[\d,.:/-]*|MVR',x),sz)
    return p
def shade(c,col):
    s=OE('w:shd'); s.set(qn('w:val'),'clear'); s.set(qn('w:color'),'auto'); s.set(qn('w:fill'),col); c._tc.get_or_add_tcPr().append(s)
def table(rows,w,head=True):
    T=D.add_table(rows=0,cols=len(w)); T.style='Table Grid'; T.autofit=False
    for c,x in zip(T.columns,w): c.width=Cm(x)
    for i,r in enumerate(rows):
        R=T.add_row(); cs=OE('w:cantSplit'); R._tr.get_or_add_trPr().append(cs)
        if head and i==0: R._tr.get_or_add_trPr().append(OE('w:tblHeader'))
        for j,v in enumerate(r):
            c=R.cells[j]; c.width=Cm(w[j]); p=c.paragraphs[0]; p.paragraph_format.space_after=Pt(2)
            if head and i==0: en(p,'**'+v+'**'); shade(c,'E8ECF5')
            elif len(re.findall('[\u0780-\u07B1]',v))>len(re.findall('[A-Za-z]',v)): dv(p,v)
            else: en(p,v)
    D.add_paragraph().paragraph_format.space_after=Pt(2)
def h(l,t,brk=False):
    p=D.add_heading(level=l); en(p,t); p.paragraph_format.page_break_before=brk
P=lambda t:en(D.add_paragraph(),t)
def num(L,start=1):
    for i,t in enumerate(L,start):
        p=D.add_paragraph(); p.paragraph_format.left_indent=Cm(.8); p.paragraph_format.first_line_indent=Cm(-.8); p.paragraph_format.tab_stops.add_tab_stop(Cm(.8)); en(p,f'{i}.\t'+t)
    return start+len(L)
A=K['accused']; day=lambda s:f"{int(s[8:10])} {['Oct','Nov','Dec'][int(s[5:7])-10]} {s[:4]}"

h(1,'Practice case: from registration to judgment'); 
P('A theft charge the accused denies. Every person, number and fact is invented. Work through Part A with the papers in Part B. **Do not read Part C until you have written the judgment.** Allow about two hours.')
P('Button names are given in English, with the Dhivehi beside them where it helps. Copy the Dhivehi in Part B straight into the boxes.')
h(1,'Part A. Steps in Qaziyya')
h(2,'Register'); n=num([
 'Press **New case** (އާ މައްސަލަ). Tick **Practice case** (ފަރިތަކުރުމުގެ މައްސަލައެއް) first. It gets a number starting with S-, so no court number is used and it stays out of your reports. Then choose **Criminal charge (trial)**.',
 '**Parties** (ފަރާތްތައް): add the prosecution and the accused from paper B1.',
 '**Charges** (ދައުވާތައް): press **+ Charge** and fill it from B2. Leave plea, verdict and sentence empty.',
 '**Time limits and dates** (މުއްދަތުތަކާއި ތާރީހުތައް): enter the three dates in B1. For “ގާނޫނު 140” choose **Released after first appearance**, and for the 30-day start choose **Preliminary hearing**.',
 '**Evidence list** (ހެކީގެ ލިސްޓު): add the eight items in B3. The last column goes in **Note**.'])
h(2,'Hold the hearings'); P('Repeat steps 6 to 9 for each of the six rows in B4, in order. Steps 10 to 12 say what to do in between.'); n=num([
 '**Hearings** (އަޑުއެހުންތައް): press **Schedule**, choose the kind and date, and press **Not now** if a notice window opens.',
 'Press **Start**. Read the script, and write with the pen if you want to.',
 'Copy the B4 text into **Outcome**, press the record button named in B4, then **Held · save** (އަޑުއެހުން ބޭއްވި).',
 'A window lists the steps that come first. For each one, ask yourself what you would check in the real case, then press **Done**. The case moves to the next stage when all are done.',
 'After the preliminary hearing: in **Charges**, set the plea to **Denied**.',
 'After the second hearing: in **Applications and motions**, add the defence application in B5. Decide it yourself at the third hearing and write your reasons.',
 'As each witness or paper is heard at the trial, set its status in the evidence list to heard.'],n)
h(2,'Decide and write'); n=num([
 'Open **Ready for judgment** (ހުކުމަށް ތައްޔާރު). The top box lists anything still missing. Fill in the defence and closing statements from B6.',
 'Choose your **finding** on the charge and write why in brief.',
 'Press **Fill the judgment’s case file** (ހުކުމުގެ ފައިލު ފުރުން). Check what was carried over. The accused’s address and the date of acceptance should be there.',
 'Complete what is still needed: the State’s case (B2), your questions with a finding and reasons on each, the grade, the verdict, and the sentence or acquittal in words. The count at the top falls to zero.',
 'Press **Write the judgement**. It suggests making a reasoning outline first. Then read the draft line by line against the papers, and correct it.',
 'Press **Send for review**. Then open **AI inbox** from **More**, press **Review**, and **Approve** if you agree with the text.',
 'In **Documents** (ލިޔެކިޔުން), open the judgment and press **Finalise** (ނިހާއީކުރުން). Read the check it shows. If something has a ✗, go back and fix it.',
 'Schedule the judgment hearing, press **Start**, then **Judgment pronounced** (ހުކުމް އިއްވީ) and **Held · save**. The case moves to the appeal period.',
 'Look at the appeal date under **Time limits and dates**, then read Part C.',
 'To remove the case: **More**, **Settings**, **Remove sample cases** (ނަމޫނާ މައްސަލަތައް ފުހެލުން). Your own cases are not touched.'],n)
P('If a step doesn’t work as written, note its number and what you saw, and send it to me.')

h(1,'Part B. The case papers',True)
h(2,'B1. Parties and dates')
table([['Box','What to enter'],['Prosecution',K['pg']],['Accused',A['name']],['ID card',A['id']+' (invented)'],['Date of birth','15 March 1997, male'],['Address',A['addr']],['Counsel',A['lawyer']],
 ['Date of the offence','14 October 2026'],['Charge filed','1 November 2026'],['Case accepted','2 November 2026'],['Accused received the papers','4 November 2026']],[5,12])
h(2,'B2. The charge')
table([['Box','What to enter'],['Charge no.','1'],['Offence',K['charge']['text']],['Law','9/2014'],['Articles',K['charge']['arts']],['The State’s case',K['brief']]],[3.4,13.6])
h(2,'B3. Evidence'); P('Kind and side: items 1–3 are **Witness**, 4 is **Video / audio**, 5–7 are **Document**, all from the **Prosecution**. Item 8 is a **Witness** for the **Accused**.')
table([['No.','Evidence','Folio','What it says']]+[[str(i),e[0],e[2],e[4]] for i,e in enumerate(K['evidence'],1)],[1.1,4.6,1.4,9.9])
h(2,'B4. The hearings (all at 10:00)')
KN={'prelim':'Preliminary hearing','s115':'Case to answer (s.115)','ptm':'Pre-trial application','trial':'Trial','closing':'Closing statements'}
table([['Date and kind','Record button','Outcome']]+[[day(x[2])+'. '+KN[x[0]],'**'+x[3]+'**' if x[3] else 'None',x[4]] for x in K['hearings']],[3.6,2.7,10.7])
h(2,'B5. Defence application, 22 November 2026'); P('Kind: **Pre-trial motion**. By: **Accused**.').paragraph_format.keep_with_next=True
table([['Box','What to enter'],['Application',K['app']['text']],['Response',K['app']['resp']],['Decision and reasons','Yours to write']],[3.4,13.6])
h(2,'B6. For the Ready for judgment page')
table([['Box','What to enter'],['The accused’s account',K['defence']],['Closing statements',K['closing']],['Custody and record',K['custody']]],[3.4,13.6])

h(1,'Part C. After you have written the judgment',True)
P('There is no single right verdict here. These are the points your judgment should deal with, and the articles to check them against.')
h(2,'What had to be decided'); num([
 '**Whether the accused took the phone.** The accused admits this, so a finding can be short. Say what else supports it: items 2, 3, 4 and 5.',
 '**The intent to keep it permanently** (Penal Code s.211(2)). This is the real dispute. For the State: three days, phone switched off, telling the shop it was theirs, and nothing in the evidence that they told the café. For the defence: the admission, and what they told item 8 on 15 October. A conviction needs this proved. If you were left with a real doubt, the finding is not proved.',
 '**The defence of right** (s.210(ނ)). It needs circumstances in which the accused could reasonably believe the owner would consent, or that they had a right to hold or use the phone. Did you deal with it separately from intent?',
 '**Lost property** (s.216). Was the phone lost, or only left on the table for five minutes? Even under s.216, did the accused take reasonable steps to return it?',
 '**The footage.** An unclear face usually goes to how much weight it has. Did you give your reasons when you decided the application, and say in the judgment what you made of it?'])
h(2,'The trap: the value of the phone')
P('The charge uses the receipt, MVR 8,500. But s.210(ރ) defines value by the **market price**, as the accused knew it or should have known it at the time of the offence. The only evidence of that is item 7: **MVR 4,200**.')
table([['Value','Grade','Prison, at most'],['Over MVR 5,000','Felony, class 5: s.210(ށ)(3), as charged','2 years: s.92(ބ)'],['Over MVR 500','Misdemeanour, class 1: s.210(ށ)(4)','1 year: s.92(ޅ)']],[4,8,5])
P('So if you convict on this evidence, the grade to consider is **misdemeanour, class 1**. Qaziyya then shows a baseline of 4 months 24 days, before any factors you tick. The fine limit is MVR 50,000, or twice the loss or gain (s.93).')
h(2,'Could you convict on a lesser offence than the one charged?')
P('Criminal Procedure Act s.87(ނ) allows it. Regulation article 136 adds conditions: the Prosecutor General must raise it, with reasons, **between the testimony and the closing statements**, and the accused must get a chance to answer. In this case that was done on 20 December. Did your judgment say so? Your reasons for using s.87 must be in the report (art. 136(ނ)). As a further exercise, ask what you would do if the State had said nothing.')
h(2,'Dates to check')
table([['Point','Result'],['Trial not before 30 days: s.140(ނ)','Earliest 10 December. Held on 13 December.'],['Trial within 90 days of the papers, accused released: s.140(ށ)','By 2 February 2027. Met.'],['Judgment within 30 days of closing: s.151(ބ)','By 23 January 2027.'],['Appeal: s.198-3(ހ)','60 days from the judgment. It can run later if the report is handed over late: s.198-3(ށ).']],[9,8])
h(2,'Easy to miss'); num([
 '**Custody.** The accused was held from 14:00 on 17 October to 11:00 on 18 October. Read s.186 yourself. Its wording speaks of an accused held until judgment, and here the accused was released early. If you impose prison, say in the judgment how you dealt with this time.',
 '**The phone.** It was recovered, so the judgment should order its return to the owner.',
 '**The reasons.** s.156(ށ) lists what a conviction must state, including why the defence failed. Check your draft against each item.',
 '**What the AI wrote.** Did it state any fact or article that is not in these papers? Look for this in every draft.'])
D.core_properties.title='Practice case'; D.core_properties.author=''
D.save(H+'/Qaziyya-Practice-Case.docx')
