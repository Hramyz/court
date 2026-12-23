const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const r=await p.evaluate(async()=>{
 const out={};
 out.n1=nextNo('civ'); const c=newCase('trial'); await saveCase(c); await claimNo(c); out.crim=c.no; out.temp=!!c.noTemp||/^\d{4}\/\d{4}$/.test(c.no);
 const d=newCase(Object.keys(TYPES).find(k=>TYPES[k].g==='civ')); out.civ=d.no;
 const L=await loadCaselaw('crim'); out.lib=[L.length,L[0].id,L[0].hn[0][1],L[1].id];
 return out;});
console.log(JSON.stringify(r));
await p.evaluate(async()=>{await loadSamples();});
const mail=await p.evaluate(async()=>{
  const c=Store.cases.find(c=>c.type==="civil"); const res={};
  for(const k of ['civ03','civ01','j30']){ const F=FORMS.find(f=>f[0]===k); if(!F){res[k]='noform';continue;}
    const P=await parseForm(k); const vals=P.slots.map(s=>guessSlot(s,c,{})); const blob=await buildForm(P,vals);
    const z=await JSZip.loadAsync(blob); let all=''; for(const n of Object.keys(z.files).filter(n=>/word\/(document|footer|header)/.test(n))) all+=await z.file(n).async('string');
    res[k]=[all.includes('info@b-eydhafushi.court.gov.mv'),all.includes('judiciary.gov.mv')]; }
  return res;}).catch(e=>'ERR '+e.message);
console.log(JSON.stringify(mail)); console.log(JSON.stringify(errs));await b.close();})();
