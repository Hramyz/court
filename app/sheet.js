/* Qaziyya: Hearing sheet and Still to check.
   - Hearing sheet (#sheet): one hearing on one printed page: steps, words, time limits, appeal period.
   - Still to check (#check): everything waiting for the magistrate's approval, with a count; and the questions to ask at the
     attachment and the things to read or decide, each ticked when done (settings.asked {question id: date}).
   Time limits and questions come from sheet.json, which tools/build_handbook.py writes from the handbook's ch/sheet.txt and ch/ask.txt. */
"use strict";
const SHT={key:"remand",caseId:"",words:true};
const CK={open:false}; /* the list of questions stays open while they are ticked */
const loadSheet=()=>getJSON("sheet.json");
const askedOn=()=>(Store.settings.asked=Store.settings.asked||{});
const answered=q=>!!askedOn()[q.k];
/* a question to ask at the court, or a thing to read or decide */
function askRow(q,draw){
  const done=answered(q);
  return h("div",{class:"ck-q"+(done?" ok":"")},h("div",{class:"ck-qt"},done?I("check"):null,h("b",null,prT(q.t))),h("div",{class:"sm mut"},q.s==="gen"?t("އާންމު","General"):scrName(q.s)),prRefs(q.refs),
    h("div",{class:"bar"},h("button",{type:"button",class:"btn sm"+(done?" ghost":" dk"),onclick:async()=>{ const A=askedOn(); if(done) delete A[q.k]; else A[q.k]=isoD(new Date()); await holdSave(saveSettings); draw(); }},done?t("ފާހަގަ ނެގުން","Remove the mark"):t("މިކަން ނިމިއްޖެ","This is done"))));
}
const loadFail=(at,again)=>e=>{ console.warn(e); if((location.hash||"")===at) R(V,h("div",{class:"empty"},t("ލޯޑެއް ނުކުރެވުނެވެ.","It could not be loaded.")," ",h("button",{type:"button",class:"btn sm",onclick:again},t("އަލުން މަސައްކަތްކުރުން","Try again")))); };

/* ======================= the hearing sheet ======================= */
function sheetGo(k,caseId){ SHT.key=k; SHT.caseId=caseId||""; location.hash="#sheet"; }
/* the script of a case's next hearing */
const sheetKey=c=>scrTypeKey(c)||(SCR_PATH[c.type]||["prelim"])[0];
function sheetEl(J){
  const k=SHT.key, c=SHT.caseId?caseById(SHT.caseId):null, v=scrVars(c), S=J.sheets[k]||{l:[],a:[]};
  const cite=refs=>{ const by={}; refs.forEach(([l,n])=>(by[l]=by[l]||[]).push(n)); return Object.entries(by).map(([l,n])=>t((PRLAW[l]||SCR_LAW[l])[0],(PRLAW[l]||SCR_LAW[l])[1])+" "+n.join(t("، ",", "))).join(t("؛ ","; ")); };
  const lim=(L)=>L.map(x=>h("div",{class:"hs-l"},prT(x.t)," ",h("small",null,"("+cite(x.refs)+")")));
  return h("div",{class:"hs",dir:document.documentElement.dir,lang:document.documentElement.lang},
    h("div",{class:"hs-h"},h("b",null,scrName(k)),h("span",null,c?h("bdi",null,c.no):null,c?" · "+DVU(c.title||c.partyB||c.partyA||""):t("މައްސަލަ ނަންބަރު: ","Case number: ")+"…………………")),
    S.l.length||S.a.length?h("div",{class:"hs-lim"},S.l.length?h("div",null,h("b",null,t("މުއްދަތުތައް","Time limits")),lim(S.l)):null,S.a.length?h("div",{class:"hs-ap"},h("b",null,t("އިސްތިއުނާފުގެ މުއްދަތު","Appeal period")),lim(S.a)):null):null,
    h("div",{class:"hs-steps"},SCR_META[k].map((m,i)=>h("div",{class:"hs-s"},h("div",{class:"hs-st"},h("span",{class:"hs-box"}),h("b",null,(i+1)+". "+t(DV(m.t),m.en))),SHT.words?h("div",{class:"hs-w",dir:"rtl",lang:"dv"},sayLines(sayFill(sayText(k,m.t),v))):m.refs?h("small",null,cite(scrRefs(m.refs))):null))));
}
/* the largest letters with which the sheet still fits on one A4 page; 0 if it does not at a size that can be read */
function sheetFit(el){
  const box=h("div",{class:"hs-measure","aria-hidden":"true"},el); document.body.appendChild(box); let f=15;
  for(;f>=9;f-=.5){ el.style.fontSize=f+"px"; if(el.getBoundingClientRect().height<=1035&&el.scrollWidth<=el.clientWidth+1) break; }
  box.remove(); return f>=9?f:0;
}
function viewSheet(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})));
  return Promise.all([loadSheet(),document.fonts?document.fonts.ready:0]).then(([J])=>{ if((location.hash||"")!=="#sheet") return;
    const prev=h("section",{class:"card hs-view"}), info=h("div",{class:"sm mut",role:"status"});
    const draw=()=>{ R(prev,sheetEl(J)); R(info,sheetFit(sheetEl(J))?t("މިއީ އެއް ސަފްހާއަށް ޗާޕުކުރެވޭ ޝީޓެކެވެ.","This prints on one page."):t("މި ބަސްތައް އެއް ސަފްހާއަކަށް ނުފެތެއެވެ. «ބުނާނެ ބަސްތައް» ނަގާލައްވާށެވެ.","This is too long for one page. Turn off the words.")); };
    const k=h("select",{class:"inp",onchange:e=>{ SHT.key=e.target.value; draw(); }},SCR_GROUPS.map(g=>h("optgroup",{label:t(DV(g[1]),g[2])},g[4].map(x=>h("option",{value:x},scrName(x)))))); k.value=SHT.key;
    const cs=sel(SHT.caseId,[["",t("މައްސަލައެއްގެ ނަންތަކެއް ނުޖަހާ","No case: leave the names blank")]].concat(Store.cases.filter(x=>x.status!=="closed").map(x=>[x.id,x.no+" · "+DVU(x.title||x.partyB||x.partyA||"")])),x=>{ SHT.caseId=x; const c=x&&caseById(x); if(c){ SHT.key=sheetKey(c); k.value=SHT.key; } draw(); });
    const box=(f,dv,en)=>{ const i=h("input",{type:"checkbox",onchange:e=>{ SHT[f]=e.target.checked; draw(); }}); i.checked=SHT[f]; return h("label",{class:"ck-box"},i," ",t(dv,en)); };
    const print=()=>{ const el=sheetEl(J), f=sheetFit(el); el.style.fontSize=(f||9)+"px"; printHTML(el.outerHTML); };
    R(V,page(t("އަޑުއެހުމުގެ ޝީޓު","Hearing sheet"),t("އެއް އަޑުއެހުން އެއް ސަފްހާގައި: ފިޔަވަޅުތަކާއި، ބުނާނެ ބަސްތަކާއި، މުއްދަތުތަކާއި، އިސްތިއުނާފުގެ މުއްދަތު.","One hearing on one page: the steps, the words to say, the time limits and the appeal period.")),
      h("section",{class:"card","data-nodirty":""},h("div",{class:"fgrid"},fld(t("އަޑުއެހުން","Hearing"),k),fld(t("މައްސަލައަކުން ނަންތައް ފުރުން","Fill the names from a case"),cs)),
        h("div",{class:"bar",style:"margin-top:8px"},box("words","ބުނާނެ ބަސްތައް","The words to say"),h("button",{type:"button",class:"btn dk",onclick:print},I("doc")," ",t("ޗާޕުކުރުން","Print"))),info),prev);
    draw(); }).catch(loadFail("#sheet",viewSheet));
}

/* ======================= still to check ======================= */
function viewCheck(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})));
  return Promise.all([loadProc(),loadPrecNotes(),loadSheet()]).then(([,,J])=>{ if((location.hash||"")!=="#check") return;
    const go=(f)=>()=>f(), rows=[];
    const sec=(ic,dv,en,all,open,name,on,note)=>rows.push({ic,dv,en,n:all.length,left:all.filter(open),name,on,note});
    sec("chat","އަޑުއެހުމުގެ ސްކްރިޕްޓް","Hearing scripts",SAY_KEYS.map(x=>x[0]),k=>!sayOn(k),scrName,k=>hbGo("scripts",k),["ސްކްރިޕްޓް ކިޔުމަށްފަހު، «ކަށަވަރުކުރުން» އަށް ފިއްތަވާށެވެ.","Read the script, then press \"Approve\"."]);
    sec("list","ޗެކްލިސްޓު","Checklists",Object.keys(PROC.tracks).filter(k=>PROC.tracks[k].unrev),k=>!trackReviewed(k),k=>t(DVU(PROC.tracks[k].dv),PROC.tracks[k].en),k=>hbGo("procs",k),["ޗެކްލިސްޓު ކިޔުމަށްފަހު، އެތާ ކަށަވަރުކުރައްވާށެވެ.","Read the checklist, then approve it there."]);
    sec("pen","އަމުރުތަކުގެ ފޯމު","Order forms",Object.keys(ORDER_TPL),k=>!tplOf(k).approved,k=>DVU(ORDER_TPL[k].dv),()=>{ location.hash="#settings"; },["ސެޓިންގްސްގައި، ކޯޓުގެ ފޯމާ އެއްގޮތްތޯ ބައްލަވާށެވެ.","In Settings, match each to the court's own form."]);
    sec("book","އަހަންވީ އަދި ކިޔަންޖެހޭ ކަންކަން","Questions to ask, and things to read",J.asks,q=>!answered(q)); rows[rows.length-1].all=J.asks;
    if(Store.inbox.length) sec("spark","އޭއައި އިންބޮކްސް","AI inbox",Store.inbox,()=>true,x=>x.title||x.name||t("ލިޔުމެއް","A draft"),()=>{ location.hash="#inbox"; });
    const N=Object.keys(PNOTES||{}), rd=N.filter(id=>checkedOn("prec:"+id)).length;
    const read={ic:"scale",one:()=>{ Object.assign(PS,{mode:"list",subj:"",q:"",court:"",show:"tocheck",n:40}); location.hash="#prec"; },note:["މިއީ ބާކީ އޮތް ކަމެއް ނޫނެވެ. ހުކުމެއް ބޭނުންކުރެއްވުމުގެ ކުރިން، އެ ހުކުމް ކިޔުއްވުމަށްފަހު ފާހަގަކުރައްވާށެވެ.","This is not unfinished work. Before you rely on a judgment in a case, read it, then mark it."]};
    const tot=rows.reduce((a,x)=>a+x.n,0), left=rows.reduce((a,x)=>a+x.left.length,0), pc=tot?Math.round(100*(tot-left)/tot):100;
    R(V,page(t("ބަލަން ބާކީ ކަންކަން","Still to check"),t("ތިޔަބޭފުޅާގެ ރުހުމަށް ހުރި ހުރިހާ ކަމެއް އެއްތަނެއްގައި.","Everything waiting for your approval, in one place.")),
      h("section",{class:"card ck-top"},h("div",null,h("b",{class:"ck-n"},String(left))," ",t("ކަމެއް ބާކީ","left")," ",h("span",{class:"sm mut",dir:"ltr"},(tot-left)+" / "+tot)),h("div",{class:"pr-bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":String(pc),"aria-label":t("ބަލައި ނިމިފައި","Checked")},h("i",{style:"width:"+pc+"%"}))),
      rows.map(x=>{ const n=x.left.length, head=[I(x.ic)," ",h("b",null,t(x.dv,x.en))," ",h("span",{class:"pill "+(n?"due":"done")},n?t(n+" ބާކީ",n+" left"):t("ނިމިއްޖެ","Done"))," ",h("span",{class:"sm mut",dir:"ltr"},(x.n-n)+" / "+x.n)], note=x.note?h("p",{class:"sm mut"},t(...x.note)):null;
        if(x.all) return h("details",{class:"card ck ck-ask",open:CK.open,ontoggle:e=>{ CK.open=e.target.open; }},h("summary",null,head),x.left.concat(x.all.filter(answered)).map(q=>askRow(q,()=>{ const y=scrollY; viewCheck().then(()=>window.scrollTo(0,y)); })));
        return !n?h("section",{class:"card ck"},head):x.one?h("section",{class:"card ck"},head,note,h("div",{class:"bar"},h("button",{type:"button",class:"btn sm dk",onclick:x.one},t("ލިސްޓު ހުޅުވުން","Open the list")))):h("details",{class:"card ck"},h("summary",null,head),note,h("div",{class:"ck-l"},x.left.map(y=>h("button",{type:"button",class:"psub",onclick:go(()=>x.on(y))},h("span",{dir:"auto"},x.name(y)))))); }),
      h("section",{class:"card ck"},I(read.ic)," ",h("b",null,t("ހުކުމްތަކުގެ މާނަ","Explained judgments"))," ",h("span",{class:"sm mut"},t("ކިޔުއްވާފައި: ","Read by you: "),h("span",{dir:"ltr"},rd+" / "+N.length)),h("p",{class:"sm mut"},t(...read.note)),h("div",{class:"bar"},h("button",{type:"button",class:"btn sm",onclick:read.one},t("ލިސްޓު ހުޅުވުން","Open the list")))));
  }).catch(loadFail("#check",viewCheck));
}
