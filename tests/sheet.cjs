/* Hearing sheet and Still to check: every article named in sheet.json opens; every script has a sheet that prints on one A4 page;
   ticking a question, approving a script or a checklist lowers the count. Nothing of the removed notes pages is left, and an old
   backup that holds notes is restored without them. */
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
  /* one page each, in both languages, words included; the smallest letters are told */
  o.fit={}; for(const lang of ["dv","en"]){ Store.settings.lang=lang; for(const [k] of SAY_KEYS){ Object.assign(SHT,{key:k,caseId:"",words:true}); const f=sheetFit(sheetEl(J)); if(!f||f<10) o.fit[lang+k]=f; } }
  Store.settings.lang="en";
  SCR.key="remand"; location.hash="#scripts"; await until(()=>btn(/One-page sheet/)); o.sheetBtn=!!btn(/One-page sheet/); btn(/One-page sheet/).click(); await until(()=>$(".hs-view .hs")); o.sheet=location.hash+SHT.key; o.sheetText=/Time limits/.test($(".hs-view").textContent)&&/Appeal period/.test($(".hs-view").textContent);
  const wp=window.print; let printed=0; window.print=()=>{ printed++; }; btn(/^\s*Print/).click(); await W(300); o.printed=printed===1&&!!$("#print .hs"); window.print=wp;
  /* still to check */
  const cnt=()=>+$(".ck-n").textContent; location.hash="#check"; await until(()=>$(".ck-n")); o.n0=cnt(); o.rows=$$(".ck").length;
  const tr=Object.keys(PROC.tracks).find(k=>PROC.tracks[k].unrev); await setAppr("sayReviewed","prelim",false); await setAppr("reviewedTracks",tr,false);
  location.hash="#today"; await W(200); location.hash="#check"; await until(()=>$(".ck-n")); await W(200); o.back=cnt()-o.n0;
  location.hash="#procs"; await until(()=>btn(/^\s*Approve$/)); btn(/^\s*Approve$/).click(); await W(300); o.approved=trackReviewed(tr); await setAppr("sayReviewed","prelim",true);
  const id=Object.keys(PNOTES||{})[0]; await setChecked("prec:"+id,true);
  location.hash="#check"; await until(()=>$(".ck-n")); await W(200); o.n1=cnt();
  btn(/Open the list/).click(); await until(()=>$(".plist2 > *")); o.toList=location.hash+PS.show;
  /* the questions: ticked and unticked in place, the list stays open */
  const ask=()=>$(".ck-ask"), qs=()=>[...ask().querySelectorAll(".ck-q")]; location.hash="#today"; await W(100); location.hash="#check"; await until(ask); ask().open=true; await W(100); o.asks=qs().length; const n2=cnt();
  btn(/This is done/,ask()).click(); await W(400); o.ticked=cnt()-n2; o.stays=ask().open; o.last=qs().at(-1).classList.contains("ok");
  btn(/Remove the mark/,ask()).click(); await W(400); o.unticked=cnt()-n2; btn(/This is done/,ask()).click(); await W(400);
  o.typing=$$("#view textarea").length;
  /* an old backup with notes in it */
  const bf=new File([JSON.stringify({qaziyya:"backup",cases:[{id:"old1",type:"civil",group:"civ",no:"9/2026",updated:"2026-01-01T00:00",hearings:[{id:"oh",kind:"civfirst",at:"2026-01-02T10:00",status:"held",minutes:"typed earlier",inkPages:1}]}],docs:{ink_oh_0:{text:"[]",caseId:"old1"},inkn_a_0:{text:"[]",caseId:"notes"}},settings:{courtNotes:{a:{k:"gen",t:"x",ink:1}},asked:{zz:"2026-12-30"}}})],"b.json");
  const rr=await restoreBackup(bf); o.old=rr.added===1&&rr.docs===0&&!Store.settings.courtNotes&&Store.settings.asked.zz==="2026-12-30"&&caseById("old1").hearings[0].minutes==="typed earlier"; delete Store.settings.asked.zz; await saveSettings();
  await runHearing("old1","oh"); await W(300); o.hearing=!$("#mbox canvas")&&/typed earlier/.test($("#mbox").textContent)&&![...document.querySelectorAll("#mbox h3")].some(x=>/^Notes/.test(x.textContent)); closeModal();
  o.gone=!NAV_MORE.flatMap(g=>g[1]).some(x=>x[0]==="notes"); location.hash="#notes"; await W(300); o.oldLink=!!$("#view").children.length;
  return o; });
await p.reload(); await p.waitForFunction(()=>Store.ready); r.kept=await p.evaluate(()=>Object.keys(askedOn()).length);
r.pages=[]; for(const [k,w] of [["remand",1],["domviol",1]]){ await p.evaluate(async k=>{ Object.assign(SHT,{key:k,caseId:"",words:true}); const el=sheetEl(await loadSheet()); el.style.fontSize=sheetFit(sheetEl(await loadSheet()))+"px"; const x=window.print; window.print=()=>{}; printHTML(el.outerHTML); window.print=x; },k); await p.waitForTimeout(300);
  const pdf=await p.pdf({preferCSSPageSize:true,printBackground:true}); r.pages.push((pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length); }
r.latin=await p.evaluate(async()=>{ Store.settings.lang="dv"; const J=await loadSheet(), L=[]; for(const [k] of SAY_KEYS){ SHT.key=k; if(/[A-Za-z]{4}/.test(sheetEl(J).textContent)) L.push(k); } return L; });
await p.setViewportSize({width:390,height:844});
r.wide=await p.evaluate(async()=>{ const out=[], W=ms=>new Promise(r=>setTimeout(r,ms)); for(const l of ["dv","en"]) for(const x of ["sheet","check"]){ Store.settings.lang=l; location.hash="#"+x; route(); await W(500); if(document.documentElement.scrollWidth>innerWidth) out.push(l+x); } return out; });
console.log(JSON.stringify(r)); console.log('errors',JSON.stringify(errs));
const ok=!r.bad.length&&!Object.keys(r.fit).length&&r.asks===23&&r.sheetBtn&&r.sheet==='#sheetremand'&&r.sheetText&&r.printed&&r.rows===5&&r.approved===true&&r.back===2&&r.n1===r.n0&&r.toList==='#prectocheck'&&r.ticked===-1&&r.stays&&r.last&&r.unticked===0&&r.typing===0&&r.old&&r.hearing&&r.gone&&r.oldLink&&r.kept===1&&r.pages.every(n=>n===1)&&!r.latin.length&&!r.wide.length&&!errs.length;
await b.close(); process.exit(ok?0:1);})();
