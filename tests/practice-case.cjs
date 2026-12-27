/* The practice tick on New case, and what the case hands to the judgment: a practice case gets an S- number, never a court
   number, and goes with the sample cases while real cases stay; the accused's address and the day the case was accepted
   reach the judgment's case file, and a box already filled there is not overwritten. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message)); p.on('dialog',d=>d.accept());
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const fail=[]; const chk=(name,ok,r)=>{ console.log(name,ok?"ok":"FAIL",JSON.stringify(r)); if(!ok) fail.push(name); };
const make=async tick=>{ await p.evaluate(()=>{ location.hash="#new"; route(); }); await p.waitForSelector('#newprac'); if(tick) await p.check('#newprac'); await p.click('[data-type=trial]'); await p.waitForFunction(()=>/^#c-/.test(location.hash)); return p.evaluate(()=>location.hash.slice(3).split('/')[0]); };
const first=await p.evaluate(()=>nextNo("crim")); const P=await make(true);
const r1=await p.evaluate(id=>({no:caseById(id).no,sample:caseById(id).sample,next:nextNo("crim")}),P);
chk("practice number",/^S-/.test(r1.no)&&r1.sample===true&&r1.next===first,r1);
const real=await make(false); const r2=await p.evaluate(id=>({no:caseById(id).no,sample:!!caseById(id).sample}),real); chk("real number",!/^S-/.test(r2.no)&&!r2.sample,r2);
const r3=await p.evaluate(async id=>{ const c=caseById(id); c.parties=[{id:"1",role:"b",name:"NAME",address:"HOUSE",dob:"1997-03-15"}]; c.dates.acceptedAt="2026-11-02"; c.charges=[{id:"x",text:"theft",law:"9/2014",arts:"211"}]; await saveCase(c);
  await jFillJudgment(c); await new Promise(r=>setTimeout(r,1200)); const f=EMB.crim.api.form(), one=[f.accusedAddress,f.acceptedOn]; f.accusedAddress="MINE"; await jFillJudgment(c); await new Promise(r=>setTimeout(r,800)); return {one,two:EMB.crim.api.form().accusedAddress}; },P);
chk("address and accepted date",r3.one.join()==="HOUSE,2026-11-02"&&r3.two==="MINE",r3);
await p.evaluate(()=>{ location.hash="#settings"; route(); }); await p.locator('#view button',{hasText:'Remove sample cases'}).click(); await p.waitForFunction(id=>!caseById(id),P);
const r4=await p.evaluate(id=>({left:Store.cases.length,real:!!caseById(id)}),real); chk("removed alone",r4.left===1&&r4.real,r4);
console.log("fail:",JSON.stringify(fail)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(fail.length||errs.length?1:0);})().catch(e=>{console.error(e);process.exit(1);});
