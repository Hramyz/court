/* The steps added for the attachment syllabus (weighing points for orders, the 30-day judgment) are listed, but never hold a case back. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const r=await p.evaluate(async()=>{ await loadProc(); const T=PROC.tracks, bad=[], soft=[];
  Object.entries(T).forEach(([k,t])=>t.checks.forEach(x=>{ if(x.soft) soft.push(k+' '+x.id); }));
  ['ord-remand o13','ord-order o7','ord-order o8','ord-order o9','civ-fast j30','civ-sale j30','fam-custody j30'].forEach(x=>{ if(!soft.includes(x)) bad.push('missing '+x); });
  ['civil','remand','order'].forEach(ty=>{ const g=TYPES[ty].group||TYPES[ty].g, c={type:ty,group:g,stage:STAGES[g][0][0],proc:{recs:{}},dates:{}}, last=stagesOf(c).slice(-1)[0][0];
    T[trackKey(c)].checks.filter(x=>!x.soft).forEach(x=>c.proc.recs[x.id]={at:'2026-12-27'});
    const n=T[trackKey(c)].checks.filter(x=>x.soft).length; if(!n) bad.push(ty+' has no soft step');
    if(!canMoveTo(c,last).ok) bad.push(ty+' held back by a soft step');
    delete c.proc.recs[T[trackKey(c)].checks.find(x=>!x.soft).id]; if(canMoveTo(c,last).ok) bad.push(ty+' not held back by an ordinary step'); });
  return {soft:soft.length,bad}; });
console.log(JSON.stringify(r),'errors',JSON.stringify(errs)); await b.close(); process.exit(!r.bad.length&&!errs.length?0:1);})();
