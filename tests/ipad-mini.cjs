const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [W,H,tag] of [[744,1133,'p'],[1133,744,'l']]){
const ctx=await b.newContext({viewport:{width:W,height:H},hasTouch:true,isMobile:true,deviceScaleFactor:1,userAgent:'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const id=await p.evaluate(async()=>{ await loadSamples(); Store.note=null; const c=Store.cases.find(c=>c.type==="civil"); c.hearings.push({id:"ip1",kind:"civfirst",at:isoDT(new Date()),status:"sched"}); await saveCase(c); return c.id; });
await p.evaluate(()=>location.hash='#today'); await p.waitForTimeout(3500); await p.screenshot({path:require('path').join(require('os').tmpdir(),`ip-${tag}1.png`)});
await p.evaluate(id=>{UI.caseTab="over";location.hash="#c-"+id+"/over"},id); await p.waitForTimeout(700); await p.screenshot({path:require('path').join(require('os').tmpdir(),`ip-${tag}2.png`)});
await p.evaluate(id=>runHearing(id,"ip1"),id); await p.waitForTimeout(900); await p.screenshot({path:require('path').join(require('os').tmpdir(),`ip-${tag}3.png`)});
console.log(tag,JSON.stringify(errs)); await ctx.close(); }
await b.close();})();
