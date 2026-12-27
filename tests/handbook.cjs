/* The handbook inside Qaziyya and the Word book hold the same thing: handbook.json is what the chapter files give now; every explained
   judgment and every script, checklist and note is in the Word file; every judgment the book cites has an explanation in Qaziyya.
   Then the page itself: chapters, search, a judgment opened in place, links to the live pages and back, both languages, phone. */
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const ROOT=path.join(__dirname,'..'), J=f=>JSON.parse(fs.readFileSync(ROOT+'/app/'+f,'utf8'));
(async()=>{const bad=[];
try{ execFileSync('python3',[ROOT+'/tools/build_handbook.py','--check']); }catch(e){ bad.push('handbook.json out of date: '+String(e.stdout||e)); }
const xml=execFileSync('unzip',['-p',ROOT+'/docs/handbook/Magistrate-Handbook-Dhivehi.docx','word/document.xml'],{maxBuffer:1<<28}).toString();
const U=s=>String(s).replace(/ޢ/g,'އ').replace(/ޙ/g,'ހ').replace(/ޤ/g,'ގ').replace(/ޠ/g,'ތ').replace(/[ޞޘ]/g,'ސ').replace(/[ޟޛޡޜ]/g,'ޒ').replace(/ޥ/g,'ވ').replace(/ޚ/g,'ހ').replace(/ޣ/g,'ގ');
const raw=s=>U(s).replace(/[^\u0780-\u07b1A-Za-z0-9]/g,'');
const doc=raw((xml.match(/<w:t[ >][^<]*/g)||[]).map(x=>x.replace(/^<w:t[^>]*>/,'')).join('').replace(/&amp;/g,'&').replace(/&quot;/g,'"'));
const need=(what,s)=>{ if(!doc.includes(raw(s))) bad.push('not in the Word book: '+what); };
const N=J('prec-notes.json').notes, lists=['caselaw.json','caselaw-more.json','civ/caselaw.json','civ/caselaw-more.json'].flatMap(J), by={}; lists.forEach(c=>by[c.id]=by[c.id]||c);
Object.entries(N).forEach(([id,n])=>{ if(!by[id]) return bad.push('no judgment for '+id); need('explanation '+by[id].no,n.r[1]); need('what to do '+by[id].no,n.d[1]); if(n.c[1]) need('change '+by[id].no,n.c[1]); need('number '+by[id].no,by[id].no); });
Object.entries(J('proc.json').tracks).forEach(([k,T])=>T.checks.forEach(c=>need('checklist '+k,c.dv)));
J('bench-guide.json').sections.forEach(s=>s.p.forEach(p=>need('look out '+s.k,p.r[1])));
Object.entries(J('law-notes.json').laws).forEach(([k,L])=>Object.entries(L).forEach(([a,x])=>x.forEach(y=>need('note '+k+' '+a,y.r[1]))));
const P=J('practice.json'); P.quiz.forEach(x=>{ need('practice question',x.q[1]); need('practice answer',x.a[1]); });
J('office.json').forEach(L=>{ need('office list '+L.k,L.t[1]); if(L.n[1]&&!['day','week','month','year'].includes(L.k)) need('office note '+L.k,L.n[1]); L.i.forEach(x=>need('office step '+L.k,x.t[1])); });
const SH=J('sheet.json'); SH.asks.forEach(q=>need('question to ask',q.t[1])); Object.entries(SH.sheets).forEach(([k,s])=>s.l.concat(s.a).forEach(x=>need('time limit '+k,x.t[1])));
P.cases.forEach(c=>[c.t,c.f].concat(c.steps.flatMap(s=>[s.q,s.w,...s.o])).forEach(v=>need('practice case '+c.k,v[1])));
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const words=await p.evaluate(()=>SAY_KEYS.flatMap(([k])=>SCR_META[k].flatMap(m=>[[k+' '+m.en,m.t],...(m.r||[]).map(x=>[k+' reply',x[1]])]).concat(Object.entries(SAY0[k]).map(([a,w])=>[k+' words',w]))));
const app=await p.evaluate(()=>({steps:Object.entries(CIV_SCRIPTS).concat(Object.entries(RULES.SCRIPTS)).flatMap(([k,v])=>v.steps.flatMap(x=>[[k,x[0]],[k,x[1]]])),forms:FORMS.map(f=>[f[0],f[2]])}));
app.steps.forEach(([k,x])=>need('hearing step '+k,x)); app.forms.forEach(([k,x])=>need('form '+k,x));
words.forEach(([w,s])=>String(s).split('\n').forEach(l=>String(l).split(/\{\w+\}/).forEach(x=>raw(x)&&need('script '+w,x))));
const r=await p.evaluate(async()=>{ const W=ms=>new Promise(r=>setTimeout(r,ms)), $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const o={}; Store.settings.lang="en"; HBS.ch=4+1; location.hash="#handbook"; for(let i=0;i<60&&!$(".hb-ch");i++) await W(100);
  o.title=$(".page-heading h1").textContent; o.chapters=$$(".prail > .psub").length; o.toc=$$(".hb-toc .psub").length; o.first=$(".hb-ch h1").textContent;
  await Promise.all([loadCaselaw("crim"),loadCaselaw("civ"),loadPrecNotes()]);
  const cited=new Set(); HBOOK.ch.forEach(c=>c.b.forEach(b=>(hbText(b).match(/\d{4}\/(?:SC|HC)-[A-Z0-9-]+\/\d+/g)||[]).forEach(x=>cited.add(x))));
  o.cited=cited.size; o.unexplained=[...cited].filter(n=>{ const c=hbCase(n); return !c||!noteOf(c); });
  const btn=$(".hb-case"), no=btn.textContent; btn.click(); for(let i=0;i<40&&!$(".hb-prec .pcase[open] .pexp");i++) await W(50);
  o.opened=!!$(".hb-prec .pcase[open] .pexp")&&hbKey(no); btn.click(); o.closed=!$(".hb-prec");
  const q=$("input[type=search]"); q.value="ކަފާލަތު"; q.dispatchEvent(new Event("input")); o.hits=$$(".hb-hit").length; $$(".hb-hit")[3].click(); await W(100); o.jumped=!!$(".hb-ch")&&!$(".hb-hit")&&q.value===""&&scrollY>100;
  HBS.ch=5; viewHandbook(); await W(200); const g=$$(".hb-keys .btn")[2]; o.key=g.textContent.trim(); g.click(); await W(400); o.procs=location.hash==="#procs"&&!!$("details.pcard[open]")&&$("details.pcard[open] summary b").textContent; 
  history.back(); await W(600); o.back=location.hash==="#handbook"&&!!$(".hb-ch")&&scrollY>500;
  const go=async(ch,i)=>{ HBS.ch=ch; location.hash="#handbook"; route(); await W(300); $$(".hb-go button")[i].click(); await W(700); return location.hash; };
  o.look=await go(12,0)+PS.mode; o.law=await go(12,1)+PS.mode; o.noted=await go(12,2)+PS.mode+PS.show; HBS.ch=13; location.hash="#handbook"; route(); await W(300); const sale=[...document.querySelectorAll(".hb-go button")].findIndex(b=>b.textContent.trim()===scrName("sale")); o.scr=await go(13,sale)+SCR.key; PS.mode="list"; PS.show="";
  Store.settings.lang="dv"; HBS.ch=0; location.hash="#handbook"; await W(400); o.dv=$(".page-heading h1").textContent; o.dvrail=/[A-Za-z]{4}/.test($(".prail").textContent); return o; });
await p.setViewportSize({width:390,height:844}); const wide=[];
for(const lang of ['dv','en']) for(let c=0;c<16;c++){ const w=await p.evaluate(async([l,c])=>{ Store.settings.lang=l; HBS.ch=c; route(); await new Promise(r=>setTimeout(r,120)); return document.documentElement.scrollWidth-innerWidth; },[lang,c]); if(w>0) wide.push(lang+c+':'+w); }
r.phoneSel=await p.evaluate(()=>[...document.querySelectorAll('.pmain .psubsel')].filter(x=>x.offsetParent).length); r.wide=wide;
console.log(JSON.stringify(r)); console.log('script texts',words.length); console.log('missing',bad.length,bad.slice(0,12)); console.log('errors',JSON.stringify(errs));
const ok=!bad.length&&!errs.length&&r.title==='Handbook'&&r.chapters===16&&r.toc>5&&r.cited>60&&!r.unexplained.length&&r.opened&&r.closed&&r.hits>5&&r.jumped&&r.procs&&r.back&&r.look==='#precguide'&&r.law==='#preclaw'&&r.noted==='#preclistnoted'&&r.scr==='#scriptssale'&&!r.dvrail&&r.phoneSel===2&&!wide.length;
await b.close(); process.exit(ok?0:1);})();
