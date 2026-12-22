/* Overruled-precedent warnings (22 Dec 2026). Later treatment is read the same way on the judgment pages and in Qaziyya:
   overruled or set aside, partly varied, history unclear, appeal pending ("Prior High Court ... was overruled" is about
   another judgment and is not flagged). On the judgment page an overruled precedent in use is warned on its card and in the
   warnings list, and is not offered by the matching; the check before finalising lists a precedent cited in the text that
   was later set aside; the precedent lists show the pill. Both languages. */
const fs=require('fs');
const {chromium}=require('playwright');
const out={};
/* the reading of later treatment, the same in the host and both pages */
const fn=(src,v)=>{ const i=src.indexOf('function laterKind('); return src.slice(i,src.indexOf('\n}\n',i)+2); };
const host=fn(fs.readFileSync(__dirname+'/../app/checks.js','utf8'));
const crim=fn(fs.readFileSync(__dirname+'/../app/embed/crim.js','utf8')), civ=fn(fs.readFileSync(__dirname+'/../app/embed/civ.js','utf8'));
out.same=crim===civ&&host.replace(/\bx\b/g,'c')===crim;
eval(host.replace('function laterKind','globalThis.laterKind=function'));
out.kinds=laterKind({status:"setaside",later:""})==="bad"&&laterKind({later:"OVERRULED by [2021] SC 89 (2019/SC-A/12), unanimous"})==="bad"
  &&laterKind({later:"Prior High Court 2016/HC-A/378 was overruled by the Supreme Court."})===""
  &&laterKind({later:"Overruled in part (majority) by [2021] SC 80"})==="part"&&laterKind({later:"Partly varied by the Supreme Court: check which part before relying on it"})==="part"
  &&laterKind({later:"Supreme Court 2017/SC-A/39: page inconsistent (overturned vs upheld unanimously); verify",status:"verify"})==="doubt"
  &&laterKind({later:"Upheld by 2017/SC-A/25 (page wording inconsistent; check disposition)"})===""
  &&laterKind({later:"Appeal pending"})==="pending"&&laterKind({later:"Verify subsequent treatment",status:"unverified"})===""
  &&laterKind({later:"Upheld by the Supreme Court"})===""&&laterKind({later:"Distinguished in a later judgment"})==="";
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
/* the check before finalising: a set-aside precedent cited in the judgment text */
out.finalCheck=await p.evaluate(async()=>{ await Promise.all([loadCaselaw("crim"),loadCaselaw("civ")]); const c=Store.cases.find(c=>c.type==="civil");
  const bad=judgmentChecks(c,"ހައިކޯޓުގެ 2014/HC-A/282 ގެ ހުކުމުގައި... އިސްތިއުނާފުކުރެވޭނެ މުއްދަތަކީ 30 ދުވަސް").filter(x=>!x.ok).map(x=>x.en).join("\n");
  const good=judgmentChecks(c,"ހައިކޯޓުގެ 2016/HC-A/402 ގެ ހުކުމުގައި...").find(x=>/No precedent cited was later overruled/.test(x.en));
  return /later overruled or set aside: 2014\/HC-A\/282/.test(bad)&&!!good&&good.ok; });
/* the civil judgment page: a set-aside precedent in use */
const pg=await p.evaluate(async()=>{ const c=Store.cases.find(c=>c.type==="civil"); await jFillJudgment(c); await new Promise(r=>setTimeout(r,800));
  const api=EMB.civ.api, f=api.form(); if(!(f.issues||[]).length) f.issues=[{q:""}]; f.issues[0].q=f.issues[0].q||"Is the lease agreement binding?";
  const n=await api.fill({prec:[{id:"hc2014-a-282",qi:0,src:"manual",prop:"x",fit:"",diff:"",strength:"",note:"x",para:"",text:"",confirmed:true}]});
  api.show("cl"); await new Promise(r=>setTimeout(r,800));
  const sr=[...document.querySelectorAll('#view *')].find(e=>e.shadowRoot).shadowRoot; const txt=sr.textContent;
  return {warn:/Set aside on appeal\. Do not rely on it\./.test(txt),list:/Precedent 2014\/HC-A\/282: overruled or set aside by a later judgment/.test(txt)}; });
out.pageCard=pg.warn;
/* the warnings list lives in the review panel; read it from the page's own warnings() through the frame's text */
out.pageWarn=await p.evaluate(async()=>{ EMB.civ.api.show("pt"); await new Promise(r=>setTimeout(r,800)); const sr=[...document.querySelectorAll('#view *')].find(e=>e.shadowRoot).shadowRoot; return /Precedent 2014\/HC-A\/282: overruled or set aside by a later judgment/.test(sr.textContent); });
/* Qaziyya's precedent lists: the pill */
out.pill=await p.evaluate(async()=>{ const L=await loadCaselaw("civ"); const c=L.find(x=>x.no==="2015/HC-A/264"); const e=laterPill(c); const d=L.find(x=>x.no==="2021/HC-A-02/01");
  return !!e&&/Overruled or set aside/.test(e.textContent)&&laterPill(d)===null; });
/* Dhivehi */
out.dv=await p.evaluate(async()=>{ Store.settings.lang="dv"; await saveSettings(); const L=await loadCaselaw("civ"); const e=laterPill(L.find(x=>x.no==="2015/HC-A/264"));
  const c=Store.cases.find(c=>c.type==="civil"); const bad=judgmentChecks(c,"2014/HC-A/282").filter(x=>!x.ok).map(x=>x.dv).join("\n");
  return /ބާތިލުކޮށް/.test(e.textContent)&&/ފަހުން ބާތިލުކޮށް ނުވަތަ ބަދަލުކޮށްފައިވާ ސާބިގާއެއް/.test(bad); });
const D=JSON.parse(fs.readFileSync(__dirname+'/../app/dv.json','utf8'));
out.dvPage=["overruled or set aside by a later judgment. Do not rely on it; check its later history.","Later treatment: partly varied by a later judgment. Check which part before relying on it.","Overruled or set aside","Later history unclear"].every(k=>D.dict[k])&&D.rx.some(r=>r[0]==="^Precedent (.+?): (.*)$");
const ok=Object.values(out).every(v=>v===true)&&!errs.length;
console.log(JSON.stringify(out)); console.log("page:",JSON.stringify(pg)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(ok?0:1);})();
