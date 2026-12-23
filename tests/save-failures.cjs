/* Saving, loading, backup and restore when something goes wrong. A stand-in for the artifact's database keeps the
   documents in memory with the real 256 KiB limit and can be told to refuse writes or reads. */
const {chromium}=require('playwright');
const FAKE=()=>{
  const KEY="__fakedb", D=new Map(JSON.parse(sessionStorage.getItem(KEY)||"[]")), subs=[]; const S=window.FAKE={D,failWrite:null,failRead:null,delay:0,writes:0,keep(){ sessionStorage.setItem(KEY,JSON.stringify([...D])); }};
  const clone=o=>JSON.parse(JSON.stringify(o)), err=(code)=>Object.assign(new Error(code),{code});
  const wait=()=>new Promise(r=>setTimeout(r,S.delay||1));
  const docSnap=p=>({id:p.split("/").pop(),exists:D.has(p),data:()=>D.has(p)?clone(D.get(p)):undefined,metadata:{fromCache:false,hasPendingWrites:false}});
  const inCol=(p,c)=>p.startsWith(c+"/")&&!p.slice(c.length+1).includes("/");
  const query=(c,f)=>({docs:[...D.keys()].filter(p=>inCol(p,c)&&f(D.get(p))).sort().map(docSnap),metadata:{fromCache:false}});
  const tell=p=>subs.forEach(s=>{ if(s.p===p) s.f(docSnap(p)); else if(s.c&&inCol(p,s.c)) s.f(query(s.c,()=>true)); });
  const doc=p=>({id:p.split("/").pop(),path:p,collection:c=>col(p+"/"+c),
    async get(){ await wait(); if(S.failRead&&S.failRead.test(p)) throw err("unavailable"); return docSnap(p); },
    async set(v){ await wait(); if(S.failWrite&&S.failWrite.test(p)) throw err("unavailable"); if(new Blob([JSON.stringify(v)]).size>256*1024) throw err("invalid_argument"); S.writes++; D.set(p,clone(v)); S.keep(); setTimeout(()=>tell(p),5); },
    async delete(){ await wait(); if(S.failWrite&&S.failWrite.test(p)) throw err("unavailable"); D.delete(p); S.keep(); setTimeout(()=>tell(p),5); },
    onSnapshot(f){ subs.push({p,f}); if(!(S.slow||window.SLOW_ROOT)||!/\/court$/.test(p)) setTimeout(()=>f(docSnap(p)),5); return ()=>{}; }});
  const col=(c,f=()=>true)=>({path:c,doc:id=>doc(c+"/"+(id||Math.random().toString(36).slice(2))),where:(k,o,v)=>col(c,x=>f(x)&&x[k]===v),
    async get(){ await wait(); if(S.failRead&&S.failRead.test(c)) throw err("unavailable"); return query(c,f); },
    onSnapshot(fn){ subs.push({c,f:fn}); setTimeout(()=>fn(query(c,f)),5); return ()=>{}; }});
  const db={doc,collection:c=>col(c)};
  window.claude={use:async n=>n==="db"?db:n==="user"?{id:async()=>"u1"}:null};
  S.tell=tell; S.root="data/users/u1/court";
};
let bad=0; const ok=(name,v,info)=>{ if(!v) bad++; console.log((v?"ok   ":"FAIL ")+name+(v||info===undefined?"":" "+JSON.stringify(info))); };
(async()=>{
  const b=await chromium.launch(), errs=[];
  const open=async(fake,init)=>{ const ctx=await b.newContext({viewport:{width:1280,height:900},acceptDownloads:true}); const p=await ctx.newPage(); p.on("pageerror",e=>errs.push(e.message)); if(init) await p.addInitScript(init); if(fake) await p.addInitScript(FAKE); await p.goto("http://127.0.0.1:8765/"); await p.waitForFunction(()=>Store.ready); return p; };
  const run=async(name,p,fn,arg)=>{ try{ const r=await Promise.race([p.evaluate(fn,arg),new Promise((_,n)=>setTimeout(()=>n(new Error("timed out")),20000))]); for(const [k,v] of Object.entries(r)) ok(name+": "+k,v===true,v); }catch(e){ ok(name,false,String(e.message).split("\n")[0]); } };

  const p=await open(true);
  await run("account storage",p,async()=>{ const c=window.C=newCase("civil"); c.title="ONE"; await saveCase(c); await new Promise(r=>setTimeout(r,60));
    return {"in use":Store.mode==="db","case stored":FAKE.D.has(FAKE.root+"/cases/"+c.id),"an open case keeps its own copy after saving":caseById(c.id)===c}; });
  await run("write refused",p,async()=>{ const c=C; FAKE.failWrite=/cases/; c.title="TWO"; await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); await new Promise(r=>setTimeout(r,60));
    const bar=document.querySelector("#unsaved"), shown=!!bar&&bar.offsetHeight>0, lied=/Saved|ރައްކާކުރެވިއްޖެ/.test($("toast").textContent)&&$("toast").style.display==="block";
    Store.settings.lang="en"; if(window.drawUnsaved) drawUnsaved(); const en=bar?bar.textContent:""; Store.settings.lang="dv";
    FAKE.failWrite=null; if(bar) bar.querySelector("button").click(); await new Promise(r=>setTimeout(r,80));
    return {"a bar says it is not saved":shown,"no message says it was saved":!lied,"the bar speaks English too":/not saved/i.test(en),"Try again saves it":FAKE.D.get(FAKE.root+"/cases/"+c.id).title==="TWO","the bar goes":!document.querySelector("#unsaved")||document.querySelector("#unsaved").offsetHeight===0}; });
  await run("change from another device",p,async()=>{ const c=C, path=FAKE.root+"/cases/"+c.id; FAKE.D.set(path,Object.assign({},FAKE.D.get(path),{title:"OTHER",rev:"zz",updated:"2099-01-01T00:00"})); FAKE.tell(path); await new Promise(r=>setTimeout(r,30));
    return {"reaches the open case":c.title==="OTHER"&&caseById(c.id)===c}; });
  await run("text refused",p,async()=>{ FAKE.failWrite=/docs/; let threw=false, d; try{ d=await newDocFromText(C,"DOC","note","my long text",false); }catch(e){ threw=true; } window.DOC=d; const back=d&&await getDocText(d.id).catch(()=>null); FAKE.failWrite=null; if(window.retryUnsaved) await retryUnsaved(); await new Promise(r=>setTimeout(r,60));
    return {"does not stop the page":!threw,"the text is still there":!!back&&back.text==="my long text","and is stored later":!!d&&(FAKE.D.get(FAKE.root+"/docs/"+d.id)||{}).text==="my long text"}; });
  await run("text cannot be read",p,async()=>{ const d=DOC||C.docs[0]; if(!d) return {"has a document":false}; FAKE.failRead=/docs/; location.hash="#c-"+C.id; await new Promise(r=>setTimeout(r,300)); await openDoc(C.id,d.id); await new Promise(r=>setTimeout(r,100));
    const blank=!!document.querySelector("#mbox textarea.doctext"), says=$("mbox").textContent.length>20; FAKE.failRead=null; const again=[...document.querySelectorAll("#mbox button")].find(b=>/Try again|އަލުން/.test(b.textContent)); if(again) again.click(); await new Promise(r=>setTimeout(r,200)); const ta=document.querySelector("#mbox textarea.doctext"); const val=ta&&ta.value; closeModal();
    return {"does not open as an empty page":!blank,"says so":says,"Try again opens it":val==="my long text"}; });
  await run("long Dhivehi texts",p,async()=>{ const T="މިއީ ދިގު ލިޔުމެކެވެ. ", one=T.repeat(2600), d=await newDocFromText(C,"LONG","note",one,false); let rec=await getDocText(d.id);
    for(let i=1;i<5;i++) rec=await putDocText(d.id,C.id,one+i,[...(rec.versions||[]),{at:"2026-01-0"+i+"T00:00",text:rec.text}]); await new Promise(r=>setTimeout(r,60));
    const st=FAKE.D.get(FAKE.root+"/docs/"+d.id), huge=T.repeat(9000); await putDocText(d.id,C.id,huge,[]); const h=await getDocText(d.id); await putDocText(d.id,C.id,"short",[]); const s=await getDocText(d.id); await new Promise(r=>setTimeout(r,60));
    return {"with earlier versions is stored":!!st&&st.text===one+4,"very long text is stored whole":!!h&&h.text===huge,"and shortened again":s.text==="short","no left-over parts":![...FAKE.D.keys()].some(k=>k.includes(d.id+"~"))}; });
  await run("handwriting",p,async()=>{ const c=C; c.hearings.push({id:"hh1",kind:"civprelim",at:isoDT(new Date()),status:"sched",inkPages:1}); await saveCase(c); await putDocText("ink_hh1_0",c.id,'[[0,2,1,1,1]]',[]); FAKE.failRead=/docs/; await runHearing(c.id,"hh1"); await new Promise(r=>setTimeout(r,250));
    const pages=document.querySelectorAll(".inkpad canvas").length; FAKE.failRead=null; closeModal(); await new Promise(r=>setTimeout(r,50));
    return {"pages that cannot be read are not shown empty":pages===0,"and stay as they were":FAKE.D.get(FAKE.root+"/docs/ink_hh1_0").text==='[[0,2,1,1,1]]'}; });
  await run("settings",p,async()=>{ const a=saveSettings(Store.settings.judge="A"); Store.settings.judge="B"; const b2=saveSettings(); await Promise.all([a,b2]); await new Promise(r=>setTimeout(r,60)); const st=FAKE.D.get(FAKE.root);
    return {"quick changes end with the last one":st.judge==="B"&&Store.settings.judge==="B"}; });

  /* backup of everything, and what it could not read */
  await p.evaluate(async()=>{ const r=FAKE.root; await inboxDoc(C,"AI DRAFT","note","inbox words"); regLoad(); await regSave({id:"r1",no:"R-0001/2026",kind:"agr",parties:"X"});
    FAKE.D.set("data/users/u1/bench/civ/case_b1",{kind:"case",id:"b1",caseNo:"9",updated:5,form:{courtId:C.id,caseNo:"9"}}); FAKE.D.set("data/users/u1/bench/civ/out_b1",{kind:"out",id:"b1",out:{dv:{sections:["DRAFT JUDGMENT"]}}}); FAKE.keep(); });
  const zip=async()=>{ const [dl,r]=await Promise.all([p.waitForEvent("download"),p.evaluate(()=>makeBackup(false).then(r=>({r}),e=>({e:e.message})))]); const f=require("os").tmpdir()+"/qz-save-"+process.pid+".zip"; await dl.saveAs(f); return {b64:require("fs").readFileSync(f).toString("base64"),r}; };
  const Z=await zip();
  await p.evaluate(()=>{ FAKE.failRead=/docs\/ink_/; }); const Z2=await zip(); await p.evaluate(()=>{ FAKE.failRead=null; });
  ok("backup: names what it could not read",!!(Z2.r.r&&Z2.r.r.missing.length),Z2.r);
  const q=await open(true);
  await run("restore into an empty account",q,async(b64)=>{ const f=new File([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))],"b.zip"); await restoreBackup(f); await new Promise(r=>setTimeout(r,80)); const v=[...FAKE.D.entries()], has=s=>v.some(([k,x])=>JSON.stringify(x).includes(s));
    return {"cases":has("OTHER"),"document texts":has("my long text"),"AI inbox texts":has("inbox words"),"the register":has("R-0001/2026"),"judgments being drafted":has("DRAFT JUDGMENT")}; },Z.b64);
  await run("restore over an older copy",q,async(b64)=>{ const c=Store.cases[0], d=c.docs.find(d=>d.title==="DOC"); if(!d) return {"document found":false}; await putDocText(d.id,c.id,"old words",[]); const k=FAKE.root+"/docs/"+d.id; FAKE.D.get(k).updated="2020-01-01T00:00"; c.updated="2020-01-01T00:00"; const f=new File([Uint8Array.from(atob(b64),x=>x.charCodeAt(0))],"b.zip"); await restoreBackup(f); await new Promise(r=>setTimeout(r,50));
    return {"the text comes back with the case":FAKE.D.get(k).text==="my long text"}; },Z.b64);

  /* settings that have not arrived yet are never overwritten */
  const s=await b.newContext().then(c=>c.newPage()); s.on("pageerror",e=>errs.push(e.message));
  await s.addInitScript(()=>{ window.SLOW_ROOT=true; if(!sessionStorage.getItem("__fakedb")) sessionStorage.setItem("__fakedb",JSON.stringify([["data/users/u1/court",{judge:"KEEP ME",lang:"en"}]])); }); await s.addInitScript(FAKE); await s.goto("http://127.0.0.1:8765/"); await s.waitForTimeout(600);
  await run("settings not loaded yet",s,async()=>{ Store.settings.lastBackup="2026-12-01T00:00"; await saveSettings(); await new Promise(r=>setTimeout(r,60)); const x=FAKE.D.get("data/users/u1/court"); return {"the stored ones are kept":x.judge==="KEEP ME","the new change is added":x.lastBackup==="2026-12-01T00:00"}; });

  /* the browser's own store, full */
  const l=await open(false);
  await run("browser store full",l,async()=>{ const c=newCase("civil"); c.title="X"; const o=Storage.prototype.setItem; Storage.prototype.setItem=()=>{ throw new DOMException("full","QuotaExceededError"); }; await saveCase(c); const bar=document.querySelector("#unsaved"), shown=!!bar&&bar.offsetHeight>0, why=!!bar&&/ޖާގަ|full/.test(bar.textContent); Storage.prototype.setItem=o; if(window.retryUnsaved) await retryUnsaved(); return {"says it is not saved":shown,"and that the space is full":why,"saved once there is room":(localStorage.getItem("cd_cases")||"").includes(c.id)}; });
  await run("deleting a case",l,async()=>{ const c=newCase("civil"); await saveCase(c); const d=await newDocFromText(c,"D","note","secret",false); await deleteCase(c.id); return {"removes its texts":localStorage.getItem("cd_doc_"+d.id)===null}; });
  await run("hearing screen",l,async()=>{ const c=newCase("civil"); c.hearings.push({id:"h9",kind:"civprelim",at:isoDT(new Date()),status:"sched"}); await saveCase(c); const m=$("modal"), add=m.addEventListener; let n=0; m.addEventListener=function(){ n++; return add.apply(this,arguments); }; for(let i=0;i<4;i++){ await runHearing(c.id,"h9"); await new Promise(r=>setTimeout(r,50)); closeModal(); } m.addEventListener=add; return {"opening it again adds nothing behind":n<=1||n}; });

  /* a slow connection: the last files arrive late */
  { const c=await b.newContext(), v=await c.newPage(); v.on("pageerror",e=>errs.push(e.message)); v.on("console",m=>{ if(m.type()==="error"&&!/404/.test(m.text())) errs.push(m.text().split("\n")[0]); });
    await v.route(/\/(journey|precs|guard)\.js$/,async r=>{ await new Promise(x=>setTimeout(x,1500)); await r.continue(); });
    await v.goto("http://127.0.0.1:8765/#prec",{waitUntil:"commit"}); await v.waitForTimeout(1000); const early=await v.evaluate(()=>Store.ready); await v.waitForFunction(()=>Store.ready); await v.waitForTimeout(800);
    ok("slow connection: does not start before every file is here",!early); ok("slow connection: the page opens",/Precedent|ސާބިގާ/.test(await v.evaluate(()=>document.querySelector("#view h1")?.textContent||""))); }
  console.log(JSON.stringify(errs.slice(0,8))); console.log(bad?bad+" FAILED":"all passed"); await b.close(); process.exit(bad||errs.length?1:0);
})();
