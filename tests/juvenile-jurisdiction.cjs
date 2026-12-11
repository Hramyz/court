/* Jurisdiction box: a criminal trial whose accused was under 18 (at arrest, or else at filing) is flagged for the
   Juvenile Court (Act 18/2019 s.21); an adult accused, and a child on remand, are not. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:850}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; await saveSettings(); });
const r=await p.evaluate(async()=>{
  const trial=Store.cases.find(c=>c.type==="trial"), remand=Store.cases.find(c=>c.type==="remand");
  const acc=c=>c.parties.find(x=>x.role==="b"); const yrs=n=>{ const d=new Date(); d.setFullYear(d.getFullYear()-n); return isoD(d); };
  const flag=c=>jurisdictionFlags(c).some(f=>f.n==="18/2019 · 21");
  const out={};
  trial.dates.arrestedAt=null; acc(trial).dob=yrs(16); out.child=flag(trial);
  acc(trial).dob=yrs(30); out.adult=flag(trial);
  acc(trial).dob=yrs(18); trial.dates.arrestedAt=yrs(1); out.childAtArrest=flag(trial);
  if(remand){ acc(remand).dob=yrs(16); out.remand=flag(remand); }
  acc(trial).dob=yrs(16); trial.dates.arrestedAt=null; await saveCase(trial);
  location.hash="#c-"+trial.id; route(); await new Promise(r=>setTimeout(r,400));
  out.shown=/Juvenile Court|ޖުވެނައިލް ކޯޓ/.test(document.body.innerText);
  return out;
});
console.log(JSON.stringify(r));
const fail=!(r.child&&!r.adult&&r.childAtArrest&&!r.remand&&r.shown);
console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(fail||errs.length?1:0);})();
