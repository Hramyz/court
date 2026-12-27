const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:744,height:1133},hasTouch:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const id=await p.evaluate(async()=>{ await loadSamples(); const c=Store.cases.find(c=>c.type==="civil"); c.hearings.push({id:"j1",kind:"civfirst",at:isoDT(new Date()),status:"held",inkPages:1}); await saveCase(c); await putDocText("ink_j1_0",c.id,inkEncode([{c:1,w:3,p:[[100,150,.5],[400,180,.6],[700,150,.5]]}]),[]); return c.id; });
// the script beside the notes: hidden in full screen, shown when the notes take half, hidden again
await p.evaluate(id=>runHearing(id,"j1"),id); await p.waitForTimeout(600);
const vis=()=>p.evaluate(()=>{ const s=document.querySelector("#mbox .row>.col2"); return getComputedStyle(s).display; });
const v0=await vis(); const press=k=>p.locator("#mbox .ink-views button",{hasText:k}).click(); await press("ސްކްރިޕްޓާއެކު"); const v1=await vis(); await press("މުޅި ސްކްރީން"); const v2=await vis();
console.log('script',v0,v1,v2); if(v0+v1+v2!=='noneblocknone') process.exitCode=1;
await p.keyboard.press("Escape");
// thumbnail
await p.evaluate(id=>{UI.caseTab="hear";location.hash="#c-"+id+"/hear"},id); await p.waitForTimeout(800);
await p.screenshot({path:require('path').join(require('os').tmpdir(),'thumb.png')});
console.log('thumb',await p.evaluate(()=>!!document.querySelector(".ink-tbtn canvas")));
// checklist
const res=await p.evaluate(id=>{ const c=caseById(id); const txt1="ހުކުމް ... "; const txt2="ދައުވާ ސާބިތުވީ. ޝަރީއަތުގެ ޚަރަދު ... މި ހުކުމަށް އިސްތިއުނާފުކުރެވޭނީ މަދަނީ އިޖުރާއަތުގެ ގާނޫނު 32/2021 ގެ 283 ވަނަ މާއްދާގެ ދަށުން 30 (ތިރީސް) ދުވަހުގެ ތެރޭގައެވެ."; const txt3=txt2.replace("30 (ތިރީސް)","10");
  c.charges=[{id:"a",text:"ދަރަނި",outcome:"granted",sentence:""}];
  const f=t=>judgmentChecks(c,t).map(x=>(x.ok?"OK ":"NO ")+x.en).join(" | ");
  const a=f(txt1), b2=f(txt2); c.charges[0].sentence="pay 45,000"; const c2=f(txt2), d=f(txt3);
  const trial=Store.cases.find(z=>z.type==="trial"); trial.charges=[{id:"q",text:"x",outcome:"guilty",sentence:"6 months"}]; const e=judgmentChecks(trial,"... ހުކުމަށް އިސްތިއުނާފުކުރެވޭނީ 60 ދުވަހުގެ ތެރޭގައެވެ.").map(x=>(x.ok?"OK ":"NO ")+x.en).join(" | ");
  return [a,b2,c2,d,e].join("\n"); },id);
console.log(res);
// dialog flow: finalise anyway requires a reason
const r2=await p.evaluate(async id=>{ const c=caseById(id); const pr=judgmentCheck(c,"x"); for(let i=0;i<100&&!document.querySelector("dialog.jcheck");i++) await new Promise(r=>setTimeout(r,100)); const d=document.querySelector("dialog.jcheck"); const go=[...d.querySelectorAll("button")].find(b=>b.value==="go"); go.click(); await new Promise(r=>setTimeout(r,200)); const still=!!document.querySelector("dialog.jcheck[open]"); d.querySelector("textarea").value="urgent"; go.click(); const ok=await pr; return {blockedWithoutReason:still,ok,logged:c.timeline.slice(-1)[0].text.slice(0,60)}; },id);
console.log(JSON.stringify(r2));
console.log(JSON.stringify(errs));await b.close();})();
