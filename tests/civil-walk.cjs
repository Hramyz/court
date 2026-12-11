// Fixes found by walking civil cases through the screens (2026-12-11):
// a finished task leaves the Next step card at once; holding the preliminary hearing moves the case on;
// tharika has no defence clocks; a default request or admission stops the defence clock;
// the application buttons open without errors; the summons gives the response time on first service.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1133,height:744}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const go=id=>p.evaluate(id=>{ UI.caseTab='over'; location.hash='#c-'+id+'/over'; route(); },id);
const r={};
// 1. task done refreshes the card
const id1=await p.evaluate(async()=>{ const c=newCase('civil'); c.parties=[{id:'a',role:'a',name:'A'},{id:'b',role:'b',name:'B'}]; c.dates.filedOn='2026-11-02'; c.dates.servedOn='2026-12-11'; c.stage='served'; c.doneDl={t_first:true}; Store.cases.push(c); await saveCase(c); return c.id; });
await go(id1); await p.waitForTimeout(500); const h0=await p.locator('.ns h2').first().innerText();
await p.locator('.ns .priority-task button.dk').first().click(); await p.waitForTimeout(300); await p.locator('#modal button.dk').first().click(); await p.waitForTimeout(600);
r.taskRefresh=h0!==await p.locator('.ns h2').first().innerText();
// 2. application button opens without error
await go(id1); await p.waitForTimeout(400); const before=errs.length;
await p.locator('.ns button',{hasText:/s\.110|110/}).first().click(); await p.waitForTimeout(400); r.appNoError=errs.length===before&&await p.evaluate(()=>document.querySelector('#modal').classList.contains('on')); await p.evaluate(()=>closeModal());
// 3. preliminary hearing held -> next is the track
r.prelim=await p.evaluate(async()=>{ const c=newCase('civil'); c.parties=[{id:'a',role:'a',name:'A'},{id:'b',role:'b',name:'B'}]; Object.assign(c.dates,{filedOn:'2026-11-02',servedOn:'2026-11-05',defenceAt:'2026-11-15',defenceCopyAt:'2026-11-16',defReplyAt:'2026-11-20'}); c.hearings=[{id:'hp',kind:'civfirst',at:'2026-12-01T10:00',status:'sched'}]; Store.cases.push(c); await saveCase(c);
  await runHearing(c.id,'hp'); await new Promise(r=>setTimeout(r,500)); [...document.querySelectorAll('#modal button.big')][0].click(); await new Promise(r=>setTimeout(r,600));
  return {prelimAt:c.dates.prelimAt, next:nextStep(c).title}; });
// 4. tharika and default clocks
r.clocks=await p.evaluate(()=>{ const t=newCase('inherit'); t.dates.servedOn='2026-11-10'; const c=newCase('civil'); c.dates.servedOn='2026-11-10'; c.dates.defaultReqAt='2026-12-01'; const a=newCase('civil'); a.dates.servedOn='2026-11-10'; a.dates.admitAt='2026-11-20';
  return {tharika:deadlines(t).map(d=>d.key).join(','), afterDefault:deadlines(c).map(d=>d.key).join(','), afterAdmit:deadlines(a).map(d=>d.key).join(','), tharikaServeTask:tasksOf(newCase('inherit')).some(d=>d.key==='t_serve')}; });
// 5. summons on first service carries the response time
r.summons=await p.evaluate(()=>{ const c=newCase('civil'); const y={at:'2026-12-20T10:00'}; const a=/103/.test(summonsText(c,{name:'B'},y)); c.dates.servedOn='2026-12-01'; return {firstService:a, later:!/103/.test(summonsText(c,{name:'B'},y))}; });
console.log(JSON.stringify(r,null,1)); console.log(JSON.stringify(errs)); await b.close();})();
