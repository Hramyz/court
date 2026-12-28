/* The magistrate's approval of every draft (28 December 2026): nothing is called a draft any more, an approved checklist holds a case until its steps are done or
   excused, stages passed before it was approved do not hold it back, and an approval can be taken back one by one and given again. */
const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(), p=await b.newPage({viewport:{width:1280,height:900}}), errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('dialog',d=>d.accept());
await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready);
const r=await p.evaluate(async()=>{ const W=ms=>new Promise(r=>setTimeout(r,ms)), V=()=>document.querySelector("#view").innerText, bad=[], ok=(n,v)=>{ if(!v) bad.push(n); };
  await loadRules(); await loadProc(); Store.settings.lang="en"; await loadSamples(); const go=async h=>{ location.hash=h; route(); await W(500); };
  ok("all lists",Object.keys(PROC.tracks).every(trackReviewed)); ok("all scripts",SAY_KEYS.every(([k])=>sayOn(k))); ok("all forms",Object.keys(ORDER_TPL).every(k=>tplOf(k).approved));
  for(const h of ["#scripts","#procs","#settings"]){ await go(h); await W(300); if(/not yet reviewed|\bDraft\b/i.test(V())) bad.push("still a draft on "+h+": "+(V().match(/.{0,40}(not yet reviewed|\bDraft\b).{0,30}/i)||[])[0]); }
  await go("#check"); await W(300); ok("only questions are left",/Hearing scripts\s*Done/.test(V())&&/Checklists\s*Done/.test(V())&&/Order forms\s*Done/.test(V())&&/Read by you:\s*0 \//.test(V()));
  /* every kind of case: an ordinary step holds it, done or excused lets it go */
  for(const ty in TYPES){ const c=newCase(ty), T=trackOf(c); if(!T) continue; const st=stagesOf(c).map(s=>s[0]), last=st[st.length-1], hard=T.checks.filter(x=>!x.soft&&st.includes(x.stage)&&x.stage!==last);
    c.proc=c.proc||{recs:{}}; c.proc.recs=c.proc.recs||{}; if(!hard.length) continue; ok(ty+" is held",!canMoveTo(c,last).ok);
    hard.forEach((x,i)=>c.proc.recs[x.id]=i%2?{at:"2026-12-28"}:{at:"2026-12-28",exc:{reason:"r",auth:"a"}}); ok(ty+" goes on",canMoveTo(c,last).ok); }
  /* a case under way when its list was approved */
  const u=newCase("custody"); u.timeline[0].at="2026-12-20T10:00"; const st=stagesOf(u).map(s=>s[0]); u.stage=st[2]; ok("passed stages do not hold it",canMoveTo(u,st[3]).missing.every(x=>x.stage===st[2]));
  /* taken back, and given again */
  await setAppr("reviewedTracks","fam-custody",false); ok("taken back: informs only",!trackReviewed("fam-custody")&&canMoveTo(newCase("custody"),"closed").ok); await setAppr("reviewedTracks","fam-custody",true); ok("given again",trackReviewed("fam-custody"));
  await setAppr("sayReviewed","custody",false); SCR.key="custody"; SCR.type=""; await go("#scripts"); ok("script shown as a draft",/Draft/.test(V())); [...document.querySelectorAll("#view button")].find(x=>x.innerText.trim()==="Approve").click(); await W(300); ok("script approved on its page",!!sayOn("custody")&&/Undo approval/.test(V()));
  return bad; });
/* an urgent protection order: the decision is kept and its form opens even when steps are still open, and the case can then be moved on */
const id=await p.evaluate(async()=>{ const c=newCase("domviol"); c.sample=1; c.no="S-9"; c.stage="hear"; c.parties=[Object.assign(newParty("a"),{name:"ނަޝްވާ ނަމޫނާ"}),Object.assign(newParty("b"),{name:"އާދިލް ނަމޫނާ"})]; await saveCase(c); location.hash="#c-"+c.id; await new Promise(r=>setTimeout(r,400)); recordDvOrder(c); return c.id; });
await p.waitForTimeout(300); await p.locator('#mbox button',{hasText:'Record, then write'}).click().catch(()=>{}); await p.waitForTimeout(300);
if(!await p.evaluate(id=>!!caseById(id).dates.judgedAt,id)){ await p.locator('#mbox select').first().selectOption('urgent'); await p.waitForTimeout(150); await p.locator('#mbox button',{hasText:'Record, then write'}).click(); await p.waitForTimeout(600); }
const u=await p.evaluate(id=>{ const c=caseById(id); return {kept:!!c.dates.judgedAt,stage:c.stage,form:!!document.querySelector('.ordprev'),open:canMoveTo(c,"appeal").missing.length,closeHeld:!canMoveTo(c,"closed").ok,next:nextStep(c).title}; },id);
console.log(JSON.stringify(r),JSON.stringify(u),JSON.stringify(errs)); await b.close(); process.exit(r.length||errs.length||!u.kept||!u.form||u.stage!=="appeal"||!u.closeHeld||/undefined/.test(u.next)?1:0); })();
