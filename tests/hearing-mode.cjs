const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:850}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; });
const ids=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="civil"); const at=new Date(Date.now()-20*60000); const y={id:"hm1",kind:"civfirst",at:isoDT(at),status:"sched"}; c.hearings.push(y); await saveCase(c); return c.id; });
await p.evaluate(id=>runHearing(id,"hm1"),ids); await p.waitForTimeout(800);
await p.focus('textarea[aria-label="Outcome"], textarea[aria-label="ނަތީޖާ"]'); await p.keyboard.type("test notes typed in hearing"); await p.waitForTimeout(2200);
await p.screenshot({path:require('os').tmpdir()+'/hm1.png'});
const r=await p.evaluate(id=>{ const m=$("modal"); const c=caseById(id); return {hearing:m.classList.contains("hearing"),saved:c.hearings.find(y=>y.id==="hm1").outcome,clock:document.querySelector(".hclock").innerText,box:document.querySelector("#mbox").getBoundingClientRect().height,foot:document.querySelector(".hfoot").getBoundingClientRect().bottom}; },ids);
console.log(JSON.stringify(r));
await p.keyboard.type(" more"); await p.keyboard.press("Escape"); await p.waitForTimeout(300);
console.log(await p.evaluate(id=>JSON.stringify({open:$("modal").classList.contains("on"),min:caseById(id).hearings.find(y=>y.id==="hm1").outcome}),ids));
// another window afterwards is normal size
await p.evaluate(id=>addHearing(caseById(id)),ids); await p.waitForTimeout(300);
console.log("after: hearing class", await p.evaluate(()=>$("modal").classList.contains("hearing")));
await p.evaluate(()=>closeModal());
await p.setViewportSize({width:820,height:1000}); await p.evaluate(id=>runHearing(id,"hm1"),ids); await p.waitForTimeout(600); await p.screenshot({path:require('os').tmpdir()+'/hm2.png'});
console.log(JSON.stringify(errs));await b.close();})();
