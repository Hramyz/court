/* Judgments added from the user's own copies (tools/add_judgment_texts.py, 23 Dec 2026): seven High Court appeals from the
   Eydhafushi court have their text, outcome and principles; the reader says the text was read by computer and the summary is
   unchecked; names the court withheld, ID numbers and house names are not in it; judgments Saeed Lex has not summarised are
   no longer called "appeal pending". Both languages. */
const fs=require('fs');
const {chromium}=require('playwright');
const S=process.argv[2]||'.';
const IDS=["2018-hcna-02","2018-hcna-03","2018-hcna-04","2018-hcna-07","2019-02","2019hcna21_ali_waheed_v_nisah_-_web","2020HCNA13_21032022070608"];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text())});
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadSamples(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const out={};
const L='/../app/lib-data/', J=f=>JSON.parse(fs.readFileSync(__dirname+L+f,'utf8')), pad=n=>String(n).padStart(2,'0');
const ix=J('index.json'), rows=new Map(ix.cases.map(r=>[r[0],r]));
out.data=IDS.every(i=>{ const r=rows.get(i), d=J('d-'+pad(r[15])+'.json')[i], x=J('t-'+pad(r[16])+'.json')[i];
  return !r[18]&&r[10]&&r[12]&&d.up===1&&d.p.length>=3&&d.p.every(s=>/\(ޕެރ\. .+\)$/.test(s))&&d.j.length>=2&&x.length>30; });
out.count=ix.info.texts===ix.cases.filter(r=>r[16]>=0).length;
/* nothing withheld is left: ID card numbers and phone IMEI numbers; the four accused shown as "-----" */
out.masked=IDS.every(i=>{ const s=JSON.stringify(J('t-'+pad(rows.get(i)[16])+'.json')[i]); return !/A\d{6}|\d{14,}/.test(s)&&(!/^2018/.test(i)||/-----/.test(s)); });
out.noPending=["caselaw-more.json","civ/caselaw-more.json"].every(f=>!/Appeal pending/.test(fs.readFileSync(__dirname+'/../app/'+f,'utf8')));
const read=id=>p.evaluate(async id=>{ const ix=await loadLibIndex(); await openJudg(ix.cases.find(r=>r[0]===id)); await new Promise(r=>setTimeout(r,150)); const m=document.querySelector('.modal,.mbox,[role=dialog]'); return m?m.innerText:""; },id);
let tx=[]; for(const i of IDS) tx.push(await read(i));
out.reader=tx.every(x=>/read by computer/.test(x)&&/Laws cited/.test(x)&&!/No full text/.test(x));
await p.screenshot({path:S+'/added-en.png'});
await p.evaluate(async()=>{ Store.settings.lang="dv"; await saveSettings(); });
out.readerDv=/ކޮމްޕިއުޓަރުން ކިޔާފައިވާ/.test(await read("2018-hcna-07"));
await p.screenshot({path:S+'/added-dv.png'});
await p.evaluate(async()=>{ closeModal(); Store.settings.lang="en"; await saveSettings(); RS.tab="new"; location.hash="#research"; }); await p.waitForTimeout(1200);
out.newList=await p.evaluate(()=>{ RS.tab="new"; viewResearch(); return new Promise(r=>setTimeout(()=>{ const s=document.querySelector('#view').innerText; r(/2018\/HC-N-A\/07/.test(s)&&/Details added/.test(s)); },900)); });
await p.screenshot({path:S+'/added-new.png'});
out.errs=errs.length?errs:true;
console.log(JSON.stringify(out,null,1)); await b.close(); process.exit(Object.values(out).every(v=>v===true)?0:1);})();
