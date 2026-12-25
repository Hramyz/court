/* Precedents by law (app/bylaw.js, law-cases.json, law-notes.json): the index points at real articles, judgments and headnotes; every
   note has both languages and judgments that are not overruled, one of them on that article; the Precedents page picks a law and an
   article and shows the text, the note and the judgments; the law reader and the procedure steps show the same in place; both languages. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
p.on('response',r=>{ if(r.status()>=400) errs.push('HTTP '+r.status()+' '+r.url()); });
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const out={}, tmp=require('os').tmpdir();
out.index=await p.evaluate(async()=>{ const [j]=await lawReady(); const bad=[]; let n=0; await Promise.all(["crim","civ"].flatMap(k=>caseList(k)).map(fullCase));
  for(const k of Object.keys(j.laws)){ const L=await libLaw(k); if(!L){ bad.push(k); continue; } const S=new Set(L.s.filter(x=>x[0]===1).map(x=>String(x[1])));
    for(const [a,R] of Object.entries(j.laws[k])){ if(!S.has(a)) bad.push(k+":"+a); R.forEach(r=>{ n++; const c=precById("crim",r[0])||precById("civ",r[0]); if(!c&&!j.more[r[0]]) bad.push(r[0]); if(c&&(r[1]||[]).some(i=>!(c.hn||[])[i])) bad.push("hn "+r[0]); }); } }
  return !bad.length&&n>5000||bad.slice(0,8).join()+" n="+n; });
out.more=await p.evaluate(async()=>{ const [j]=await lawReady(); const X=await loadLibIndex(); const ids=new Set(X.cases.map(r=>r[0])); const M=Object.keys(j.more); return M.length>100&&M.every(i=>ids.has(i)); });
out.notes=await p.evaluate(async()=>{ const [j,N]=await lawReady(); const bad=[]; let n=0; for(const [k,v] of Object.entries(N)) for(const [a,P] of Object.entries(v)) P.forEach(x=>{ n++; const on=new Set(((j.laws[k]||{})[a]||[]).map(r=>r[0]));
    if(!x.r[0]||!x.r[1]||/[\u0798-\u079C\u079E-\u07A5]/.test(x.r[1])||/[A-Za-z]{3}/.test(x.r[1])||!x.p.length||!x.p.some(i=>on.has(i))||x.p.some(i=>{ const c=precById("crim",i)||precById("civ",i); return c?laterKind(c)==="bad":!j.more[i]; })) bad.push(k+":"+a); });
  return !bad.length&&n>=110&&["12-2016","32-2021","22-2010","constitution","11-2022","9-2014","4-2000"].every(k=>N[k])||bad.join(); });
/* a Regulation's article is not taken for the Act's */
out.reg=await p.evaluate(async()=>{ const [j]=await lawReady(); const bad=[]; await Promise.all(((j.laws["12-2016"]||{})["49"]||[]).map(r=>precById("crim",r[0])).filter(Boolean).map(fullCase)); ((j.laws["12-2016"]||{})["49"]||[]).forEach(r=>{ const c=precById("crim",r[0]); (r[1]||[]).forEach(i=>{ if(/ގަވާއިދުގެ 49/.test(DVU(c.hn[i][1]))) bad.push(r[0]); }); }); return !bad.length||bad.join(); });
await p.evaluate(()=>{ location.hash="#prec"; }); await p.waitForSelector('#view .plist2 .pcase',{timeout:20000});
await p.click('#view .lktab:nth-child(2)'); await p.waitForSelector('#view .blrow');
out.page=await p.evaluate(()=>/By law/.test(document.querySelector('.lktab.on').innerText)&&/Criminal Procedure Act/.test(document.querySelector('.prail .on').innerText)&&document.querySelectorAll('#view .blrow .chip').length>20);
await p.screenshot({path:tmp+'/bylaw-list-en.png'});
out.word=await p.evaluate(async()=>{ const q=document.querySelector('#view input[type=search]'); q.value="plea agreement"; q.dispatchEvent(new Event('input')); await new Promise(r=>setTimeout(r,150)); const L=[...document.querySelectorAll('#view .blrow .bln')].map(x=>x.innerText); return L.includes("108")&&L.length<5||L.join(); });
await p.fill('#view input[type=search]','60'); await p.waitForTimeout(150);
out.number=await p.evaluate(()=>{ const L=[...document.querySelectorAll('#view .blrow .bln')].map(x=>x.innerText); return L[0]==="60"&&L.length===1||L.join(); });
await p.click('#view .blrow'); await p.waitForSelector('#view .blnote');
out.article=await p.evaluate(()=>/Article 60/.test(document.querySelector('.blart h2').innerText)&&document.querySelector('.bltext').innerText.length>300&&/Shaheeb Ibrahim/.test(document.querySelector('.blnote').innerText)&&document.querySelectorAll('.blsec .bljudg').length===10&&!!document.querySelector('.blrest'));
await p.screenshot({path:tmp+'/bylaw-art-en.png'}); await p.evaluate(()=>document.querySelector('.blsec').scrollIntoView()); await p.screenshot({path:tmp+'/bylaw-judg-en.png'});
await p.click('.blsec .bljudg summary'); await p.waitForTimeout(300); out.card=await p.evaluate(()=>/Saeed Lex/.test(document.querySelector('.blsec .bljudg').innerText));
await p.click('.blsec .blmore'); out.showmore=await p.evaluate(()=>document.querySelectorAll('.blsec .bljudg').length===30);
await p.evaluate(()=>document.querySelector('.blrest').open=true); await p.waitForSelector('.blrest .bljudg'); out.rest=true;
await p.click('#view .blback .btn'); await p.waitForSelector('#view .blrow'); out.back=await p.evaluate(()=>document.querySelector('#view input[type=search]').value==="60");
/* judgments held only in the library open from it */
await p.evaluate(()=>{ BL.law="2-2008"; BL.art="23"; BL.q=""; viewByLaw(); }); await p.waitForSelector('.blsec .bljudg');
out.lib=await p.evaluate(async()=>{ const [j]=await lawReady(); const r=j.laws["2-2008"]["23"].find(r=>j.more[r[0]]&&r.length>1); const d=blRow(j,r); document.querySelector('.blsec').prepend(d); await d._load(); const say=(d.querySelector('.pline')||{}).innerText||""; d.open=true; await new Promise(r=>setTimeout(r,200)); const b=d.querySelector('.btn'); b.click(); for(let i=0;i<60&&b.disabled;i++) await new Promise(r=>setTimeout(r,250)); return say.length>40; });
await p.waitForSelector('.modal .mh, dialog[open], #modal *',{timeout:15000}).catch(()=>{}); await p.evaluate(()=>closeModal());
/* every law opens */
out.laws=await p.evaluate(async()=>{ const [j,N]=await lawReady(); const bad=[]; for(const k of Object.keys(N)) for(const a of Object.keys(N[k])){ const x=await lawArticle(k,a); if(!x||!x.paras.length&&!x.head) bad.push(k+a); if(!articleJudgments(j,N,k,a,3).length) bad.push(k+a); } return !bad.length||bad.join(); });
/* the law reader */
await p.evaluate(()=>{ RS.tab="law"; RS.law="4-2000"; RS.lawIn="40"; const d=document.createElement('div'); d.id="tst"; document.body.append(d); lawReader(d); });
await p.waitForSelector('#tst .blin:not([hidden])',{timeout:15000}); await p.evaluate(()=>document.querySelector('#tst .blin').open=true); await p.waitForSelector('#tst .blnote');
out.reader=await p.evaluate(()=>/mother comes first/.test(document.querySelector('#tst .blnote').innerText)); 
/* a procedure step */
await p.evaluate(()=>{ const d=document.querySelector('#tst'); d.innerHTML=""; d.append(articleBox({refs:[["crpc","115"],["cpa","269"]],cite:"x",cite_en:"x"})); }); await p.waitForSelector('#tst .blstep:not([hidden])'); await p.evaluate(()=>document.querySelector('#tst .blstep').open=true); await p.waitForSelector('#tst .blg');
out.step=await p.evaluate(()=>{ const s=document.querySelector('#tst .blstep').innerText; document.querySelector('#tst').remove(); return /Criminal Procedure Act, Article 115/.test(s)&&/Civil Procedure Act, Article 269/.test(s); });
/* Dhivehi, and the iPad mini */
await p.evaluate(async()=>{ Store.settings.lang="dv"; await saveSettings(); PS.mode="law"; BL.law="constitution"; BL.art=""; location.hash="#prec"; route(); }); await p.waitForSelector('#view .blrow'); await p.waitForTimeout(300); await p.screenshot({path:tmp+'/bylaw-list-dv.png'});
await p.setViewportSize({width:744,height:1133}); await p.evaluate(()=>{ BL.art="49"; viewByLaw(); }); await p.waitForSelector('#view .blnote'); await p.waitForTimeout(300);
out.dv=await p.evaluate(()=>!/[A-Za-z]{4,}/.test(document.querySelector('.blnote .lkt').innerText)&&document.documentElement.scrollWidth<=745);
await p.screenshot({path:tmp+'/bylaw-art-dv.png'});
await p.setViewportSize({width:390,height:844}); await p.evaluate(()=>{ BL.art=""; viewByLaw(); }); await p.waitForSelector('#view .blrow'); await p.waitForTimeout(300); out.phone=await p.evaluate(()=>document.documentElement.scrollWidth<=391); await p.screenshot({path:tmp+'/bylaw-phone.png'});
console.log(JSON.stringify(out)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(Object.values(out).every(v=>v===true)&&!errs.length?0:1);})();
