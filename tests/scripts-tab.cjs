/* Hearing scripts tab (app/scripts.js, scripts-data.js): every script has both languages for headings, answers and notes; every cited
   article exists; every case type has a path; the page filters by type, searches, fills names from a case, keeps own wording;
   the hearing screen shows the answers, the words for that kind of case and "When something happens"; the words stay Dhivehi in English. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const out={}, L=(...a)=>a.length?a.join(' | '):true;
out.data=L(...await p.evaluate(()=>{ const bad=[], dotted=/[\u0798-\u079C\u079E-\u07A5]/, lat=/[A-Za-z]{3}/;
  for(const [k] of SAY_KEYS){ const M=SCR_META[k]; if(!M||M.length!==Object.keys(SAY0[k]).length){ bad.push("meta "+k); continue; } if(!SAY_KEY_DV[k]) bad.push("dv "+k);
    if(!SCR_GROUPS.some(g=>g[4].includes(k))) bad.push("group "+k);
    if(SCR_OLD[k]&&SCR_OLD[k].length!==M.length) bad.push("count "+k);
    for(const m of M){ if(!m.en||/[\u0780-\u07BF]/.test(m.en)||!SAY0[k][m.t]) bad.push("step "+k+":"+m.t);
      const W=[SAY0[k][m.t]].concat(m.r.map(x=>x[2]));
      m.r.forEach(x=>{ if(x.length!==3||!x[0]||!x[1]||!x[2]||/[\u0780-\u07BF]/.test(x[0])) bad.push("reply "+k+":"+x[0]); });
      if(SCR_NEW[k]&&[m.t].concat(W,m.r.map(x=>x[1])).some(s=>dotted.test(s))) bad.push("dotted "+k+":"+m.en);
      W.forEach(s=>DV(s).split("\n").forEach(l=>{ l=l.trim(); if(/^\(.*\)$/.test(l)&&!SCR_NOTE_DV[l.slice(1,-1)]) bad.push("note "+k+": "+l); (l.match(/\{(\w+)\}/g)||[]).forEach(z=>{ if(!(z.slice(1,-1) in SCR_BLANK)) bad.push("var "+z); }); if(lat.test(l.replace(/\{\w+\}/g,""))) bad.push("latin "+k+": "+l); })); } }
  return bad; }));
out.cites=L(...await p.evaluate(async()=>{ const bad=[],seen=new Set(); for(const k in SCR_META) for(const m of SCR_META[k]) for(const [l,n] of scrRefs(m.refs)){ const z=l+":"+n; if(seen.has(z)) continue; seen.add(z); let a=null; try{ a=await lawArticle(l,n); }catch(e){} if(!a) bad.push(z); } return bad; }));
/* remand and review follow the Act: the clock stops at the court door, both questions are asked, all four outcomes have words, reasons and appeal are given */
out.remand=L(...await p.evaluate(async()=>{ const bad=[], R=SAY0.remand, V=SAY0.review, k=Object.keys(R); await loadRules();
  for(const [ty,S] of [["remand",R],["review",V]]) if(RULES.SCRIPTS[ty].steps.map(x=>x[0]).join("|")!==Object.keys(S).join("|")) bad.push("order "+ty);
  if(k[0]!=="މަޖިލިސް ހުޅުވުން") bad.push("opens first");
  if(/ގުނަން ފަށާނީ/.test(RULES.SCRIPTS.remand.steps[1][1])) bad.push("clock");
  const w=R["ވަޒަންކޮށް ނިންމުން"]; ["ފުރަތަމަ ސުވާލަކީ","ދެވަނަ ސުވާލަކީ","60(ށ)","60(ބ)","60(ރ)","60(ނ)"].forEach(z=>{ if(!w.includes(z)) bad.push("weigh "+z); });
  const o=R["އަމުރު ނެރުން"]; if(o.split("(ނުވަތަ:)").length!==4||!/ސަބަބަކީ/.test(o)||!/10 ދުވަހެވެ/.test(o)) bad.push("order words");
  if(!/ހަނުހުންނެވުމުގެ/.test(R["ދިފާއީ ވަކީލު"])) bad.push("silence"); return bad; }));
/* the criminal scripts: the steps match the instructions, the oath is the one in the Evidence Act, both sides are asked, verdicts have words, appeals are told */
out.crim=L(...await p.evaluate(async()=>{ const bad=[], W=(k,i)=>Object.values(SAY0[k])[i], all=k=>Object.values(SAY0[k]).join("\n"); await loadRules();
  for(const k of ["prelim","exp","s115","ptm","status","trial","judg"]) if(RULES.SCRIPTS[k].steps.map(x=>x[0]).join("|")!==Object.keys(SAY0[k]).join("|")) bad.push("order "+k);
  const flat=s=>DV(String(s)).replace(/\u0627\u0644\u0644\u0647|\uFDF2/g,"").replace(/[^\u0780-\u07BF]/g,""), ea=await lawArticle("ea","94"), q=SAY_OATH.match(/"([^]*)"/)[1].replace("{court}","");
  const law=flat(JSON.stringify(ea)), sworn=flat(q.slice(q.indexOf("ގައި ހިނގަމުންދާ"))); if(!law.includes(sworn)) bad.push("oath");
  for(const k of ["prelim","exp","s115","ptm","status","judg","enf"]) if(!W(k,0).startsWith(k==="status"?SAY_MEET:SAY_OPEN)) bad.push("opens "+k);
  if(!/ބުއްދި ސަލާމަތުން/.test(W("prelim",5))||!/ކުރަން އުޅުމުގެ/.test(W("prelim",3))||!/ދައުލަތުގެ ފަރާތުން ޖަވާބު[^]*ވަކީލުވެސް/.test(W("prelim",6))) bad.push("prelim");
  if(!/{appealDays}/.test(W("exp",5))||!/{appealDays}/.test(W("judg",5))) bad.push("appeal 60");
  for(const k of ["s115","ptm","enf"]) if(!/10 ދުވަހެވެ/.test(all(k))) bad.push("appeal 10 "+k);
  if(!["ސާބިތުނުވާ ކަމަށް ކަނޑައަޅަމެވެ","އުފުލަން ނުޖެހޭ ކަމަށް ކަނޑައަޅަމެވެ","ސާބިތުވާ ކަމަށް ކަނޑައަޅަމެވެ"].every(z=>W("judg",0).includes(z))) bad.push("verdicts"); return bad; }));
/* the civil scripts: the steps match the instructions, the sitting opens as the Regulation says, and the times and duties are those of the Civil Procedure Act */
out.civil=L(...await p.evaluate(()=>{ const bad=[], full=k=>SCR_META[k].map(m=>[SAY0[k][m.t]].concat(m.r.map(r=>r[2])).join("\n")).join("\n"), has=(k,...z)=>z.forEach(x=>{ if(!full(k).includes(x)) bad.push(k+": "+x); });
  for(const k of ["civ","civj","sale","gift","will","swap","divide"]) if(CIV_SCRIPTS[k].steps.map(x=>x[0]).join("|")!==Object.keys(SAY0[k]).join("|")) bad.push("order "+k);
  for(const k of ["civ","civj","civorder","civenf","inherit","sale","gift","will","swap","divide"]) if(!Object.values(SAY0[k])[0].startsWith(SAY_OPEN)) bad.push("opens "+k);
  if(!SAY_OPEN.includes("{court}ގެ ޝަރީއަތުގެ މަޖިލިސް ފެށުނީ!")) bad.push("opening words");
  has("civ","ރައްދު ދައުވާއެކެވެ","އަޑުއެހުންތައް މިހިސާބުން ނިންމާލަމެވެ","30 ދުވަހަށްވުރެ","3 ފަހަރެވެ","28 ދުވަހުގެ ތެރޭގައި ޖަވާބެއް"); if(/އިޒާފީ ދައުވާ/.test(full("civ"))) bad.push("counterclaim word");
  has("civpre","އެންމެ ފަރާތަކުން އެދުނަސް","21 ދުވަސް ކުރިން","މަދުވެގެން 14 ދުވަސް ކުރިން"); has("civdef","(124(ހ))","(124(ށ))","30 ދުވަހުގެ ތެރޭގައި ހައިކޯޓަށް","6 މަސްވެ"); has("civadm","ކޯޓުގެ ހުއްދައާއެކުގައެވެ","(135)","(136)");
  has("civj","މުޅި ހުކުމުގެ އަސްލު މިހާރު","{appealDays}","ސާބިތުނުވާ ކަމަށް ކަނޑައަޅައި","14 ދުވަހުގެ ތެރޭގައި ދައްކަންވާނެއެވެ"); has("civtemp","މުއްދަތަކީ 7 ދުވަހެވެ"); has("civorder","{appealDays}"); has("civenf","މުއްދަތަކީ 7 ދުވަހެވެ","(384)","(371(ނ))");
  has("inherit","އާންމުކޮށް އިއުލާންކުރުމަށް","ވަކި މައްސަލައެއް ހުށަހަޅުއްވާށެވެ","ބަންޑާރަ ބިމަކީ"); has("sale","(2023/SC-A/13","މިލްކުވެރިކަން {respondent} އަށް ބަދަލުކުރަން","(175(ނ))".slice(1,-1),"{appealDays}","15%"); has("gift","އަމިއްލަ އިހްތިޔާރުގައި","(20(ހ))","(2023/HC-A/224","{appealDays}","ސައްހަ ހިބައެއްކަމަށް");
  for(const k of ["civ","civpre","civdef","civadm","civorder","civenf","inherit","sale","gift","will","swap","divide","civj"]) SCR_META[k].forEach(m=>m.r.forEach(r=>{ if(/^(He|She)\b/.test(r[0])) bad.push("label "+r[0]); })); return bad; }));
/* the family scripts: reconciliation, the kind of divorce, the order of custody, the minimums and the time limits are those of the Family Act, its Regulation and the family procedure rules */
out.family=L(...await p.evaluate(async()=>{ const bad=[], full=k=>SCR_META[k].map(m=>[SAY0[k][m.t]].concat(m.r.map(r=>r[2])).join("\n")).join("\n"), has=(k,...z)=>z.forEach(x=>{ if(!full(k).includes(x)) bad.push(k+": "+x); }); await loadRules();
  for(const k of ["fam","famr","proofdiv","ruju"]) if(CIV_SCRIPTS[k].steps.map(x=>x[0]).join("|")!==Object.keys(SAY0[k]).join("|")) bad.push("order "+k);
  if(!Object.values(SAY0.fam)[0].startsWith(SAY_OPEN)||!Object.values(SAY0.famr)[0].startsWith(SAY_MEET)||!full("fam").includes(SAY_OATH)) bad.push("opening or oath");
  has("fam","އިބްތިދާއީ އަޑުއެހުންތައް ފެށުނީއެވެ","އިބްތިދާއީ އަޑުއެހުންތައް މިހިސާބުން ނިންމާލަމެވެ","އަޑުއެހުންތައް މިހިސާބުން ނިންމާލަމެވެ. ހުކުމްކުރުމުގެ","ގިނަވެގެން 14 ދުވަހެވެ","3 މަސްދުވަހުގެ ތެރޭގައެވެ","30 ދުވަހަށްވުރެ");
  has("famr","(އުސޫލު 48)","(އުސޫލު 50)","ސޮއިކުރައްވާށެވެ"); has("talaq","ރުޖޫއީ ވަރިއަކުން","އެއްފަށުންނެވެ (29)","ކާވެނީގެ އެއްބަސްވުމެއް އެބައޮތްތޯ","ތަފްރީގުކޮށްދެމެވެ","3 ދުވަހުގެ ތެރޭގައި ކޯޓަށް");
  has("wife","ހުލްއު ވަރިއަކުން ވަރިކުރުމަށް، {respondent}އަށް އަމުރުކުރަމެވެ","ތަފްރީގުކޮށްދެމެވެ","ބާއިނު ވަރިއެކެވެ","އިންކާރުކުރުމުގެ ކުރިން 24(ނ)"); has("khul","ރުޖޫއައެއް ނުކުރެވޭނެ","އަގެއްހުރި އެއްޗަކަށް"); has("fasakh","މި މުއްދަތު ދޭންޖެހެއެވެ","48(ނ)","(30)");
  has("custody","މަންމަ، ދެން މަންމަގެ މަންމަ، ދެން ބައްޕަ","7 އަހަރެވެ","އެ ރިޕޯޓު ނުދައްކާ","އެއްބަސްނުވެވޭތީ، ކޯޓުން ކަނޑައަޅަމެވެ"); has("maint","އެއް މަހުގެ ތެރޭގައެވެ","ކޯޓަށް ޖަމާކުރުމަށް، {respondent}އަށް","ހަރަދުގެ އެކައުންޓެއް");
  has("marriage","ދެން ޖެހިގެން ހުރި ވަލީވެރިޔާއަށެވެ","18 އަހަރު","އިސް މެޖިސްޓްރޭޓަށް"); has("paternity","71(ބ)","ދެ ފިރިހެނުންގެ ހެކިބަސް","އެއް މަސްދުވަހުގެ ތެރޭގައެވެ");
  for(const k of SCR_GROUPS.find(g=>g[0]==="fam")[4]) SCR_META[k].forEach(m=>m.r.concat([[m.en]]).forEach(r=>{ if(/\b(He|She|he|she|him|her)\b/.test(r[0])) bad.push("label "+r[0]); })); return bad; }));
out.sit=L(...await p.evaluate(()=>{ const bad=[], full=k=>SCR_META[k].map(m=>[SAY0[k][m.t]].concat(m.r.map(r=>r[2])).join("\n")).join("\n"), has=(k,...z)=>z.forEach(x=>{ if(!full(k).includes(x)) bad.push(k+": "+x); }), no=(k,...z)=>z.forEach(x=>{ if(full(k).includes(x)) bad.push(k+" still: "+x); });
  has("sitatt","އިބްތިދާއީ އަޑުއެހުމެއް ނުބޭއްވޭނެއެވެ (112)","އިބްތިދާއީ އަޑުއެހުމަށެވެ (113)","2 ދުވަހުގެ ތެރޭގައި","48 ގަޑިއިރުގެ ތެރޭގައި","(42)","(44)","(45)","2020/SC-A/107","2021/SC-A/56","އެ ރަށެއްގެ ކޯޓަށް ހާޒިރުވުމަށް","(148)"); no("sitatt","||The State may join by video conference.");
  has("sitlaw","ބަންދުކުރަންޖެހޭ ސަބަބެއް އޮތްނަމަ","30 ދުވަހުގެ ތެރޭގައެވެ","އިހްލާސްތެރިކަމާ އެކުގައެވެ","(147(ޅ))","(47(ޅ))","(162)","(144-1)","2019/HC-JC/14"); no("sitlaw","މައްސަލަ އަވަސްނިޔާއިން ބަލާނަމެވެ","އެކަމުން ތިޔަބޭފުޅާއާ ދެކޮޅަކަށް އެއްޗެއް ނުބެލޭނެއެވެ.");
  has("sitwit","ބެލެނިވެރި","(110)","(51)","(53)","(54)","(103)","(105(ނ))","(106)","(107)","(108)","(101(ރ))","އަހުދުވެ، އިގްރާރުވަމެވެ","12/2009");
  has("sitcourt","(84(ށ))","(82(ހ)(1))","(199)","(151(ޅ)، (ކ))","(110)","(110(މ))","(148)","ޖުޑީޝަލް ސަރވިސް ކޮމިޝަނަށެވެ","30 ދުވަހުގެ މުއްދަތެއް ދެމެވެ");
  for(const k of ["sitatt","sitlaw","sitwit","sitcourt"]) SCR_META[k].forEach(m=>m.r.concat([[m.en]]).forEach(r=>{ if(/\b(He|She|he|she|him|her|his|His)\b/.test(r[0])) bad.push("label "+r[0]); })); return bad; }));
out.child=L(...await p.evaluate(()=>{ const bad=[], eq=(v,w)=>{ const g=childName({fields:{"ކުދިން":v}}); if(g!==w) bad.push(v+" -> "+g); };
  eq("އައިޝަތު ލީން","އައިޝަތު ލީން"); eq("އައިޝަތު ލީން (12/03/2018)","އައިޝަތު ލީން"); eq("1. އަލީ، 2018-03-12","އަލީ"); eq("",""); eq("އަލީ\nލީން",""); eq("އަލީ، ލީން",""); eq("އަލީ އަދި ލީން",""); eq("އަލީ 2018، ލީން 2020","");
  if(childName({})!=="") bad.push("no fields"); if(sayVars({fields:{}},{}).child!=="[ކުއްޖާގެ ނަން]") bad.push("blank");
  if(/(?<!ނުރައް)ކަލެ|ކަލޭ/.test(JSON.stringify(SCR_NEW)+JSON.stringify(SAY0))) bad.push("old address still there");
  const cnt=k=>(JSON.stringify(SCR_NEW[k]).match(/\{child\}/g)||[]).length; if(cnt("custody")!==7) bad.push("custody "+cnt("custody")); if(cnt("sitwit")!==4) bad.push("witness "+cnt("sitwit")); return bad; }));
out.types=L(...await p.evaluate(()=>Object.keys(TYPES).filter(k=>!SCR_PATH[k]||SCR_PATH[k].some(x=>!SAY0[x]))));
await p.click('#top .qnav a[href="#scripts"]'); await p.waitForSelector('#view .scr-steps');
out.fits=await p.evaluate(()=>{ const n=document.querySelector('#top .qnav').getBoundingClientRect(), s=document.querySelector('#top .qsearch').getBoundingClientRect(); return document.documentElement.scrollWidth<=innerWidth&&(n.right<=s.left+1||s.right<=n.left+1); });
out.page=await p.evaluate(()=>/Hearing scripts/.test(view.innerText)&&/Take the plea/.test(view.innerText)&&/If they answer/.test(view.innerText)&&document.querySelectorAll('#view .prail .psub').length===SAY_KEYS.length&&/[\u0780-\u07BF]/.test(document.querySelector('#view .scr .say').innerText));
out.reply=await p.evaluate(()=>{ const d=[...document.querySelectorAll('#view .scr-r')].find(x=>/I did it, but/.test(x.innerText)); d.open=true; return d.querySelector('.say p').innerText.length>30; });
/* an answer's words can be changed, stay open and marked after saving, show in the hearing words and the search, and go back to the draft */
out.replyIds=L(...await p.evaluate(()=>{ const bad=[]; for(const k in SCR_META){ const ids=SCR_META[k].flatMap(m=>[m.t].concat(m.r.map(r=>scrRid(m,r)))); if(new Set(ids).size!==ids.length) bad.push(k); } return bad; }));
{ const id=await p.evaluate(()=>[...document.querySelectorAll('#view .scr-r')].find(x=>/I did it, but/.test(x.innerText)).dataset.r), box=()=>p.locator('#view .scr-r').filter({has:p.locator('summary',{hasText:'I did it, but'})}).first();
  const W='ތިޔަބޭފުޅާގެ ބަސް މިހެން ރެކޯޑުކުރަމެވެ.', draft=await box().locator('.say').innerText();
  await box().getByRole('button',{name:'Change the wording'}).click(); await box().locator('textarea').fill(W); await box().getByRole('button',{name:'Save'}).click(); await p.waitForTimeout(400);
  const a=await box().evaluate(d=>[d.open,d.querySelector('.say').innerText.trim(),/Your wording/.test(d.innerText)]);
  const saved=await p.evaluate(([id,W])=>{ const k=SCR.key,m=SCR_META[k].find(z=>id.startsWith(z.t+" ▸ ")), hs=scrReplies(k,m,{}).innerText||scrReplies(k,m,{}).textContent; return [Store.settings.say[k][id]===W,hs.includes(W),!/Change the wording/.test(hs),scrHay(k,m).includes(DVN(W))]; },[id,W]);
  await box().getByRole('button',{name:'Change the wording'}).click(); await box().getByRole('button',{name:'Restore the draft'}).click(); await p.waitForTimeout(400);
  const back=await box().locator('.say').innerText(), gone=await p.evaluate(id=>!((Store.settings.say||{})[SCR.key]||{})[id],id);
  out.replyEdit=a[0]&&a[1]===W&&a[2]&&saved.every(Boolean)&&back===draft&&gone||JSON.stringify([a,saved,back===draft,gone]); }
await p.selectOption('#view .fgrid select >> nth=0','custody'); await p.waitForTimeout(200);
out.type=await p.evaluate(()=>{ const r=[...document.querySelectorAll('#view .prail .psub')].map(x=>x.innerText.trim()); return r.length===10&&/custody/i.test(r[1])||r.join(); });
await p.evaluate(()=>{ SCR.type=""; viewScripts(); });
await p.fill('#view input[type=search]','lawyer does not come'); await p.waitForTimeout(200);
out.search=await p.evaluate(()=>{ const n=document.querySelectorAll('#view .scr-steps>li').length; return n===1||n; });
await p.fill('#view input[type=search]','');
out.names=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="trial"&&c.status!=="closed"); const s=document.querySelectorAll('#view .fgrid select')[1]; s.value=c.id; s.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,200)); const ok=view.innerText.includes(c.no)&&!/\[ދައުވާލިބޭ މީހާ\]/.test(view.innerText); SCR.caseId=""; viewScripts(); return ok; });
/* own wording from the tab */
await p.evaluate(()=>{ SCR.key="khul"; viewScripts(); }); await p.click('#view .scr-steps>li>.scr-foot button >> nth=0'); await p.fill('#view .scr-steps textarea','މިއީ ޓެސްޓެކެވެ.'); await p.click('#view .scr-steps .btn.dk'); await p.waitForTimeout(300);
out.own=await p.evaluate(async()=>{ const ok=/Your wording/.test(view.innerText)&&/މިއީ ޓެސްޓެކެވެ/.test(view.innerText); delete Store.settings.say.khul; await saveSettings(); return ok&&!/Your wording/.test(view.innerText); });
/* the hearing screen, for each kind of case with a script of its own */
out.hear=L(...await p.evaluate(async()=>{ const bad=[], w=ms=>new Promise(r=>setTimeout(r,ms));
  for(const [ty,g,re] of [["trial","crim",null],["contempt","ord",null],["inherit","civ",/inheritance/i],["custody","fam",/custody/i],["civenf","civ",/enforcing/i],["sale","civ",/sale of land/i],["gift","civ",/gift/i],["maint","fam",/maintenance/i]]){
    const base=Store.cases.find(c=>c.group===g); const c=JSON.parse(JSON.stringify(base)); c.id=uid(); c.type=ty; c.proc={}; c.hearings=[{id:"h1",at:isoD(new Date())+"T10:00",kind:ty==="trial"?"prelim":defaultHK(c),status:"sched",checks:{}}]; Store.cases.push(c);
    await runHearing(c.id,"h1"); const B=[...document.querySelectorAll('#mbox .scr-box')]; const names=B.map(x=>x.querySelector('summary').innerText).join('|');
    if(re?!re.test(names):B.length!==1) bad.push(ty+": "+names);
    if(ty==="trial"&&document.querySelectorAll('#mbox .steps .scr-r').length<8) bad.push("replies");
    const last=B[B.length-1]; last.open=true; await w(50); const s=last.querySelector('select'); s.value="sitatt:0"; s.dispatchEvent(new Event('change')); if(!last.querySelector('.say p')) bad.push(ty+" situation");
    if(re){ B[0].open=true; await w(50); if(!B[0].querySelectorAll('.scr-steps>li').length) bad.push(ty+" steps"); }
    closeModal(); Store.cases=Store.cases.filter(z=>z.id!==c.id); }
  return bad; }));
await p.evaluate(async()=>{ Store.settings.lang="dv"; await saveSettings(); SCR.key="contempt"; location.hash="#scripts"; viewScripts(); });
out.dv=await p.evaluate(()=>!/[A-Za-z]{4}/.test(document.querySelector('#view').innerText.replace(/\s+/g," "))||document.querySelector('#view').innerText.match(/[A-Za-z]{4,}/g).join());
out.dvfits=await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
console.log(JSON.stringify(out,null,1)); console.log("errors:",JSON.stringify(errs));
await b.close(); process.exit(Object.values(out).every(v=>v===true)&&!errs.length?0:1);})();
