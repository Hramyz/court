"""Dotted spelling for the handbook. dotfix.json holds each word's stem in dotted letters, taken from the spelling
the courts use most in the full judgments in the Qaziyya library and then read through by hand."""
import json,re,os
H=os.path.dirname(os.path.abspath(__file__))
D2U=str.maketrans({"ޢ":"އ","ޙ":"ހ","ޤ":"ގ","ޠ":"ތ","ޞ":"ސ","ޘ":"ސ","ޟ":"ޒ","ޛ":"ޒ","ޡ":"ޒ","ޜ":"ޒ","ޥ":"ވ","ޚ":"ހ","ޣ":"ގ"})
WORD=re.compile(r'[\u0780-\u07B1]+'); DOT=re.compile(r'[ޢޙޚޤޣޠޞޘޟޛޡޥ]')
k=lambda w:w.translate(D2U)
_f=json.load(open(H+'/dotfix.json')); FIX=_f['stem']; PLAIN={k(x) for x in _f['plain']}
FIXP=sorted(FIX,key=len,reverse=True); PFX=('މި','އެ','ނު','ދެ','އެއް','ކޮން')
def stem(q): return next((p for p in FIXP if q.startswith(p)),None)
def word(w):
    q=k(w)
    if q in PLAIN or len(q)<=2: return w
    p=stem(q)
    if p: return FIX[p]+w[len(p):]
    for x in PFX:
        p=stem(q[len(x):]) if q.startswith(x) else None
        if p and len(p)>=6: return w[:len(x)]+FIX[p]+w[len(x)+len(p):]
    return w
memo={}
def dot(t): return WORD.sub(lambda m:memo.setdefault(m.group(),word(m.group())),t)
