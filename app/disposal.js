/* Qaziyya: the disposal report (ޝަރީޢަތް ނިމުނު ގޮތުގެ ރިޕޯޓް) of a criminal case, in the format of the official file
   (forms/disposal.docx). The magistrate writes or checks each part here; the file keeps its look, with this court's header. */
const DISP=[
  /* key, heading (as in the format), English, numbered?, what goes in it (also the AI's brief) */
  ["kw",null,"Key words","p","the subject words in one line, separated by ' – ': the offence, then the laws and articles (e.g. 'ބިރުދެއްކުން – ޤާނޫނު ނަންބަރު 9/2014 ގެ 122 ވަނަ މާއްދާ')"],
  ["sum","ދަޢުވާގެ ޚުލާޞާ:","Summary of the charge","p","one or two sentences: 'މިއީ ދައުލަތުގެ ފަރާތުން ... ގެ މައްޗަށް ކުރާ ... ގެ ދަޢުވާއެވެ.' then what the State says happened"],
  ["facts","ދަޢުވާ ބިނާކުރި ވާޤިޢާތައް","Facts the charge rests on","n","the material facts the charge rests on, one per line"],
  ["legal","ދަޢުވާގެ ޤާނޫނީ އަސާސް","Legal basis","n","under which law and articles the charge is brought, one point per line"],
  ["elem","ކުށުގެ އުންޞުރުތައް","Elements of the offence","n","each element the State must prove, one per line"],
  ["prelim","އިބްތިދާއީ އަޑުއެހުން ބާއްވައި، ޙައްޤުތައް ކަށަވަރުކޮށްދިނުން","Preliminary hearing and rights","n","that the preliminary hearing was held and the accused's rights (lawyer, silence, time to prepare, copies of the papers) were explained and secured"],
  ["resp","ދަޢުވާއަށް ޖަވާބުދާރީވި ގޮތް","How the accused answered","n","how the charge was read and how the accused answered (admitted / denied / plea agreement)"],
  ["exp","އަވަސްނިޔާގެ އަޑުއެހުން","Expedited hearing","n","only if the accused admitted: the expedited hearing, that the admission was confirmed as free and voluntary"],
  ["evid",null,"Evidence (contested trial)","n","only if the accused denied: the evidence presented by each side and the witnesses heard"],
  ["weigh",null,"Weighing the evidence","n","only if the accused denied: how the court weighed the evidence against each element"],
  ["extra",null,"Other matter (own heading)","n","only if the record shows one: another matter decided (e.g. money or property taken by the State); otherwise empty"],
  ["find","ނިޔާ ކަނޑައެޅުން","Finding","n","the finding on each charge and the reasons, citing the articles"],
  ["subm","އަދަބާ ބެހޭގޮތުން ދެފަރާތުން ދެއްކި ވާހަކަ","Submissions on sentence","n","what the State and the accused said on sentence"],
  ["princ","އަދަބު ކަނޑައެޅުމުގެ އުޞޫލުތައް ތަޠްބީޤް ކުރުން","Sentencing principles","n","the sentencing law and guidelines applied (Penal Code chapter on sentencing, guideline)"],
  ["range","(ހ) އަދަބުގެ މިންވަރު:","(a) Sentence range","p","the range the law sets and the standard sentence"],
  ["aggr","(ށ) އަދަބު މަތިވާ ޙާލަތް:","(b) Aggravating factors","p","aggravating factors found, or that there are none"],
  ["mitig","(ނ) އަދަބު ދަށްވާ ޙާލަތް:","(c) Mitigating factors","p","mitigating factors found (e.g. admission, first offence), or none"],
  ["sent","(ރ) ކަނޑައަޅާން ފެންނަ އަދަބު:","(d) Sentence to be given","p","how the sentence is worked out and the sentence"],
  ["newno","އައު ޤަޟިއްޔާ ނަންބަރު ދިނުން","New case number for co-accused","n","only if some accused are separated into a new case: their names and the new number; otherwise empty"],
  ["judg0","ޙުކުމް:","Judgment (opening)","p","the opening paragraph of the judgment: 'ދެންފަހެ، ދައުލަތުން، ... ގެ މައްޗަށް ހުށަހަޅާފައިވާ ... ގެ ދަޢުވާ ...'"],
  ["orders",null,"Judgment (orders)","n","the operative orders, one per line: conviction or acquittal per charge, the sentence, when it runs from, time in custody counted, things confiscated, appeal right"]
];
const DISP_DV={kw:"ކީވޯޑްތައް (ސުރުޚީގެ ދަށުގައިވާ ސަތަރު)",evid:"ހެކި (އިންކާރުކުރި މައްސަލައެއްނަމަ)",weigh:"ހެކި ވަޒަންކުރުން (އިންކާރުކުރި މައްސަލައެއްނަމަ)",extra:"އެހެން ކަމެއް (ސުރުޚީ ލިޔުއްވާ)",orders:"ހުކުމް: ނިންމުންތައް"};
const DISP_H={evid:"ހެކި ހުށަހެޅުމާއި ހެކިބަސް ނެގުން",weigh:"ހެކި ވަޒަންކުރުން",extra:""};
const DSP=c=>c.disposal=c.disposal||{s:{},h:{},arts:[],ai:{}};
/* what can be said from the record without the AI */
function dispDefaults(c){
  const x=c.dates||{}, A=accused(c), P=partiesOf(c,"a")[0]||{name:c.partyA||""}, names=A.map(p=>[p.address,p.name].filter(Boolean).join("، ")).join("، އަދި ");
  const ch=c.charges||[], conf=confessed(c), lawArts=ch.filter(y=>y.law||y.arts).map(y=>(y.law?"ޤާނޫނު ނަންބަރު "+y.law+" ":"")+(y.arts?"ގެ "+y.arts+" ވަނަ މާއްދާ":"")).join("، ");
  const out={kw:[c.offence,...ch.filter(y=>y.law||y.arts).map(y=>(y.law?"ޤާނޫނު ނަންބަރު "+y.law+" ":"")+(y.arts?"ގެ "+y.arts+" ވަނަ މާއްދާ":""))].filter(Boolean).join(" – "),
    sum:names?"މިއީ ދައުލަތުގެ ފަރާތުން، "+names+" ގެ މައްޗަށް ކުރާ ދަޢުވާއެވެ."+(c.offence?" ދަޢުވާގެ ބާވަތަކީ، "+c.offence+"އެވެ.":""):"",
    legal:lawArts?"މި ދަޢުވާ އުފުލާފައިވަނީ "+lawArts+" ގެ ދަށުންނެވެ.":"",
    resp:x.prelimAt?(fD(x.prelimAt)+" ގައި ބޭއްވުނު އިބްތިދާއީ އަޑުއެހުމުގައި ދަޢުވާ ކިޔައިދީ، ދަޢުވާއަށް ޖަވާބުދާރީވުމަށް ފުރުޞަތު ދެވުނެވެ."+(conf?" ދަޢުވާއަށް އިޢުތިރާފުވިއެވެ.":x.pleaDealAt?" އިޢުތިރާފުގެ އެއްބަސްވުމެއް ހުށަހެޅިއެވެ.":" ދަޢުވާއަށް އިންކާރުކުރިއެވެ.")):"",
    orders:ch.filter(y=>y.outcome||y.sentence).map(y=>[y.text,y.outcome,y.sentence].filter(Boolean).join(": ")).join("\n")||c.sentence||""};
  return out;
}
async function buildDisposal(c){
  const D0=DSP(c), F={zip:await formZip("disposal")}; const zip=F.zip, P=new DOMParser();
  F.doc=P.parseFromString(await zip.file("word/document.xml").async("string"),"application/xml"); F.slots=[]; F.ps=[];
  const x=c.dates||{}, A=accused(c), PA0=partiesOf(c,"a")[0]||{name:c.partyA||""}, PA=Object.assign({},PA0,{name:String(PA0.name||"").replace(/ގެ އޮފީސް$/,"")}), done=x.judgedAt||isoD(new Date());
  const V={NO:c.no||"",FORM:c.regNo||"",REF:c.refNo||"",TITLE:(PA.name||"ޕްރޮސިކިއުޓަރ ޖެނެރަލް")+" ވ. "+((A[0]||{}).name||"")+(A.length>1?" އާއި އިތުރު "+(A.length-1)+" މީހުން":""),
    OFF:c.offence||typeName(c),SEC:"",JUDGEFULL:Store.settings.judge?JUDGE_TITLE()+" "+Store.settings.judge:"",FILED:fD(filedOn(c)),DONE:fD(done),FILEDH:hijriD(D(filedOn(c))),DONEH:hijriD(D(done)),
    PA:PA.name||"",B1:A[0]?[A[0].name,A[0].address].filter(Boolean).join("، "):"",B2:A[1]?[A[1].name,A[1].address].filter(Boolean).join("، "):"",B3:A.slice(2).map(p=>[p.name,p.address].filter(Boolean).join("، ")).join("؛ "),
    LA1:PA.lawyer||"",LA2:"",LB1:(A[0]||{}).lawyer||"",LB2:A.slice(1).map(p=>p.lawyer).filter(Boolean).join("؛ "),
    JUDGE:Store.settings.judge||"",JTITLE:JUDGE_TITLE(),FOOT:[Store.settings.court||"",COURT_ISLAND()].filter(Boolean).join("، ")};
  const S=Object.assign({},D0.s); S.kw=S.kw||dispDefaults(c).kw;
  const lines=k=>String(S[k]||"").split(/\n+/).map(s=>s.trim()).filter(Boolean);
  const setT=(p,text)=>{ const ts=[...p.getElementsByTagNameNS(WNS,"t")]; ts.forEach((e,i)=>e.textContent=i?"":text); };
  const fill=async doc=>{
    for(const tEl of [...doc.getElementsByTagNameNS(WNS,"t")]){ const m=(tEl.textContent||"").match(/^\{\{(\w+)(?::(\w+))?\}\}/); if(!m||!doc.documentElement.contains(tEl)) continue;
      let para=tEl; while(para&&para.localName!=="p") para=para.parentNode;
      if(!m[2]){ tEl.textContent=tEl.textContent.replace(m[0],V[m[1]]!=null?V[m[1]]:""); continue; }
      if(m[1]==="H"){ tEl.textContent=(D0.h&&D0.h[m[2]])||DISP_H[m[2]]||""; continue; }
      if(m[1]==="S"){ const L=lines(m[2]);
        if(!L.length){ const prev=para.previousSibling&&para.previousSibling.nodeType===1?para.previousSibling:null; const keepHead=/^(judg0|orders|legal)$/.test(m[2]);
          if(prev&&!keepHead&&prev.localName==="p") prev.parentNode.removeChild(prev); para.parentNode.removeChild(para); continue; }
        setT(para,L[0]); let at=para; L.slice(1).forEach(s=>{ const q=para.cloneNode(true); setT(q,s); at.parentNode.insertBefore(q,at.nextSibling); at=q; }); continue; }
      if(m[1]==="A"&&m[2]==="l"){ let tr=para; while(tr&&tr.localName!=="tr") tr=tr.parentNode; let tbl=tr; while(tbl&&tbl.localName!=="tbl") tbl=tbl.parentNode;
        const arts=(D0.arts||[]).filter(a=>a&&(a[0]||a[1]));
        if(!arts.length){ tbl.parentNode.removeChild(tbl); continue; }
        let at=tr; arts.forEach((a,i)=>{ const q=i?tr.cloneNode(true):tr; [...q.getElementsByTagNameNS(WNS,"t")].forEach(e=>{ if(/\{\{A:l\}\}/.test(e.textContent)) e.textContent=a[0]||""; else if(/\{\{A:q\}\}/.test(e.textContent)) e.textContent=a[1]||""; }); if(i){ at.parentNode.insertBefore(q,at.nextSibling); at=q; } }); continue; }
    } };
  await fill(F.doc);
  /* the header (case number) and footer (court) */
  for(const n of Object.keys(zip.files).filter(n=>/^word\/(header|footer)\d*\.xml$/.test(n))){ const d=P.parseFromString(await zip.file(n).async("string"),"application/xml"); await fill(d); zip.file(n,new XMLSerializer().serializeToString(d)); }
  return buildForm(F,{});
}
function openDisposal(c){
  const D0=DSP(c), def=dispDefaults(c), conf=confessed(c);
  DISP.forEach(([k])=>{ if(D0.s[k]==null&&def[k]) D0.s[k]=def[k]; });
  const show=k=>!(k==="exp"&&!conf&&!D0.s.exp)&&!((k==="evid"||k==="weigh")&&conf&&!D0.s[k]);
  const list=h("div",{class:"fslots"}), prev=h("div");
  const draw=()=>R(list,DISP.filter(([k])=>show(k)).map(([k,dv,en,num])=>{ const head=dv||(k in DISP_H?null:"");
    const ta=area(D0.s[k]||"",v=>{ D0.s[k]=v; delete D0.ai[k]; ta.style.borderColor=""; },k==="kw"?2:4); if(D0.ai[k]) ta.style.borderColor="var(--ai)";
    const hIn=k in DISP_H? inp(D0.h[k]!=null?D0.h[k]:DISP_H[k],v=>D0.h[k]=v,{placeholder:t("ސުރުޚީ","Heading")}):null;
    return h("div",{class:"fslot",style:"display:block"},h("div",{class:"sm"},h("b",null,dv?t(DVU(dv),en):t(DISP_DV[k]||en,en))," ",h("span",{class:"mut"},num==="n"?t("· ކޮންމެ ސަތަރަކީ ނަންބަރު ޖަހާ ޕެރެގްރާފެއް","· one numbered paragraph per line"):"")),hIn,ta); }),
    h("div",{class:"fslot",style:"display:block"},h("div",{class:"sm"},h("b",null,t("މާއްދާތައް (ޤާނޫނީ އަސާސްގެ ތާވަލު)","Articles quoted (legal basis table)"))," ",h("span",{class:"mut"},t("· ކޮންމެ ސަތަރެއްގައި: މާއްދާ | ނައްސު","· one per line: article | text"))),
      area((D0.arts||[]).map(a=>a.join(" | ")).join("\n"),v=>D0.arts=v.split(/\n+/).map(s=>s.split("|").map(z=>z.trim())).filter(a=>a[0]||a[1]),3)));
  draw();
  const name=()=>("ޝަރީޢަތް ނިމުނު ގޮތުގެ ރިޕޯޓު "+(c.no||"").replace(/\//g,"-")+".docx");
  const mark=async stored=>{ D0.madeAt=isoDT(new Date()); logEv(c,"ޝަރީޢަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ހެދީ"+(stored?" (ފައިލުގައި)":"")); c.formsLog=(c.formsLog||[]).concat({key:"disposal",at:D0.madeAt,stored:!!stored}); await saveCase(c); };
  const ai=aiBtn(t("ހުސް ބައިތައް އޭއައި ލިޔުން","Draft the empty parts with AI"),async()=>{
    const want=DISP.filter(([k])=>show(k)&&!String(D0.s[k]||"").trim());
    if(!want.length&&(D0.arts||[]).length){ toast(t("ހުސް ބައެއް ނެތް.","Nothing empty.")); return; }
    const r=await askJSON("You are drafting the disposal report (ޝަރީޢަތް ނިމުނު ގޮތުގެ ރިޕޯޓް) of a criminal case decided by a Maldives magistrate court, in the official format. Write each part listed, in formal court Dhivehi (Dhivehi Academy spelling), in the style of Maldivian criminal judgments. Use only what the case record shows: never invent facts, evidence, dates or sentences; where the record does not show something, write an empty string for that part. Parts marked 'only if' are empty unless that condition holds. For parts that are numbered, put each paragraph on its own line (separated by \\n). Also give 'arts': a list of [article label, its text as quoted in the charge or the law] for the articles charged, only if the record has their text.\nAnswer as JSON {\"<key>\":\"text\",...,\"arts\":[[\"...\",\"...\"]]}.\n\nPARTS:\n"+want.map(([k,dv,en,n,brief])=>k+": "+(dv?DVU(dv)+" — ":"")+en+": "+brief).join("\n")+"\n\nCASE RECORD:\n"+caseRecord(c),{modelTier:"default"});
    Object.entries(r||{}).forEach(([k,v])=>{ if(k==="arts"){ if(Array.isArray(v)&&!(D0.arts||[]).length) D0.arts=v.filter(a=>Array.isArray(a)).map(a=>[String(a[0]||""),String(a[1]||"")]); return; }
      if(v&&DISP.some(d=>d[0]===k)&&!String(D0.s[k]||"").trim()){ D0.s[k]=String(v); D0.ai[k]=1; } });
    await saveCase(c); draw(); toast(t("އޭއައި ލިޔުނު ބައިތައް ވައިލެޓުކުލައިން. ކޮންމެ ސަތަރެއް ބައްލަވާ.","Drafted parts are outlined in violet. Check every line.")); });
  openModal(mhead(t("ޝަރީޢަތް ނިމުނު ގޮތުގެ ރިޕޯޓު","Disposal report"),(c.no||"")+" · "+t("ރަސްމީ ފޯމެޓު","official format")),
    h("p",{class:"sm mut",style:"margin:0"},t("ކޮންމެ ބައެއް ލިޔުއްވާ ނުވަތަ ބައްލަވާ. ހުސްކޮށް ހުންނަ ބައިތަކާއި އެބައިގެ ސުރުޚީ ރިޕޯޓުގައި ނުހިމެނޭނެ.","Write or check each part. Empty parts, with their headings, are left out of the report.")),
    list,
    h("div",{class:"bar",style:"margin-top:8px"},
      h("button",{class:"btn dk",type:"button",onclick:async ev=>{ ev.target.disabled=true; try{ await saveCase(c); const b=await buildDisposal(c); await saveBlobAs(name(),b); await mark(false); }catch(e){ console.error(e); toast(t("ރިޕޯޓު ނުހެދުނު.","Could not make the report.")); } ev.target.disabled=false; }},I("down"),t("ވޯޑް ފައިލު","Word file")),
      h("button",{class:"btn",type:"button",onclick:async ev=>{ ev.target.disabled=true; try{ await saveCase(c); const b=await buildDisposal(c); const o=await storeOriginal(c,new File([b],name(),{type:b.type})); if(o){ o.sec="judg"; o.src="court"; } await mark(!!o); if(o) toast(t("މައްސަލައިގެ ލިޔެކިޔުމުގައި ރައްކާކުރެވިއްޖެ.","Saved to the case documents.")); }catch(e){ console.error(e); toast(t("ރައްކާ ނުކުރެވުނު.","Could not save.")); } ev.target.disabled=false; }},I("folder"),t("މައްސަލައިގައި ރައްކާކުރުން","Save to the case")),
      h("button",{class:"btn",type:"button",onclick:async()=>{ try{ if(!window.mammoth) await loadScript("lib/mammoth.browser.min.js"); const b=await buildDisposal(c); const r=await mammoth.convertToHtml({arrayBuffer:await b.arrayBuffer()}); const box=h("div",{class:"fprev",dir:"rtl"}); box.innerHTML=r.value; R(prev,box); box.scrollIntoView({behavior:"smooth"}); }catch(e){ console.error(e); toast(t("ބެލުމަށް ނުދައްކާލެވުނު.","No preview.")); } }},t("ބެލުން","Preview")),
      ai,
      h("button",{class:"btn",type:"button",onclick:async()=>{ await saveCase(c); closeModal(); }},t("ރައްކާކޮށް ނިންމާލުން","Save and close"))),prev);
}
