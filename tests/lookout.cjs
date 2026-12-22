/* What to look out for (app/lookout.js, bench-guide.json): the guide from the precedents. Every point has both languages and
   judgments that exist and are explained; the Precedents page switches to it, filters by stage and search, and a chip opens the
   judgment's card; the hearing screen, the hearings section and the Ready pages show the sections for that case, in both languages. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
p.on('response',r=>{ if(r.status()>=400) errs.push('HTTP '+r.status()+' '+r.url()); });
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const out={}, wait=ms=>p.waitForTimeout(ms);
out.data=await p.evaluate(async()=>{ const S=await loadGuide(), N=await loadPrecNotes(); const ids=new Set((await loadCaselaw("crim")).concat(await loadCaselaw("civ")).map(c=>c.id));
  const P=S.flatMap(s=>s.p); const bad=P.filter(x=>!x.r[0]||!x.r[1]||!x.p.length||x.p.some(i=>!ids.has(i)||!N[i])||/[\u0798-\u079C\u079E-\u07A5]/.test(x.r[1])||/[A-Za-z]{3}/.test(x.r[1]));
  return S.length>=14&&P.length>=95&&S.every(s=>s.t[0]&&s.t[1]&&IP[s.i])&&!bad.length||JSON.stringify([S.filter(s=>!IP[s.i]).map(s=>s.k),bad.map(x=>x.r[0])]); });
/* no precedent the guide leans on has been overruled */
out.notBad=await p.evaluate(async()=>{ const S=await loadGuide(); const L=S.flatMap(s=>s.p.flatMap(x=>x.p)).filter(i=>laterKind(precById("crim",i)||precById("civ",i))==="bad"); return !L.length||L.join(); });
await p.evaluate(()=>{ location.hash="#prec"; }); await p.waitForSelector('#view .plist2 .pcase',{timeout:15000});
await p.click('#view .lktab:nth-child(3)'); await p.waitForSelector('#view .lksec');
out.page=await p.evaluate(()=>document.querySelectorAll('#view .lksec').length>=14&&/What to look out for/.test(document.querySelector('.lktab.on').innerText)&&/not been checked/.test(document.querySelector('#view .pmain').innerText));
out.stage=await p.evaluate(async()=>{ [...document.querySelectorAll('#view .prail .psub')].find(x=>/Remand and release/.test(x.innerText)).click(); await new Promise(r=>setTimeout(r,200));
  const n=document.querySelectorAll('#view .lksec').length; document.querySelector('#view .prail .psub').click(); return n===1; });
out.search=await p.evaluate(async()=>{ const q=document.querySelector('#view input[type=search]'); q.value="surety"; q.dispatchEvent(new Event('input')); await new Promise(r=>setTimeout(r,200));
  const n=document.querySelectorAll('#view .lkp').length; q.value=""; q.dispatchEvent(new Event('input')); return n>=1&&n<6; });
out.chip=await p.evaluate(async()=>{ const li=document.querySelector('#view .lkp'), c=li.querySelector('.lkc'); c.click(); await new Promise(r=>setTimeout(r,300));
  const ok=/The rule/.test(li.querySelector('.lkcard .pexp').innerText)&&c.getAttribute('aria-expanded')==="true"; c.click(); return ok&&!li.querySelector('.lkcard .pcase'); });
await p.click('#view .lktab:nth-child(1)'); await p.waitForSelector('#view .plist2 .pcase'); out.back=await p.evaluate(()=>!document.querySelector('.lksec'));
/* in the case */
const openBox=async sel=>{ await p.waitForSelector(sel); await p.evaluate(s=>{ document.querySelector(s).open=true; },sel); await p.waitForSelector(sel+' .lkp',{state:'attached',timeout:15000}); return p.evaluate(s=>[...document.querySelectorAll(s+' .lkin>summary')].map(x=>x.innerText).join('|'),sel); };
for(const [g,re] of [["crim",/The charge/],["civ",/When a party does not come/],["fam",/Family cases/],["ord",/Before you start/]]){
  const id=await p.evaluate(g=>{ const c=Store.cases.find(c=>c.group===g); if(!c) return ""; UI.caseTab="hear"; location.hash="#c-"+c.id; return c.id; },g);
  if(!id){ out["hear_"+g]="no sample"; continue; }
  const T=await p.evaluate(id=>{ const c=caseById(id), d=document.createElement('div'); d.id="tst"; document.querySelector('#tst')?.remove(); document.body.append(d); caseHearings(c,d); return 1; },id);
  const s=await openBox('#tst .lkbox'); out["hear_"+g]=re.test(s)||s;
  await p.evaluate(id=>{ const c=caseById(id), d=document.querySelector('#tst'); d.innerHTML=""; caseReady(c,d); },id);
  const r=await openBox('#tst .lkbox'); out["ready_"+g]=/Writing the judgment|Remand and release/.test(r)||r;
  await p.evaluate(()=>document.querySelector('#tst').remove());
}
/* every kind of hearing has sections that exist */
out.kinds=await p.evaluate(async()=>{ const S=new Set((await loadGuide()).map(s=>s.k)); const bad=[]; ["crim","civ","fam","ord"].forEach(g=>Object.keys(HK).concat([""]).forEach(k=>{ const L=lookFor({group:g,type:""},"hearing",k); if(!L.length||L.some(x=>!S.has(x))) bad.push(g+k); })); return !bad.length||bad.join(); });
/* the hearing screen, in Dhivehi */
await p.evaluate(async()=>{ Store.settings.lang="dv"; await saveSettings(); const c=Store.cases.find(c=>c.group==="crim"&&(c.hearings||[]).length); const x=c.hearings[0]; location.hash="#c-"+c.id; await new Promise(r=>setTimeout(r,500)); await runHearing(c.id,x.id); });
{ const s=await openBox('.modal .lkbox, dialog .lkbox, #modal .lkbox').catch(e=>String(e)); out.modal=/[\u0780-\u07B1]{3}/.test(s)||s; }
await p.evaluate(()=>document.querySelector('.modal .lkbox, dialog .lkbox, #modal .lkbox').scrollIntoView({block:'start'})); await wait(200);
await p.screenshot({path:require('os').tmpdir()+'/look-hearing.png'});
await p.evaluate(()=>{ closeModal(); PS.mode="guide"; location.hash="#prec"; }); await p.waitForSelector('#view .lksec');
await p.setViewportSize({width:768,height:1024}); await wait(400);
out.narrow=await p.evaluate(()=>getComputedStyle(document.querySelector('#view .prail')).display==="none"&&getComputedStyle(document.querySelector('#view .psubsel')).display!=="none"&&document.documentElement.scrollWidth<=769);
await p.screenshot({path:require('os').tmpdir()+'/look-768-dv.png'});
await p.setViewportSize({width:1366,height:900}); await p.evaluate(async()=>{ Store.settings.lang="en"; await saveSettings(); route(); }); await p.waitForSelector('#view .lksec');
await p.click('#view .lkc'); await wait(400); await p.screenshot({path:require('os').tmpdir()+'/look-en.png'});
console.log(JSON.stringify(out)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(Object.values(out).every(v=>v===true)&&!errs.length?0:1);})();
