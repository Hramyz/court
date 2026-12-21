/* Law 27/2026 (Courts Act, 5th amendment), in force 21 Dec 2026: cases filed from that day are checked against the new
   Schedule 5 (drug trafficking only where the penalty is death, theft from MVR 1 million, value from MVR 10 million);
   cases filed before it against the 2010 schedule, with a note of what the new one changes. The Act is in the library. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:850}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const r=await p.evaluate(async()=>{
  const c=Store.cases.find(x=>x.type==="trial"), ns=rules=>jurisdictionFlags(c,rules).map(x=>x.n).filter(n=>!/18\/2019/.test(n)).sort().join(",");
  c.parties.filter(x=>x.role==="b").forEach(x=>x.dob=""); c.charges=[]; c.laws=""; c.title="";
  const out={};
  c.offence="މަސްތުވާތަކެތި ބޭނުންކުރުމުގެ ކުށް 17/2011"; c.value=""; out.drugOld=ns("2010"); out.drug26=ns("2026");
  c.offence="މަސްތުވާތަކެތި ޓްރެފިކްކުރުމުގެ ކުށް 17/2011"; out.traffick26=ns("2026");
  c.offence="މަސްތުވާތަކެތި ރާއްޖެއަށް އެތެރެކުރުން، 17/2011 ގެ 112 ވަނަ މާއްދާ"; out.death26=ns("2026");
  c.offence="ފަތްގަނޑު 112 ވަނަ މާއްދާ"; out.no112=ns("2026");
  c.offence="ވައްކަން ކުރުމުގެ ކުށް"; c.value="500000"; out.theftOld=ns("2010"); out.theft26=ns("2026");
  c.value="1200000"; out.theftBig26=ns("2026");
  c.offence="ހަމަލާދިނުން"; c.value="7000000"; out.valOld=ns("2010"); out.val26=ns("2026");
  c.offence="ފިތުނަ ދައުލަތާ އިދިކޮޅު"; c.value=""; out.fitnaOld=ns("2010"); out.fitna26=ns("2026");
  out.from=ja26From();
  /* filed before the law: old schedule and a note; filed after: new schedule, no note */
  c.offence="މަސްތުވާތަކެތި ބޭނުންކުރުމުގެ ކުށް 17/2011"; c.created="2026-12-01T09:00"; c.dates=Object.assign(c.dates||{},{acceptedAt:"2026-12-01T09:00",filedOn:"",appliedAt:"",courtAt:"2026-12-01T09:00"});
  out.oldCase=ja26On(c)===false&&ns()==="2(ށ)"; await saveCase(c);
  location.hash="#c-"+c.id; route(); await new Promise(r=>setTimeout(r,500));
  let tx=document.body.innerText; out.noteShown=/Law 27\/2026/.test(tx)&&/Heard here under the new schedule/.test(tx);
  c.created="2027-03-01T09:00"; Object.assign(c.dates,{acceptedAt:"2027-03-01T09:00",courtAt:"2027-03-01T09:00"}); await saveCase(c);
  out.newCase=ja26On(c)&&ns()==="";
  c.offence="މަސްތުވާތަކެތި ޓްރެފިކްކުރުމުގެ ކުށް 17/2011"; await saveCase(c); route(); await new Promise(r=>setTimeout(r,500));
  tx=document.body.innerText; out.trafHint=/only where the penalty is death/.test(tx)&&/as amended by Law 27\/2026/.test(tx)&&!/Heard here under the new schedule/.test(tx);
  out.regRef=/1\(އ\)/.test((location.hash="#reg",route(),await new Promise(r=>setTimeout(r,300)),document.body.innerText));
  const A=await loadActs(); const L=A.find(x=>x.key==="ja27"), J=A.find(x=>x.key==="ja");
  out.lib=!!L&&L.sections.length===95&&!A.some(x=>x.key==="jab")&&JSON.stringify(J.sections.find(s=>s.n==="sch5").p).includes("10,000,000");
  return out;
});
console.log(JSON.stringify(r));
const ok=r.drugOld==="2(ށ)"&&r.drug26===""&&r.traffick26===""&&r.death26==="2(ށ)"&&r.no112===""&&r.theftOld==="2(ނ)"&&r.theft26===""&&r.theftBig26==="2(ނ)"&&r.valOld==="2(އ)"&&r.val26===""&&r.fitnaOld==="2(ޅ)"&&r.fitna26===""&&r.from==="2026-12-21"&&r.oldCase&&r.noteShown&&r.newCase&&r.trafHint&&r.regRef&&r.lib;
console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(!ok||errs.length?1:0);})();
