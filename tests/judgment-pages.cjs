/* The judgment pages and the inheritance calculator: a draft that could not be read from the account is not taken as none,
   a check of a draft that is written again meanwhile does not get stuck, a relative with nobody entered takes nothing,
   and a four-digit section keeps its number in the review. */
const {chromium}=require('playwright');
const fs=require('fs'), src=fs.readFileSync(__dirname+'/save-failures.cjs','utf8');
const FAKE=src.slice(src.indexOf('const FAKE=()=>{')+'const FAKE='.length,src.indexOf('\nlet bad=0')).replace(/;\s*$/,'');
let bad=0; const ok=(n,v,i)=>{ if(!v) bad++; console.log((v?"ok   ":"FAIL ")+n+(v||i===undefined?"":" "+JSON.stringify(i))); };
(async()=>{const b=await chromium.launch(), errs=[];
for(const kind of ["crim","civ"]){
  const ctx=await b.newContext({viewport:{width:1366,height:900}}), p=await ctx.newPage(); p.on('pageerror',e=>errs.push(kind+" "+e.message));
  await p.addInitScript('('+FAKE+')()');
  /* Claude's answers wait until the test lets them go */
  await p.addInitScript(()=>{ const was=window.claude.use; window.ASK=[]; const ask=()=>new Promise((res,rej)=>ASK.push({res,rej})); const s=()=>ask(); s.json=()=>ask(); window.claude.use=async n=>n==="sample"?s:was(n); });
  const start=async()=>{ await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready&&Store.mode==="db"); };
  await start(); await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
  /* two cases with a draft in the account */
  const ids=await p.evaluate(async kind=>{ const L=Store.cases.filter(c=>kind==="crim"?c.type==="trial":c.type==="civil"); while(L.length<2){ const c=newCase(kind==="crim"?"trial":"civil"); await saveCase(c); L.push(c); }
    const box=document.createElement("div"); box.id="tb"; document.body.append(box); const E=await embedShow(kind,box,L[0],"in"); const f=clone(E.api.form()); await embedShow(kind,box,L[1],"in"); await E.api.flush();
    for(const c of L.slice(0,2)){ const r=[...FAKE.D].find(([k,v])=>k.includes("/bench/"+kind+"/case_")&&v.form.courtId===c.id); if(!r) return {no:c.id,keys:[...FAKE.D.keys()].filter(k=>k.includes("bench"))}; const id=r[1].id, col=r[0].slice(0,r[0].lastIndexOf("/"));
      FAKE.D.set(col+"/out_"+id,{kind:"out",id,out:{dv:{header:"HEAD",sections:[{heading:"H",body:"DRAFT "+c.id+' 1006 ވަނަ މާއްދާގައި "މިއީ ގާނޫނުގައި ނެތް ދިގު ޖުމްލައެކެވެ. މިއީ އެއްވެސް ގާނޫނެއްގައި ނެތް އިބާރާތެކެވެ"'}]},en:null,enStale:[],plan:[{k:"header"}],next:1,points:[]}});
      FAKE.D.set(col+"/en_"+id,{kind:"en",id,en:{header:"EN",sections:[]},enStale:[]}); } FAKE.keep(); return L.slice(0,2).map(c=>c.id); },kind);
  if(ids.no){ ok(kind+": set up",false,ids); continue; }
  await p.evaluate(()=>localStorage.clear()); await start();
  const show=(i,v)=>p.evaluate(async([kind,id,v])=>{ let box=document.getElementById("tb"); if(!box){ box=document.createElement("div"); box.id="tb"; document.body.append(box); } const E=await embedShow(kind,box,caseById(id),v); const sh=EMB[kind].host.shadowRoot;
    return {open:!!E,draft:EMB[kind].api.hasDraft(),status:sh.getElementById("status").textContent,text:box.textContent.slice(0,200)}; },[kind,ids[i],v]);
  // 1. the draft cannot be read
  await p.evaluate(()=>{ FAKE.failRead=/\/out_/; }); const r1=await show(0,"in"); ok(kind+": an unread draft is told",r1.open&&!r1.draft&&/not known whether/.test(r1.status),r1);
  const press=()=>p.evaluate(async kind=>{ EMB[kind].host.shadowRoot.getElementById("createBtn").click(); await new Promise(r=>setTimeout(r,500)); return {asks:ASK.length,draft:EMB[kind].api.hasDraft(),out:[...FAKE.D].filter(([k])=>k.includes("/out_")).every(([,v])=>/DRAFT/.test(JSON.stringify(v)))}; },kind);
  const r2=await press(); ok(kind+": nothing is written over it",!r2.asks&&!r2.draft&&r2.out,r2);
  await p.evaluate(()=>{ FAKE.failRead=null; }); const r3=await press(); ok(kind+": it comes back",!r3.asks&&r3.draft&&r3.out,r3);
  await p.evaluate(()=>{ FAKE.failRead=/\/en_/; }); await show(1,"in"); const r4=await p.evaluate(async kind=>{ const n=EMB[kind].host.shadowRoot.querySelector('[data-k="notes"]'); n.value="x"; n.dispatchEvent(new Event("input",{bubbles:true})); await EMB[kind].api.flush(); FAKE.failRead=null; return [...FAKE.D].filter(([k])=>k.includes("/en_")).every(([,v])=>v.en&&v.en.header==="EN"); },kind); ok(kind+": the English is not lost either",r4);
  // the whole list cannot be read
  await p.evaluate(()=>localStorage.clear()); await start(); await p.evaluate(()=>{ FAKE.failRead=/\/bench\//; }); const n0=await p.evaluate(()=>[...FAKE.D.keys()].filter(k=>k.includes("/case_")&&k.includes("bench")).length);
  const r5=await show(0,"in"), n1=await p.evaluate(()=>{ FAKE.failRead=null; return [...FAKE.D.keys()].filter(k=>k.includes("/case_")&&k.includes("bench")).length; }); const r6=await show(0,"dv"); ok(kind+": no second file for the case",!r5.open&&/did not answer/.test(r5.text)&&n0===n1&&r6.open&&r6.draft,[r5,n0,n1,r6]);
  // 2 and 4. the check
  const r7=await p.evaluate(async kind=>{ const sh=EMB[kind].host.shadowRoot, W=ms=>new Promise(r=>setTimeout(r,ms)), $=i=>sh.getElementById(i), o={}; const run=$("auditRun"); ASK.length=0;
    run.click(); await W(100); o.on=run.disabled&&ASK.length===1; const label=sh.getElementById("auditBody").textContent; o.sec=/section 1006\b/.test(label); 
    ASK.shift().res([{kind:"finding",part:"H",problem:"PROBLEM ONE"}]); await W(100); o.done=!run.disabled&&/PROBLEM ONE/.test($("auditBody").textContent);
    const F=EMB[kind].api.form(); Object.assign(F,kind==="crim"?{offenceKind:"x",chargeFacts:"x",plea:"x",defence:"x",hearings:"x",finalSentence:"x"}:{claimType:"x",claimSummary:"x",claimFacts:"x",remedy:"x",defDenied:"x",otherOrders:"x"});
    F.issues[0].q="q"; F.issues[0].finding="f"; F.issues[0].reasons="r"; (F.charges||[]).forEach(z=>{ z.art="110"; z.offence="o"; z.verdict="notproved"; z.particulars="x"; });
    window.confirm=()=>true; run.click(); await W(50); const old=ASK.shift(); $("createBtn").click(); await W(400); $("createBtn").click(); await W(300); o.status=$("status").textContent.slice(0,120); o.again=ASK.length===1; $("stopBtn").click(); (ASK.shift()||{rej(){}}).rej({code:"cancelled"}); old.res([{kind:"finding",problem:"OLD PROBLEM"}]); await W(200); o.free=!run.disabled; return o; },kind);
  ok(kind+": the check, and its section number",r7.on&&r7.sec&&r7.done,r7); ok(kind+": the check does not get stuck",r7.again&&r7.free,r7);
  await ctx.close(); }
{ const p=await b.newPage(); p.on('pageerror',e=>errs.push("heirs "+e.message)); await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready);
  const r=await p.evaluate(async()=>{ const c=newCase("inherit"); await saveCase(c); const box=document.createElement("div"); document.body.append(box); const E=await embedShow("tharika",box,c), sh=E.host.shadowRoot, $=i=>sh.getElementById(i);
    sh.querySelector('.tile[data-k="wife"] button[data-d="1"]').click(); $("arh-add").click(); $("arh-add").click(); const s=sh.querySelectorAll("#arham select")[1]; s.value="patAunts"; s.dispatchEvent(new Event("change")); const zero=E.api.text(); const i=[...sh.querySelectorAll("#arham .arow2")[1].querySelectorAll("input")][1]; i.value="1"; i.dispatchEvent(new Event("input")); const lines=t0=>t0.split("\n").filter(l=>/^[^ -].*: \d+\/\d+/.test(l)).map(l=>l.match(/: (\d+)\/(\d+)/)).reduce((a,m)=>a+m[1]/m[2],0); return {zero:lines(zero),one:lines(E.api.text())}; });
  ok("nobody entered takes nothing",Math.abs(r.zero-1)<1e-9&&Math.abs(r.one-1)<1e-9,r); }
ok("no page errors",!errs.length,errs); await b.close(); process.exit(bad?1:0);})().catch(e=>{ console.error(e); process.exit(1); });
