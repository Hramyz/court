/* My notes, Hearing sheet and Still to check: every article named in sheet.json opens; every script has a sheet that prints on one A4 page;
   notes are kept, changed, deleted and shown beside the procedure and the script; answering a question and approving a script or a checklist lowers the count. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const r=await p.evaluate(async()=>{ const W=ms=>new Promise(r=>setTimeout(r,ms)), $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], btn=(re,el)=>[...(el||V).querySelectorAll("button")].find(x=>re.test(x.textContent));
  const until=async f=>{ for(let i=0;i<80&&!f();i++) await W(50); return !!f(); };
  const o={bad:[]}; Store.settings.lang="en"; const J=await loadSheet(); await loadProc(); await document.fonts.ready;
  const refs=J.asks.map(q=>[q.t[0],q.refs]).concat(Object.entries(J.sheets).flatMap(([k,s])=>s.l.concat(s.a).map(x=>[k+": "+x.t[0],x.refs])));
  for(const [n,R2] of refs) for(const [l,a] of R2){ const x=await lawArticle(l,a); if(!x||!x.paras.length) o.bad.push(n+" "+l+":"+a); if(!PRLAW[l]&&!SCR_LAW[l]) o.bad.push("name "+l); }
  Object.keys(J.sheets).forEach(k=>{ if(!SCR_META[k]) o.bad.push("script "+k); }); J.asks.forEach(q=>{ if(q.s!=="gen"&&!SCR_META[q.s]) o.bad.push("ask "+q.s); });
  Object.keys(PROC.tracks).forEach(k=>{ if(!TRACK_SCR[k]) o.bad.push("no script for "+k); }); Object.values(TRACK_SCR).forEach(k=>{ if(!SCR_META[k]) o.bad.push("track script "+k); });
  /* one page each, in both languages, words included; the smallest letters are told */
  o.fit={}; for(const lang of ["dv","en"]){ Store.settings.lang=lang; for(const [k] of SAY_KEYS){ Object.assign(SHT,{key:k,caseId:"",words:true,notes:true}); const f=sheetFit(sheetEl(J)); if(!f||f<10) o.fit[lang+k]=f; } }
  Store.settings.lang="en";
  /* notes */
  location.hash="#notes"; await until(()=>$(".nt-page")); o.asks=J.asks.length; const first=$$(".nt-n")[0];
  btn(/Write the answer/,first).click(); let ta=$(".nt-ed textarea"); ta.value="They call the clerk first"; ta.dispatchEvent(new Event("input",{bubbles:true})); btn(/^Save$/).click(); await W(200);
  o.answered=$$(".nt-n")[0].classList.contains("ok")&&/clerk first/.test($$(".nt-n")[0].textContent); o.left=$(".lktab").textContent;
  $$(".lktab")[1].click(); await W(50); const s=$(".nt-new select"); s.value="remand"; s.dispatchEvent(new Event("change",{bubbles:true})); await W(50);
  ta=$(".nt-new textarea"); ta.value="Night requests by phone"; ta.dispatchEvent(new Event("input",{bubbles:true})); $(".nt-new input[type=checkbox]").click(); btn(/^Save$/).click(); await W(200);
  o.notes=notesFor().length+"/"+notesFor("remand").length; o.flag=/To check against the law/.test($(".nt-page").textContent);
  location.hash="#procs"; await until(()=>$(".nt-box")); const box=$$(".pcard").find(x=>/remand/i.test(x.textContent)&&x.querySelector('.nt-box[data-k="remand"]')); o.procBox=!!box;
  const nb=$('.nt-box[data-k="remand"]'); if(nb){ nb.open=true; await W(300); o.inProc=/Night requests/.test(nb.textContent)&&/To ask at the court/.test(nb.textContent); }
  SCR.key="remand"; location.hash="#scripts"; await until(()=>btn(/One-page sheet/)); const sb=$('.nt-box[data-k="remand"]'); if(sb){ sb.open=true; await W(200); o.inScript=/Night requests/.test(sb.textContent); o.sheetBtn=!!btn(/One-page sheet/); btn(/One-page sheet/).click(); await until(()=>$(".hs-view .hs")); o.sheet=location.hash+SHT.key; o.sheetNote=/Night requests/.test($(".hs-view").textContent)&&/Time limits/.test($(".hs-view").textContent)&&/Appeal period/.test($(".hs-view").textContent); }
  const wp=window.print; let printed=0; window.print=()=>{ printed++; }; btn(/^\s*Print/).click(); await W(300); o.printed=printed===1&&!!$("#print .hs"); window.print=wp;
  /* still to check */
  const cnt=()=>+$(".ck-n").textContent; location.hash="#check"; await until(()=>$(".ck-n")); o.n0=cnt(); o.rows=$$(".ck").length;
  const tr=Object.keys(PROC.tracks).find(k=>PROC.tracks[k].unrev); await setAppr("sayReviewed","prelim",false); await setAppr("reviewedTracks",tr,false);
  location.hash="#today"; await W(200); location.hash="#check"; await until(()=>$(".ck-n")); await W(200); o.back=cnt()-o.n0;
  location.hash="#procs"; await until(()=>btn(/^\s*Approve$/)); btn(/^\s*Approve$/).click(); await W(300); o.approved=trackReviewed(tr); await setAppr("sayReviewed","prelim",true);
  const id=Object.keys(PNOTES||{})[0]; await setChecked("prec:"+id,true);
  location.hash="#check"; await until(()=>$(".ck-n")); await W(200); o.n1=cnt();
  btn(/Open the list/).click(); await until(()=>$(".plist2 > *")); o.toList=location.hash+PS.show;
  location.hash="#notes"; await until(()=>$(".nt-page")); NT.tab="mine"; viewNotes(); await W(200);
  const row=$$(".nt-n").find(x=>/Night requests/.test(x.textContent)); btn(/Change/,row).click(); await W(50); ta=$(".nt-n .nt-ed textarea"); o.prefill=ta.value; ta.value="Changed"; btn(/^Save$/,$(".nt-n .nt-ed")).click(); await W(200); o.changed=notesFor("remand")[0][1].t;
  let d=btn(/^Delete$/); d.click(); await W(30); o.sure=notesFor().length; d.click(); await W(200); o.deleted=notesFor().length;
  return o; });
await p.reload(); await p.waitForFunction(()=>Store.ready); r.kept=await p.evaluate(()=>notesFor().length);
/* a case's page has the notes box and opens the sheet with its names filled */
r.pages=[]; for(const [k,w] of [["remand",1],["domviol",1]]){ await p.evaluate(async k=>{ Object.assign(SHT,{key:k,caseId:"",words:true,notes:true}); const el=sheetEl(await loadSheet()); el.style.fontSize=sheetFit(sheetEl(await loadSheet()))+"px"; const x=window.print; window.print=()=>{}; printHTML(el.outerHTML); window.print=x; },k); await p.waitForTimeout(300);
  const pdf=await p.pdf({preferCSSPageSize:true,printBackground:true}); r.pages.push((pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length); }
r.latin=await p.evaluate(async()=>{ Store.settings.lang="dv"; const J=await loadSheet(), L=[]; SHT.notes=false; for(const [k] of SAY_KEYS){ SHT.key=k; if(/[A-Za-z]{4}/.test(sheetEl(J).textContent)) L.push(k); } return L; });
await p.setViewportSize({width:390,height:844});
r.wide=await p.evaluate(async()=>{ const out=[], W=ms=>new Promise(r=>setTimeout(r,ms)); for(const l of ["dv","en"]) for(const x of ["notes","sheet","check"]){ Store.settings.lang=l; location.hash="#"+x; route(); await W(500); if(document.documentElement.scrollWidth>innerWidth) out.push(l+x); } return out; });
console.log(JSON.stringify(r)); console.log('errors',JSON.stringify(errs));
const ok=!r.bad.length&&!Object.keys(r.fit).length&&r.asks===23&&r.answered&&r.notes==='2/1'&&r.flag&&r.procBox&&r.inProc&&r.inScript&&r.sheet==='#sheetremand'&&r.sheetNote&&r.printed&&r.rows>=6&&r.approved===true&&r.back===2&&r.n1===r.n0&&r.toList==='#prectocheck'&&r.prefill==='Night requests by phone'&&r.changed==='Changed'&&r.sure===2&&r.deleted===1&&r.kept===1&&r.pages.every(n=>n===1)&&!r.latin.length&&!r.wide.length&&!errs.length;
await b.close(); process.exit(ok?0:1);})();
