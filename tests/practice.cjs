/* The Practice page: every law article a case names exists in the library and its text opens, every checklist and script it links to exists;
   questions one at a time, the missed ones first; a case decided step by step with its score; results kept; links and back; both languages, phone. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const r=await p.evaluate(async()=>{ const W=ms=>new Promise(r=>setTimeout(r,ms)), $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], btn=re=>[...V.querySelectorAll("button")].find(x=>re.test(x.textContent));
  const o={bad:[]}; Store.settings.lang="en"; location.hash="#practice"; for(let i=0;i<60&&!$(".pr-card");i++) await W(100);
  const J=await getJSON("practice.json"); await loadProc(); o.quiz=J.quiz.length; o.cases=J.cases.length;
  for(const c of J.cases){ if(c.track&&!PROC.tracks[c.track]) o.bad.push(c.k+" track"); if(c.script&&!SCR_META[c.script]) o.bad.push(c.k+" script");
    for(const s of c.steps) for(const [l,n] of s.refs){ const a=await lawArticle(l,n); if(!a||!a.paras.length) o.bad.push(c.k+" "+l+":"+n); if(!PRLAW[l]&&!SCR_LAW[l]) o.bad.push("name "+l); } }
  /* the right answer must not sit in one place */
  const at=[0,0,0]; J.cases.forEach(c=>c.steps.forEach(s=>at[s.r]++)); o.at=at;
  const q1=$(".pr-q").textContent; o.hidden=!$(".pr-a"); btn(/Show the answer/).click(); o.shown=!!$(".pr-a"); btn(/Not yet/).click(); await W(200); o.next=$(".pr-q").textContent!==q1;
  btn(/Show the answer/).click(); btn(/I knew it/).click(); await W(200); PRS.skip=[]; viewPractice(); await W(200); o.missedFirst=$(".pr-q").textContent===q1;
  $$(".prail .psub").find(x=>/Appeals/.test(x.textContent)).click(); const n=J.quiz.filter(x=>x.s==="app").length;
  for(let i=0;i<n;i++){ btn(/Show the answer/).click(); btn(/I knew it/).click(); await W(60); }
  o.finished=/every question/.test($(".pr-q").textContent)&&$(".pr-card b").textContent===n+" / "+n;
  $$(".lktab")[1].click(); o.list=$$(".pr-item").length; $$(".pr-item")[0].click();
  const S=J.cases[0].steps;
  for(let i=0;i<S.length;i++){ const pick=i===1?(S[i].r+1)%3:S[i].r; $$(".pr-step")[i].querySelectorAll(".pr-opt")[pick].click(); await W(60);
    const w=$(".pr-w"+i); if(!w||/^Right/.test(w.textContent)!==(i!==1)) o.bad.push("mark "+i);
    if(i===0){ const d=w.querySelector("details.art"); d.open=true; await W(400); o.law=d.textContent.length>300; }
    if(i<S.length-1) btn(/Next step/).click(); }
  o.score=$(".pr-end h3").textContent; o.kept=JSON.stringify(Store.settings.practice.c.remand1.slice(0,2));
  btn(/Open the script/).click(); await W(400); o.script=location.hash+SCR.key; history.back(); await W(500); o.back=!!$(".pr-end");
  btn(/All cases/).click(); o.last=/3 \/ 4/.test($$(".pr-item")[0].textContent);
  Store.settings.lang="dv"; o.latin=[];
  for(const c of J.cases){ Object.assign(PRS,{k:c.k,pick:c.steps.map(s=>s.r),at:c.steps.length}); route(); await W(80); if(/[A-Za-z]{4}/.test($(".pr-case").textContent)) o.latin.push(c.k); }
  return o; });
await p.reload(); await p.waitForFunction(()=>Store.ready); r.reload=await p.evaluate(()=>JSON.stringify(((Store.settings.practice||{}).c||{}).remand1||null));
await p.setViewportSize({width:390,height:844});
r.wide=await p.evaluate(async()=>{ const out=[], W=ms=>new Promise(r=>setTimeout(r,ms)), J=await getJSON("practice.json"), wide=n=>{ if(document.documentElement.scrollWidth>innerWidth) out.push(n); };
  for(const l of ["dv","en"]){ Store.settings.lang=l; PRS.tab="q"; location.hash="#practice"; route(); await W(200); wide(l+"q"); PRS.tab="c";
    for(const c of J.cases){ Object.assign(PRS,{k:c.k,pick:c.steps.map(()=>0),at:c.steps.length}); route(); await W(60); wide(l+c.k); } }
  return out; });
console.log(JSON.stringify(r)); console.log('errors',JSON.stringify(errs));
const ok=!r.bad.length&&r.quiz>50&&r.cases===14&&Math.min(...r.at)>=10&&r.hidden&&r.shown&&r.next&&r.missedFirst&&r.finished&&r.list===14&&r.law&&/3 \/ 4/.test(r.score)&&r.kept==='[3,4]'&&r.script==='#scriptsremand'&&r.back&&r.last&&!r.latin.length&&/^\[3,4/.test(r.reload||'')&&!r.wide.length&&!errs.length;
await b.close(); process.exit(ok?0:1);})();
