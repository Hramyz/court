/* Domestic violence protection orders (Act 3/2012): the urgent order without calling the other side, the 3-month and 1-year caps,
   the ordinary order after both sides, requests after the order, the forms, the script, the draft checklist, and no names on public lists. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const bad=[]; const ok=(n,v,x)=>{ console.log((v?"ok   ":"BAD  ")+n+(v||x==null?"":" :: "+JSON.stringify(x))); if(!v) bad.push(n); };
async function open(lang,vp){ const p=await (await b.newContext({viewport:vp||{width:1366,height:850}})).newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message)); p.on('dialog',d=>d.accept());
  await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready); await p.evaluate(async l=>{ Store.settings.lang=l; Store.settings.sayReviewed={}; await saveSettings(); await loadRules(); await loadProc(); /* approval taken back: the lists inform only (approval.cjs has the approved ones) */ Store.settings.reviewedTracks=Object.fromEntries(Object.keys(PROC.tracks).map(k=>[k,""])); await saveSettings(); },lang); return p; }
const p=await open("en"), W=n=>p.waitForTimeout(n||150), txt=()=>p.evaluate(()=>document.querySelector('#view').innerText), box=()=>p.evaluate(()=>document.querySelector('#mbox').innerText);
const click=async t=>p.locator(await p.evaluate(()=>document.querySelector('#modal').classList.contains('on'))?'#mbox button:visible':'#view button:visible',{hasText:t}).first().click({timeout:4000});
const make=async(ty="domviol")=>{ await p.evaluate(()=>{ closeModal(); location.hash='#new'; }); await p.waitForSelector('[data-type='+ty+']'); await p.click('[data-type='+ty+']'); await p.waitForFunction(()=>/^#c-/.test(location.hash)); return p.evaluate(()=>location.hash.slice(3).split('/')[0]); };
let id=await make(); const C=f=>p.evaluate(([id,f])=>(new Function('c','return ('+f+')(c)'))(caseById(id)),[id,f.toString()]);
const day=n=>p.evaluate(n=>isoD(addD(today0(),n)),n), mon=n=>p.evaluate(n=>isoD(monthsOn(today0(),n)),n);
const due=k=>p.evaluate(([id,k])=>{ const d=deadlines(caseById(id)).find(x=>x.key===k); return d?isoD(D(d.due))+"|"+d.cite:""; },[id,k]);
const card=async()=>{ await p.evaluate(id=>{ closeModal(); UI.caseTab='over'; UI.jStage=null; location.hash='#c-'+id+'/over'; viewCase(id); },id); await W(250); return p.evaluate(()=>document.querySelector('.card.ns').innerText); };
ok("a family case with no reconciliation stage",await C(c=>c.group==="fam"&&/-FAM-/.test(c.no)&&stagesOf(c).map(s=>s[0]).join()==="filed,served,hear,judg,appeal,closed"));
ok("only its own hearing kind",await C(c=>hkOpts(c).map(x=>x[0]).join()==="famdv"&&defaultHK(c)==="famdv"&&!hkOpts({type:"custody",group:"fam"}).some(x=>x[0]==="famdv")&&!hkOpts({type:"childprot",group:"fam"}).some(x=>x[0]==="famdv")));
ok("parties named, no heirs",await C(c=>roleName(c,"b")==="Person the order binds"&&!caseMenu(c).flatMap(m=>m[4]).some(x=>x[0]==="heirs")));
ok("a draft checklist that does not block",await C(c=>PROC.tracks["fam-domviol"].checks.length===17&&PROC.tracks["fam-domviol"].unrev&&canMoveTo(c,"closed").ok));
/* dates */
ok("three months and a year count to the same day, or the month's last",await p.evaluate(()=>isoD(monthsOn("2026-11-30",3))==="2027-02-28"&&isoD(monthsOn("2026-12-25",3))==="2027-03-25"&&isoD(monthsOn("2028-02-29",12))==="2029-02-28"));
/* the application, through a third party */
let nx=await card(); ok("a case of its own: the urgent order",await C(c=>c.dates.askedKind==="urgent")); await click("Enter the details"); await W();
await p.locator('#mbox select').nth(0).selectOption('third'); await W(); ok("five points for a third party",await p.locator('#mbox input[type=checkbox]').count()===5);
await p.locator('#mbox textarea').fill('އައިޝަތު ނަމޫނާ، 2019-05-12'); await click("Save"); await W(250);
ok("not confirmed yet: it says so",/Confirm the five points/.test(await txt())&&await C(c=>!+c.dates.thirdOk)); await click("Go through the five points"); await W(); for(let i=0;i<5;i++) await p.locator('#mbox input[type=checkbox]').nth(i).check(); await click("Save"); await W(250);
nx=await card(); ok("urgent: hear the applicant alone, do not call the other side",/Hear the applicant now, alone/.test(nx)&&/Do not tell or summon the other side/.test(nx),nx);
ok("no task to serve the other side; decide without delay",await p.evaluate(id=>!tasksOf(caseById(id)).some(d=>d.key==="t_serve"),id)&&(await due("dvNow"))===await day(0)+"|ގެވެށި އަނިޔާ 37");
/* the hearing */
await p.evaluate(async id=>{ const c=caseById(id); c.parties=[Object.assign(newParty("a"),{name:"ނަޝްވާ ނަމޫނާ"}),Object.assign(newParty("b"),{name:"އާދިލް ނަމޫނާ"})]; await saveSync(c); startNow(c,"famdv"); },id); await W(500);
const H=await p.evaluate(()=>{ const m=document.querySelector('#mbox'), L=[...m.querySelectorAll('.steps > li')]; return {steps:L.length,say:L.filter(l=>l.querySelector('.say')).length,q:[...m.querySelectorAll('.hquick button')].map(x=>x.innerText.trim()),raw:/\{\w+\}/.test(m.innerText)}; });
ok("8 steps, each with its words",H.steps===8&&H.say===8&&!H.raw,H); ok("its own record buttons",!H.q.some(x=>/onciliation/.test(x))&&H.q.some(x=>/Both sides must be heard/.test(x))&&H.q.some(x=>/Decided/.test(x)),H.q);
await click("Decided"); await W(); await click("Held"); await W(500); ok("saving opens the decision",/Record the decision/.test(await box()));
ok("3 months filled in, and the warning on custody",await p.locator('#mbox input[type=date]').nth(1).inputValue()===await mon(3)&&/Do not set custody or visiting times/.test(await box()));
await p.locator('#mbox input[type=date]').nth(1).fill(await day(120)); await click("Record, then write"); await W(200); ok("over 3 months refused",await C(c=>!c.dates.judgedAt));
await p.locator('#mbox input[type=date]').nth(1).fill(await mon(3)); await click("Record, then write"); await W(600);
const pv=await p.evaluate(()=>document.querySelector('.ordprev').innerText); ok("the urgent order's form, filled",await C(c=>c.stage==="appeal"&&c.dates.orderKind==="urgent")&&/އަވަސް އަމުރު/.test(pv)&&/ނަޝްވާ ނަމޫނާ/.test(pv)&&/އައިޝަތު ނަމޫނާ/.test(pv)&&!/\{\{|undefined/.test(pv),pv);
ok("only this kind's forms on offer",await p.evaluate(()=>[...document.querySelector('#mbox select').options].map(o=>o.value).join()==="summons,annul,dvurgent,dvchange")&&await p.evaluate(()=>!orderKeys({type:"civil"}).some(k=>/^(dv|cp)/.test(k))));
nx=await card(); ok("copy to the police and the Authority, today",/Send a copy to the police/.test(nx)&&!/Overdue/.test(nx)&&/becomes permanent/.test(nx),nx);
ok("the 3 months, and 7 days to appeal",await due("dvEnd")===await mon(3)+"|ގެވެށި އަނިޔާ 38(ށ)"&&/283\(ބ\)/.test(await due("appeal"))&&await C(c=>appealDays(c)===7),[await due("dvEnd"),await due("appeal")]);
await click("Copy sent to the police"); await W(250); await click("Handed and explained"); await W(250); ok("both recorded",await C(c=>!!c.dates.copyAt&&!!c.dates.toldAt&&!deadlines(c).some(d=>/^dv(Copy|Tell)$/.test(d.key))));
/* the other side objects */
await card(); await click("A request came in"); await W(); await click("Record"); await W(250); nx=await card(); ok("both sides now heard, before the 3 months end",/Hear both sides and decide the request/.test(nx)&&/Decide before the 3 months end/.test(nx)&&(await due("dvReq")).startsWith(await mon(3)),nx);
await click("Record the decision"); await W(); ok("an urgent order is not extended",await p.evaluate(()=>![...document.querySelector('#mbox select').options].some(o=>o.value==="extended")));
await p.locator('#mbox select').selectOption('ended'); await W(); ok("who must prove it is said",/must still show it is needed/.test(await box())); await click("Record"); await W(500);
ok("ended: the cancelling form opens, and the copy is due again",await p.evaluate(()=>/ބާތިލުކުރުމުގެ އަމުރު/.test(document.querySelector('.ordprev').innerText)&&!/undefined/.test(document.querySelector('.ordprev').innerText))&&await C(c=>c.dates.reviewKind==="ended"&&deadlines(c).some(d=>d.key==="dvCopy")&&!deadlines(c).some(d=>d.key==="dvEnd")));
nx=await card(); ok("said to be ended",/The order has been ended/.test(nx),nx);
/* past three months with nothing filed: permanent */
ok("becomes permanent when nobody comes",await p.evaluate(()=>{ const on=isoD(addD(today0(),-120)), c={id:"x",type:"domviol",group:"fam",status:"open",stage:"appeal",no:"x",dates:{askedKind:"urgent",orderKind:"urgent",judgedAt:on,untilAt:isoD(monthsOn(on,3)),copyAt:on,toldAt:on},parties:[],hearings:[],orders:[{tpl:"dvurgent"}],timeline:[],charges:[],checks:{}}; const n=nextStep(c); return /become permanent/.test(n.title)&&n.acts.some(b=>/Close/.test(b.innerText)); }));
/* the ordinary order */
id=await make('dvperm'); await C(c=>{ Object.assign(c.dates,{filedOn:isoD(today0())}); c.parties=[Object.assign(newParty("a"),{name:"ނަޝްވާ ނަމޫނާ"}),Object.assign(newParty("b"),{name:"އާދިލް ނަމޫނާ"})]; return saveCase(c).then(()=>1); });
nx=await card(); ok("ordinary: the other side is told first",/Tell the other side/.test(nx)&&await p.evaluate(id=>tasksOf(caseById(id)).some(d=>d.key==="t_serve"),id),nx); await click("Told today"); await W(250); nx=await card(); ok("then both are heard",/Hear both sides/.test(nx)&&/s\.24/.test(nx),nx);
await click("Record the decision"); await W(); ok("one year at most",await p.locator('#mbox input[type=date]').nth(1).inputValue()===await mon(12)); await p.locator('#mbox input[type=date]').nth(1).fill(await day(400)); await click("Record, then write"); await W(200); ok("more than a year refused",await C(c=>!c.dates.judgedAt));
await p.locator('#mbox input[type=date]').nth(1).fill(await day(60)); await click("Record, then write"); await W(600); ok("the ordinary order's form",await p.evaluate(()=>/ދެފަރާތުގެ ވާހަކަ އަޑުއަހައި/.test(document.querySelector('.ordprev').innerText)&&!/\{\{|undefined/.test(document.querySelector('.ordprev').innerText)));
await p.evaluate(()=>closeModal()); ok("extension 7 days before the end; 30 days to appeal",await due("dvExt")===await day(53)+"|ގެވެށި އަނިޔާ 32(ށ)"&&await due("dvEnd")===await day(60)+"|ގެވެށި އަނިޔާ 32(ހ)"&&!!(await due("appealReview"))&&await C(c=>appealDays(c)===30),[await due("dvExt"),await due("dvEnd")]);
await C(c=>{ Object.assign(c.dates,{copyAt:c.dates.judgedAt,toldAt:c.dates.judgedAt}); dvAsk(c,"extend"); return 1; }); await W(); await click("Record"); await W(250); await card(); await click("Record the decision"); await W(); await p.locator('#mbox select').selectOption('extended'); await W(); await p.locator('#mbox input[type=date]').nth(1).fill(await day(200)); await click("Record"); await W(500);
ok("extended, with its form",await due("dvEnd")===await day(200)+"|ގެވެށި އަނިޔާ 32(ހ)"&&await p.evaluate(()=>/ބަދަލުގެނައުމުގެ އަމުރު/.test(document.querySelector('.ordprev').innerText)&&!/undefined/.test(document.querySelector('.ordprev').innerText))); await p.evaluate(()=>closeModal());
/* the urgent path left at the hearing */
ok("no costs asked for; not a public name",await C(c=>!judgmentChecks(c,"").some(x=>x.fix==="costs")&&!publicNames(c).includes("ނަޝްވާ")));
for(const s of ["ready","life","orders","tasks","parties"]){ await p.evaluate(([id,s])=>{ UI.caseTab=s; viewCase(id); },[id,s]); await W(150); const T=await txt(); ok("section "+s,!/undefined|NaN|Something went wrong/.test(T)&&(s!=="ready"||/separate criminal case/.test(T))); }
await p.evaluate(()=>{ location.hash="#procs"; viewProcs(); }); await W(800); ok("on the Procedures page",/Domestic violence: urgent order[^]*Domestic violence: permanent order/.test(await txt()));
ok("every precedent named for this list opens in the library",await p.evaluate(async()=>{ const L=(await loadProcPrec()).tracks["fam-domviol"].civ.concat((await loadProcPrec()).tracks["fam-dvperm"].civ), M=await loadCaselaw("civ"); return L.length===7&&L.every(([i,n])=>{ const c=M.find(z=>z.id===i); return c&&c.hn[n]; }); }));
ok("the script is offered in divorce and custody hearings",await p.evaluate(()=>["divh","divw","custody","maint"].every(ty=>scrBoxes({type:ty,group:"fam",dates:{},parties:[],charges:[],fields:{},proc:{}},{}).some(b=>/violence at home/.test(b.textContent)))));
ok("no page errors",!p.errs.length,p.errs);
/* Dhivehi, on a phone: the sample case */
const q=await open("dv",{width:390,height:844}); const r=await q.evaluate(async()=>{ await loadSamples(); const c=Store.cases.find(c=>c.type==="domviol"); const out={at:c&&c.stage,lines:[]}; for(const s of ["over","ready","tasks","orders","parties"]){ UI.caseTab=s; location.hash="#c-"+c.id; viewCase(c.id); await new Promise(r=>setTimeout(r,250)); const v=document.querySelector('#view'); out.lines.push([s,document.documentElement.scrollWidth<=391,!/other side|Order asked|Hear both|undefined/.test(v.innerText)]); } return out; });
ok("the sample opens at its stage",r.at==="appeal",r); r.lines.forEach(l=>ok("phone, Dhivehi: "+l[0],l[1]&&l[2],l)); ok("no errors on the phone",!q.errs.length,q.errs);
await b.close(); console.log(bad.length?"FAILED "+bad.join("; "):"all ok"); process.exit(bad.length?1:0); })().catch(e=>{ console.log("FAIL",e.stack); process.exit(1); });
