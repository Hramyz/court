/* Child protection cases (Act 19/2019): the type, its own stages, the 5- and 7-day limits, the three orders,
   the hearing with its script, the draft checklist, and no family name on lists put up for everyone. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const bad=[]; const ok=(n,v)=>{ console.log((v?"ok   ":"BAD  ")+n); if(!v) bad.push(n); };
async function open(lang,vp){ const p=await (await b.newContext({viewport:vp||{width:1366,height:850}})).newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message)); p.on('dialog',d=>d.accept());
  await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready); await p.evaluate(async l=>{ Store.settings.lang=l; Store.settings.sayReviewed={}; await saveSettings(); await loadRules(); await loadProc(); /* approval taken back: the lists inform only (approval.cjs has the approved ones) */ Store.settings.reviewedTracks=Object.fromEntries(Object.keys(PROC.tracks).map(k=>[k,""])); await saveSettings(); },lang); return p; }
const p=await open("en"), W=n=>p.waitForTimeout(n||120), txt=()=>p.evaluate(()=>document.querySelector('#view').innerText), click=async t=>p.locator(await p.evaluate(()=>document.querySelector('#modal').classList.contains('on'))?'#mbox button:visible':'#view button:visible',{hasText:t}).first().click({timeout:4000});
await p.evaluate(()=>location.hash='#new'); await p.waitForSelector('[data-type=childprot]'); await p.click('[data-type=childprot]'); await p.waitForFunction(()=>/^#c-/.test(location.hash));
const id=await p.evaluate(()=>location.hash.slice(3).split('/')[0]), C=f=>p.evaluate(([id,f])=>(new Function('c','return ('+f+')(c)'))(caseById(id)),[id,f.toString()]);
ok("a family case with no reconciliation stage",await C(c=>c.group==="fam"&&/-FAM-/.test(c.no)&&stagesOf(c).map(s=>s[0]).join()==="filed,served,hear,judg,appeal,closed"));
ok("only its own hearing kind, and other family cases do not get it",await C(c=>hkOpts(c).map(x=>x[0]).join()==="famprot"&&defaultHK(c)==="famprot"&&!hkOpts({type:"custody",group:"fam"}).some(x=>x[0]==="famprot")));
ok("parties are named for what they are",await C(c=>roleName(c,"b")==="Parents or guardians"&&roleName(c,"a")==="Applicant"));
ok("no heirs section",await C(c=>!caseMenu(c).flatMap(m=>m[4]).some(x=>x[0]==="heirs")));
ok("a draft checklist that does not block",await C(c=>checksFor(c,"hear").length===9&&PROC.tracks["fam-childprot"].unrev&&canMoveTo(c,"closed").ok));
/* the next step leads through it */
await p.evaluate(id=>{ location.hash='#c-'+id+'/over'; },id); await W(300);
ok("asks which order",/Record which order is asked for/.test(await txt())); await click("Enter the details"); await W();
const day=n=>p.evaluate(n=>isoD(addD(today0(),n)),n);
await p.selectOption('#mbox select','protect'); await p.locator('#mbox input[type=date]').nth(0).fill(await day(0)); await p.locator('#mbox input[type=date]').nth(1).fill(await day(-3)); await p.locator('#mbox textarea').fill("އައިޝަތު ނަމޫނާ، 2019-05-12"); await click("Save"); await W(300);
const due=k=>p.evaluate(([id,k])=>{ const d=deadlines(caseById(id)).find(x=>x.key===k); return d?isoD(D(d.due))+"|"+d.cite:""; },[id,k]);
ok("the court has 7 days from filing",await due("cpDecide")===await day(7)+"|ކުޑަކުދިންގެ ހައްގު 89(ނ)");
ok("not told yet: the parents come first, and cannot be skipped for a protection order",/Tell the parents/.test(await txt())&&!/Hear it without telling them/.test(await txt()));
await click("Told today"); await W(300); await click("Welfare report asked for today"); await W(300);
ok("dates kept",await C(c=>!!c.dates.servedOn&&!!c.dates.reportAskedAt&&!deadlines(c).some(d=>d.key==="cpReport")));
/* State care, not yet filed: 5 days */
ok("the State has 5 days to apply",await p.evaluate(()=>{ const d=isoD(today0()), c={type:"childprot",group:"fam",status:"open",dates:{takenAt:d},parties:[],hearings:[]}; const x=deadlines(c); return x.length===1&&x[0].key==="cpFile"&&isoD(D(x[0].due))===isoD(addD(today0(),5)); }));
ok("no court limit invented for an assessment order",await p.evaluate(()=>!deadlines({type:"childprot",group:"fam",dates:{askedKind:"assess",filedOn:isoD(today0())},parties:[],hearings:[]}).some(d=>d.key==="cpDecide")));
/* the hearing */
await p.evaluate(async id=>{ const c=caseById(id); c.parties=[Object.assign(newParty("a"),{name:"ސަރވިސް"}),Object.assign(newParty("b"),{name:"މަންމަ ނަމޫނާ"})]; await saveSync(c); startNow(c,"famprot"); },id); await W(500);
const H=await p.evaluate(()=>{ const m=document.querySelector('#mbox'); return {steps:m.querySelectorAll('.steps > li').length,say:[...m.querySelectorAll('.steps > li')].filter(l=>l.querySelector('.say')).length,q:[...m.querySelectorAll('.hquick button')].map(x=>x.innerText.trim()),name:/އައިޝަތު ނަމޫނާ/.test(m.innerText),raw:/\{\w+\}/.test(m.innerText)}; });
ok("8 steps, each with its words, the child's name filled",H.steps===8&&H.say===8&&H.name&&!H.raw); if(bad.length) console.log(JSON.stringify(H));
ok("no reconciliation buttons",!H.q.some(x=>/onciliation/.test(x))&&H.q.some(x=>/Decided/.test(x)));
await click("Welfare report received"); await W(); await click("Decided"); await W(); await click("Held"); await W(500);
ok("saving opens the decision",/Record the decision/.test(await p.evaluate(()=>document.querySelector('#mbox').innerText)));
/* an assessment order cannot go over 5 days */
await p.selectOption('#mbox select','assess'); await W(); await p.locator('#mbox input[type=number]').fill('6'); await click("Record, then write"); await W(200);
ok("6 days refused",await C(c=>!c.dates.judgedAt)); await p.locator('#mbox input[type=number]').fill('4'); await click("Record, then write"); await W(600);
ok("moves to the appeal period and opens the order form",await C(c=>c.stage==="appeal"&&c.dates.orderKind==="assess"&&c.dates.assessDays==="4")&&await p.evaluate(()=>/ވަގުތީ އެސެސްމަންޓު އަމުރު/.test(document.querySelector('.ordprev').innerText)&&/އައިޝަތު ނަމޫނާ/.test(document.querySelector('.ordprev').innerText)&&/ފެށިގެން 4 ދުވަހެވެ/.test(document.querySelector('.ordprev').innerText)&&!/\{\{|undefined/.test(document.querySelector('.ordprev').innerText)));
ok("only child protection forms on offer",await p.evaluate(()=>[...document.querySelector('#mbox select').options].map(o=>o.value).join()==="summons,annul,cpassess,cpprotect,cpsuper"));
await p.evaluate(()=>closeModal()); await W(200);
ok("the order ends after 4 days; copy is due; appeal is shown",await due("cpEnd")===await day(4)+"|ކުޑަކުދިންގެ ހައްގު 83"&&(await due("cpCopy")).startsWith(await day(0))&&!!(await due("appealReview")));
await p.evaluate(id=>{ UI.caseTab='over'; UI.jStage=null; location.hash='#c-'+id+'/over'; viewCase(id); },id); await W(300); const nx=await p.evaluate(()=>document.querySelector('.card.ns').innerText); ok('the copy to the parents comes first, not overdue on the day',/Give the parents a copy/.test(nx)&&!/Overdue/.test(nx)&&/The order ends/.test(nx)); if(bad.length) console.log(nx); await click("Extend it"); await W(); await p.locator('#mbox input[type=number]').fill('5'); await p.locator('#mbox button',{hasText:"Record"}).click(); await W(300);
ok("extended by 5 more",await due("cpEnd")===await day(9)+"|ކުޑަކުދިންގެ ހައްގު 84");
ok("no costs asked for",await C(c=>!judgmentChecks(c,"").some(x=>x.fix==="costs"))&&await p.evaluate(()=>judgmentChecks({type:"custody",group:"fam",dates:{},charges:[]},"").some(x=>x.fix==="costs")));
/* a supervision order: the monitoring report */
await C(c=>{ Object.assign(c.dates,{orderKind:"super",assessDays:"",extDays:"",nextReportAt:isoD(addD(today0(),14))}); return saveCase(c).then(()=>1); });
ok("monitoring report due",(await due("cpWatch_"+await day(14)))===await day(14)+"|ކުޑަކުދިންގެ ހައްގު 93(ށ)");
/* lists for everyone */
ok("no family name on the public list, and other cases keep theirs",await C(c=>!publicNames(c).includes("މަންމަ")&&publicNames(Object.assign({},c,{type:"custody"})).includes("މަންމަ")));
for(const s of ["ready","life","orders","tasks","parties"]){ await p.evaluate(([id,s])=>{ UI.caseTab=s; viewCase(id); },[id,s]); await W(150); ok("section "+s,!/undefined|NaN|Something went wrong/.test(await txt())); }
await p.evaluate(()=>location.hash='#procs').catch(()=>{}); await p.evaluate(()=>viewProcs()); await W(300); ok("on the Procedures page, not yet reviewed",/Child protection order/.test(await txt())&&!/No step list yet for:.*Child protection/.test(await txt()));
ok("no page errors",!p.errs.length); if(p.errs.length) console.log(p.errs);
/* Dhivehi, on a phone: the sample case */
const q=await open("dv",{width:390,height:844}); const r=await q.evaluate(async()=>{ await loadSamples(); const c=Store.cases.find(c=>c.type==="childprot"); const out={at:c&&c.stage,lines:[]}; for(const s of ["over","ready","tasks","orders","parties"]){ UI.caseTab=s; location.hash="#c-"+c.id; viewCase(c.id); await new Promise(r=>setTimeout(r,250)); const v=document.querySelector('#view'); out.lines.push([s,document.documentElement.scrollWidth<=391,!/Tell the parents|Order asked|Welfare report|undefined/.test(v.innerText)]); } return out; });
ok("the sample opens at its stage",r.at==="served"); r.lines.forEach(l=>ok("phone, Dhivehi: "+l[0],l[1]&&l[2])); ok("no errors on the phone",!q.errs.length);
await b.close(); console.log(bad.length?"FAILED "+bad.join("; "):"all ok"); process.exit(bad.length?1:0); })().catch(e=>{ console.log("FAIL",e.stack); process.exit(1); });
