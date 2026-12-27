/* The attachment syllabus: every word of the court's syllabus is its own line, opens its own place in the handbook, and its own checklist, script or case type.
   Words that sound alike never share a case type, checklist or script. */
const {chromium}=require('playwright'), fs=require('fs');
(async()=>{ const S=JSON.parse(fs.readFileSync(__dirname+'/../app/syllabus.json','utf8')), all=S.flatMap(p=>p.g.flatMap(g=>g.i)), bad=[], of=(x,k)=>x.l.filter(l=>l[0]===k).map(l=>l[1]);
if(S.length!==10) bad.push('parts '+S.length);
const names=S.flatMap(p=>p.g.flatMap(g=>g.i.map(x=>p.k+g.t[0]+x.t[1]))); if(new Set(names).size!==names.length) bad.push('a word stands twice');
for(const p of ['2','3']) for(const k of ['t','p','s']){ const L=S.find(x=>x.k===p).g.filter(g=>g.t[0]!=='Contested').flatMap(g=>g.i.flatMap(x=>of(x,k))); if(new Set(L).size!==L.length) bad.push(p+k+' shared: '+L); }
const word=en=>all.find(x=>x.t[0].startsWith(en));
for(const [en,t,s] of [['Asking to be divorced: the wife','divw','wife'],['Asking leave to divorce: the husband','divh','talaq'],['Asking the court to prove','divproof','proofdiv'],['A doubt','divdoubt','doubtdiv'],['Custody','custody','custody'],['Settling which parent','childchoice','childchoice'],['Legal guardianship','guardian','guardian'],['Urgent order','domviol','domviol'],['Lasting order','dvperm','dvperm'],['Arrest order','arrest','arrest'],['Search order','search','search'],['Civil court order','civorder','civorder'],['Civil interim order','civtemp','civtemp']]){
  const x=word(en); if(!x||of(x,'t')[0]!==t||!of(x,'s').includes(s)) bad.push('type of '+en); }
const b=await chromium.launch(), p=await b.newPage({viewport:{width:1280,height:900}}), errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://127.0.0.1:8765/index.html'); await p.waitForFunction(()=>typeof viewSyllabus==='function'&&document.querySelector('.page-heading'));
const r=await p.evaluate(async()=>{ const W=ms=>new Promise(r=>setTimeout(r,ms)), $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], o={bad:[]};
  const until=async f=>{ for(let i=0;i<80&&!f();i++) await W(50); return f(); };
  location.hash="#syllabus"; await until(()=>$(".sy-row"));
  for(const lang of ["dv","en"]){ Store.settings.lang=lang; location.hash="#today"; await W(150); location.hash="#syllabus"; await until(()=>$(".sy-row")); await W(100);
    for(const [i,part] of SYL.entries()){ $$(".prail .psub")[i].click(); const n=part.g.reduce((a,g)=>a+g.i.length,0); if($$(".sy-row").length!==n) o.bad.push(lang+part.k);
      if(lang==="en"&&/[\u0780-\u07b1]{2}/.test($(".pmain").textContent)) o.bad.push("Dhivehi in the English page, part "+part.k+": "+($(".pmain").textContent.match(/.{0,30}[\u0780-\u07b1]{2}.{0,20}/)||[""])[0]); } }
  /* every word opens a heading of the handbook */
  await loadHandbook(); for(const x of SYL.flatMap(p=>p.g.flatMap(g=>g.i))){ const b=HBOOK.ch[x.h[0]].b[x.h[1]]; if(!b||b[0]!=="h") o.bad.push("heading "+x.t[0]); }
  const q=$(".pmain input[type=search]"); q.value="doubt about"; q.dispatchEvent(new Event("input")); o.found=$$(".sy-row h3").map(x=>x.textContent);
  $(".sy-row button").click(); await until(()=>location.hash==="#handbook"&&$(".hb-ch")); await W(250); o.book=$(".hb-ch h1").textContent; o.top=Math.round($$(".hb-ch h2").find(x=>x.textContent.startsWith("ވަރިއާމެދު")).getBoundingClientRect().top);
  history.back(); await until(()=>$(".sy-row")); const n=Store.cases.length; $$(".sy-row button").find(x=>x.textContent.includes("Start a case")).click(); await until(()=>location.hash.startsWith("#c-")); o.made=Store.cases.length-n; o.type=Store.cases.find(c=>location.hash.startsWith("#c-"+c.id)).type; return o; });
await p.setViewportSize({width:390,height:844}); const wide=[];
for(const l of ['dv','en']) for(let i=0;i<10;i++){ const w=await p.evaluate(async([l,i])=>{ Store.settings.lang=l; SYS.k=String(i+1); SYS.q=""; if(location.hash!=="#syllabus") location.hash="#syllabus"; await viewSyllabus(); return document.documentElement.scrollWidth-innerWidth; },[l,i]); if(w>0) wide.push(l+i+':'+w); }
console.log('words',all.length,JSON.stringify(bad),JSON.stringify(r),'wide',wide.join(),'errors',JSON.stringify(errs));
const ok=!bad.length&&!r.bad.length&&!errs.length&&!wide.length&&r.found.length===1&&r.book.startsWith('7')&&r.top>-5&&r.top<300&&r.made===1&&r.type==='divdoubt';
await b.close(); process.exit(ok?0:1);})();
