const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:900},acceptDownloads:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push('CE '+m.text())});
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const out=await p.evaluate(async()=>{
  const log=[]; const step=c=>{ const s=nextStep(c); log.push(c.stage+" | "+s.title.slice(0,70)+" | acts "+s.acts.length); return s; };
  window.exportDocx=async()=>{}; // no downloads here
  const c=newCase("civil"); c.title="test"; c.parties=[{id:"pa",role:"a",name:"Ali"},{id:"pb",role:"b",name:"Hassan",address:"H. Test"}]; c.dates.filedOn="2026-11-01";
  Store.cases.push(c); await saveCase(c);
  step(c);
  c.service=[{id:"s1",at:"2026-11-02",to:"pb",what:"claim",method:"person",ok:false},{id:"s2",at:"2026-11-03",to:"pb",what:"claim",method:"home",ok:false},{id:"s3",at:"2026-11-04",to:"pb",what:"claim",method:"person",ok:false}];
  log.push("advice3: "+serviceAdvice(c,c.parties[1]).cite);
  c.dates.servedOn="2026-11-05"; c.stage="served"; step(c);
  log.push("dl: "+deadlines(c).map(d=>d.key).join(","));
  c.dates.defaultReqAt="2026-12-01"; step(c); log.push("dl: "+deadlines(c).map(d=>d.key).join(","));
  delete c.dates.defaultReqAt; c.dates.defenceAt="2026-11-15"; c.dates.defenceCopyAt="2026-11-16"; step(c);
  c.dates.defReplyAt="2026-11-20"; step(c); log.push("dl: "+deadlines(c).map(d=>d.key).join(","));
  c.dates.prelimAt="2026-11-25"; step(c);
  c.dates.adrFrom="2026-11-25"; step(c); c.dates.adrEnd="2026-12-01"; step(c);
  c.dates.trackAt="2026-12-02"; c.proc.track="civ-fast"; step(c); log.push("dl: "+deadlines(c).map(d=>d.key).join(","));
  c.dates.closedAt="2026-12-05"; step(c);
  c.dates.judgedAt="2026-12-08"; c.dates.moneyJudg=1; step(c);
  // cards and overview
  UI.caseTab="over"; location.hash="#c-"+c.id; await new Promise(r=>setTimeout(r,500));
  log.push("view has service: "+/ރައްދުކުރުން|Service/.test(document.querySelector('#view').innerText));
  // modals
  recordService(c); log.push("modal svc: "+!!document.querySelector('#modal.on, .modal.on, #modal')); closeModal();
  chooseTrack(c); closeModal(); costsEditor(c); closeModal(); referAgu(c); closeModal();
  // enforcement
  await newCivEnforce(c); await new Promise(r=>setTimeout(r,500)); const e=Store.cases.find(z=>z.type==="civenf");
  log.push("enf no "+e.no+" linked "+(e.linked||[]).length); step(e); e.dates.servedOn="2026-12-10"; step(e); log.push("enf dl: "+deadlines(e).map(d=>d.key).join(","));
  // tharika
  const t1=newCase("inherit"); t1.parties=[]; Store.cases.push(t1); step(t1); t1.thk={death:"x",heirs:"x"}; step(t1);
  // hearing
  addHearing; c.hearings.push({id:"h1",kind:"civfirst",at:"2026-12-11T09:00",status:"sched"}); c.dates.judgedAt=""; await saveCase(c);
  await runHearing(c.id,"h1"); await new Promise(r=>setTimeout(r,300));
  const mt=document.querySelector('#modal').innerText; log.push("hearing quick: "+/30 days|30 ދުވަސް/.test(mt)+" wit "+/s.202|202/.test(mt)); closeModal();
  location.hash="#settings"; await new Promise(r=>setTimeout(r,500)); log.push("settings targets: "+/Civil targets|މަގްސަދުތައް/.test(document.querySelector('#view').innerText)+" backup: "+/ބެކަޕް|backup/i.test(document.querySelector('#view').innerText));
  location.hash="#today"; await new Promise(r=>setTimeout(r,400)); log.push("today reg panel gone: "+!/New filings to register|ރަޖިސްޓަރީކުރަން ބާކީ/.test(document.querySelector('#view').innerText));
  return log;
});
console.log(out.join("\n"));console.log(JSON.stringify(errs.slice(0,10)));await b.close();})();
