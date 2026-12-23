/* Precedents beside the procedure (app/leading.js, proc-prec.json from tools/build_proc_precedents.py):
   a procedure step that cites CrPC s.107 lists judgments citing that section, with the headnote as its rule; each kind of
   case has a leading-cases list, on the Procedures page and in the case's procedure tab; a precedent can be marked checked.
   "New judgments" lists the 21 Dec 2026 import (22 new, 40 published) and the 7 added from the user's copies, magistrate court appeals first; read marks work
   and the Today line goes once all are read. Both languages. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
p.on('response',r=>{ if(r.status()>=400) errs.push('HTTP '+r.status()+' '+r.url()); });
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const out={};
/* data: every section key resolves to a judgment in its list */
out.data=await p.evaluate(async()=>{ const P=await loadProcPrec(); const L={crim:await loadCaselaw("crim"),civ:await loadCaselaw("civ")};
  let n=0,miss=0; for(const lib of ["crim","civ"]){ for(const k in P[lib]) for(const [id] of P[lib][k]){ n++; if(!L[lib].some(c=>c.id===id)) miss++; }
    for(const tk in P.tracks) for(const [id] of (P.tracks[tk][lib]||[])){ n++; if(!L[lib].some(c=>c.id===id)) miss++; } }
  return n>300&&miss===0&&(P.crim["crpc:107"]||[]).length>=5&&(P.crim["crpc:60"]||[]).length>=5&&Object.keys(P.civ).length>=8; });
/* Procedures page: criminal trial card */
await p.evaluate(()=>{ procUI.q="107"; location.hash="#procs"; }); await p.waitForTimeout(1500);
out.lead=await p.evaluate(()=>{ const d=[...document.querySelectorAll('#view details.pcard')].find(x=>/Criminal trial · denied/.test(x.querySelector('summary').innerText)); return !!d&&!!d.querySelector('details.lead:not([hidden])'); });
const step=await p.evaluate(async()=>{ const d=[...document.querySelectorAll('#view details.pprec:not(.lead):not([hidden])')][0]; if(!d) return {};
  const sum=d.querySelector('summary').innerText; d.open=true; await new Promise(r=>setTimeout(r,1200));
  const rows=[...d.querySelectorAll('.prec')]; return {sum,rows:rows.length,rule:rows[0]&&rows[0].querySelector('.prule').innerText.length,link:rows[0]&&!!rows[0].querySelector('a[href^="https://saeedlex.com/"]'),more:!!d.querySelector('button.ghost')}; });
out.step=/Precedents on these sections · \d+/.test(step.sum||"")&&step.rows===5&&step.rule>40&&step.link;
/* mark one checked from the step */
out.check=await p.evaluate(async()=>{ const row=document.querySelector('#view details.pprec[open] .prec'); const id=row.querySelector('b.n').innerText;
  [...row.querySelectorAll('button')].find(x=>/I have checked/.test(x.innerText)).click(); await new Promise(r=>setTimeout(r,500));
  return Object.keys(Store.settings.checked||{}).some(k=>k.startsWith("prec:"))&&/Checked by you/.test(document.querySelector('#view details.pprec[open] .prec').innerText); });
/* case page: the leading cases in a criminal case's procedure tab */
out.caseLead=await p.evaluate(async()=>{ procUI.q=""; const c=Store.cases.find(c=>c.type==="trial"); UI.caseTab="life"; location.hash="#c-"+c.id; await new Promise(r=>setTimeout(r,1500));
  const d=document.querySelector('#view details.lead:not([hidden])'); if(!d) return false; d.open=true; await new Promise(r=>setTimeout(r,1000));
  return d.querySelectorAll('.prec').length===5&&document.querySelectorAll('#view details.pprec:not(.lead):not([hidden])').length>0; });
/* Today line, then the New judgments tab */
out.todayLine=await p.evaluate(async()=>{ location.hash="#today"; await new Promise(r=>setTimeout(r,1200)); const n=document.querySelector('#view .newnote'); return !!n&&/79 judgments added to the library are not read yet/.test(n.innerText); });
const nw=await p.evaluate(async()=>{ document.querySelector('#view .newnote button').click(); await new Promise(r=>setTimeout(r,1500));
  const rows=[...document.querySelectorAll('#view .newj')]; const tab=[...document.querySelectorAll('#view .tabs button')].find(x=>/New judgments/.test(x.innerText));
  return {rows:rows.length,first:rows[0]&&rows[0].innerText,count:document.querySelector('#view .qfilters')?.parentNode.innerText||"",badge:tab&&tab.innerText}; });
out.newList=nw.rows===79&&/From a magistrate court/.test(nw.first)&&/Lower court changed/.test(nw.first)&&/79 unread/.test(nw.count)&&/79/.test(nw.badge||"");
out.filter=await p.evaluate(async()=>{ const s=document.querySelectorAll('#view .qfilters select')[1]; s.value="crim"; s.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,300));
  const n=document.querySelectorAll('#view .newj').length; s.value=""; s.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,300)); return n>=7&&n<78; });
out.readOne=await p.evaluate(async()=>{ const b=[...document.querySelector('#view .newj').querySelectorAll('button')].find(x=>/Mark read/.test(x.innerText)); b.click(); await new Promise(r=>setTimeout(r,400)); return Object.keys(Store.settings.newSeen||{}).length===1&&/78 unread/.test(document.querySelector('#view .qfilters').parentNode.innerText); });
out.allRead=await p.evaluate(async()=>{ [...document.querySelectorAll('#view .qfilters button')].find(x=>/Mark all read/.test(x.innerText)).click(); await new Promise(r=>setTimeout(r,400));
  const ok=/0 unread/.test(document.querySelector('#view .qfilters').parentNode.innerText); location.hash="#today"; await new Promise(r=>setTimeout(r,1200)); return ok&&!document.querySelector('#view .newnote'); });
/* Dhivehi */
out.dv=await p.evaluate(async()=>{ Store.settings.lang="dv"; await saveSettings(); RS.tab="new"; location.hash="#research"; viewResearch(); await new Promise(r=>setTimeout(r,1200));
  const a=/ހުރިހާ ހުކުމެއް ކިޔުނު/.test(document.querySelector('#view').innerText)&&/އާ ހުކުމްތައް/.test(document.querySelector('#view .tabs').innerText);
  procUI.q="107"; location.hash="#procs"; await new Promise(r=>setTimeout(r,1200));
  const b=/މި މާއްދާތަކާ ބެހޭ ސާބިގާ/.test(document.querySelector('#view').innerText)&&/މި ބާވަތުގެ މައްސަލަތަކުގައި މުހިންމު ސާބިގާ/.test(document.querySelector('#view').innerText);
  procUI.q=""; return a&&b; });
const ok=Object.values(out).every(v=>v===true)&&!errs.length;
console.log(JSON.stringify(out)); console.log("step:",JSON.stringify(step)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(ok?0:1);})();
