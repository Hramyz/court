const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('http://127.0.0.1:8765/');await p.waitForFunction(()=>Store.ready);
console.log(await p.evaluate(async()=>{ const L=await loadCaselaw("civ"); const w=(L[3].hn[0][1]||"").split(/\s+/).filter(x=>x.length>3).slice(0,1); const r0=libSearch(w,10,L); const pick=r0[r0.length-1]; await setChecked("prec:"+pick.id,true); const r1=libSearch(w,10,L); return JSON.stringify({n:r0.length,before:r0.indexOf(pick),after:r1.indexOf(pick)}); }));
await b.close();})();
