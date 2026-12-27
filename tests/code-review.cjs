/* Faults found by reading the code: a judgment part that is busy never shows (or sends) another case's text; heirs stay
   with their case and a new one starts empty; months end on the last day; custody changes are logged; a slow save is told;
   an unreadable page of notes is not taken as empty; pasted hidden characters do not break a Word file; a file that does
   not arrive gives a message and a second try. */
const {chromium}=require('playwright');
let bad=0; const ok=(n,v,i)=>{ if(!v) bad++; console.log((v?"ok   ":"FAIL ")+n+(v||i===undefined?"":" "+JSON.stringify(i))); };
(async()=>{const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1366,height:900}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const m=await p.evaluate(()=>{ const d=new Date(2026,10,30,9,0), t0=+d, u=x=>isoD(x); return {a:u(addMonths("2026-11-30",3)),b:u(addM("2026-08-31",6)),leap:u(addMonths("2027-11-30",3)),plain:u(addMonths("2026-01-15",6)),on:u(monthsOn(d,3)),same:+d===t0,cpa:u(cpaMonths("2026-11-30",3)),none:addMonths("",3)===null}; });
ok("month ends",m.a==="2027-02-28"&&m.b==="2027-02-28"&&m.leap==="2028-02-29"&&m.plain==="2026-07-15"&&m.on==="2027-02-28"&&m.same&&m.none&&m.cpa>="2027-02-28"&&m.cpa<"2027-03-04",m);
const c1=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="trial"), q=c.parties.find(x=>x.role==="b"); q.custody=""; const n=c.timeline.length;
  const press=async v=>{ const cp=q; editParty(c,cp,false); const box=document.querySelector(".modal")||document; const s=[...box.querySelectorAll("select,input[type=checkbox]")]; return s.map(x=>x.outerHTML.slice(0,160)); };
  return {n,html:await press()}; });
const c2=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="trial"), n=c.timeline.length; const boxes=[...document.querySelectorAll("select,input[type=checkbox]")];
  const el=boxes.find(x=>/custody/i.test((x.closest("label,.fld,.f,div")||x).textContent)&&(x.type==="checkbox"||[...x.options].some(o=>/yes|custody/i.test(o.text)))); if(!el) return {no:true};
  if(el.type==="checkbox") el.click(); else { el.value=[...el.options].find(o=>o.value).value; el.dispatchEvent(new Event("change",{bubbles:true})); }
  [...document.querySelectorAll("button")].filter(x=>x.textContent.trim()==="Save").pop().click(); await new Promise(r=>setTimeout(r,300)); return {log:c.timeline.slice(n).map(x=>x.text)}; });
ok("custody change logged",(c2.log||[]).some(x=>/In custody/.test(x)),[c1.html,c2]);
const k=await p.evaluate(async()=>{ const A=newCase("inherit"),Z=newCase("inherit"); await saveCase(A); await saveCase(Z); const box=document.createElement("div"); document.body.append(box);
  const E=await embedShow("tharika",box,A), S=()=>JSON.parse(E.api.state()).counts, first=S(); E.host.shadowRoot.querySelector('.tile[data-k="son"] button[data-d="1"]').click(); E.host.shadowRoot.querySelector('.tile[data-k="mother"] button[data-d="1"]').click();
  await embedShow("tharika",box,Z); const other=S(); await embedShow("tharika",box,A); const back=S(); box.remove(); return {first,other,back,kept:JSON.parse(caseById(A.id).tharikaState||"{}").counts,untouched:!caseById(Z.id).tharikaState}; });
ok("a new inheritance case starts empty",!Object.values(k.first).some(Boolean)&&!Object.values(k.other).some(Boolean)&&k.untouched,k);
ok("heirs stay without pressing Save",k.back.son===1&&k.back.mother===1&&k.kept.son===1,k);
const j=await p.evaluate(async()=>{ const L=Store.cases.filter(c=>benchKindOf(c)==="crim"), [A,B]=L, box=document.createElement("div"); document.body.append(box);
  const E=await embedShow("crim",box,A,"in"), real=E.api.busy; const a0=E.api.form().courtId===A.id; E.api.busy=()=>true;
  const r=await embedShow("crim",box,B,"dv"), said=/still working on another case/.test(box.textContent), hidden=!box.contains(E.host), id=E.caseId===A.id, again=(await embedShow("crim",box,A,"dv"))===E;
  E.api.busy=real; const au=E.host.shadowRoot.getElementById("auditRun"); au.disabled=true; const r2=await embedShow("crim",box,B,"dv"); au.disabled=false;
  const r3=await embedShow("crim",box,B,"in"), b1=E.api.form().courtId===B.id&&r3===E;
  const b2=document.createElement("div"),b3=document.createElement("div"); document.body.append(b2,b3); await Promise.all([embedShow("crim",b2,A,"in"),embedShow("crim",b3,B,"in")]); const last=E.api.form().courtId===B.id&&E.caseId===B.id;
  [box,b2,b3].forEach(x=>x.remove()); return {a0,none:r===null&&r2===null,said,hidden,id,again,b1,last}; });
ok("a busy judgment part keeps its case",Object.values(j).every(Boolean),j);
const s=await p.evaluate(async()=>{ const L=Store.cases.filter(c=>benchKindOf(c)==="crim"&&c.type==="trial").concat(Store.cases.filter(c=>benchKindOf(c)==="crim"&&c.type!=="trial")), seen=[], was=embedSync; embedSync=async(k,f)=>{ seen.push(f.courtId); };
  const box=document.createElement("div"); document.body.append(box); const E=await embedShow("crim",box,L[0],"in"); await new Promise(r=>setTimeout(r,900)); seen.length=0;
  const ty=()=>{ const i=E.host.shadowRoot.querySelector('[data-k="notes"]'); i.value="x"+Math.random(); i.dispatchEvent(new Event("input",{bubbles:true})); }; ty(); await embedShow("crim",box,L[1],"in"); ty(); await new Promise(r=>setTimeout(r,900)); embedSync=was; box.remove(); return {both:seen.includes(L[0].id)&&seen.includes(L[1].id)}; });
ok("both cases' changes come back",s.both,s);
const i=await p.evaluate(()=>{ let threw=false; try{ inkDecode("[[0,2,1"); }catch(e){ threw=true; } const st=[{c:0,w:2,p:[[1,2,.5],[3,4,.5]]}]; return {threw,empty:inkDecode("").length===0,same:JSON.stringify(inkDecode(inkEncode(st)))===JSON.stringify(st)}; });
ok("unreadable notes are not empty notes",i.threw&&i.empty&&i.same,i);
const w=await p.evaluate(()=>{ const x=xmlText("ހު\u000bކު\u0000މް \ud83d\ude00\ud800 a\tb\nc"); const d=new DOMParser().parseFromString("<a>"+x+"</a>","text/xml"); return {x,good:!d.querySelector("parsererror")&&x==="ހުކުމް \ud83d\ude00 a\tb\nc"}; });
ok("hidden characters",w.good,w);
const sl=await p.evaluate(async()=>{ Store.mode="db"; let done; const pr=keep("case_slow",()=>new Promise(r=>done=r)); await new Promise(r=>setTimeout(r,30)); const quiet=!document.getElementById("unsaved"); pending.case_slow.at-=20000; drawUnsaved(); const told=/not answered yet/.test(document.getElementById("unsaved").textContent);
  const ev=new Event("beforeunload",{cancelable:true}); window.dispatchEvent(ev); done(); await pr; Store.mode="local"; return {quiet,told,warned:ev.defaultPrevented,gone:!document.getElementById("unsaved")}; });
ok("a save with no answer",Object.values(sl).every(Boolean),sl);
/* a file that does not arrive */
let cut=true; await p.route(/lib-data\/(laws|uploaded|d-)/,r=>cut?r.abort():r.continue());
for(const [name,fn] of [["laws","resLaws"],["uploaded laws","resUp"]]){
  await p.evaluate(f=>{ LIBLAWS=null; LIBUP=null; const x=document.createElement("div"); x.id="tst"; document.body.append(x); window[f](x); },fn); await p.waitForTimeout(500);
  const said=await p.textContent("#tst"); cut=false; if(/could not be loaded/.test(said)) await p.click("#tst button"); await p.waitForTimeout(900); const after=await p.textContent("#tst"); await p.evaluate(()=>document.getElementById("tst").remove()); cut=true;
  ok(name+": message, then loaded",/could not be loaded/.test(said)&&!/could not be loaded/.test(after)&&after.length>5,[said,after.slice(0,80)]); }
const oj=await p.evaluate(async()=>{ const ix=await loadLibIndex(); for(const q in DSH) delete DSH[q]; await openJudg(ix.cases[0]); return /could not be loaded/.test(document.body.innerText); }); ok("judgment: message",oj);
const q=await b.newPage(); await q.route(/proc\.json/,r=>r.abort()); await q.goto('http://127.0.0.1:8765/'); await q.waitForFunction(()=>Store.ready); await q.waitForTimeout(300); ok("start: a missing part is told",await q.evaluate(()=>!!document.getElementById("partload")));
ok("no page errors",!errs.length,errs); await b.close(); process.exit(bad?1:0);})().catch(e=>{ console.error(e); process.exit(1); });
