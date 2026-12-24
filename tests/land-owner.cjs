/* Jurisdiction box: a civil land case reminds the magistrate to check the registered owner (Civil Procedure Act s.81;
   2022/HC-A/347), in both languages; a civil case about something else, and a tharika case, do not show it. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:850}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); });
const r=await p.evaluate(()=>{
  const c=structuredClone(Store.cases.find(x=>x.group==="civ"&&x.type!=="inherit")), out={}, was=Store.settings.lang;
  const shown=(title,o={})=>{ const n=jurisdictionBox(Object.assign({},c,{title,offence:""},o)); return !!n&&n.textContent.includes("2022/HC-A/347"); };
  out.goathi=shown("ގޯއްޗެއްގެ ދައުވާ"); out.bim=shown("ބިމުގެ އިންތަކުގެ މައްސަލަ"); out.debt=shown("ދަރަނީގެ ދައުވާ");
  out.fam=shown("ގޯއްޗެއް",{group:"fam"});
  const txt=()=>jurisdictionBox(Object.assign({},c,{title:"ގޯތި",offence:""})).textContent;
  const T=[]; for(const l of ["dv","en"]){ Store.settings.lang=l; T.push(/registered in/.test(txt())); } Store.settings.lang=was; out.langs=T;
  return out;
});
console.log(JSON.stringify(r)); console.log("errors:",JSON.stringify(errs)); await b.close();
process.exit(r.goathi&&r.bim&&!r.debt&&!r.fam&&!errs.length?0:1);})();
