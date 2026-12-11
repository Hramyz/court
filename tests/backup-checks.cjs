const {chromium}=require('playwright'); const fs=require('fs');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:900},acceptDownloads:true});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text()))errs.push('CE '+m.text())});
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const r1=await p.evaluate(async()=>{ const c=newCase("civil"); c.title="BACKUP-ME"; Store.cases.push(c); await saveCase(c); await newDocFromText(c,"d1","note","hello text",false);
  location.hash="#today"; await new Promise(r=>setTimeout(r,400)); return {due:backupDue(),reminder:/Back up now|ބެކަޕް/.test(document.querySelector('#view').innerText)}; });
console.log('before',JSON.stringify(r1));
const [dl]=await Promise.all([p.waitForEvent('download'),p.evaluate(()=>makeBackup(false))]);
const path=require('os').tmpdir()+'/qaziyya-backup-test.zip'; await dl.saveAs(path); console.log('file',dl.suggestedFilename(),fs.statSync(path).size);
console.log('after due',await p.evaluate(()=>backupDue()));
// wipe and restore
await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
console.log('cases after wipe',await p.evaluate(()=>Store.cases.filter(c=>!c.sample).length));
await p.evaluate(()=>{location.hash='#settings'}); await p.waitForTimeout(500);
const inp=await p.$('input[type=file]'); 
const r2=await p.evaluate(async(b64)=>{ const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0)); const f=new File([bin],"bk.zip"); const o=await restoreBackup(f); const c=Store.cases.find(c=>c.title==="BACKUP-ME"); return {o,found:!!c,doc:c?(await getDocText(c.docs[0].id)||{}).text:null}; }, fs.readFileSync(path).toString('base64'));
console.log('restore',JSON.stringify(r2));
// checked marks with the civil library
const r3=await p.evaluate(async()=>{ const L=await loadCaselaw("civ"); const c0=L[0]; const s0=precState(c0); await setChecked("prec:"+c0.id,true); const s1=precState(c0);
  const top=libSearch([],5,L).map(x=>x.id); RS.tab="cur"; RS.curLib="civ"; location.hash="#research"; await new Promise(r=>setTimeout(r,300));
  const body=document.createElement('div'); document.body.appendChild(body); resCur(body); await new Promise(r=>setTimeout(r,1500));
  return {s0,s1,firstTop:top[0]===c0.id||top.includes(c0.id),pills:body.querySelectorAll('.pill').length,btns:[...body.querySelectorAll('button')].filter(b=>/checked this|ކަށަވަރުކުރީމް|Remove my mark|ފާހަގަ ނެގުން/.test(b.textContent)).length,summary:checkedSummary().textContent}; });
console.log('checks',JSON.stringify(r3));
console.log(JSON.stringify(errs.slice(0,10)));await b.close();})();
