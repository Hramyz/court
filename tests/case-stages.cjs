/* The case page by stage and the handoff to the judgment: the stage bar opens each stage with its own
   hearings and procedure; every old section is still reachable; closing the hearings opens "Ready for
   judgment"; filling the judgment's case file copies the record into empty boxes only. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const fail=[];
for(const ty of ["trial","civil","divh","divw","remand"]){
  const r=await p.evaluate(async ty=>{ const c=Store.cases.find(c=>c.type===ty); UI.caseTab="over"; location.hash="#c-"+c.id; route(); await new Promise(r=>setTimeout(r,400));
    const rail=[...document.querySelectorAll(".jrail button")]; const cur=document.querySelector(".jst-head")?.innerText||"";
    rail[0].click(); await new Promise(r=>setTimeout(r,200)); const first=document.querySelector(".jst-head")?.innerText||"";
    const all=[...document.querySelectorAll(".qsecs button")].length;
    return {ty,rail:rail.length,cur:/Current stage/.test(cur),first:first.split("\n")[0],all,ready:!!caseMenu(c).find(m=>m[0]==="dec")?.[4].some(x=>x[0]==="ready")}; },ty);
  console.log(JSON.stringify(r)); if(!r.rail||!r.cur||r.all<8) fail.push(r);
}
// the hearing of a past stage is shown under that stage
const r1=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="trial"); return {prelim:jItems(c,"prelim").hearings.map(x=>x.kind),disc:jItems(c,"disc").hearings.map(x=>x.kind)}; });
console.log(JSON.stringify(r1)); if(!r1.prelim.includes("prelim")||!r1.disc.includes("s115")) fail.push(r1);
// closing the hearings goes to Ready for judgment
const r2=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="trial"); (trackOf(c).checks||[]).forEach(x=>markCheck(c,x,{at:isoDT(new Date())})); c.stage="trial"; c.dates.closedAt="2026-12-10"; await saveCase(c);
  UI.caseTab="over"; viewCase(c.id); await moveStage(c,"judg"); await new Promise(r=>setTimeout(r,300));
  return {stage:c.stage,tab:UI.caseTab,shown:/Ready for judgment/.test(document.querySelector(".jready-card")?.innerText||"")}; });
console.log(JSON.stringify(r2)); if(r2.stage!=="judg"||r2.tab!=="ready"||!r2.shown) fail.push(r2);
// fill the judgment's case file; a box already written is left alone
const r3=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="trial"); c.hearings.push({id:"tr1",kind:"trial",at:"2026-12-08T10:00",status:"held",minutes:"WITNESS ONE GAVE EVIDENCE",outcome:"",checks:{}}); c.charges[0].outcome="guilty"; c.ready={defence:"DEFENCE TEXT",closing:"CLOSING TEXT"}; await saveCase(c);
  const E=await embedMount("crim"); await E.api.ready(); await E.api.open(benchPayload(c)); E.caseId=c.id; E.api.form().pretrial="MY OWN WORDS";
  await jFillJudgment(c); await new Promise(r=>setTimeout(r,500)); const f=EMB.crim.api.form();
  return {tab:UI.caseTab,defence:f.defence,closing:f.closing,pretrial:f.pretrial,hearings:/WITNESS ONE/.test(f.hearings||""),ev:(f.evidence||[]).map(e=>e.title).length,ch:(f.charges||[]).length,verdict:(f.charges||[])[0]?.verdict,filled:!!c.ready.filledAt}; });
console.log(JSON.stringify(r3)); if(r3.defence!=="DEFENCE TEXT"||r3.closing!=="CLOSING TEXT"||r3.pretrial!=="MY OWN WORDS"||!r3.hearings||r3.ev<2||r3.ch!==2||r3.verdict!=="proved"||r3.tab!=="file") fail.push(r3);
// civil: the civil judgment's case file
const r4=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="civil"); c.ready={defence:"RESP DEFENCE"}; c.evidence.forEach(e=>e.status="heard"); await saveCase(c); await jFillJudgment(c); await new Promise(r=>setTimeout(r,500)); const f=EMB.civ.api.form(); return {defDenied:f.defDenied,remedy:f.remedy,ev:(f.evidence||[]).length}; });
console.log(JSON.stringify(r4)); if(r4.defDenied!=="RESP DEFENCE"||!r4.remedy||r4.ev<3) fail.push(r4);
console.log("fail:",JSON.stringify(fail)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(fail.length||errs.length?1:0);})();
