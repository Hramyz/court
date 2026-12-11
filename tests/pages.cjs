const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+location+' '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{await loadSamples();});await p.waitForTimeout(500);
const bad=[];
for(const r of ['today','cases','cal','deadlines','remand','orders','inbox','docs','research','settings','new','stats','dash','reg','people','tharika']){
 await p.evaluate(r=>location.hash='#'+r,r);await p.waitForTimeout(400);
 const txt=await p.evaluate(()=>document.querySelector('#view').innerText);
 if(/Something went wrong|މައްސަލައެއް ދިމާވެއްޖެ/.test(txt)) bad.push(r);
}
const cases=await p.evaluate(()=>Store.cases.map(c=>[c.id,c.type]));
for(const [id,ty] of cases){
 const tabs=await p.evaluate(id=>caseMenu(caseById(id)).flatMap(m=>m[4].map(x=>x[0])),id);
 for(const t of tabs){ await p.evaluate(([id,t])=>{UI.caseTab=t;location.hash='#c-'+id+'/'+t;},[id,t]);await p.waitForTimeout(150);
  const txt=await p.evaluate(()=>document.querySelector('#view').innerText);
  if(/Something went wrong|ސަފްހާ ދައްކާއިރު/.test(txt)) bad.push(ty+'/'+t);}
}
// authority panel
await p.evaluate(id=>{UI.caseTab='over';location.hash='#c-'+id+'/over';},cases.find(c=>c[1]==='remand')[0]);await p.waitForTimeout(500);
const auth=await p.evaluate(async()=>{const d=document.querySelector('details.authorities'); if(!d) return 'none'; d.open=true; d.dispatchEvent(new Event('toggle')); await new Promise(r=>setTimeout(r,3000)); return d.innerText.slice(0,400);});
console.log('AUTH',auth);
console.log('BAD',JSON.stringify(bad));console.log(JSON.stringify(errs.slice(0,15)));await b.close();})();
