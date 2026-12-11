/* The sidebar keeps five places and folds the rest under More (open on one of its pages; red count of
   overdue items); the case register is grouped by what each case needs next, or a plain list. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); const c=Store.cases.find(c=>c.type==="civil"); c.stage="judg"; await saveCase(c); });
const r=await p.evaluate(async()=>{ const go=async h0=>{ location.hash=h0; route(); await new Promise(r=>setTimeout(r,300)); };
  await go("#cases");
  const top=[...document.querySelectorAll("#side > nav a")].map(a=>a.getAttribute("href"));
  const more=document.querySelector("#side details.nmore"), moreOpen=more.open, moreLinks=more.querySelectorAll("a").length, red=more.querySelector("summary .ct.red")?.textContent;
  const groups=[...document.querySelectorAll(".case-register tr.grp")].map(x=>x.className.replace("grp grp-",""));
  const rows=document.querySelectorAll(".case-register tr.rg").length, open=Store.cases.filter(c=>c.status!=="closed").length;
  [...document.querySelectorAll("button")].find(b0=>/Grouped/.test(b0.innerText)).click(); await new Promise(r=>setTimeout(r,200));
  const flat=document.querySelectorAll(".case-register tr.grp").length, flatRows=document.querySelectorAll(".case-register tr.rg").length;
  UI.caseFlat=false; await go("#stats"); const openOnPage=document.querySelector("#side details.nmore").open;
  return {top,moreOpen,moreLinks,red,groups,rows,open,flat,flatRows,openOnPage}; });
console.log(JSON.stringify(r));
const ok=r.top.join()==="#today,#cases,#cal,#research,#settings"&&!r.moreOpen&&r.moreLinks===11&&+r.red>0&&r.groups[0]==="today"&&r.groups.includes("judg")&&r.rows===r.open&&r.flat===0&&r.flatRows===r.open&&r.openOnPage;
console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(ok&&!errs.length?0:1);})();
