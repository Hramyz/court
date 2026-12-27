/* The Court office page: every article exists and opens; ticks are kept, and clear when the day, week, month or year changes;
   the acting-chief switch moves the chief's work into "Your work"; both languages, phone and iPad mini widths. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const r=await p.evaluate(async()=>{ const W=ms=>new Promise(r=>setTimeout(r,ms)), $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const o={bad:[]}; Store.settings.lang="en"; location.hash="#office"; for(let i=0;i<60&&!$(".of-row");i++) await W(100);
  const J=HBOFF, seen=new Set(); o.lists=J.map(x=>x.k).join(" ");
  for(const x of J) for(const i of x.i){ if(seen.has(i.k)) o.bad.push("key "+i.t[0]); seen.add(i.k); if(!i.t[0]||!i.t[1]||/[A-Za-z]{4}/.test(i.t[1])) o.bad.push("text "+i.t[0]);
    for(const [l,n] of scrRefs(i.r)){ if(l!=="32-2021"&&!SCR_LAW[l]) o.bad.push("name "+l); const a=await lawArticle(l,n); if(!a||!(a.paras.length||a.head)) o.bad.push(l+":"+n); } }
  const mine=()=>$$(".of-mine .of-row").length, day=J.find(x=>x.k==="day"), n=w=>day.i.filter(i=>w.includes(i.w)).length;
  o.before=mine()===n("m"); $(".of-chief input").click(); await W(200); o.after=mine()===n("mc")&&Store.settings.office.chief===true;
  $(".of-mine input").click(); await W(200); o.count=/1 \//.test($(".pmain [role=status]").textContent); viewOffice(); await W(300); o.kept=$(".of-mine input").checked;
  Store.settings.office.ticks.day.p="2020-01-01"; viewOffice(); await W(300); o.newDay=!$(".of-mine input").checked;
  const P=(k,d)=>offPeriod(k,new Date(d+"T10:00:00")); o.period=[P("week","2027-01-02")==="2026-12-27",P("week","2027-01-03")==="2027-01-03",P("month","2027-01-03")==="2027-01",P("year","2027-01-03")==="2027",P("start","2027-01-03")===""].every(Boolean);
  const d=$(".of-row details.art"); d.open=true; await W(500); o.law=d.textContent.length>200;
  $$(".lktab")[1].click(); await W(100); o.who=$(".of-t").textContent; $$(".lktab")[2].click(); await W(100); o.other=$(".of-t").textContent; o.noBox=!$(".of-row input");
  HBS.ch=4; location.hash="#handbook"; await W(500); const g=$$(".hb-keys .btn").find(x=>/Every week/.test(x.textContent)); o.link=!!g; if(g){ g.click(); await W(500); o.opened=location.hash+$(".of-t").textContent; }
  return o; });
await p.reload(); await p.waitForFunction(()=>Store.ready); r.reload=await p.evaluate(()=>!!((Store.settings.office||{}).chief));
r.wide=[];
for(const w of [390,744]){ await p.setViewportSize({width:w,height:1000});
  r.wide.push(...await p.evaluate(async()=>{ const out=[], W=ms=>new Promise(r=>setTimeout(r,ms)); await loadOffice(); location.hash="#office";
    for(const l of ["dv","en"]) for(const x of HBOFF){ Store.settings.lang=l; offOpen(x.k); route(); await W(80); if(document.documentElement.scrollWidth>innerWidth) out.push(innerWidth+l+x.k); if(l==="dv"&&/[A-Za-z]{4}/.test(V.querySelector(".pwrap").textContent)) out.push("latin "+x.k); } return out; })); }
console.log(JSON.stringify(r)); console.log('errors',JSON.stringify(errs));
const ok=!r.bad.length&&r.before&&r.after&&r.count&&r.kept&&r.newDay&&r.period&&r.law&&/chief magistrate/.test(r.who)&&r.other==='Other courts'&&r.noBox&&r.link&&r.opened==='#officeEvery week'&&r.reload&&!r.wide.length&&!errs.length;
await b.close(); process.exit(ok?0:1);})();
