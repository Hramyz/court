/* A sale and a gift of land or a building (Land Act 1/2002 ss.16-20, 24, 25; Law 9/68; Civil Procedure Act Ch.15): the details and what stops them,
   the announcement, the hearing with its words, the decision, the report and the council, and a dispute that becomes an ordinary claim. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(); const bad=[]; const ok=(n,v,x)=>{ console.log((v?"ok   ":"BAD  ")+n+(v||x==null?"":" :: "+JSON.stringify(x))); if(!v) bad.push(n); };
async function open(lang,vp){ const p=await (await b.newContext({viewport:vp||{width:1366,height:850}})).newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message)); p.on('dialog',d=>d.accept());
  await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready); await p.evaluate(async l=>{ Store.settings.lang=l; Store.settings.sayReviewed={}; await saveSettings(); await loadRules(); await loadProc(); },lang); return p; }
const p=await open("en"), W=n=>p.waitForTimeout(n||150), txt=()=>p.evaluate(()=>document.querySelector('#view').innerText), box=()=>p.evaluate(()=>document.querySelector('#mbox').innerText);
const click=async t=>p.locator(await p.evaluate(()=>document.querySelector('#modal').classList.contains('on'))?'#mbox button:visible':'#view button:visible',{hasText:t}).first().click({timeout:4000});
const make=async ty=>{ await p.evaluate(()=>{ closeModal(); location.hash='#new'; }); await p.waitForSelector('[data-type='+ty+']'); await p.click('[data-type='+ty+']'); await p.waitForFunction(()=>/^#c-/.test(location.hash)); return p.evaluate(()=>location.hash.slice(3).split('/')[0]); };
let id=await make('sale'); const C=f=>p.evaluate(([id,f])=>(new Function('c','return ('+f+')(c)'))(caseById(id)),[id,f.toString()]);
const day=n=>p.evaluate(n=>isoD(addD(today0(),n)),n), due=k=>p.evaluate(([id,k])=>{ const d=deadlines(caseById(id)).find(x=>x.key===k); return d?isoD(D(d.due))+"|"+d.cite:""; },[id,k]);
const card=async()=>{ await p.evaluate(id=>{ closeModal(); UI.caseTab='over'; UI.jStage=null; location.hash='#c-'+id+'/over'; viewCase(id); },id); await W(250); return p.evaluate(()=>document.querySelector('.card.ns').innerText); };
const pick=(l,v)=>p.locator('#mbox .fld, #mbox label',{hasText:l}).locator('select').first().selectOption(v);
const warn=(ty,trf)=>p.evaluate(([ty,trf])=>trWarnings({type:ty,trf}).map(w=>w[0]+w[2]).join("\n"),[ty,trf]);
const people=()=>C(c=>{ c.parties=[Object.assign(newParty("a"),{name:"މޫސާ ނަމޫނާ"}),Object.assign(newParty("b"),{name:"ޝަހުމާ ނަމޫނާ"})]; return saveCase(c).then(()=>1); });
ok("civil cases with their own hearing",await C(c=>c.group==="civ"&&/-CIV-/.test(c.no)&&hkOpts(c).map(x=>x[0]).sort().join()==="civjudg,trsale"&&defaultHK(c)==="trsale"&&hkOpts({type:"gift",group:"civ"}).map(x=>x[0]).sort().join()==="civjudg,trgift"&&!hkOpts({type:"civil",group:"civ"}).some(x=>/^tr/.test(x[0])))); 
ok("the two sides named",await C(c=>roleName(c,"a")==="Seller"&&roleName(c,"b")==="Buyer"&&roleName({type:"gift"},"a")==="Giver"&&roleName({type:"gift"},"b")==="Receiver"&&!caseMenu(c).flatMap(m=>m[4]).some(x=>x[0]==="heirs")));
ok("draft checklists that do not block",await C(c=>["civ-sale","civ-gift"].every(k=>PROC.tracks[k].unrev&&PROC.tracks[k].checks.length===18)&&trackKey(c)==="civ-sale"&&canMoveTo(c,"closed").ok));
ok("form 20 for a sale, form 18 for a gift",await p.evaluate(()=>{ const f=n=>FORMS.find(x=>JSON.stringify(x).includes(n)&&typeof x[5]==="function"); const s=f("Sale and transfer of ownership"), g=f("Gift (hiba) and bequest"); return !!s&&!!g&&s[5]({type:"sale",group:"civ"})===2&&g[5]({type:"gift",group:"civ"})===2&&g[5]({type:"sale",group:"civ"})===0; }));
/* what the law stops */
const S0={plotKind:"private",owner:"y",home:"y",buyer:"mv",price:"600000"}, G0={plotKind:"state",owner:"y",rel:"near",home:"y",buyer:"mv",others:"agree"};
ok("a sound sale: only the tax to be paid",/^0Tax the seller must pay, 15%: MVR 90,000 /.test(await warn("sale",S0))&&!/\n/.test(await warn("sale",S0)),await warn("sale",S0));
for(const [n,x,re] of [["State land not bought",{plotKind:"state"},/^1A State plot can be sold only after/m],["no other home",{home:"n"},/^1The seller, and those/m],["a foreign buyer",{buyer:"no"},/^1The buyer must be Maldivian/m],["a building without its land",{apart:"y"},/^1A building cannot be sold apart/m],["not the owner",{owner:"n"},/^1Only the owner/m],["a dispute",{dispute:"y"},/^1There is a dispute/m],["a lease only warns",{lease:"y"},/^0A lease does not stop it/m]]){ const w=await warn("sale",Object.assign({},S0,x)); ok("sale: "+n,re.test(w),w); }
ok("a first flat is free of the tax; the flat rule on the land does not apply",(await warn("sale",Object.assign({},S0,{plotKind:"flat",taxFree:"y",apart:"y"})))==="");
ok("a sound gift: nothing stops it",(await warn("gift",G0))==="",await warn("gift",G0));
for(const [n,x,re] of [["not a relative",{rel:"other"},/^1It can be given only/m],["another child objects",{others:"object"},/^1Unless that person already has enough land/m],["to children, a spouse objects",{others:"object",toKids:"y"},/^0When it is given to children/m],["a child without land",{others:"minor",toKids:"y"},/^1A child, or a person without capacity/m],["to a grandchild, someone objects",{rel:"kin",others:"object",toKids:"y"},/^1When someone in s.17/m],["to be cared for, State plot",{care:"y"},/^1A State plot/m],["a company",{buyer:"co"},/^1The receiver must be a Maldivian/m]]){ const w=await warn("gift",Object.assign({},G0,x)); ok("gift: "+n,re.test(w),w); }
ok("being cared for is not barred on a private plot",(await warn("gift",Object.assign({},G0,{plotKind:"private",care:"y"})))==="");
/* a sale, from filing to the council */
await people(); let nx=await card(); ok("asks for the details first",/Enter the details of the sale/.test(nx),nx); await click("Details and conditions"); await W();
await p.locator('#mbox input').first().fill('ރީތިގެ 112'); await p.locator('#mbox select').nth(0).selectOption('private'); await W(); ok("warnings show while filling",/Main points not checked yet/.test(await box()));
await C(c=>{ closeModal(); c.trf={plot:"ރީތިގެ 112",plotKind:"private",owner:"y",home:"n",buyer:"mv",price:"600000"}; return saveCase(c).then(()=>1); });
nx=await card(); ok("then the buyer is told",/Tell the buyer/.test(nx)&&/14 days/.test(nx),nx); await click("Both sides filed together"); await W(250);
nx=await card(); ok("then the announcement, named as the Civil Court's rule",/public announcement/.test(nx)&&/Civil Court's rule/.test(nx),nx); await click("Announced today"); await W(400);
ok("7 working days, counted",(await due("trAnn"))===await p.evaluate(()=>isoD(addWD(today0(),7)))+"|2022/R-105 · 107",await due("trAnn"));
nx=await card(); ok("the four checks; what stops it is on the card",/Sale: 1\/4/.test(nx)&&/need another place to live/.test(nx)&&/ordinary claim/.test(nx),nx);
await C(c=>{ c.trf.home="y"; return saveCase(c).then(()=>1); }); await C(c=>{ startNow(c,"trsale"); return 1; }); await W(500);
const hear=()=>p.evaluate(()=>{ const m=document.querySelector('#mbox'), L=[...m.querySelectorAll('.steps > li')]; return {steps:L.length,say:L.filter(l=>l.querySelector('.say')).length,q:[...m.querySelectorAll('.hquick button')].map(x=>x.innerText.trim()),raw:/\{\w+\}/.test(m.innerText)}; });
let H=await hear(); ok("6 steps, each with its words",H.steps===6&&H.say===6&&!H.raw,H); ok("its own record buttons",H.q.some(x=>/A dispute came up/.test(x))&&H.q.some(x=>/^Decided/.test(x))&&!H.q.some(x=>/proceed in absence/.test(x)),H.q);
await click("Decided"); await W(); await click("Held"); await W(500); ok("saving opens the decision, with the tax warning",/Record the decision/.test(await box())&&/90,000/.test(await box()),await box());
await click("Record"); await W(200); ok("no decision without choosing one",await C(c=>!c.dates.judgedAt)); await p.locator('#mbox select').selectOption('given'); await p.locator('#mbox .btn.dk').click(); await W(600);
ok("moved on after the decision",await C(c=>c.stage==="appeal"&&c.dates.trResult==="given"),await C(c=>c.stage)); await p.evaluate(()=>closeModal());
nx=await card(); ok("the report, then the council",/Report given to both sides/.test(nx)&&/Council told/.test(nx)&&/9\/68/.test(nx),nx);
await click("Write the paper to the council"); await W(400); const pv=await p.evaluate(()=>document.querySelector('.ordprev').innerText); ok("the council's paper, filled",/ރީތިގެ 112/.test(pv)&&/މޫސާ ނަމޫނާ/.test(pv)&&/ޝަހުމާ ނަމޫނާ/.test(pv)&&!/\{\{|undefined/.test(pv),pv);
ok("that paper is offered only here",await p.evaluate(()=>orderKeys({type:"sale"}).includes("registry")&&orderKeys({type:"gift"}).includes("registry")&&!orderKeys({type:"civil"}).includes("registry")&&!orderKeys({type:"domviol"}).includes("registry")&&!orderKeys({type:"sale"}).some(k=>/^(dv|cp)/.test(k)))); await p.evaluate(()=>closeModal());
await card(); await click("Report given to both sides"); await W(250); await card(); await click("Council told"); await W(250); nx=await card(); ok("then the ordinary steps after a judgment",!/Council told|Report given to both/.test(nx),nx);
ok("30 days to appeal",await C(c=>appealDays(c)===30));
/* a gift that turns into a dispute */
id=await make('gift'); await people(); nx=await card(); ok("a gift asks for its details",/Enter the details of the gift/.test(nx),nx);
await C(c=>{ c.trf={plot:"ނަމޫނާގެ",plotKind:"state",owner:"y",rel:"near",home:"y",buyer:"mv",others:"object",toKids:"n"}; const t=isoD(today0()); Object.assign(c.dates,{servedOn:t,ackAt:t,annAt:t}); return saveCase(c).then(()=>1); });
await C(c=>{ startNow(c,"trgift"); return 1; }); await W(500); H=await hear(); ok("gift: 6 steps, each with its words",H.steps===6&&H.say===6&&!H.raw,H); await p.evaluate(()=>closeModal());
nx=await card(); ok("gift: the objection is on the card",/Gift: 1\/4/.test(nx)&&/the objection stops the gift/.test(nx),nx);
await C(c=>{ c.hearings.push({id:"z9",at:isoD(addD(today0(),9))+"T10:00",kind:"trgift",status:"sched",checks:{}}); return saveCase(c).then(()=>1); });
await click("Disputed"); await W(); await click("Change it"); await W(400);
ok("it goes on as an ordinary claim",await C(c=>c.type==="civil"&&c.hearings.find(x=>x.id==="z9").kind==="civfirst"&&/175/.test(c.timeline[c.timeline.length-1].text+c.timeline.map(x=>x.text).join())&&trackKey(c)!=="civ-gift")); nx=await card(); ok("and its card still opens",!/undefined/.test(nx),nx);
/* the lists */
for(const [k,n] of [["civ-sale",8],["civ-gift",5]]) ok(k+": every precedent opens in the library, and none is set aside",await p.evaluate(async([k,n])=>{ const L=(await loadProcPrec()).tracks[k].civ, M=await loadCaselaw("civ"); return L.length===n&&L.every(([i,h])=>{ const c=M.find(z=>z.id===i); return c&&c.hn[h]&&!/set aside/i.test(c.later||""); }); },[k,n]));
ok("2019/HC-A/580 is shown as set aside",await p.evaluate(async()=>{ const c=(await loadCaselaw("civ")).find(z=>z.no==="2019/HC-A/580"); return !!c&&/Set aside/.test(c.later)&&laterKind(c)==="bad"; }));
await p.evaluate(()=>{ location.hash="#procs"; viewProcs(); }); await W(800); ok("on the Procedures page",/Sale of land or a building/.test(await txt())&&/Gift of land or a building/.test(await txt()));
ok("no page errors",!p.errs.length,p.errs);
/* Dhivehi, on a phone: the two sample cases */
const q=await open("dv",{width:390,height:844}); const r=await q.evaluate(async()=>{ await loadSamples(); const out=[]; for(const ty of ["sale","gift"]) for(const s of ["over","ready","tasks","orders","parties"]){ const c=Store.cases.find(c=>c.type===ty); UI.caseTab=s; location.hash="#c-"+c.id; viewCase(c.id); await new Promise(r=>setTimeout(r,250)); const v=document.querySelector('#view'); out.push([ty+" "+s,document.documentElement.scrollWidth<=391,!/Seller|Giver|Sale:|undefined|NaN/.test(v.innerText)]); } return out; });
r.forEach(l=>ok("phone, Dhivehi: "+l[0],l[1]&&l[2],l)); ok("the details window fits the phone",await q.evaluate(async()=>{ trDetails(Store.cases.find(c=>c.type==="gift")); await new Promise(r=>setTimeout(r,200)); const m=document.querySelector('#mbox'); return m.scrollWidth<=m.clientWidth+1&&!/[A-Za-z]{4}/.test(m.innerText.replace(/\d+\/HC-A\/\d+/g,"")); })); ok("no errors on the phone",!q.errs.length,q.errs);
await b.close(); console.log(bad.length?"FAILED "+bad.join("; "):"all ok"); process.exit(bad.length?1:0); })().catch(e=>{ console.log("FAIL",e.stack); process.exit(1); });
