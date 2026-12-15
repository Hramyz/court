/* Courts Act amendment bill 44/2026 (Judiciary Committee, 13 Dec 2026): until the court sets the date it came into force,
   the jurisdiction box applies the current Schedule 5 and says what the bill would change; once set, the bill's
   Schedule 5 applies (drug trafficking only, theft from MVR 1 million, value from MVR 10 million). */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:850}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; Store.settings.ja26=""; await saveSettings(); });
const r=await p.evaluate(async()=>{
  const c=Store.cases.find(x=>x.type==="trial"), ns=f=>jurisdictionFlags(c).map(x=>x.n).filter(n=>!/18\/2019/.test(n)).sort().join(",");
  c.parties.filter(x=>x.role==="b").forEach(x=>x.dob=""); c.charges=[]; c.laws=""; c.title="";
  const out={};
  c.offence="މަސްތުވާތަކެތި ބޭނުންކުރުމުގެ ކުށް 17/2011"; c.value=""; out.drugNow=ns(); out.drug26=jurisdictionFlags(c,"2026").length;
  c.offence="މަސްތުވާތަކެތި ޓްރެފިކްކުރުމުގެ ކުށް 17/2011"; out.traffick26=jurisdictionFlags(c,"2026").map(x=>x.n).join();
  c.offence="ވައްކަން ކުރުމުގެ ކުށް"; c.value="500000"; out.theftNow=ns(); out.theft26=jurisdictionFlags(c,"2026").map(x=>x.n).join();
  c.value="1200000"; out.theftBig26=jurisdictionFlags(c,"2026").map(x=>x.n).join();
  c.offence="ހަމަލާދިނުން"; c.value="7000000"; out.valNow=ns(); out.val26=jurisdictionFlags(c,"2026").map(x=>x.n).join();
  c.offence="ފިތުނަ ދައުލަތާ އިދިކޮޅު"; c.value=""; out.fitnaNow=ns(); out.fitna26=jurisdictionFlags(c,"2026").length;
  Store.settings.ja26floor=true;
  c.offence="މަސްތުވާތަކެތި ޓްރެފިކްކުރުމުގެ ކުށް 17/2011"; out.trafFloor=jurisdictionFlags(c,"2026").length;
  c.offence="މަސްތުވާތަކެތި ރާއްޖެއަށް އެތެރެކުރުން، 17/2011 ގެ 112 ވަނަ މާއްދާ"; out.deathFloor=jurisdictionFlags(c,"2026").map(x=>x.n).join();
  c.offence="ފަތްގަނޑު 112 ވަނަ މާއްދާ"; out.no112=jurisdictionFlags(c,"2026").length;
  Store.settings.ja26floor=false;
  c.offence="މަސްތުވާތަކެތި ބޭނުންކުރުމުގެ ކުށް 17/2011"; await saveCase(c);
  location.hash="#c-"+c.id; route(); await new Promise(r=>setTimeout(r,500));
  const tx=document.body.innerText; out.noteShown=/Bill 44\/2026/.test(tx)&&/Would be heard here/.test(tx);
  Store.settings.ja26="2000-01-01"; await saveSettings(); route(); await new Promise(r=>setTimeout(r,500));
  const tx2=document.body.innerText; out.inForce=ns()===""&&!/Would be heard here/.test(tx2)&&/as amended in 2026/.test(tx2)===false? "nobox": (/as amended in 2026/.test(tx2)?"amended":"other");
  out.regRef=/1\(އ\)/.test((location.hash="#reg",route(),await new Promise(r=>setTimeout(r,300)),document.body.innerText));
  Store.settings.ja26=""; await saveSettings();
  return out;
});
console.log(JSON.stringify(r));
const ok=r.drugNow==="2(ށ)"&&r.drug26===0&&r.traffick26==="2(ށ)"&&r.theftNow==="2(ނ)"&&r.theft26===""&&r.theftBig26==="2(ނ)"&&r.valNow==="2(އ)"&&r.val26===""&&r.fitnaNow==="2(ޅ)"&&r.fitna26===0&&r.noteShown&&r.inForce==="nobox"&&r.regRef&&r.trafFloor===0&&r.deathFloor==="2(ށ)"&&r.no112===0;
console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(!ok||errs.length?1:0);})();
