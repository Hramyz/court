import json,re,sys
A='/home/user/court/app/'
LX=json.load(open(A+'lib-data/index.json'))['laws']; BY={r[2]:r for r in LX}; _c={}
U=str.maketrans({'ޢ':'އ','ޙ':'ހ','ޤ':'ގ','ޠ':'ތ','ޞ':'ސ','ޘ':'ސ','ޟ':'ޒ','ޛ':'ޒ','ޡ':'ޒ','ޜ':'ޒ','ޥ':'ވ'})
def u(s): return str(s or '').translate(U)
def secs(k):
    if k not in _c:
        r=BY[k]; _c[k]=json.load(open(A+'lib-data/l-%02d.json'%r[4]))[k]['s'] if r[4]>=0 else []
    return _c[k]
def arts(k):
    "ordered {no: (title,[lines])}"
    out={}; cur=None
    for x in secs(k):
        if x[0]==0: cur=None if not cur else cur; 
        if x[0]==1: cur=str(x[1]); out.setdefault(cur,(u(x[2]),[])); 
        if x[0]!=0 and cur and len(x)>3 and x[3]: out[cur][1].append(((str(x[1])+' ') if x[0]!=1 and x[1] else '')+u(x[3]))
        if x[0]==0: cur=None
    return out
def show(k,sel,n=100000):
    a=arts(k)
    for s in sel:
        if '-' in s and s not in a:
            x,y=map(int,s.split('-')); ks=[i for i in a if re.match(r'\d+',i) and x<=int(re.match(r'\d+',i)[0])<=y]
        else: ks=[s]
        for i in ks:
            if i in a: print(f"§{i} {a[i][0]}: "+' '.join(a[i][1])[:n])
if __name__=='__main__': show(sys.argv[1],sys.argv[2].split(','),int(sys.argv[3]) if len(sys.argv)>3 else 100000)
