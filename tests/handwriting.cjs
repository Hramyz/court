const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820},acceptDownloads:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push('CE '+m.text())});
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const id=await p.evaluate(async()=>{ await loadSamples(); Store.note=null; const c=Store.cases.find(c=>c.type==="trial"); c.hearings.push({id:"ink1",kind:c.hearings[0]?.kind||"prelim",at:isoDT(new Date()),status:"sched"}); await saveCase(c); await runHearing(c.id,"ink1"); return c.id; });
await p.waitForTimeout(800);
// pen strokes via pointer events
await p.evaluate(()=>{ const cv=document.querySelector(".ink-page"), r=cv.getBoundingClientRect();
  const ev=(type,x,y,pt)=>cv.dispatchEvent(new PointerEvent(type,{pointerId:7,pointerType:pt,clientX:r.left+x,clientY:r.top+y,pressure:0.6,buttons:type==="pointerup"?0:1,bubbles:true}));
  for(let k=0;k<5;k++){ ev("pointerdown",380-k*40,120+k*40,"pen"); for(let i=1;i<20;i++) ev("pointermove",380-k*40-i*8,120+k*40+Math.sin(i)*8,"pen"); ev("pointerup",220-k*40,130+k*40,"pen"); }
  // a palm/finger: should not draw
  ev("pointerdown",100,300,"touch"); ev("pointermove",100,250,"touch"); ev("pointerup",100,250,"touch"); });
// mouse stroke
const box=await (await p.$(".ink-page")).boundingBox(); await p.mouse.move(box.x+300,box.y+250); await p.mouse.down(); for(let i=0;i<15;i++) await p.mouse.move(box.x+300-i*10,box.y+250+i*3); await p.mouse.up();
await p.waitForTimeout(1600);
await p.screenshot({path:require('os').tmpdir()+'/ink1.png'});
const r1=await p.evaluate(async id=>{ const c=caseById(id), x=c.hearings.find(y=>y.id==="ink1"); const d=await getDocText("ink_ink1_0"); return {pages:x.inkPages,strokes:inkDecode(d&&d.text).length,len:(d&&d.text||"").length}; },id);
console.log('saved',JSON.stringify(r1));
// undo, then new page
await p.evaluate(()=>{ [...document.querySelectorAll(".ink-bar button")].find(b=>/Undo|ފަހަތަށް/.test(b.textContent)).click(); [...document.querySelectorAll(".ink-bar button")].find(b=>/New page|އާ ސަފުހާ/.test(b.textContent)).click(); });
await p.keyboard.press("Escape"); await p.waitForTimeout(800);
const r2=await p.evaluate(async id=>{ const c=caseById(id), x=c.hearings.find(y=>y.id==="ink1"); const d=await getDocText("ink_ink1_0"); return {pages:x.inkPages,strokes:inkDecode(d&&d.text).length}; },id);
console.log('after undo+page+esc',JSON.stringify(r2));
// hearings list button and viewer
await p.evaluate(id=>{UI.caseTab="hear";location.hash="#c-"+id+"/hear"},id); await p.waitForTimeout(600);
const hasBtn=await p.evaluate(()=>[...document.querySelectorAll("#view button")].some(b=>/Notes|ނޯޓު/.test(b.textContent)&&/2|1/.test(b.textContent)));
await p.evaluate(id=>inkView(caseById(id),caseById(id).hearings.find(y=>y.id==="ink1")),id); await p.waitForTimeout(600);
await p.screenshot({path:require('os').tmpdir()+'/ink2.png'});
const [dl]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>[...document.querySelectorAll("#mbox button")].find(b=>/PDF|ޕީޑީއެފް/.test(b.textContent)).click())]);
console.log('list btn',hasBtn,'pdf',dl.suggestedFilename());
// reopen keeps strokes
await p.evaluate(id=>{closeModal(); runHearing(id,"ink1");},id); await p.waitForTimeout(900);
console.log('reopen pages',await p.evaluate(()=>document.querySelectorAll(".ink-page").length));
console.log(JSON.stringify(errs));await b.close();})();
