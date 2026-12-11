const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{await loadSamples();});await p.waitForTimeout(500);
const r=await p.evaluate(async()=>{ const civ=Store.cases.find(c=>c.type==="civil"), cr=Store.cases.find(c=>c.type==="trial"); const out={}; let n=0,bad=[],good=0;
 for(const f of FORMS){ const c=/^civ/.test(f[0])?civ:cr;
  try{ const F=await parseForm(f[0]); const vals={}; F.slots.forEach(s=>vals[s.i]=guessSlot(s,c,{person:partiesOf(c,"b")[0]||{},hearing:nextH(c),date:new Date()}));
   const blob=await buildForm(F,vals); const z=await JSZip.loadAsync(blob); let all='';
   for(const nm of Object.keys(z.files).filter(nm=>/word\/(document|footer|header)\d*\.xml/.test(nm))) all+=await z.file(nm).async('string');
   const txt=all.replace(/<[^>]+>/g,''); n++; if(/judiciary\.gov\.mv|criminalcourt\.gov\.mv/.test(txt)) bad.push(f[0]); if(txt.includes('info@b-eydhafushi.court.gov.mv')) good++;
  }catch(e){ bad.push(f[0]+':'+e.message); } }
 return {n,good,bad}; });
console.log(JSON.stringify(r),JSON.stringify(errs));await b.close();})();
