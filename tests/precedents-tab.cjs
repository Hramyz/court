/* The Precedents tab (app/precs.js, prec-notes.json): Supreme Court and High Court judgments by subject, with search and filters;
   a card opens to the rule, what it means and the change to earlier practice, in English and Dhivehi; a judgment without a written
   explanation gets one from Claude on request (stubbed here), saved in Settings; checked marks; the phone width shows the subject select. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
p.on('response',r=>{ if(r.status()>=400) errs.push('HTTP '+r.status()+' '+r.url()); });
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const out={};
const wait=ms=>p.waitForTimeout(ms);
/* data: every note belongs to a judgment, has both languages */
out.data=await p.evaluate(async()=>{ const j=await (await fetch("prec-notes.json")).json(); const L=(await loadCaselaw("crim")).concat(await loadCaselaw("civ"));
  const ids=new Set(L.map(c=>c.id)); const ks=Object.keys(j.notes);
  return ks.length>=200&&ks.every(k=>ids.has(k)&&j.notes[k].r[0]&&j.notes[k].r[1]&&j.notes[k].d[0]&&j.notes[k].d[1]); });
await p.evaluate(()=>{ location.hash="#prec"; }); await p.waitForSelector('#view .plist2 .pcase',{timeout:15000});
out.nav=await p.evaluate(()=>document.querySelector('#top .qnav a[href="#prec"]').classList.contains("on"));
const first=await p.evaluate(()=>{ const rail=[...document.querySelectorAll('#view .prail .psub')];
  const all=+rail[0].querySelector('b').innerText; const cards=document.querySelectorAll('#view .pcase');
  const c0=cards[0].querySelector('summary').innerText; return {all,subs:rail.length,cards:cards.length,c0,info:document.querySelector('#view .qfilters').parentNode.querySelector('.sm.mut').innerText}; });
out.list=first.all>3000&&first.subs>=12&&first.cards===40&&/Supreme Court/.test(first.c0)&&/Explained/.test(first.c0);
/* subject rail */
out.subject=await p.evaluate(async()=>{ const btn=[...document.querySelectorAll('#view .prail .psub')].find(x=>/Remand and arrest/.test(x.innerText)); if(!btn) return "nobtn:"+[...document.querySelectorAll('#view .prail .psub span')].map(x=>x.innerText).join("|");
  const n=+btn.querySelector('b').innerText; btn.click(); await new Promise(r=>setTimeout(r,300));
  const info=document.querySelector('#view .qfilters').parentNode.querySelector('.sm.mut').innerText; const on=document.querySelector('#view .prail .psub.on'); return (new RegExp("^"+n+" precedents").test(info)&&/Remand and arrest/.test(on.innerText))||info; });
/* court filter */
out.court=await p.evaluate(async()=>{ const s=document.querySelectorAll('#view .qfilters select')[1]; s.value="HC"; s.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,300));
  const ok=[...document.querySelectorAll('#view .pcase summary')].every(x=>/High Court/.test(x.innerText)); s.value=""; s.dispatchEvent(new Event('change')); return ok; });
/* search reaches the explanation text: back to all, search a word only in notes */
out.search=await p.evaluate(async()=>{ document.querySelector('#view .prail .psub').click(); await new Promise(r=>setTimeout(r,200));
  const q=document.querySelector('#view input[type=search]'); q.value="surety"; q.dispatchEvent(new Event('input')); await new Promise(r=>setTimeout(r,300));
  const n=document.querySelectorAll('#view .pcase').length; q.value=""; q.dispatchEvent(new Event('input')); await new Promise(r=>setTimeout(r,200)); return n>=1&&n<40; });
/* explained only */
out.noted=await p.evaluate(async()=>{ const s=document.querySelectorAll('#view .qfilters select')[2]; s.value="noted"; s.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,300));
  const info=document.querySelector('#view .qfilters').parentNode.querySelector('.sm.mut').innerText; s.value=""; s.dispatchEvent(new Event('change')); return /^2\d\d precedents/.test(info); });
/* open an explained card */
const open=await p.evaluate(async()=>{ const d=[...document.querySelectorAll('#view .pcase')].find(x=>/Explained/.test(x.querySelector('summary').innerText)); d.open=true; await new Promise(r=>setTimeout(r,300));
  const ex=d.querySelector('.pexp'); return {id:d.querySelector('b.n').innerText,ex:ex&&ex.innerText,mark:!![...d.querySelectorAll('button')].find(x=>/I have checked/.test(x.innerText)),hn:!!d.querySelector('details.art')}; });
out.openEn=!!open.ex&&/The rule/.test(open.ex)&&/What it means for you/.test(open.ex)&&/Change to earlier practice/.test(open.ex)&&/not yet checked/.test(open.ex)&&open.mark&&open.hn;
/* Dhivehi */
await p.evaluate(async()=>{ Store.settings.lang="dv"; await saveSettings(); route(); }); await p.waitForSelector('#view .plist2 .pcase',{timeout:15000});
out.openDv=await p.evaluate(async()=>{ const d=[...document.querySelectorAll('#view .pcase')].find(x=>/މާނަ/.test(x.querySelector('summary').innerText)); d.open=true; await new Promise(r=>setTimeout(r,300));
  const ex=d.querySelector('.pexp').innerText; return /ހުކުމުން ކަނޑައެޅި އުސޫލު/.test(ex)&&/[\u0780-\u07B1]{3}/.test(d.querySelector('.pexp p').innerText)&&!/[\u0799\u07A4\u07A0\u079E\u07A2]/.test(d.querySelector('.pexp p').innerText); });
await p.evaluate(async()=>{ Store.settings.lang="en"; await saveSettings(); route(); }); await p.waitForSelector('#view .plist2 .pcase',{timeout:15000});
/* write an explanation for an unexplained judgment (Claude stubbed) */
out.write=await p.evaluate(async()=>{ window.askJSON=async()=>({rule_en:"Test rule.",rule_dv:"ޤާނޫނު ޓެސްޓް",means_en:"Test meaning.",means_dv:"މާނަ",change_en:"",change_dv:""});
  const s=document.querySelectorAll('#view .qfilters select')[3]; s.value="new"; s.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,300));
  const d=[...document.querySelectorAll('#view .pcase')].find(x=>!/Explained/.test(x.querySelector('summary').innerText)); d.open=true; await new Promise(r=>setTimeout(r,300));
  const id=d.querySelector('b.n').innerText; const btn=[...d.querySelectorAll('button')].find(x=>/Write the explanation/.test(x.innerText)); btn.click(); await new Promise(r=>setTimeout(r,800));
  const nd=[...document.querySelectorAll('#view .pcase')].find(x=>x.querySelector('b.n').innerText===id);
  const k=Object.keys(Store.settings.precNotes||{}); const n=Store.settings.precNotes[k[0]];
  s.value="lead"; s.dispatchEvent(new Event('change'));
  return k.length===1&&n.by==="claude"&&n.r[1]==="ގާނޫނު ޓެސްޓް"&&nd.open&&/Test rule\./.test(nd.querySelector('.pexp').innerText)&&/does not say it changed/.test(nd.querySelector('.pexp').innerText); });
/* mark checked from a card */
out.check=await p.evaluate(async()=>{ const d=document.querySelector('#view .pcase'); d.open=true; await new Promise(r=>setTimeout(r,300));
  [...d.querySelectorAll('button')].find(x=>/I have checked/.test(x.innerText)).click(); await new Promise(r=>setTimeout(r,500));
  const s=document.querySelectorAll('#view .qfilters select')[2]; s.value="mine"; s.dispatchEvent(new Event('change')); await new Promise(r=>setTimeout(r,300));
  const n=document.querySelectorAll('#view .pcase').length; s.value=""; s.dispatchEvent(new Event('change')); return n===1; });
/* iPad mini upright: rail hidden, subject select shown, nothing wider than the screen */
await p.setViewportSize({width:768,height:1024}); await wait(400);
out.narrow=await p.evaluate(()=>{ const rail=document.querySelector('#view .prail'), ss=document.querySelector('#view .psubsel');
  return getComputedStyle(rail).display==="none"&&getComputedStyle(ss).display!=="none"&&document.documentElement.scrollWidth<=769; });
await p.screenshot({path:require('os').tmpdir()+'/prec-768.png'});
console.log(JSON.stringify(out));
console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(Object.values(out).every(v=>v===true)&&!errs.length?0:1);})();
