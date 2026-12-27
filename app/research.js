/* Qaziyya research (judgments, laws, uploaded laws, curated precedents) and settings */
"use strict";
const RS={tab:"judg",q:"",court:"",year:"",cat:"",page:0,full:null,fullQ:"",lawQ:"",law:null,lawIn:"",upQ:"",curQ:"",curLib:"crim"};
let LIBIX=null, LIBUP=null;
const TSH={}, DSH={};
const loadLibIndex=()=>LIBIX? Promise.resolve(LIBIX): getJSON("lib-data/index.json").then(j=>{ if(LIBIX) return LIBIX;
  j.cases.forEach(r=>{ if(!r[3]) r[3]=/\/SC\/|SC-/.test(r[2])?"SC":/HC/.test(r[2])?"HC":""; r._h=DVN([r[1],r[2],r[5],r[6],r[7],r[8],r[9],r[10],r[11],r[12],r[13],r[14]].join(" ")); });
  return LIBIX=j; });
const shard=(pre,i,M)=>M[i]? Promise.resolve(M[i]): getJSON("lib-data/"+pre+"-"+String(i).padStart(2,"0")+".json").then(j=>M[i]=j);
const courtName=k=>k==="SC"?t("ސުޕްރީމް ކޯޓު","Supreme Court"):k==="HC"?t("ހައިކޯޓު","High Court"):k==="CC"?t("ކްރިމިނަލް ކޯޓު","Criminal Court"):k==="CV"?t("ސިވިލް ކޯޓު","Civil Court"):t("ކޯޓު","Court");
const terms=q=>DVN(q).split(/\s+/).filter(x=>x.length>1);

/* the snapshot line, filled from the library index (tools/sync_saeedlex.py keeps its date and counts) */
function libSnap(full){
  const el=h("span",null,t("Saeed Lex ގެ ސްނެޕްޝޮޓް","Saeed Lex snapshot"));
  getJSON("lib-info.json").then(j=>{ const i=j.info||{}, n=x=>Number(x||0).toLocaleString("en-US");
    el.textContent=t("Saeed Lex ގެ ސްނެޕްޝޮޓް: ","Saeed Lex snapshot: ")+(i.updated||"")+(full?" · "+n(i.laws)+t(" ގާނޫނު"," laws")+" · "+n(i.cases)+t(" ހުކުމް"," judgments")+" · "+n(i.texts)+t(" ހުކުމުގެ ފުރިހަމަ ލަފުޒު"," full-text judgments"):""); }).catch(()=>{});
  return el; }
function viewResearch(){
  const tabs=h("div",{class:"tabs"},[["judg",t("ހުކުމްތައް","Judgments")],["laws",t("ގާނޫނުތައް","Laws")],["up",t("އަޕްލޯޑުކުރި ގާނޫނު","Uploaded laws")],["cur",t("ހޮވާފައިވާ ސާބިގާ","Precedent library")],["new",t("އާ ހުކުމްތައް","New judgments")]].map(([k,tx])=>{ const b=h("button",{type:"button",class:RS.tab===k?"on":""},tx);
    if(k==="new") newUnread().then(n=>{ if(n) b.appendChild(h("span",{class:"ct red",style:"margin-inline-start:6px"},String(n))); }).catch(()=>{}); b.onclick=()=>{ RS.tab=k; viewResearch(); }; return b; }));
  const body=h("div",{style:"display:flex;flex-direction:column;gap:16px"});
  R(V,page(t("ގާނޫނުތަކާއި ހުކުމްތައް","Laws and judgments"),libSnap(),tabs),body);
  ({judg:resJudg,laws:resLaws,up:resUp,cur:resCur,new:resNew}[RS.tab]||resJudg)(body);
  drawBack();   /* with a law open, back goes to the list */
}
/* a file that did not arrive (a dropped connection): say so, with a button to try again */
const notLoaded=(box,again)=>e=>{ console.warn(e); R(box,h("div",{class:"empty"},t("ލޯޑެއް ނުކުރެވުނެވެ.","It could not be loaded.")," ",h("button",{type:"button",class:"btn sm",onclick:again},t("އަލުން މަސައްކަތްކުރުން","Try again")))); };
/* ---- judgments: index search, filters, opt-in full-text search ---- */
function resJudg(body){
  R(body,h("div",{class:"empty"},h("span",{class:"spin"})," ",t("ހުކުމްތަކުގެ ލިސްޓު ލޯޑުކުރަނީ…","Loading the index…")));
  loadLibIndex().then(ix=>{
    if(RS.tab!=="judg") return;
    const years=[...new Set(ix.cases.map(r=>String(r[4]).slice(0,4)).filter(Boolean))].sort().reverse();
    const cats=[...new Set(ix.cases.map(r=>r[5]).filter(Boolean))].sort();
    const q=h("input",{class:"inp",value:RS.q,placeholder:t("ގަޒިއްޔާ ނަންބަރު، ފަރާތް، މައުޒޫއު، ސުވާލު…","Number, party, subject, issue…")});
    const list=h("div",{class:"list"}), info=h("div",{class:"sm mut"}), more=h("div");
    const draw=()=>{
      const w=terms(RS.q);
      clear.hidden=!(RS.full&&RS.fullQ===RS.q);
      const L=ix.cases.filter(r=>(!RS.court||r[3]===RS.court)&&(!RS.year||String(r[4]).startsWith(RS.year))&&(!RS.cat||r[5]===RS.cat)&&(RS.full&&RS.fullQ===RS.q?RS.full.has(r[0]):w.every(x=>r._h.includes(x))));
      L.sort((a,b)=>String(b[4]).localeCompare(String(a[4])));
      info.textContent=L.length+" "+t("ހުކުމް","judgments")+(RS.full&&RS.fullQ===RS.q?" · "+t("ފުރިހަމަ ލަފުޒުން ހޯދި","full-text match"):"");
      R(list,L.slice(0,(RS.page+1)*50).map(judgRow));
      R(more,L.length>(RS.page+1)*50? h("button",{class:"btn",type:"button",onclick:()=>{ RS.page++; draw(); }},t("އިތުރަށް","More")):null);
    };
    q.oninput=()=>{ RS.q=q.value; RS.page=0; draw(); };
    const S=(k,opts,lab)=>{ const x=sel(RS[k],[["",lab]].concat(opts),v=>{ RS[k]=v; RS.page=0; draw(); }); x.setAttribute("aria-label",lab); x.classList.add("qfilter"); return x; };
    const prog=h("span",{class:"sm mut"});
    const full=h("button",{class:"btn sm",type:"button"},I("search"),t("ހުކުމްތަކުގެ ފުރިހަމަ ލަފުޒުން ހޯދުން","Search the full texts"));
    const clear=h("button",{class:"btn sm ghost",type:"button",onclick:()=>{ RS.full=null; draw(); }},t("ފުރިހަމަ ލަފުޒުން ހޯދުން ދޫކޮށްލުން","Clear full text"));
    full.onclick=async()=>{ const query=RS.q, w=terms(query); if(!w.length){ toast(t("ހޯދަން ބޭނުންވާ ބަސް ލިޔުން ލާޒިމުވެއެވެ.","Type something to search for.")); return; }
      full.disabled=true; const hit=new Set(); const n=ix.info.tshards;
      try{ for(let i=0;i<n;i++){ prog.textContent=(i+1)+" / "+n; const s=await shard("t",i,TSH); for(const id in s){ const tx=DVN(s[id].map(b=>b[1]).join(" ")); if(w.every(x=>tx.includes(x))) hit.add(id); } }
      // rows whose index fields match count too
      ix.cases.forEach(r=>{ if(w.every(x=>r._h.includes(x))) hit.add(r[0]); });
      if(query===RS.q){ RS.full=hit; RS.fullQ=query; RS.page=0; draw(); } }catch(error){ toast(t("ހޯދުން ނުކުރެވުނު","Search failed. Try again.")); }finally{ prog.textContent=""; full.disabled=false; } };
    R(body,h("div",{class:"card",style:"display:flex;flex-direction:column;gap:10px"},q,h("div",{class:"bar qfilters"},S("court",[["SC",courtName("SC")],["HC",courtName("HC")],["CC",courtName("CC")],["CV",courtName("CV")]],t("ހުރިހާ ކޯޓެއް","Every court")),S("year",years.map(y=>[y,y]),t("ހުރިހާ އަހަރެއް","Every year")),S("cat",cats.map(c=>[c,DVU(c)]),t("ހުރިހާ މައުޒޫއެއް","Every subject")))),
      h("div",{class:"bar",style:"justify-content:space-between"},info,h("div",{class:"bar"},prog,full,clear)),
      h("section",{class:"panel"},h("div",{class:"pb"},list,more)),
      h("p",{class:"sm mut"},t("ފުރިހަމަ ލަފުޒު ހުރީ "+ix.info.texts+" ހުކުމެއްގެ. ބާކީ ހުކުމްތަކުގެ ހުލާސާ ހުރީ.","Full texts are available for "+ix.info.texts+" judgments; the rest show their summary.")));
    draw();
  }).catch(e=>{ console.error(e); R(body,h("div",{class:"note"},t("ލައިބްރަރީ ލޯޑެއް ނުވި.","The library could not be loaded."))); });
}
function judgRow(r){
  return h("div",{class:"bar",style:"justify-content:space-between;align-items:flex-start"},
    h("div",{style:"flex:1"},h("div",{class:"bar",style:"gap:8px"},h("b",{class:"n"},r[2]||r[1]),h("span",{class:"sm mut"},courtName(r[3])+" · "+r[4]+(r[5]?" · "+DVU(r[5]):"")),r[16]>=0?h("span",{class:"chip gr"},t("ލަފުޒު","Text")):null,r[18]?h("span",{class:"chip"},t("ތަފްސީލު އަދި ނެތް","Details not added yet")):null),
      h("div",null,DVU([r[6],r[7]].filter(Boolean).join(" ވ. "))),r[9]?h("div",{class:"sm"},DVU(r[9])):null,r[12]?h("div",{class:"sm mut"},DVU(r[12]).slice(0,240)):null),
    h("button",{class:"btn sm",type:"button",onclick:()=>openJudg(r)},t("ކިޔުން","Read")));
}
function attachJudgment(r){
  const cases=Store.cases.filter(c=>c.status!=="closed");
  if(!cases.length) return null;
  const label=t("ގަޒިއްޔާ ހޮއްވާ","Choose a case");
  const select=sel("",[["",label],...cases.map(c=>[c.id,[c.no,c.title||c.partyB].filter(Boolean).join(" · ")||c.id])],()=>{});
  select.setAttribute("aria-label",label);
  return h("div",{class:"bar"},select,h("button",{class:"btn dk",type:"button",onclick:async()=>{
    const c=caseById(select.value);
    if(!c){ toast(t("ފުރަތަމަ މައްސަލައެއް ހޮއްވަވާ.","Choose a case first.")); select.focus(); return; }
    c.prec=c.prec||[];
    if(!c.prec.some(p=>p.id===r[0])){
      c.prec.push({id:r[0],label:[r[1],r[2]].filter(Boolean).join(" · "),court:r[3],date:r[4],prop:"",fit:"",url:/^user-/.test(r[0])?"":"https://saeedlex.com/c/"+encodeURIComponent(r[0])+"/",later:""});
      await saveCase(c);
    }
    closeModal(); toast(t("ގަޒިއްޔާއަށް އިތުރުކުރެވިއްޖެ","Saved to the case."));
  }},t("ގަޒިއްޔާއަށް އިތުރުކުރުން","Save judgment to case")));
}
async function openJudg(r){
  openModal(h("div",{class:"empty"},h("span",{class:"spin"})));
  let d,tx; try{ [d,tx]=await Promise.all([shard("d",r[15],DSH).then(s=>s[r[0]]||{}),r[16]>=0?shard("t",r[16],TSH).then(s=>s[r[0]]||[]):Promise.resolve([])]); }
  catch(e){ const box=h("div"); notLoaded(box,()=>openJudg(r))(e); openModal(mhead(N(r[2]||r[1]),courtName(r[3])),box); return; }
  const sum=d.sum||{};
  const sec=(lab,v)=>v?h("div",null,h("b",null,lab),h("p",{style:"margin:4px 0 10px;white-space:pre-wrap"},DVU(v))):null;
  const blocks=tx.map(b=>b[0]==="h"?h("h3",{style:"margin:14px 0 6px"},DVU(b[1])):b[0]==="li"?h("li",null,DVU(b[1])):h("p",{style:"margin:0 0 8px"},b[2]!=null?h("span",{class:"sm mut"},b[2]+". "):null,DVU(b[1])));
  openModal(mhead(N(r[2]||r[1]),courtName(r[3])+" · "+r[4]+(r[8]?" · "+DVU(r[8]):"")),
    h("div",null,DVU([r[6],r[7]].filter(Boolean).join(" ވ. "))),
    (d.j||[]).length? h("div",{class:"sm mut"},t("ފަނޑިޔާރުން: ","Bench: ")+d.j.map(DVU).join("، ")):null,
    r[14]? h("div",{class:"sm mut"},t("ތިރީ ކޯޓު: ","Lower court: ")+DVU(r[14])):null,
    h("div",{class:"card"},sec(t("ސުވާލު","Issue"),r[12]),sec(t("ނަތީޖާ","Outcome"),r[10]),sec(t("ހެޑްނޯޓު","Headnote"),r[11]),sec(t("ހާދިސާ","Facts"),sum.facts),sec(t("ސަބަބު","Reasons"),sum.reasons),
      (d.l||[]).length? h("div",null,h("b",null,t("ބަލާފައިވާ ގާނޫނު","Laws cited")),h("ul",{style:"margin:4px 0;padding-inline-start:20px"},d.l.slice(0,30).map(x=>h("li",null,DVU(x))))):null),
    d.up? h("div",{class:"note"},t("މި ލަފުޒަކީ ތިޔަބޭފުޅާ އަޕްލޯޑުކުރެއްވި ކޮޕީއިން ކޮމްޕިއުޓަރުން ކިޔާފައިވާ ލަފުޒެކެވެ. ހުލާސާއާއި އުސޫލުތައް އެކުލަވާލާފައިވަނީ އޭއައި އިންނެވެ. އެއީ އަދި މީހަކު ޗެކުކޮށްފައިވާ އެއްޗެއް ނޫނެވެ. ނިންމުމެއްގައި ހަވާލާދެއްވުމުގެ ކުރިން އަސްލު ލިޔުމާ އަޅާކިޔުއްވާށެވެ. އައިޑީ ނަންބަރާއި ގޭގެ ނަން […] ގެ ގޮތުގައި ފޮރުވާފައިވެއެވެ.","This text was read by computer from the copy you uploaded. The summary and principles were prepared with AI and nobody has checked them yet. Compare with the original judgment before citing it. ID numbers and house names are hidden as […].")):null,
    d.ut? h("div",{class:"note"},t("ތިރީގައިވާ ލަފުޒަކީ ތިޔަބޭފުޅާ އަޕްލޯޑުކުރެއްވި ކޮޕީއިން ކޮމްޕިއުޓަރުން ކިޔާފައިވާ ލަފުޒެކެވެ. އެއީ އަދި މީހަކު ޗެކުކޮށްފައިވާ އެއްޗެއް ނޫނެވެ. ނިންމުމެއްގައި ހަވާލާދެއްވުމުގެ ކުރިން އަސްލު ލިޔުމާ އަޅާކިޔުއްވާށެވެ. އައިޑީ ނަންބަރާއި، ގޭގެ ނަމާއި، ކުޑަކުއްޖަކު ދެނެގަނެވޭ މައުލޫމާތު […] ގެ ގޮތުގައި ފޮރުވާފައިވެއެވެ.","The text below was read by computer from the copy you uploaded, and nobody has checked it yet. Compare with the original judgment before citing it. ID numbers, house names and anything that could identify a child are hidden as […].")):null,
    r[3]==="CC"||r[3]==="CV"? h("div",{class:"note"},t("މިއީ ޝަރީއަތްކުރާ ކޯޓެއްގެ ހުކުމެކެވެ. މިސާލެއްގެ ގޮތުގައި ކިޔުއްވާށެވެ. މެޖިސްޓްރޭޓް ކޯޓު މިއަކުން މަޖުބޫރެއް ނުވެއެވެ.","This is a trial court's judgment. Read it as an example: it does not bind a magistrate court.")):null,
    attachJudgment(r),
    blocks.length? h("div",{class:"card",style:"max-height:55vh;overflow:auto"},blocks): h("div",{class:"note"},t("މި ހުކުމުގެ ފުރިހަމަ ލަފުޒު ލައިބްރަރީގައި ނެތް.","No full text for this judgment in the library.")),
    h("div",{class:"bar"},d.own?null:h("a",{class:"btn",href:"https://saeedlex.com/c/"+encodeURIComponent(r[0])+"/",target:"_blank",rel:"noopener"},"Saeed Lex ↗"),/^https?:\/\//i.test(r[17])?h("a",{class:"btn",href:r[17],target:"_blank",rel:"noopener"},t("އަސްލު ލިޔުން","Original judgment")):null));
}
/* ---- laws ---- */
function resLaws(body){
  if(RS.law) return lawReader(body);
  R(body,h("div",{class:"empty"},h("span",{class:"spin"})));
  loadLibLaws().then(L=>{
    const q=h("input",{class:"inp",value:RS.lawQ,placeholder:t("ގާނޫނުގެ ނަމާއި ނަންބަރު","Law title or number"),style:"flex:1"});
    const list=h("div",{class:"list"});
    const draw=()=>{ const w=terms(RS.lawQ); R(list,L.filter(r=>w.every(x=>DVN(r[0]+" "+r[1]).includes(x))).map(r=>h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("b",{class:"n"},r[0])," ",DVU(r[1]),isGazKey(r[2])?h("span",{class:"chip",style:"margin-inline-start:6px"},t("ގެޒެޓު","Gazette")):null),h("button",{class:"btn sm",type:"button",disabled:r[4]<0?"":null,onclick:()=>{ RS.law=r[2]; RS.lawIn=""; viewResearch(); }},t("ކިޔުން","Read"))))); };
    q.oninput=()=>{ RS.lawQ=q.value; draw(); };
    R(body,h("div",{class:"card bar"},q,h("span",{class:"sm mut"},L.length+" "+t("ގާނޫނު","laws"))),h("section",{class:"panel"},h("div",{class:"pb"},list)));
    draw();
  }).catch(notLoaded(body,()=>resLaws(body)));
}
function lawReader(body){
  R(body,h("div",{class:"empty"},h("span",{class:"spin"})));
  libLaw(RS.law).then(L=>{
    if(!L){ RS.law=null; viewResearch(); return; }
    const q=h("input",{class:"inp",value:RS.lawIn,placeholder:t("މި ގާނޫނުގައި ހޯދާ (ބަސް ނުވަތަ މާއްދާގެ ނަންބަރު)","Search in this law (word or article number)"),style:"flex:1"});
    const box=h("div");
    const S=L.s||[];
    let visible=100;
    const arts=[]; let cur=null;
    S.forEach(x=>{ if(x[0]===0){ arts.push({ch:x}); cur=null; } else if(x[0]===1){ cur={a:x,sub:[]}; arts.push(cur); } else if(cur) cur.sub.push(x); else arts.push({loose:x}); });
    const draw=()=>{ const w=terms(RS.lawIn); const num=/^\d+(?:-\d+)?$/.test(RS.lawIn.trim())?RS.lawIn.trim():null;
      const show=arts.filter(a=>(!num&&!w.length)||(a.a&&(num?String(a.a[1])===num:w.every(x=>DVN([a.a[2],a.a[3]].concat(a.sub.map(s=>s[3]||s[2])).join(" ")).includes(x)))));
      R(box,show.slice(0,visible).map(a=>a.ch? h("h3",{style:"margin:16px 0 6px;color:var(--blue)"},DVU([a.ch[1],a.ch[2]].filter(Boolean).join(" · "))):
        a.loose? h("p",null,DVU(a.loose[3]||a.loose[2])):
        h("div",{class:"art",style:"margin:8px 0"},h("b",null,a.a[1]+". "+DVU(a.a[2]||"")),a.a[3]?h("p",{style:"margin:4px 0"},DVU(a.a[3])):null,a.sub.map(s=>h("p",{style:"margin:2px 0;padding-inline-start:"+((s[0]-1)*18)+"px"},s[1]?h("b",null,s[1]+" "):null,DVU(s[3]||s[2]||""))),readerJudgments(RS.law,String(a.a[1])))),
        show.length>visible?h("button",{type:"button",class:"btn",onclick:()=>{ visible+=100; draw(); }},t("އިތުރަށް ދައްކާ","Show more")):null,
        !show.length? h("div",{class:"empty"},t("ނުފެނުނު.","Nothing found.")):null); };
    q.oninput=()=>{ RS.lawIn=q.value; visible=100; draw(); };
    R(body,h("div",{class:"card"},h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("b",{class:"n"},L.key||"")," ",h("b",null,DVU(L.t)),h("div",{class:"sm mut"},[L.cons,L.imp?t("ތަންފީޒު: ","In force: ")+L.imp:""].filter(Boolean).map(DVU).join(" · "))),h("button",{class:"btn sm",type:"button",onclick:()=>{ RS.law=null; viewResearch(); }},t("ލިސްޓަށް","Back to the list"))),
      L.src==="gazette"&&!L.typed?gazNote(L.url):null,
      h("div",{class:"bar",style:"margin-top:8px"},q)),h("section",{class:"panel"},h("div",{class:"pb"},box)),L.url?h("div",{class:"sm mut",dir:"ltr"},t("އަސްލު: ","Source: ")+L.url):null);
    draw();
  }).catch(notLoaded(body,()=>lawReader(body)));
}
/* ---- uploaded laws (text extracted from the files the magistrate added in Qaziyya) ---- */
function resUp(body){
  R(body,h("div",{class:"empty"},h("span",{class:"spin"})," ",t("ލޯޑުކުރަނީ…","Loading…")));
  (LIBUP?Promise.resolve(LIBUP):uploadedLaws().then(j=>{ j.forEach(x=>x._h=DVN(x.title+" "+x.number+" "+x.text)); return LIBUP=j; })).then(U=>{
    const q=h("input",{class:"inp",value:RS.upQ,placeholder:t("ނަމާއި ލަފުޒުން ހޯދުން","Search titles and text"),style:"flex:1"});
    const list=h("div",{class:"list"});
    const draw=()=>{ const w=terms(RS.upQ); R(list,U.filter(x=>w.every(y=>x._h.includes(y))).map(x=>h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("b",null,DVU(x.title))," ",h("span",{class:"sm mut"},[x.number,x.note,x.file].filter(Boolean).join(" · "))),h("button",{class:"btn sm",type:"button",onclick:()=>openModal(mhead(DVU(x.title),x.number),h("div",{class:"card",style:"white-space:pre-wrap;max-height:70vh;overflow:auto"},x.text||t("ލަފުޒެއް ނުނެގުނު.","No text was extracted.")))},t("ކިޔުން","Read"))))); };
    q.oninput=()=>{ RS.upQ=q.value; draw(); };
    R(body,h("div",{class:"card bar"},q,h("span",{class:"sm mut"},U.length+" "+t("ފައިލު","files"))),h("section",{class:"panel"},h("div",{class:"pb"},list)));
    draw();
  }).catch(notLoaded(body,()=>resUp(body)));
}
/* ---- curated precedents: the hand-checked criminal and civil sets the drafting AI uses ---- */
function resCur(body){ curList(body); curMarks(body); }
function curList(body){
  R(body,h("div",{class:"empty"},h("span",{class:"spin"})));
  loadCaselaw(RS.curLib).then(LIB=>{
    const q=h("input",{class:"inp",value:RS.curQ,placeholder:t("މައުޒޫއު، ސުވާލު، ނަންބަރު…","Subject, issue, number…"),style:"flex:1"});
    const list=h("div",{class:"list"});
    const draw=()=>{ const w=terms(RS.curQ); const L=(w.length?LIB.filter(c=>w.every(x=>c._hay.includes(x))):LIB).slice(0,80);
      R(list,L.map(c=>h("details",{class:"art"},h("summary",null,h("b",{class:"n"},c.cite||c.no)," · "+courtName(c.court)+" · "+(c.date||"")+" · ",c.parties||"",c.status==="setaside"?h("span",{class:"pill over"},t("އަނބުރާ ގެނައުން","Set aside")):(laterPill(c))),
        c.outcome?h("p",null,c.outcome):null,h("ul",{style:"padding-inline-start:20px"},(c.hn||[]).map(x=>h("li",null,x[0]?h("b",null,x[0]+" "):null,x[1]))),c.later?h("div",{class:"note"},c.later):null,c.url&&/^https:\/\//.test(c.url)?h("a",{href:c.url,target:"_blank",rel:"noopener"},"Saeed Lex"):null))); };
    q.oninput=()=>{ RS.curQ=q.value; draw(); };
    R(body,h("div",{class:"card bar"},q,sel(RS.curLib,[["crim",groupName("crim")],["civ",groupName("civ")]],v=>{ RS.curLib=v; viewResearch(); }),h("span",{class:"sm mut"},LIB.length)),h("section",{class:"panel"},h("div",{class:"pb"},list)));
    draw();
  }).catch(()=>R(body,h("div",{class:"note"},t("ލޯޑެއް ނުވި.","Could not load."))));
}

/* ---------- settings ---------- */
function viewSettings(){ settingsPage(); V.append(civTargetsPanel(),noticePanel(),sayPanel()); settingsBackup(); }
function settingsPage(){
  const S=Store.settings;
  const set=k=>async v=>{ S[k]=v; await saveSettings(); };
  /* holidays: provisional dates; the ones that depend on the moon are flagged until checked */
  const hy=h("div",{class:"list"});
  const drawH=()=>R(hy,S.holidays.slice().sort((a,b)=>a.d.localeCompare(b.d)).map(x=>h("div",{class:"bar",style:"justify-content:space-between"},
    h("div",null,h("span",{class:"n"},x.d)," · "+DV_D[D(x.d).getDay()]+" · ",x.n,x.verify?h("span",{class:"pill due",style:"margin-inline-start:6px"},t("ކަށަވަރުކުރަން","To verify")):null),
    h("div",{class:"bar"},x.verify?h("button",{class:"btn sm",type:"button",onclick:async()=>{ x.verify=false; await saveSettings(); drawH(); }},I("check"),t("ކަށަވަރު","Verified")):null,h("button",{class:"btn sm ghost red",type:"button",title:t("ފުހެލުން","Remove"),"aria-label":t("ފުހެލުން","Remove"),onclick:async()=>{ S.holidays=S.holidays.filter(y=>y!==x); await saveSettings(); drawH(); }},"✕")))));
  drawH();
  const hd=h("input",{class:"inp",type:"date"}), hn=h("input",{class:"inp",placeholder:t("ބަންދު ދުވަހުގެ ނަން","Name")});
  const cf=h("input",{class:"inp",type:"date"}), ct=h("input",{class:"inp",type:"date"}), cn=h("input",{class:"inp",placeholder:t("ސަބަބު (މިސާލު: ކޯޓު ބަދަލުވުން)","Reason")});
  const cl=h("div",{class:"list"},(S.closures||[]).map(x=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",null,h("span",{class:"n"},x.from+(x.to&&x.to!==x.from?" – "+x.to:""))," · "+(x.n||"")),h("button",{class:"btn sm ghost red",type:"button",title:t("ފުހެލުން","Remove"),"aria-label":t("ފުހެލުން","Remove"),onclick:async()=>{ S.closures=S.closures.filter(y=>y!==x); await saveSettings(); }},"✕"))));
  const tracks=PROC? Object.entries(PROC.tracks).filter(([k,v])=>v.unrev): [];
  if(!PROC) loadProc().then(()=>{ if(location.hash==="#settings") viewSettings(); });
  /* writing style: the judgment pages' own style instructions, confirmed law and model passages */
  const sbox=h("div");
  const stab=h("div",{class:"tabs"},[["crim",t("ޖިނާއީ · އަމުރު","Criminal · orders")],["civ",t("މަދަނީ · އާއިލީ","Civil · family")]].map(([k,tx])=>{ const bt=h("button",{type:"button",class:(UI.styleKind||"crim")===k?"on":""},tx); bt.onclick=()=>{ UI.styleKind=k; [...stab.children].forEach(x=>x.classList.toggle("on",x===bt)); embedShow(k,sbox,null,"set"); }; return bt; }));
  const styleBox=panel("pen",t("ލިޔާ ގޮތް","Writing style"),stab,h("p",{class:"sm mut",style:"margin:0 0 8px"},t("މިތަނުގައިވާ އިރުޝާދާއި ނަމޫނާ ޕެސެޖްތައް ކޮންމެ ހުކުމަކާއި އަމުރެއް ލިޔާއިރު ބޭނުންކުރެވޭނެ.","These instructions and model passages apply to every judgment and order.")),sbox);
  setTimeout(()=>embedShow(UI.styleKind||"crim",sbox,null,"set"),0);
  R(V,page(t("ސެޓިންގްސް","Settings"),Store.mode==="db"?t("ޑޭޓާ ރައްކާވަނީ ފަނޑިޔާރުގެ Claude އެކައުންޓުގައި، ހަމައެކަނި ފަނޑިޔާރުއަށް.","Your data is kept in your Claude account, private to you."):t("ޑޭޓާ ރައްކާވަނީ މި ބްރައުޒަރުގައި.","Data is kept in this browser.")),noteBar(),
    flowSettingsPanel(),
    h("div",{class:"row"},
      h("div",{class:"col3",style:"display:flex;flex-direction:column;gap:16px"},
        panel("users",t("ކޯޓާއި ފަނޑިޔާރު","Court and magistrate"),null,h("div",{class:"fgrid"},fld(t("ފަނޑިޔާރުގެ ނަން","Magistrate's name"),inp(S.judge,set("judge"))),fld(t("ކޯޓު","Court"),inp(S.court,set("court"))),
          fld(t("ކޯޓުގެ ކޯޑު (ގަޒިއްޔާ ނަންބަރު)","Court code (case numbers)"),inp(S.courtCode||"F10C",set("courtCode"))),
          ...["crim","ord","civ","fam"].map(g=>fld(t("ނަންބަރުގެ ކޯޑު: ","Number code: ")+groupName(g),inp((S.noCodes||{})[g]||NO_CODES[g],async v=>{ S.noCodes=Object.assign({},S.noCodes,{[g]:v.trim().toUpperCase()}); await saveSettings(); }))))),
        panel("pen",t("ހުކުމުގެ ފޯމެޓު (ޑިފޯލްޓު)","Judgment formats (default)"),null,h("div",{class:"fgrid"},
          fld(t("ޖިނާއީ / އަމުރު","Criminal / orders"),sel(S.format,[["t12",t("12 ބައިގެ ފޯމެޓު","12-part format")],["sc",t("ސުޕްރީމް ކޯޓުގެ ފޯމެޓު","Supreme Court format")],["crc",t("ކްރިމިނަލް ކޯޓުގެ ފޯމެޓު","Criminal Court format")]],set("format"))),
          fld(t("މަދަނީ / އާއިލީ","Civil / family"),sel(S.formatCiv,[["hs",t("ސުޕްރީމް ކޯޓުގެ ސުރުޚީ · ސިވިލް ކޯޓުގެ ހެޑަރު","Supreme Court headings · Civil Court header")],["sc",t("ސުޕްރީމް ކޯޓުގެ ފޯމެޓު","Supreme Court format")],["cc",t("ސިވިލް ކޯޓުގެ ފޯމެޓު","Civil Court format")]],set("formatCiv"))),
          fld(t("ސްކްރީނުގެ ބަސް","Screen language"),sel(S.lang,[["dv","ދިވެހި"],["en","English"]],async v=>{ S.lang=v; await saveSettings(); }))),
          h("p",{class:"sm mut",style:"margin:8px 0 0"},t("ކޮންމެ މައްސަލައެއްގެ ފޯމެޓު ޑްރާފްޓު ލިޔާއިރު ބަދަލުކުރެވޭނެއެވެ. ހުކުމްތައް ލިޔެވެނީ އަބަދުވެސް ދިވެހިބަހުންނެވެ.","Each case's format can be changed when drafting. Judgments are always written in Dhivehi."))),
        styleBox,
        panel("home",t("ކޯޓު ރޫމުތައް","Court rooms"),null,h("p",{class:"sm mut",style:"margin:0 0 6px"},t("ކޮންމެ ރޫމެއް ވަކި ސަތަރެއްގައި ލިޔުން. އަޑުއެހުން ތާވަލުކުރާއިރު ހޮވޭނެއެވެ.","One per line; picked when scheduling a hearing.")),(()=>{ const ta=h("textarea",{class:"inp",rows:3}); ta.value=(Store.settings.rooms||[]).join("\n"); ta.onchange=async()=>{ Store.settings.rooms=ta.value.split("\n").map(x=>x.trim()).filter(Boolean); await saveSettings(); }; return ta; })()),
    orderTplSettings(),
    panel("cal",t("ސަރުކާރު ބަންދު ދުވަސްތައް","Public holidays"),null,
          h("div",{class:"note"},t("މި ތާރީހުތަކަކީ ހަމައެކަނި ލަފާކުރެވޭ ތާރީހުތަކެވެ. ހަނދު ފެނުމާ ގުޅިފައިވާ ދުވަސްތައް («ކަށަވަރުކުރަން») ސަރުކާރުން އިއުލާނުކުރުމުން ބަދަލުކުރައްވާ.","These dates are provisional. Moon-dependent days («To verify») should be corrected when the government announces them.")),
          hy,h("div",{class:"fgrid",style:"margin-top:10px"},hd,hn),h("button",{class:"btn sm",style:"margin-top:8px",type:"button",onclick:async()=>{ if(!hd.value||!hn.value){ toast(t("ތާރީހާއި ނަން ލިޔުން ލާޒިމުވެއެވެ.","Enter date and name.")); return; } S.holidays.push({d:hd.value,n:hn.value,verify:false}); await saveSettings(); }},I("plus"),t("އިތުރުކުރުން","Add"))),
        panel("flag",t("ކޯޓު ބަންދު ދުވަސްތައް","Court closure days"),null,cl,h("div",{class:"fgrid",style:"margin-top:10px"},cf,ct,cn),h("button",{class:"btn sm",style:"margin-top:8px",type:"button",onclick:async()=>{ if(!cf.value){ toast(t("ތާރީހު ލިޔުން ލާޒިމުވެއެވެ.","Enter the date.")); return; } S.closures.push({from:cf.value,to:ct.value||cf.value,n:cn.value}); await saveSettings(); }},I("plus"),t("އިތުރުކުރުން","Add")))),
      h("div",{class:"col2",style:"display:flex;flex-direction:column;gap:16px"},
        panel("list",t("އާއިލީ މައްސަލަތަކާއި، މިލްކުވެރިކަން ބަދަލުކުރުމުގެ އިޖުރާއަތުގެ ލިސްޓު","Family and transfer of ownership checklists"),null,h("p",{class:"sm mut",style:"margin:0 0 8px"},t("އާއިލާއާބެހޭ ގާނޫނާއި (4/2000) ކުޑަކުދިންގެ ހައްގުތައް ރައްކާތެރިކުރުމުގެ ގާނޫނާއި (19/2019) ގެވެށި އަނިޔާ ހުއްޓުވުމުގެ ގާނޫނާއި (3/2012) ބިމުގެ ގާނޫނާއި (1/2002) މިލްކުވެރިކަން ބަދަލުކުރުމުގެ ގާނޫނުން (9/68) ތައްޔާރުކުރި ޑްރާފްޓެކެވެ. ކަށަވަރުކުރުމުން، މި އިޖުރާއަތުތައް ފުރިހަމަނުވެ މަރުހަލާ ބަދަލު ނުކުރެވޭނެއެވެ.","Drafted from the Family Act (4/2000), the Child Rights Act (19/2019), the Domestic Violence Prevention Act (3/2012), the Land Act (1/2002) and the Transfer of Ownership Act (9/68). Once approved they block a stage until done.")),
          tracks.length? h("div",{class:"list"},tracks.map(([k,v])=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",null,t(DVU(v.dv),v.en)," ",h("span",{class:"sm mut"},v.checks.length)),S.reviewedTracks[k]? h("span",{class:"bar"},h("span",{class:"pill done"},t("ކަށަވަރު ","Approved ")+S.reviewedTracks[k]),h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ delete S.reviewedTracks[k]; await saveSettings(); }},t("އަނބުރާ ގެނައުން","Undo"))): h("button",{class:"btn sm",type:"button",onclick:async()=>{ S.reviewedTracks[k]=isoD(new Date()); await saveSettings(); }},I("check"),t("ކަށަވަރުކުރުން","Approve"))))): h("span",{class:"spin"})),
        samplesPanel(),
        panel("book",t("ލައިބްރަރީ","Library"),null,h("div",{class:"sm"},libSnap(true))))));
  const sections=[...V.querySelectorAll(".panel>.ph h2")];
  const label=t("ސެޓިންގްސްގެ ބައިތައް","Settings sections");
  /* every section as one row of links under the title */
  const jump=h("nav",{class:"qjump settings-jump","aria-label":label},sections.map(heading=>h("button",{type:"button",onclick:()=>{
    heading.tabIndex=-1; heading.style.scrollMarginBlockStart="5rem"; heading.focus({preventScroll:true}); heading.scrollIntoView({block:"start"}); }},heading.textContent)));
  V.querySelector(".page-heading")?.after(jump);

}


/* ======================= Procedures: every case type's steps, stage by stage, by case type or by procedure law ======================= */
const PROC_LAWS=[["1-2002","ބިމުގެ ގާނޫނު (1/2002)","Land Act (1/2002)"],["9-68","މިލްކުވެރިކަން ބަދަލުކުރުމުގެ ގާނޫނު (9/68)","Transfer of Ownership Act (9/68)"],["crpc","ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު (12/2016)","Criminal Procedure Act (12/2016)"],["reg","ޝަރީއަތްކުރުމާބެހޭ ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދު (2021-SC-REG-01)","Criminal Trial Procedure Regulation (2021-SC-REG-01)"],["cpa","މަދަނީ އިޖުރާއަތުގެ ގާނޫނު (32/2021)","Civil Procedure Act (32/2021)"],["4-2000","ދިވެހިރާއްޖޭގެ އާއިލާ ގާނޫނު (4/2000)","Family Act (4/2000)"],["19-2019","ކުޑަކުދިންގެ ހައްގުތައް ހިމާޔަތްކުރުމުގެ ގާނޫނު (19/2019)","Child Rights Protection Act (19/2019)"],["3-2012","ގެވެށި އަނިޔާ ހުއްޓުވުމުގެ ގާނޫނު (3/2012)","Domestic Violence Prevention Act (3/2012)"],["ja","ކޯޓުތަކުގެ ގާނޫނު (22/2010)","Judicature Act (22/2010)"],
  ["2026-R-60","މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު (2026/R-60)","Magistrate Courts Regulation (2026/R-60)"],["2026-R-35","*","Regulation on judges stepping aside from cases (2026/R-35)"],["2022-G-26","މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ އާއިލީ އިޖުރާއަތުގެ އުސޫލު (2022/G-26)","Magistrate Courts Family Procedure Rules (2022/G-26)"],["2022-R-99","އާއިލާއާބެހޭ ގަވާއިދު (2022/R-99)","Family Regulation (2022/R-99)"],
  ["34-2026","*","Protection of Name and Reputation (Defamation) Act (34/2026)"],
  ["2026-R-34","*","Regulation on judges' financial statements (2026/R-34)"],["2026-R-44","*","Regulation on evaluating judges (2026/R-44)"],["2026-R-32","*","Regulation on temporary assignment of judges (2026/R-32)"],["2024-G-2","*","Judges' attendance, sick leave and leave rules (2024/G-2)"],
  ["2023-R-135","*","Legal aid for domestic violence victims (2023/R-135)"],["2023-R-116","*","Marriages of prisoners (2023/R-116)"],
  ["2022-R-187","*","*"],["2025-R-116","*","*"],["2020-N-198-2","*","Notice: CrPC ch. 29-1 (2020)"],
  ["2020-R-72","*","*"],["2026-R-9","*","*"],["2021-R-117","*","*"],["2021-R-82","*","*"],["2021-R-81","*","*"],["2021-R-94","*","*"],
  ["2010-R-3","*","*"],["2022-R-102","*","*"],["2022-R-105","*","*"],["2023-R-170","*","*"],["2023-R-180","*","*"],["2019-R-1052","*","*"],["2025-R-113","*","*"],["2022-R-13","*","*"],["2022-R-183","*","*"],["2023-R-152","*","*"],["2022-R-235","*","*"]];
/* "*" = take the title from the library's laws.json */
const procLawsReady=()=>loadLibLaws().then(L=>{ PROC_LAWS.forEach(l=>{ if(l[1]!=="*"&&l[2]!=="*") return; const r=L.find(x=>x[2]===l[0]); const num=r?r[0]:l[0];
  if(l[1]==="*") l[1]=(r?DVU(r[1]):l[0])+" ("+num+")"; if(l[2]==="*") l[2]=(r?DVU(r[1]):l[0])+" ("+num+")"; }); }).catch(()=>{});
/* a library law's text by chapter, for the Procedures tab */
function lawOutline(lk){
  const box=h("div",null,h("span",{class:"spin"}));
  libLaw(lk).then(L=>{ if(!L){ R(box,h("div",{class:"mut"},t("ލަފުޒު ނުފެނުނު.","Text not found."))); return; }
    const S=L.s||[], groups=[]; let g=null, a=null;
    S.forEach(x=>{ if(x[0]===0){ g={ch:x,arts:[]}; groups.push(g); a=null; } else { if(!g){ g={ch:null,arts:[]}; groups.push(g); } if(x[0]===1){ a={a:x,sub:[]}; g.arts.push(a); } else if(a) a.sub.push(x); else g.arts.push({a:["","",x[2],x[3]],sub:[]}); } });
    const art=x=>h("div",{class:"art",style:"margin:6px 0"},h("b",null,(x.a[1]?x.a[1]+". ":"")+DVU(x.a[2]||"")),x.a[3]?h("p",{style:"margin:3px 0"},DVU(x.a[3])):null,x.sub.map(s=>h("p",{style:"margin:2px 0;padding-inline-start:"+((s[0]-1)*18)+"px"},s[1]?h("b",null,s[1]+" "):null,DVU(s[3]||s[2]||""))));
    const q=DVN(procUI.q.trim()), hit=x=>!q||DVN([x.a[1],x.a[2],x.a[3]].concat(x.sub.map(s=>s[3]||s[2])).join(" ")).includes(q);
    R(box,L.src==="gazette"&&!L.typed?gazNote(L.url):null,groups.map(G=>{ const A=G.arts.filter(hit); if(!A.length) return null;
      if(!G.ch) return A.map(art);
      const d=h("details",{class:"pstage"},h("summary",null,h("b",null,DVU([G.ch[1],G.ch[2]].filter(Boolean).join(" · "))),h("span",{class:"sm mut"}," · "+A.length+" "+t("މާއްދާ","articles"))),A.map(art));
      d.open=!!q; return d; }));
  });
  return box;
}
const PROC_GROUPS=[["crim","ޖިނާއީ ދައުވާ","Criminal trials"],["ord","އަމުރާއި ހުށަހެޅުން","Orders and applications"],["civ","މަދަނީ ދައުވާ","Civil claims"],["fam","އާއިލީ މައްސަލަ","Family cases"]];
const procUI={mode:"type",group:"",law:"",q:"",open:{}};
function viewProcs(){
  if(PROC_LAWS.some(l=>l[1]==="*"||l[2]==="*")){ R(V,h("div",{class:"empty"},h("span",{class:"spin"}))); procLawsReady().then(()=>{ PROC_LAWS.forEach(l=>{ if(l[1]==="*") l[1]=l[0]; if(l[2]==="*") l[2]=l[0]; }); if(location.hash==="#procs") viewProcs(); }); return; }
  if(!PROC){ R(V,h("div",{class:"empty"},h("span",{class:"spin"}))); loadProc().then(()=>{ if(location.hash==="#procs") viewProcs(); }); return; }
  const T=PROC.tracks, keys=Object.keys(T);
  const typesOf=k=>Object.entries(PROC.types).filter(([,L])=>L.includes(k)).map(([ty])=>ty);
  const cites=(x,law)=>(x.refs||[]).some(r=>r[0]===law);
  const match=x=>{ const q=DVN(procUI.q.trim()); if(!q) return true; return DVN([x.dv,x.en,x.cite,x.cite_en].join(" ")).includes(q); };
  const list=h("div",{class:"list"}), count=h("span",{class:"sm mut"});
  const segBtn=(v,dv,en)=>h("button",{class:"btn sm"+(procUI.mode===v?" dk":""),type:"button",onclick:()=>{ procUI.mode=v; viewProcs(); }},t(dv,en));
  const q=h("input",{class:"inp",type:"search",value:procUI.q,placeholder:t("ހޯދާ: މިސާލު ކަފާލަތު، 107، ހެކި","Search: e.g. bail, 107, witness"),style:"max-width:320px",oninput:e=>{ procUI.q=e.target.value; draw(); }});
  const pick=procUI.mode==="law"
    ? sel(procUI.law,[["",t("ގާނޫނެއް ނަންގަވާ","Choose a law")]].concat(PROC_LAWS.map(([k,dv,en])=>[k,t(dv,en)])),v=>{ procUI.law=v; draw(); })
    : sel(procUI.group,[["",t("ހުރިހާ ބާވަތެއް","All kinds")]].concat(PROC_GROUPS.map(([k,dv,en])=>[k,t(dv,en)])),v=>{ procUI.group=v; draw(); });
  pick.style.maxWidth="380px";
  function trackCard(k,onlyLaw){
    const tr=T[k], st=STAGES[tr.g]||[];
    const checks=tr.checks.filter(x=>(!onlyLaw||cites(x,onlyLaw))&&match(x)); if(!checks.length) return null;
    let n=0;
    const body=st.map(([s])=>{ const L=checks.filter(x=>x.stage===s); if(!L.length) return null;
      return h("div",{class:"pstage"},h("h4",null,stageLabel(tr.g,s)),h("ol",{class:"psteps",start:n+1},L.map(x=>{ n++; return h("li",null,h("div",null,checkText(x)),articleBox(x)); }))); });
    const d=h("details",{class:"card pcard"},h("summary",null,h("b",null,t(DVU(tr.dv),tr.en)),h("span",{class:"sm mut"}," · "+checks.length+" "+t("އިޖުރާއަތު","steps")),tr.unrev&&!trackReviewed(k)?h("span",{class:"pill due",style:"margin-inline-start:6px"},t("ފަނޑިޔާރު ބަލަން","Not yet reviewed")):null,
      typesOf(k).length?h("span",{class:"sm mut"}," · "+typesOf(k).map(ty=>t(DVU(TYPES[ty].dv),TYPES_EN[ty]||ty)).join("، ")):null),onlyLaw?null:leadBox(k),body,onlyLaw?null:h("div",{class:"bar"},tr.unrev&&!trackReviewed(k)?h("button",{class:"btn sm dk",type:"button",onclick:async()=>{ Store.settings.reviewedTracks[k]=isoD(new Date()); await saveSettings(); toast(t("ކަށަވަރުކުރެވިއްޖެ.","Approved.")); }},I("check")," ",t("ބަލައި ކަށަވަރުކުރީމެވެ","I have reviewed it")):null),onlyLaw?null:noteBox(TRACK_SCR[k]||"gen"));
    d.open=!!procUI.open[k]||!!procUI.q.trim(); d.ontoggle=()=>{ procUI.open[k]=d.open; };
    return d;
  }
  function draw(){
    let cards=[];
    if(procUI.mode==="law"){
      const laws=procUI.law?PROC_LAWS.filter(l=>l[0]===procUI.law):PROC_LAWS;
      laws.forEach(([lk,dv,en])=>{ const C=keys.map(k=>trackCard(k,lk)).filter(Boolean);
        const lib=isLibKey(lk)&&!/^\d+-\d{2,4}$/.test(lk);
        if(!C.length&&!(lib&&procUI.law)) return;
        cards.push(h("h3",{class:"psec"},t(dv,en),C.length?h("span",{class:"sm mut"}," · "+C.length+" "+t("ބާވަތް","case kinds")):null),...C);
        if(lib&&procUI.law){ const k="out:"+lk; const d=h("details",{class:"card pcard"},h("summary",null,h("b",null,t("މުޅި ލަފުޒު، ބާބުން ބާބަށް","The full text, chapter by chapter"))));
          d.open=!C.length||!!procUI.open[k]||!!procUI.q.trim(); let done=false; const fill=()=>{ if(d.open&&!done){ done=true; d.appendChild(lawOutline(lk)); } };
          d.ontoggle=()=>{ procUI.open[k]=d.open; fill(); }; fill(); cards.push(d); } });
    } else {
      PROC_GROUPS.filter(g=>!procUI.group||g[0]===procUI.group).forEach(([g,dv,en])=>{ const C=keys.filter(k=>T[k].g===g).map(k=>trackCard(k)).filter(Boolean); if(C.length) cards.push(h("h3",{class:"psec"},t(dv,en)),...C); });
    }
    const missing=Object.keys(TYPES).filter(ty=>!PROC.types[ty]);
    R(count,cards.filter(c=>c.tagName==="DETAILS").length+" "+t("ލިސްޓު","lists"));
    R(list,cards.length?cards:h("div",{class:"empty"},t("ނުފެނުނު.","Nothing found.")),
      missing.length&&!procUI.q.trim()?h("div",{class:"sm mut",style:"margin-top:10px"},t("މި ބާވަތްތަކަށް އިޖުރާއަތުގެ ލިސްޓެއް ނެތް: ","No step list yet for: ")+missing.map(ty=>t(DVU(TYPES[ty].dv),TYPES_EN[ty]||ty)).join("، ")):null);
  }
  R(V,page(t("އިޖުރާއަތުތައް","Procedures"),t("ކޮންމެ ބާވަތެއްގެ މައްސަލައެއް ކުރިއަށް ގެންދާނެ ގޮތް، މަރުހަލާއަކުން މަރުހަލާއަކަށް، ގާނޫނުގެ މާއްދާއާއެކު. މާއްދާ ފިތާލުމުން ލަފުޒު ފެނޭނެ.","How each kind of case goes, stage by stage, with the article each step rests on. Open an article to read its text.")),
    h("div",{class:"card bar",style:"flex-wrap:wrap;gap:8px"},h("div",{class:"bar",style:"gap:4px"},segBtn("type","ބާވަތުން","By case type"),segBtn("law","ގާނޫނުން","By procedure law")),pick,q,count),list);
  draw();
}
