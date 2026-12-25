/* Judgments added from the user's own copies (tools/add_judgment_texts.py, 23 Dec 2026): seven High Court appeals from the
   Eydhafushi court have their text, outcome and principles; the reader says the text was read by computer and the summary is
   unchecked; names the court withheld, ID numbers and house names are not in it; judgments Saeed Lex has not summarised are
   no longer called "appeal pending". Twelve more had everything but their text (TEXT): Saeed Lex's details stay, only the text is
   marked as the user's copy, and nothing that identifies a child is left. Both languages. */
const fs=require('fs');
const {chromium}=require('playwright');
const S=process.argv[2]||'.';
const IDS=["2018-hcna-02","2018-hcna-03","2018-hcna-04","2018-hcna-07","2019-02","2019hcna21_ali_waheed_v_nisah_-_web","2020HCNA13_21032022070608"];
/* library id -> id its explanation is under (the checked list has nine of them under its own id) */
const TEXTNOTE={"2022HCA273_21032023154914": "sl-13149fcf64", "2023HCA21_26022023084259": "2023HCA21_26022023084259", "2021-142": "sl-bef3911efd", "ibrahim_zaif_mohd_v_pg_2020_248": "sl-8663edc5d0", "ibrahim_zaif_mohd_v_pg_2020_188": "sl-1163db560b", "2020-97_mohamed_ansam_vs_pg": "sl-0b37c41333", "2020-100mohamed_ansam_vs_pg": "sl-69e51bc553", "2019-_hc-n-a-22": "hc2019-na-22", "2019-hc-n-a-06_pg_limitation-1": "sl-138fb55901", "2015.hc-a.230_gassaan_shakir_vs_pg_": "sl-3505879abd", "2016.hc-a.451._ahzam_vs._pg._masthu": "sl-d372a1d887", "2020-01_fainal-_name_kadaafai1": "2020-01_fainal-_name_kadaafai1"}, TEXT=Object.keys(TEXTNOTE);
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
const T=i=>J('t-'+pad(rows.get(i)[16])+'.json')[i], NT=JSON.parse(fs.readFileSync(__dirname+'/../app/prec-notes.json','utf8')).notes;
out.textData=TEXT.every(i=>{ const r=rows.get(i), d=J('d-'+pad(r[15])+'.json')[i]; return r[16]>=0&&!r[18]&&r[10]&&d.ut===1&&!d.up&&d.p.length&&T(i).length>25&&["r","d"].every(k=>NT[TEXTNOTE[i]][k][0]&&NT[TEXTNOTE[i]][k][1]); });
out.textMasked=TEXT.every(i=>!/A\s?\d{6}/.test(JSON.stringify(T(i))))&&/\[ކުޑަކުއްޖާ\]/.test(JSON.stringify(T("2020-97_mohamed_ansam_vs_pg")));
out.courtFixed=/ތުޅާދޫ/.test(rows.get("2020-100mohamed_ansam_vs_pg")[14]);
out.noPending=["caselaw-more.json","civ/caselaw-more.json"].every(f=>!/Appeal pending/.test(fs.readFileSync(__dirname+'/../app/'+f,'utf8')));
const read=id=>p.evaluate(async id=>{ const ix=await loadLibIndex(); await openJudg(ix.cases.find(r=>r[0]===id)); await new Promise(r=>setTimeout(r,150)); const m=document.querySelector('.modal,.mbox,[role=dialog]'); return m?m.innerText:""; },id);
let tx=[]; for(const i of IDS) tx.push(await read(i));
out.reader=tx.every(x=>/read by computer/.test(x)&&/Laws cited/.test(x)&&!/No full text/.test(x));
tx=[]; for(const i of TEXT) tx.push(await read(i));
out.textReader=tx.every(x=>/The text below was read by computer/.test(x)&&!/prepared with AI/.test(x)&&!/No full text/.test(x));
await p.screenshot({path:S+'/added-en.png'});
await p.evaluate(async()=>{ Store.settings.lang="dv"; await saveSettings(); });
out.readerDv=/ކޮމްޕިއުޓަރުން ކިޔާފައިވާ/.test(await read("2018-hcna-07"));
out.textDv=/ތިރީގައިވާ ލަފުޒަކީ/.test(await read("2020-97_mohamed_ansam_vs_pg"));
await p.screenshot({path:S+'/added-dv.png'});
await p.evaluate(async()=>{ closeModal(); Store.settings.lang="en"; await saveSettings(); RS.tab="new"; location.hash="#research"; }); await p.waitForTimeout(1200);
out.newList=await p.evaluate(()=>{ RS.tab="new"; viewResearch(); return new Promise(r=>setTimeout(()=>{ const s=document.querySelector('#view').innerText; r(/2018\/HC-N-A\/07/.test(s)&&/Details added/.test(s)); },900)); });
await p.screenshot({path:S+'/added-new.png'});
/* four more the library never listed (24 Dec 2026): the user's own copies. The High Court one joins the precedent list; the two trial courts' stay in the library, and say they do not bind */
const OWN={"user-2012-hc-a-91":"HC","user-1429-cr-c-2017":"CC","user-514-cr-c-2019":"CC","user-931-cv-c-2020":"CV","user-2026-hc-b12-34":"HC"};
out.own=Object.keys(OWN).every(i=>{ const r=rows.get(i), d=J('d-'+pad(r[15])+'.json')[i]; return r[3]===OWN[i]&&d.own===1&&d.up===1&&d.p.length>=3&&T(i).length>40&&!/A\s?\d{6}|ގޯބިލިމާގެ|ސެންޓްހެލީނާ|އަރާކުރި|ކުދެހިގެ|ރިއަލީ/.test(JSON.stringify([r,d,T(i)])); });
await p.evaluate(()=>{ location.hash="#research"; });
{ const bad=[]; for(const i in OWN){ const x=await read(i), link=await p.locator('#mbox a[href*="saeedlex"]').count(); if(link||!/read by computer/.test(x)||/does not bind a magistrate court/.test(x)!==(OWN[i]!=="HC")||!(OWN[i]==="HC"?/High Court/:OWN[i]==="CC"?/Criminal Court/:/Civil Court/).test(x)) bad.push(i); } out.ownReader=bad.length?bad:true; }
await p.evaluate(()=>closeModal());
out.ownNote=await p.evaluate(async()=>{ await loadPrecNotes(); const c=(await loadCaselaw("crim")).find(x=>x.id==="user-2012-hc-a-91"), all=(await loadCaselaw("crim")).concat(await loadCaselaw("civ")); return !!c&&!c.url&&!!noteOf(c)&&!all.some(x=>/^user-(1429|514|931)/.test(x.id)); });
/* 2026/HC-B12/34 (25 Dec 2026), on detention during an investigation: from the court's own PDF, all 82 paragraphs and 24 notes; it leads the remand list, the script asks the third question, and the older judgments it differs from say so */
out.b34=await p.evaluate(async()=>{ await loadPrecNotes(); const id="user-2026-hc-b12-34", bad=[]; const c=(await loadCaselaw("crim")).find(x=>x.id===id); if(!c||!noteOf(c)) bad.push("not listed");
  const P=await (await fetch("proc-prec.json")).json(), T=await (await fetch("proc.json")).json();
  if(P.tracks["ord-remand"].crim[0][0]!==id||P.crim["crpc:60"][0][0]!==id) bad.push("not first"); if(!T.tracks["ord-remand"].checks.some(x=>x.id==="o12"&&/61-1/.test(x.cite))) bad.push("no step");
  if(!/ތިންވަނަ ސުވާލަކީ/.test(SAY0.remand["ވަޒަންކޮށް ނިންމުން"])) bad.push("no question"); const N=(await (await fetch("prec-notes.json")).json()).notes; for(const k of ["sl-b2b132b8fe","sl-77857d2755","sl-b10bb563dd"]) if(!N[k].c.every(x=>/2026\/HC-B12\/34/.test(x))) bad.push(k); return bad.length?bad:true; });
{ const x=T("user-2026-hc-b12-34"); out.b34text=JSON.stringify(x.filter(b=>b[0]==="p"&&b[2]).map(b=>b[2]))===JSON.stringify([...Array(82)].map((_,i)=>i+1))&&x.filter(b=>b[0]==="fn").length===24; }
/* the explanations show in the Precedents tab */
await p.evaluate(()=>{ location.hash="#prec"; }); await p.waitForSelector('#view .plist2 .pcase',{timeout:15000});
out.notesShown=await p.evaluate(async ids=>{ const c=(await loadCaselaw("crim")).concat(await loadCaselaw("civ")); return ids.every(i=>c.some(x=>x.id===i&&noteOf(x))); },Object.values(TEXTNOTE));
out.errs=errs.length?errs:true;
console.log(JSON.stringify(out,null,1)); await b.close(); process.exit(Object.values(out).every(v=>v===true)?0:1);})();
