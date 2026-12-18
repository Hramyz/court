/* The handoff, second part: the date of the offence decides the age; custody time is worked out from the
   record; a verdict changed in the judgment flows back to the case, one set on Ready is not undone;
   orders get Ready for the order and fill the order's own fields; family cases show reconciliation and
   children; Today lists the judgments and orders to write. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const fail=[]; const chk=(name,ok,r)=>{ console.log(name,ok?"ok":"FAIL",JSON.stringify(r)); if(!ok) fail.push(name); };
// 1. offence date
const r1=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="trial"), a=c.parties.find(x=>x.role==="b");
  a.dob="2008-06-01"; c.dates.arrestedAt="2026-07-01"; c.dates.offenceAt="2026-05-01"; const child=jurisdictionFlags(c).some(f=>f.n==="18/2019 · 21");
  c.dates.offenceAt="2026-06-15"; const adult=jurisdictionFlags(c).some(f=>f.n==="18/2019 · 21");
  c.dates.offenceAt="2026-05-01"; delete c.dates.arrestedAt; const age=jPayload(c).accusedAge; a.dob="1998-03-14"; await saveCase(c);
  return {child,adult,age,inDates:DATES.trial[0][0]}; });
chk("offence date",r1.child&&!r1.adult&&/^17 /.test(r1.age)&&r1.inDates==="offenceAt",r1);
// 2. custody time
const r2=await p.evaluate(()=>{ const c=Store.cases.find(c=>c.type==="trial"); const K=jCustody(c); const exp=Math.ceil((new Date()-D(c.dates.detainOrderAt))/864e5); return {days:K.days,exp,periods:K.periods.length,credit:jPayload(c).custodyCredit}; });
chk("custody",r2.days>=r2.exp&&r2.periods>=1&&/ދުވަސް/.test(r2.credit),r2);
// 3. verdicts flow back
const r3=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="trial"); c.charges.forEach(z=>z.outcome="");
  await saveCase(c); await jFillJudgment(c); await new Promise(r=>setTimeout(r,1200));
  const f=EMB.crim.api.form(); f.charges[0].verdict="notproved"; await embedSync("crim",f); const back=c.charges[0].outcome;
  c.charges[0].outcome="guilty"; await saveCase(c); f.notes="x"; await embedSync("crim",f); const kept=c.charges[0].outcome;
  return {back,kept}; });
chk("verdict back",r3.back==="notguilty"&&r3.kept==="guilty",r3);
// 4. orders
const r4=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="remand"); c.hearings[0].status="held"; c.hearings[0].minutes="HEARD"; c.ready={state:"POLICE SAID",defence:"SUSPECT SAID"}; await saveCase(c);
  const menu=caseMenu(c).find(m=>m[0]==="dec")[4][0][0];
  UI.caseTab="ready"; location.hash="#c-"+c.id+"/ready"; route(); await new Promise(r=>setTimeout(r,400)); const page=/Ready for the order/.test(document.body.innerText)&&/Custody record/.test(document.body.innerText);
  await jFillJudgment(c); await new Promise(r=>setTimeout(r,600)); const pp=EMB.crim.api.form().p||{};
  return {menu,page,arrested:pp.arrestedAt,said:pp.reasonsAsked||pp.agencySaid||pp.detSaid||pp.state||"",def:pp.defence||""}; });
chk("order",r4.menu==="ready"&&r4.page&&!!r4.arrested&&/POLICE/.test(r4.said)&&r4.def==="SUSPECT SAID",r4);
// 5. family
const r5=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="divorce"); c.ready={grounds:"KHUL GROUNDS"}; c.fields["ކުދިން"]="CHILD A"; await saveCase(c);
  UI.caseTab="ready"; location.hash="#c-"+c.id+"/ready"; route(); await new Promise(r=>setTimeout(r,400)); const page=/Reconciliation and children/.test(document.body.innerText);
  const pl=jPayload(c); return {page,facts:pl.claimFacts,cap:pl.capacity,proc:/ސުލްހަ/.test(pl.procedure)}; });
chk("family",r5.page&&r5.facts==="KHUL GROUNDS"&&/CHILD A/.test(r5.cap)&&r5.proc,r5);
// 6. today
const r6=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="civil"); c.stage="judg"; await saveCase(c); location.hash="#today"; route(); await new Promise(r=>setTimeout(r,400));
  const P=document.querySelector(".jtoday"); const heads=[...document.querySelectorAll(".qday > .qsec:first-child > h2")].map(x=>x.innerText.trim().split("\n")[0].slice(0,8));
  return {shown:!!P,links:P?P.querySelectorAll('a[href$="/ready"]').length:0,heads}; });
chk("today",r6.shown&&r6.links>=2&&r6.heads.join()==="Hearings,Judgment,Waiting ",r6);
console.log("fail:",JSON.stringify(fail)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(fail.length||errs.length?1:0);})();
