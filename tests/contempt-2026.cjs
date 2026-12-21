/* Contempt of court under Chapter 8 of the Courts Act as Law 27/2026 replaced it (in force 21 Dec 2026): the order page's
   fields, limits and checks follow ss.82-86 (no s.76, no house detention), the procedure checklist cites them, and the
   page's labels come out in Dhivehi. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); });
const r=await p.evaluate(async()=>{
  const c=Store.cases.find(x=>x.type==="contempt"); await saveCase(c);
  await jFillJudgment(c); await new Promise(r=>setTimeout(r,1500));
  const E=EMB.crim, f=E.api.form(); const out={};
  const root=E.host.shadowRoot||E.host; const txt=()=>root.textContent;
  out.noOld=!/MVR 10,000|10،000 ރުފިޔާ|ja 76|s\.76\(|76 ވަނަ މާއްދާގެ|ގޭބަންދު/.test(txt());
  out.fields=["ކަން ހިނގި ތަން","ޖަލުގެ މުއްދަތު","ޖޫރިމަނާގެ އަދަދު","86 ވަނަ މާއްދާގެ (ށ) ގައިވާ އަމަލު"].every(x=>txt().includes(x));
  out.dvLabels=/85 ވަނަ މާއްދާގެ \(ހ\)/.test(txt())&&/ކޯޓުތަކުގެ ގާނޫނު/.test(txt())&&!/ޝަރުޢީ ނިޒާމުގެ/.test(txt());
  const miss=[...(window.__dvMissing||[])].filter(s=>/contempt|jail|hearing|Fine|warned|s\.8[2-6]|apologise/i.test(s)&&!/^S-\d|^Para /.test(s)); out.missing=miss.length?miss.slice(0,6):true;
  return out; });
await b.close();
/* limits checked straight from the built page code */
const fs=require('fs'), src=fs.readFileSync(__dirname+'/../app/embed/crim.js','utf8');
const m=src.match(/const CTP=p=>\{[\s\S]*?return \{bad\}; \};/); const CTP=eval('('+m[0].replace(/^const CTP=/,'').replace(/;\s*$/,'')+')');
const bad=o=>CTP(o).bad.length;
r.limits= bad({where:"hearing",penalty:"fine",amount:"25,000"})===0 && bad({where:"hearing",penalty:"fine",amount:"30,000"})===1
  && bad({where:"outside",penalty:"fine",amount:"100,000"})===0 && bad({where:"outside",penalty:"fine",amount:"100,001"})===1
  && bad({where:"hearing",penalty:"prison",period:"14 days",jailAct:"3",jailHearing:"yes"})===0 && bad({where:"hearing",penalty:"prison",period:"3 days",jailAct:"3",jailHearing:"yes"})===1
  && bad({where:"outside",penalty:"both",amount:"5000",period:"3 months",jailAct:"7",jailHearing:"yes"})===0 && bad({where:"outside",penalty:"prison",period:"4 months",jailAct:"7",jailHearing:"yes"})===1
  && bad({where:"hearing",penalty:"prison",period:"10 days"})===1 && bad({penalty:"warn"})===1 && bad({where:"hearing",penalty:"remove"})===0;
const P=JSON.parse(fs.readFileSync(__dirname+'/../app/proc.json','utf8')), R=JSON.parse(fs.readFileSync(__dirname+'/../app/rules.json','utf8'));
const ct=P.tracks["ord-contempt"].checks;
r.checklist=ct.length===7&&ct.some(c=>c.refs.some(x=>x[0]==="ja"&&x[1]==="85"))&&!JSON.stringify(ct).includes('"76"')&&ct[6].refs[0][1]==="88";
r.rules=!/s\.76\)|MVR 10,000|House detention/.test(JSON.stringify(R.PROC.contempt))&&R.PROC.contempt.checks.length===6;
const ok=Object.values(r).every(v=>v===true)&&!errs.length;
console.log(JSON.stringify(r),errs.join(' | '));console.log(ok?'PASS':'FAIL');process.exit(ok?0:1);})();
