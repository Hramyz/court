/* The Saeed Lex sync (tools/sync_saeedlex.py, 21 Dec 2026): the library index carries the new snapshot, a judgment added
   in it opens with its full text from the new text shard, the library page shows the snapshot date from the index,
   and civil cases search the generated civil list behind the checked one. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ Store.settings.lang="en"; await saveSettings(); location.hash="#research"; }); await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{
  const out={}; const ix=await loadLibIndex(), i=ix.info;
  out.index=i.updated==="2026-12-22"&&i.cases>=4477&&i.texts>=2187&&i.syncs[0].added.length+i.syncs[0].published.length>=62&&i.tshards===29&&i.laws===236;
  const row=ix.cases.find(x=>x[0]==="2024HCA260_16122026150213");
  out.newCase=!!row&&row[16]===28;
  const sh=await (await fetch("lib-data/t-28.json")).json(); out.newText=Array.isArray(sh[row[0]])&&JSON.stringify(sh[row[0]]).length>2000;
  out.header=/Saeed Lex snapshot: 2026-12-22/.test(document.querySelector('#view').innerText);
  const civ=await loadCaselaw("civ"), checked=(await (await fetch("civ/caselaw.json")).json()).length;
  out.civMore=civ.length>checked+700&&civ.some(c=>c.id==="2024HCA260_16122026150213");
  out.civSearch=libSearch(["ކުލި","އެއްބަސްވުން"],10,civ).length>0;
  const crim=await loadCaselaw("crim"); out.crimNew=crim.some(c=>c.id==="2023HCA84_16122026154950");
  return out; });
const ok=Object.values(r).every(v=>v===true)&&!errs.length;
console.log(JSON.stringify(r)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(ok?0:1);})();
