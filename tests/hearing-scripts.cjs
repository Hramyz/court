/* Hearing scripts: the words to say appear under each step of every hearing kind, filled from the case;
   every script is approved, so no draft pill shows; the toggle hides them; a wording saved in Settings replaces the draft. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:850}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.court="ބ. އޭދަފުށި މެޖިސްޓްރޭޓް ކޯޓު"; await saveSettings(); });
const fail=[];
const kinds=await p.evaluate(()=>Object.keys(HK));
for(const kind of kinds){
  const r=await p.evaluate(async kind=>{
    const grp=HK[kind][2]; const want=/^fam/.test(kind)?"fam":grp==="civ"?"civ":grp==="ord"?"ord":"crim";
    const c=Store.cases.find(c=>c.group===want)||Store.cases.find(c=>c.group==="crim");
    const id="hs-"+kind; c.hearings=c.hearings.filter(y=>y.id!==id); c.hearings.push({id,kind,at:isoDT(new Date()),status:"sched"}); await saveCase(c);
    runHearing(c.id,id); await new Promise(r=>setTimeout(r,250));
    const li=[...document.querySelectorAll("#mbox .steps li")], says=li.map(l=>l.querySelector(".say"));
    const txt=says.filter(Boolean).map(s=>s.innerText).join("\n");
    const out={kind,group:c.group,steps:li.length,withSay:says.filter(Boolean).length,unfilled:(txt.match(/\{\w+\}/g)||[]),hasNo:txt.includes(c.no),pill:!!document.querySelector("#mbox .say-bar .pill")};
    closeModal(); return out;
  },kind);
  if(!r.steps||r.withSay!==r.steps||r.unfilled.length||r.pill) fail.push(r);
  console.log(JSON.stringify(r));
}
// toggle off hides, review mark removes the pill, own wording replaces the draft
const r2=await p.evaluate(async()=>{
  const c=Store.cases.find(c=>c.group==="crim");
  Store.settings.say={prelim:{"ވަކީލާއި ތަރުޖަމާނު":"TEST OWN WORDING {caseNo}"}}; Store.settings.sayReviewed={prelim:"2026-12-11"}; await saveSettings();
  runHearing(c.id,"hs-prelim"); await new Promise(r=>setTimeout(r,250));
  const own=[...document.querySelectorAll("#mbox .say")].some(s=>s.innerText.includes("TEST OWN WORDING "+c.no));
  const pill=!!document.querySelector("#mbox .say-bar .pill");
  const cb=document.querySelector("#mbox .say-bar input"); cb.click(); await new Promise(r=>setTimeout(r,100));
  const hidden=getComputedStyle(document.querySelector("#mbox .say")).display==="none";
  closeModal(); Store.settings.sayShow=true; delete Store.settings.say; delete Store.settings.sayReviewed; await saveSettings(); return {own,pill,hidden};
});
console.log(JSON.stringify(r2)); if(!r2.own||r2.pill||!r2.hidden) fail.push(r2);
// Settings panel: pick, edit, save, restore, mark reviewed
await p.evaluate(()=>{ location.hash="#settings"; route(); }); await p.waitForTimeout(400);
const r3=await p.evaluate(async()=>{
  const panel=[...document.querySelectorAll("section.panel")].find(s=>/Hearing scripts|ބުނާނެ ބަސްތައް/.test(s.innerText)); if(!panel) return {panel:false};
  const s=panel.querySelector("select"); s.value="trial"; s.onchange();
  const items=panel.querySelectorAll(".say-item").length;
  const ta=panel.querySelector(".say-item textarea"); ta.value="MY WORDS"; const save=panel.querySelector(".say-item .btn.dk"); save.click(); await new Promise(r=>setTimeout(r,200));
  const saved=((Store.settings.say||{}).trial||{})["މަޖިލިސް ފެށުން"]==="MY WORDS";
  panel.querySelector(".say-item .btn.ghost").click(); await new Promise(r=>setTimeout(r,200));
  const restored=!((Store.settings.say||{}).trial||{})["މަޖިލިސް ފެށުން"];
  const appr=async()=>{ [...panel.querySelectorAll("button")].find(b=>/^\s*(Approve|Undo approval|ކަށަވަރުކުރުން|ކަށަވަރުކުރުން އަނބުރާ ގެނައުން)\s*$/.test(b.innerText)).click(); await new Promise(r=>setTimeout(r,200)); return sayOn("trial"); };
  const undone=await appr()==="", again=!!await appr();
  return {panel:true,items,saved,restored,reviewed:undone&&again};
});
console.log(JSON.stringify(r3)); if(!r3.panel||r3.items!==10||!r3.saved||!r3.restored||!r3.reviewed) fail.push(r3);
console.log("fail:",JSON.stringify(fail)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(fail.length||errs.length?1:0);})();
