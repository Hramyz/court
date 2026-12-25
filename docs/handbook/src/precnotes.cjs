// Writes prec.json: every explained judgment (app/prec-notes.json) under its subject, with the subject names and
// the reading of later treatment taken from the app's own code.
const fs=require('fs'),vm=require('vm');const A=(process.env.COURT||'/home/user/court')+'/app/';
const src=f=>fs.readFileSync(A+f,'utf8'), J=f=>JSON.parse(src(f));
const line=(f,n)=>src(f).split('\n').find(l=>l.startsWith('const '+n+'='));
const c={Store:{settings:{}},t:d=>d};vm.createContext(c);
const P=src('precs.js'), K=src('checks.js'), i=K.indexOf('function laterKind');
vm.runInContext([line('core.js','DVN'),line('core.js','DV_M'),line('precs.js','pdate'),K.slice(i,K.indexOf('\n}\n',i)+3),
  P.slice(P.indexOf('const FAMW='),P.indexOf('const pdate=')),'this.X={PSUBJ,PGROUPS,subjName,laterKind,pdate,DV_M}'].join('\n'),c);
const {PSUBJ,PGROUPS,subjName,laterKind,pdate,DV_M}=c.X, N=J('prec-notes.json').notes, ALL=[], seen=new Set();
for(const [lib,a,b] of [['crim','caselaw.json','caselaw-more.json'],['civ','civ/caselaw.json','civ/caselaw-more.json']])
  for(const x of J(a).concat(J(b))) if(N[x.id]&&!seen.has(x.id)){ seen.add(x.id); x._lib=lib; ALL.push(x); }
const miss=Object.keys(N).filter(k=>!seen.has(k)); if(miss.length) throw new Error('no judgment for note '+miss);
const day=d=>{ const m=pdate(d); if(!m) return ''; const z=new Date(m+12*36e5); return z.getUTCDate()+' '+DV_M[z.getUTCMonth()]+' '+z.getUTCFullYear(); };
const LATER={bad:'ފަހުން ބާތިލުކޮށް ނުވަތަ ބަދަލުކޮށްފައި',part:'ބައެއް ބަދަލުކޮށްފައި',doubt:'ފަހުން ހިނގި ގޮތް ސާފެއް ނޫން',pending:'އިސްތިއުނާފުގައި'};
// Qaziyya lists a judgment under every subject its tags touch. The book prints it once, so it goes by what the explanation itself says.
const RX={crim:[['conf',/confess/],['remand',/detention|detain|custody|remand|\bbail\b|\barrest|habeas|(?:to|be|was|is) released/],['child',/child|sexual|minor/],
    ['sent',/sentenc|punish|mitigat|aggravat|h[ua]dd|q[iı]s[aā]s/],['def',/defence of|a defence|self-defen|insan|mental/],
    ['evid',/evidence|witness|\bproof\b|\bprove|doubt|inference|circumstantial|chain of/],
    ['offence',/drug|theft|robber|assault|murder|homicide|terror|weapon|trafficking|laundering|corrupt|\bfraud/],['interp',/precedent|interpret/],['trial',/./]],
  civ:[['fam',/child|divorce|marriage|marital|paternity|maintenance|domestic violence|protection order|custody|husband|wife|\bspouse/],
    ['interim',/interim|enforc|execution|judgment debt/],['land',/\bplots?\b|\bland\b|boundary|\brent\b|\blease|\bflats?\b|tenan|\bhouse|\bheir|estate|inherit|\bwalls?\b/],
    ['admin',/administrative|judicial review|council|negligen|legitimate expect|public body|state office/],
    ['contract',/contract|agreement|\bdebt|\bloan|cheque|penalty|\bsale|invoice|insur/],['company',/compan|shareholder|director/],
    ['cevid',/witness|evidence|burden|\bproof\b|\bprove|document/],['cproc',/./]]};
const order=PSUBJ.map(s=>s[0]), by={};
for(const L of Object.values(RX)) for(const [k] of L) if(!order.includes(k)) throw new Error('no subject '+k);
const pick=x=>RX[x._lib].find(([,r])=>r.test(N[x.id].r[0].toLowerCase()))[0];
for(const x of ALL){ const s=pick(x); const n=N[x.id];
  (by[s]=by[s]||[]).push({id:x.id,no:(x.no||x.cite).trim(),court:x.court,date:day(x.date),m:pdate(x.date),later:LATER[laterKind(x)]||'',r:n.r[1],d:n.d[1],c:n.c[1]||''}); }
const group=k=>{ const s=PSUBJ.find(x=>x[0]===k), g=s?s[1]:k==='other'?'crim':'civ'; return PGROUPS.find(x=>x[0]===g)[1]; };
const out=order.filter(k=>by[k]).map(k=>({k,t:group(k)===subjName(k)?subjName(k):group(k)+': '+subjName(k),L:by[k].sort((a,b)=>(a.court===b.court?0:a.court==='SC'?-1:1)||b.m-a.m).map(({m,...x})=>x)}));
fs.writeFileSync('prec.json',JSON.stringify(out));
console.log('explained judgments',ALL.length,out.map(s=>s.k+' '+s.L.length).join(', '));
