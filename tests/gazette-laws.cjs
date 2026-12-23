/* Gazette texts (Magistrate Courts Regulation 2026/R-60, family rules 2022/G-26, Family Regulation 2022/R-99, the
   2020 CrPC ch. 29-1 notice and the other procedure regulations): in the library with the machine-read note, cited on
   steps, and readable chapter by chapter in Procedures > By procedure law. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ Store.settings.lang="en"; await saveSettings(); location.hash="#procs"; }); await p.waitForTimeout(1200);
const r=await p.evaluate(async()=>{
  const w=ms=>new Promise(r=>setTimeout(r,ms)); const out={};
  const a=await lawArticle("2026-R-60","20"); out.mcr20=!!a&&a.paras.length>0&&!a.gaz;   /* typed copy: no machine-read note */
  const m=await lawArticle("2022-R-102","1"); out.machineNote=!!m&&!!m.gaz;
  const f=await lawArticle("2022-R-99","51"); out.freg51=!!f&&/ޚަރަދު/.test(f.head);
  out.named=!PROC_LAWS.some(l=>l[1]==="*"||l[2]==="*");
  procUI.mode="law"; procUI.law="2022-G-26"; viewProcs(); await w(1500);
  out.mfrCards=document.querySelectorAll('details.pcard').length;
  const oc=[...document.querySelectorAll('details.pcard')].pop(); oc.open=true; await w(1500);
  out.outline=document.querySelectorAll('details.pstage').length>3;
  procUI.law="2020-N-198-2"; viewProcs(); await w(1200);
  out.notice=/29-1|ބާބު|ކާރިޘާ|ނޯޓިސް/.test(document.querySelector('#view, main, body').innerText)&&!!document.querySelector('.gaznote');
  procUI.law="2026-R-60"; viewProcs(); await w(1500);
  out.mcrSteps=document.querySelectorAll('.psteps li').length;
  const d=document.querySelector('.psteps li .art'); d.closest('details.pcard').open=true; d.open=true; await w(1500); out.artNote=!d.querySelector('.gaznote')&&d.innerText.length>80;
  procUI.mode="type"; procUI.law=""; viewProcs();
  RS.tab="laws"; RS.law="2026-R-60"; location.hash="#research"; await w(1500);
  out.reader=!document.querySelector('.gaznote')&&document.querySelectorAll('.art').length>50;
  RS.law="2022-R-102"; viewResearch(); await w(1500); out.readerNote=!!document.querySelector('.gaznote');
  RS.law=null; RS.lawQ="R-60"; viewResearch(); await w(1000);
  out.chip=[...document.querySelectorAll('.chip')].some(c=>/Gazette/.test(c.textContent));
  const d33=await lawArticle("34-2026","33"); out.defam33=!!d33&&!!d33.gaz&&d33.paras.length>3;
  const p218=await lawArticle("9-2014","218"), p218t=p218?p218.paras.map(x=>typeof x==="string"?x:JSON.stringify(x)).join(" "):"";
  out.pc218=/33\/2026/.test(p218t)&&/އެއް ދަރަޖަ މަތިވާނެއެވެ/.test(p218t)&&/އެއް ދަރަޖަ ތިރިވާނެއެވެ/.test(p218t);   /* new wording, with the old kept for older offences */
  RS.lawQ=""; for(const k of ["34-2026","2026-R-34","2024-G-2","22-2026"]){ RS.law=k; viewResearch(); await w(900); if(document.querySelectorAll('.art').length<8) out.badReader=k; }
  return out; });
console.log(JSON.stringify(r));
const ok=r.mcr20&&r.machineNote&&r.readerNote&&r.freg51&&r.named&&r.mfrCards>1&&r.outline&&r.notice&&r.mcrSteps>0&&r.artNote&&r.reader&&r.chip&&r.defam33&&r.pc218&&!r.badReader;
console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(!ok||errs.length?1:0);})();
