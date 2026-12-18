/* Procedures tab: every case type's steps by stage, browsable by case type or by procedure law, searchable,
   with each step's article opening its text. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ Store.settings.lang="en"; await saveSettings(); location.hash="#procs"; }); await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{
  const out={nav:!!document.querySelector('a[href="#procs"].on'), all:document.querySelectorAll('details.pcard').length, tracks:Object.keys(PROC.tracks).length};
  procUI.mode="law"; procUI.law="cpa"; viewProcs(); await new Promise(r=>setTimeout(r,200));
  out.cpaCards=document.querySelectorAll('details.pcard').length;
  out.cpaOnly=[...document.querySelectorAll('.psteps li .art summary')].every(s=>/32\/2021|މަދަނީ|CPA|Civil Procedure|\d/.test(s.textContent));
  procUI.mode="type"; procUI.law=""; procUI.q="107"; viewProcs(); await new Promise(r=>setTimeout(r,200));
  out.search=document.querySelectorAll('.psteps li').length;
  procUI.q=""; viewProcs(); await new Promise(r=>setTimeout(r,200));
  const d=document.querySelector('details.pcard'); d.open=true; const a=d.querySelector('.art'); a.open=true; await new Promise(r=>setTimeout(r,1500));
  out.article=a.innerText.length>80;
  return out; });
console.log(JSON.stringify(r));
const ok=r.nav&&r.all===r.tracks&&r.cpaCards>0&&r.cpaCards<r.all&&r.search>0&&r.article;
console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(!ok||errs.length?1:0);})();
