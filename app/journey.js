/* Qaziyya: the case page follows the case through its stages, and when the hearings end the
   record of the earlier stages is gathered in one place for the judgment.
   The stage bar is the way round the case: each stage shows its own hearings, procedure steps,
   applications, orders, documents and events. Parties, charges, evidence and deadlines stay at the side.
   Every earlier section of the case is still there, one click away. */
"use strict";

/* ---------- which stage each thing belongs to ---------- */
const JH_STAGE={
  crim:{prelim:"prelim",exp:"prelim",s115:"disc",status:"disc",ptm:"ptm",trial:"trial",closing:"trial",judg:"judg",sent:"judg"},
  civ:{civfirst:"hear",civev:"evid",civjudg:"judg"},
  fam:{famfirst:"served",famrecon:"recon",famjudg:"judg"},
  ord:{remand:"hear",ordh:"hear",review:"hear",enf:"hear"}
};
/* when each stage began, from the stage changes logged, the dates kept and the hearings held */
function jStarts(c){
  const st=STAGES[c.group]||[], S={}, idx=k=>st.findIndex(s=>s[0]===k);
  const set=(k,d)=>{ if(k&&d&&!isNaN(d)&&idx(k)>=0&&(!S[k]||d<S[k])) S[k]=d; };
  if(st[0]) set(st[0][0],D((c.dates&&(c.dates.filedOn||c.dates.appliedAt||c.dates.courtAt))||c.created));
  (c.timeline||[]).forEach(x=>{ const m=/^(?:މަރުހަލާ|Stage): (.+)$/.exec(String(x.text||"").trim()); if(!m) return;
    const s=st.find(s=>[s[1],DVU(s[1]),STAGES_EN[s[0]]].includes(m[1].trim())); if(s) set(s[0],D(x.at)); });
  const map=JH_STAGE[c.group]||{};
  (c.hearings||[]).forEach(x=>{ if(x.status!=="sched") set(map[x.kind],D(x.at)); });
  const x=c.dates||{};
  if(c.group==="crim"){ set("prelim",D(x.prelimAt)); set("judg",D(x.closedAt)); set("appeal",D(x.judgedAt)); }
  if(c.group==="civ"||c.group==="fam"){ set("judg",D(x.closedAt)); set("appeal",D(x.judgedAt)); }
  if(c.group==="ord") set("decided",D(x.orderAt));
  /* the current stage began after the last hearing held in an earlier stage, if nothing else says when */
  const ci=idx(c.stage);
  if(ci>0&&!S[c.stage]){ let last=null; (c.hearings||[]).forEach(h0=>{ const k=map[h0.kind]; if(h0.status==="held"&&k&&idx(k)<ci){ const d=D(h0.at); if(!last||d>last) last=d; } });
    if(last) S[c.stage]=new Date(+last+60000); }
  return S;
}
/* the stage a dated thing falls in: the latest stage begun by then, never past the current one */
function jStageAt(c,when,S){
  const st=STAGES[c.group]||[], d=D(when), ci=Math.max(0,stageIdx(c,c.stage));
  if(!d||isNaN(d)) return c.stage;
  let best=null,bi=-1;
  st.forEach((s,i)=>{ const a=S[s[0]]; if(a&&a<=d&&i<=ci&&(!best||a>best||(+a===+best&&i>bi))){ best=a; bi=i; } });
  return bi>=0?st[bi][0]:(st[0]||[])[0];
}
function jHearingStage(c,x,S){
  const k=(JH_STAGE[c.group]||{})[x.kind];
  if(k&&stageIdx(c,k)>=0) return k;
  return x.status==="sched"&&D(x.at)>new Date()?c.stage:jStageAt(c,x.at,S);
}
function jItems(c,stage){
  const S=jStarts(c), at=w=>jStageAt(c,w,S)===stage;
  return {
    hearings:(c.hearings||[]).filter(x=>jHearingStage(c,x,S)===stage).sort((a,b)=>D(a.at)-D(b.at)),
    apps:(c.apps||[]).filter(a=>at(a.filedAt)),
    orders:(c.orders||[]).filter(o=>at(o.issuedAt)),
    docs:(c.docs||[]).filter(d=>at(d.at||d.created||d.updated)),
    events:(c.timeline||[]).filter(x=>at(x.at)).sort((a,b)=>D(a.at)-D(b.at))
  };
}

/* ---------- the case page ---------- */
const JTABS=()=>({over:jJourney,life:caseProc,events:caseEvents,recus:caseRecusals,parties:caseParties,charges:caseCharges,hear:caseHearings,prog:caseProgress,apps:caseApps,tasks:caseTasks,orders:caseOrders,forms:caseForms,recs:caseRecords,evid:caseEvidence,ask:caseAsk,file:caseFile,heirs:caseHeirs,cl:caseDecision,ol:caseDecision,dv:caseDecision,pt:caseDecision,sent:caseSentences,ready:caseReady});
const _caseMenuJ=caseMenu;
caseMenu=function(c){
  const M=_caseMenuJ(c);
  if(c.group!=="ord"&&c.type!=="enforce"){ const d=M.find(m=>m[0]==="dec"); if(d) d[4].unshift(["ready","ހުކުމަށް ތައްޔާރު","Ready for judgment"]); }
  const o=M.find(m=>m[0]==="over"); if(o&&o[4][0]&&o[4][0][0]==="over"){ o[4][0]=["over","މަރުހަލާތައް","Stages"]; }
  return M;
};
viewCase=function(id){
  const c=caseById(id); if(!c){ R(V,h("div",{class:"card"},t("މި މައްސަލައެއް ނުފެނެއެވެ. ","Case not found. "),h("a",{href:"#cases"},t("މައްސަލަތަކުގެ ލިސްޓަށް","Back to cases")))); return; }
  if(!PROC){ R(V,h("div",{class:"empty"},h("span",{class:"spin"}))); Promise.all([loadProc(),loadRules()]).then(()=>{ if(caseRoute()?.[1]===id) route(); }); return; }
  if(typeof migrateCourt==="function"&&!Array.isArray(c.parties)) migrateCourt(c);
  const old={edit:"file",bench:"dv",prec:"cl",proc:"life",docs:"recs",files:"recs",dates:"tasks"}; if(old[UI.caseTab]) UI.caseTab=old[UI.caseTab];
  const M=caseMenu(c), TABS=JTABS(); if(!TABS[UI.caseTab]||!M.some(m=>m[4].some(x=>x[0]===UI.caseTab))) UI.caseTab="over";
  const main=M.find(m=>m[4].some(x=>x[0]===UI.caseTab))||M[0];
  const path=caseRoute();
  if(path?.[1]===id&&!path[3]&&path[2]!==UI.caseTab){ const href="#c-"+id+"/"+UI.caseTab; if(path[2]) history.pushState(null,"",href); else history.replaceState(null,"",href); }
  if(UI.jCase!==c.id||!UI.jStage||stageIdx(c,UI.jStage)<0){ UI.jCase=c.id; UI.jStage=c.stage; }
  const st=STAGES[c.group], si=Math.max(0,stageIdx(c,c.stage));
  const go=(tab,stage)=>{ UI.caseTab=tab; if(stage) UI.jStage=stage; viewCase(id); window.scrollTo({top:0}); };
  const S=jStarts(c);
  const stages=h("ol",{class:"stages jrail","aria-label":t("މަރުހަލާތައް","Stages")},st.map((s,i)=>{ const p=stageProgress(c,s[0]), n=(c.hearings||[]).filter(x=>jHearingStage(c,x,S)===s[0]).length;
    const b=h("button",{type:"button","aria-current":UI.caseTab==="over"&&UI.jStage===s[0]?"step":null,title:stageLabel(c.group,s[0])+(p.n?" · "+t("ޗެކްލިސްޓު ","checklist ")+p.done+"/"+p.n:"")},
      h("div",{class:"b"}),h("span",{class:"sl"},stageLabel(c.group,s[0])),h("span",{class:"pg"},[n?n+" "+t("އަޑުއެހުން","hearing"+(n>1?"s":"")):"",p.n?p.done+"/"+p.n:""].filter(Boolean).join(" · ")||" "));
    b.onclick=()=>go("over",s[0]);
    return h("li",{class:(i<si?"done":(i===si?"cur":""))+(UI.caseTab==="over"&&UI.jStage===s[0]?" sel":"")},b); }));
  const inb=Store.inbox.filter(x=>x.caseId===c.id).length;
  const tk=tasksOf(c).filter(d=>!d.done), tkOver=tk.filter(d=>urg(d.due)==="over").length;
  const counts={hear:(c.hearings||[]).length,recs:(c.docs||[]).length+(c.files||[]).length,parties:(c.parties||[]).length,charges:(c.charges||[]).length,evid:(c.evidence||[]).length,apps:(c.apps||[]).filter(a=>a.status==="pend").length,orders:(c.orders||[]).length,tasks:tk.length,recus:(c.recusals||[]).length};
  const picker=h("select",{class:"inp section-picker jpick","aria-label":t("މައްސަލައިގެ ބައިތައް","Case sections")},M.map(m=>h("optgroup",{label:t(m[2],m[3])},m[4].map(([key,dv,en])=>h("option",{value:key},t(dv,en))))));
  picker.value=UI.caseTab; picker.onchange=()=>go(picker.value);
  const ord=c.group==="ord";
  const head=h("header",{class:"card chead"},
    h("div",{class:"bar",style:"justify-content:space-between;align-items:flex-start"},
      h("div",null,h("div",{class:"bar",style:"gap:8px"},h("b",{class:"cno"},c.no||"—"),chip(c),phasePill(c),c.inCustody?h("span",{class:"pill due"},t("ބަންދުގައި","In custody")):null,tkOver?h("span",{class:"pill over"},tkOver+" "+t("ފަހަނައަޅާފައި","overdue")):null),
        vsLine(c),
        h("div",{class:"mut sm"},[c.offence,c.laws].filter(Boolean).join(" · ").slice(0,200)),
        h("div",{class:"sm"},h("span",{class:"lb"},t("ފަނޑިޔާރު","PRIMARY JUDGE")+" "),c.judge||Store.settings.judge||"—")),
      h("div",{class:"bar"},inb?h("a",{class:"btn ai",href:"#inbox"},I("spark"),inb+" "+t("ކަށަވަރުކުރަން ބާކީ","in inbox")):null,
        h("button",{class:"btn",type:"button",onclick:()=>{ UI.intakeCase=c.id; location.hash="#intake"; }},I("upload"),t("ލިޔުމެއް އިތުރުކުރުން","Add a paper")),
        h("button",{class:"btn",type:"button",onclick:()=>addHearing(c)},I("cal"),t("އަޑުއެހުމެއް ތާވަލުކުރުން","Hearing")),
        h("button",{class:"btn",type:"button",onclick:()=>{ if(c.group==="crim"||ord) go("forms"); else orderForm(c,null); }},I("pen"),c.group==="crim"||ord?t("ފޯމު / އަމުރު","Forms and orders"):t("ކޯޓު އަމުރެއް ނެރުން","Court order")),
        ord||c.type==="enforce"? h("button",{class:"btn ai",type:"button",onclick:()=>go("dv")},I("scale"),ord?t("އަމުރު","Order"):t("ހުކުމް","Judgment"))
          : h("button",{class:"btn ai",type:"button",onclick:()=>go("ready")},I("scale"),t("ހުކުމް","Judgment")))),
    stages);
  const body=h("div",{class:"jmain"});
  const crumbs=UI.caseTab==="over"?null:h("div",{class:"card bar jback"},
    h("button",{class:"btn sm ghost",type:"button",onclick:()=>go("over")},"‹ ",t("މަރުހަލާއަށް: ","Back to the stage: ")+stageLabel(c.group,UI.jStage||c.stage)),
    main[4].length>1? h("div",{class:"stabs seg"},main[4].map(([k,dv,en])=>{ const b=h("button",{type:"button",class:UI.caseTab===k?"on":"","aria-current":UI.caseTab===k?"page":null},t(dv,en),counts[k]?h("span",{class:"ct"+(k==="tasks"&&tkOver?" red":"")},counts[k]):null); b.onclick=()=>go(k); return b; })):null);
  R(V,noteBar(),head,h("div",{class:"jgrid"},h("div",{class:"jcol"},picker,crumbs,body),jSide(c,M,counts,tkOver,go)));
  (TABS[UI.caseTab]||jJourney)(c,body);
};

/* the side: who, what is charged or claimed, the evidence, what is due, and every section of the case */
function jSide(c,M,counts,tkOver,go){
  const crim=c.group==="crim"||c.group==="ord";
  const PLEA={admit:t("އިއުތިރާފުވި","Admitted"),deny:t("އިންކާރުކުރި","Denied"),silent:t("ޖަވާބުނުދިން","No answer")};
  const more=k=>h("button",{class:"btn sm ghost",type:"button",onclick:()=>go(k)},t("ހުޅުވުން ›","Open ›"));
  const tk=tasksOf(c).filter(d=>!d.done).sort((a,b)=>D(a.due)-D(b.due));
  const ch=c.charges||[], ev=c.evidence||[];
  return h("aside",{class:"jside"},
    panel("users",t("ފަރާތްތައް","Parties"),more("parties"),
      ["a","b"].map(r=>h("div",{class:"jsl"},h("div",{class:"lb"},roleName(c,r)),partiesOf(c,r).length? partiesOf(c,r).map(p=>h("div",null,h("b",null,p.name),p.lawyer?h("span",{class:"sm mut"}," · "+t("ވަކީލު ","counsel ")+p.lawyer):null,p.custody?h("span",{class:"pill due",style:"margin-inline-start:6px"},t("ބަންދުގައި","custody")):null)):h("div",{class:"mut"},"—")))),
    panel("scale",crim?t("ދައުވާތައް","Charges"):t("ދައުވާއާއި އެދޭ ގޮތް","Claims"),more("charges"),
      ch.length? h("ol",{class:"jcl"},ch.map(x=>h("li",null,h("span",null,x.text||"—"),x.arts?h("span",{class:"sm mut"}," · "+[x.law,x.arts].filter(Boolean).join(" ")):null," ",
        x.outcome?h("span",{class:"pill done"},kName(COUT[crim?"crim":"civ"],x.outcome)):x.plea?h("span",{class:"pill ok"},PLEA[x.plea]||x.plea):null))): h("div",{class:"mut sm"},t("ނެތް.","None."))),
    panel("search",t("ހެކި","Evidence"),more("evid"),
      ev.length? h("div",{class:"bar"},ESTAT.map(s=>{ const n=ev.filter(e=>e.status===s[0]).length; return n?h("span",{class:"pill ev-"+s[0]},t(s[1],s[2])+" "+n):null; })): h("div",{class:"mut sm"},t("ހެކީގެ ލިސްޓުގައި އަދި ހެއްކެއް ނެތެވެ.","No evidence listed."))),
    panel("clock",t("މުއްދަތުތައް","Deadlines"),more("tasks"),
      tk.length? h("div",{class:"list"},tk.slice(0,4).map(d=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",{class:"sm"},d.title),h("span",{class:"pill "+urg(d.due)},whenTxt(d.due))))): h("div",{class:"mut sm"},t("ނެތް.","None."))),
    h("section",{class:"panel jall"},h("div",{class:"ph"},h("h2",null,I("list"),t("މި މައްސަލައިގެ ހުރިހާ ބައެއް","Everything in this case"))),
      h("div",{class:"pb"},M.map(m=>h("div",{class:"jallg"},h("div",{class:"lb"},t(m[2],m[3])),h("div",{class:"bar",style:"gap:4px"},m[4].map(([k,dv,en])=>h("button",{class:"btn sm"+(UI.caseTab===k?" dk":""),type:"button",onclick:()=>go(k)},t(dv,en),counts[k]?h("span",{class:"ct"+(k==="tasks"&&tkOver?" red":"")}," "+counts[k]):null))))))));
}

/* one stage: what is to be done now, its hearings, its steps, its papers */
function jJourney(c,body){
  const stage=UI.jStage||c.stage, ci=stageIdx(c,c.stage), i=stageIdx(c,stage), cur=i===ci;
  const it=jItems(c,stage), checks=checksFor(c,stage), p=stageProgress(c,stage);
  const again=()=>viewCase(c.id);
  const HST={sched:t("ތާވަލުކޮށްފައި","Scheduled"),held:t("ބޭއްވި","Held"),adj:t("ފަސްކޮށްފައި","Adjourned")};
  const state=cur?h("span",{class:"pill ok"},t("މިހާރުގެ މަރުހަލާ","Current stage")):i<ci?h("span",{class:"pill done"},t("ނިމިފައި","Done")):h("span",{class:"pill"},t("ކުރިއަށް","Ahead"));
  const top=cur? [typeof nextCard==="function"?nextCard(c):null,typeof authorityPanel==="function"?authorityPanel(c):null,typeof jurisdictionBox==="function"?jurisdictionBox(c):null,
      c.group==="civ"&&c.status!=="closed"&&(c.type==="civil"||c.type==="inherit"||c.type==="civenf")&&typeof servicePanel==="function"?servicePanel(c):null,
      c.group==="civ"&&typeof aguPanel==="function"?aguPanel(c):null,
      c.group==="crim"&&typeof priorCases==="function"?priorCases(c):null,c.type==="bail"&&typeof bailPanel==="function"?bailPanel(c):null,
      c.type==="enforce"&&typeof enfPanel==="function"?enfPanel(c):null,(c.group==="ord"||c.group==="crim")&&typeof custodyLink==="function"?custodyLink(c):null] : [];
  const ready=c.group!=="ord"&&c.type!=="enforce"&&(stage==="judg"||(cur&&jHearingsOver(c)))? h("section",{class:"card jready-card"},
      h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("h3",{style:"margin:0"},t("ހުކުމަށް ތައްޔާރު","Ready for judgment")),
        h("div",{class:"sm mut"},t("ކުރީގެ މަރުހަލާތަކުގައި ރެކޯޑުކުރި ހުރިހާ ކަމެއް، ހުކުމް ލިޔުމަށް އެއްތަނަކަށް.","Everything recorded in the earlier stages, gathered for the judgment."))),
        h("button",{class:"btn ai",type:"button",onclick:()=>{ UI.caseTab="ready"; viewCase(c.id); }},I("scale"),t("ހުޅުވުން","Open")))):null;
  const hearRow=x=>h("div",{class:"jh"},
    h("div",{class:"bar",style:"justify-content:space-between"},
      h("div",null,h("b",null,DVU((HK[x.kind]||[x.kind])[0]))," ",h("span",{class:"pill "+(x.status==="held"?"done":x.status==="adj"?"due":"ok")},HST[x.status]||x.status),h("div",{class:"sm mut"},fDT(x.at)+(x.room?" · "+x.room:""))),
      h("button",{class:"btn sm "+(x.status==="sched"?"dk":""),type:"button",onclick:()=>runHearing(c.id,x.id)},x.status==="sched"?t("ފެށުން","Start"):t("ހުޅުވުން","Open"))),
    x.outcome?h("div",{class:"sm"},h("b",null,t("ނަތީޖާ: ","Outcome: ")),x.outcome):null,
    x.status==="adj"&&x.adjWhy?h("div",{class:"sm"},h("b",null,t("ފަސްކުރި ސަބަބު: ","Adjourned: ")),x.adjWhy):null,
    x.minutes? (x.minutes.length>260? h("details",{class:"jmin"},h("summary",null,x.minutes.slice(0,240)+"…"),h("div",null,x.minutes)) : h("div",{class:"jmin"},x.minutes)):null);
  const checkRow=x=>{ const s=checkState(c,x), r=(c.proc&&c.proc.recs||{})[x.id]||{};
    return h("div",{class:"jck "+s},h("span",{class:"jtick","aria-hidden":"true"},s==="done"?"✓":s==="exc"?"–":""),
      h("div",{style:"flex:1"},h("div",null,checkText(x)),x.cite?h("div",{class:"cite"},checkCite(x)):null,s==="exc"&&r.exc?h("div",{class:"sm mut"},t("ނުކުރެވުނު: ","Not done: ")+r.exc.reason+(r.exc.auth?" ("+r.exc.auth+")":"")):null),
      s==="open"&&i<=ci? h("div",{class:"bar",style:"gap:4px"},h("button",{class:"btn sm",type:"button",onclick:async()=>{ markCheck(c,x,{at:isoDT(new Date())}); await saveCase(c); again(); }},I("check"),t("ފުރިހަމަވި","Done")),
        h("button",{class:"btn sm ghost",type:"button",onclick:()=>excuseCheck(c,x,again)},t("ނުކުރެވުނު","Excuse")))
      : s!=="open"? h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ markCheck(c,x,null); await saveCase(c); again(); }},t("ބާތިލުކުރުން","Undo")):null); };
  const appRow=a=>h("button",{class:"docln",type:"button",onclick:()=>editApp(c,a)},I("doc"),h("span",null,h("b",null,kName(AKIND,a.kind)),h("span",{class:"pill "+(a.status==="pend"?"due":a.status==="granted"?"done":"ok"),style:"margin-inline-start:6px"},kName(ASTAT,a.status)),h("div",{class:"sm mut"},fD(a.filedAt)+" · "+(a.text||"").slice(0,120))));
  const ordRow=o=>h("button",{class:"docln",type:"button",onclick:()=>orderForm(c,o)},I("pen"),h("span",null,h("b",null,(ORDER_TPL[o.tpl]?t(ORDER_TPL[o.tpl].dv,ORDER_TPL[o.tpl].en):t("އަމުރު","Order"))+(o.no?" · "+o.no:"")),h("div",{class:"sm mut"},fDT(o.issuedAt))));
  const docRow=d=>h("button",{class:"docln",type:"button",onclick:()=>openDoc(c.id,d.id)},I("doc"),h("span",null,h("b",null,d.title),h("div",{class:"sm mut"},fDT(d.at||d.updated))));
  const move=i>ci? h("button",{class:"btn dk",type:"button",onclick:async()=>{ await moveStage(c,stage); if(c.stage===stage) again(); }},t("މައްސަލަ މި މަރުހަލާއަށް ބަދަލުކުރުން","Move the case to this stage")):null;
  R(body,
    h("section",{class:"card jst-head"},h("div",{class:"bar",style:"justify-content:space-between"},
      h("div",null,h("div",{class:"bar",style:"gap:8px"},h("h2",{style:"margin:0"},stageLabel(c.group,stage)),state),
        h("div",{class:"sm mut"},[p.n?t("ޗެކްލިސްޓު ","Checklist ")+p.done+"/"+p.n:"",it.hearings.length?it.hearings.length+" "+t("އަޑުއެހުން","hearing"+(it.hearings.length>1?"s":"")):""].filter(Boolean).join(" · "))),
      h("div",{class:"bar"},cur?h("button",{class:"btn",type:"button",onclick:()=>addHearing(c)},I("plus"),t("އަޑުއެހުމެއް ތާވަލުކުރުން","Schedule a hearing")):null,move))),
    ...top.filter(Boolean),
    ready,
    panel("cal",t("މި މަރުހަލާގެ އަޑުއެހުންތައް","Hearings in this stage"),null,
      it.hearings.length? h("div",{class:"list"},it.hearings.map(hearRow)) : h("div",{class:"mut sm"},i>ci?t("މި މަރުހަލާއަށް އަދި ނާދެއެވެ.","Not reached yet."):t("މި މަރުހަލާގައި އަޑުއެހުމެއް ނެތް.","No hearing in this stage."))),
    checks.length? panel("list",t("މި މަރުހަލާގެ އިޖުރާއަތު","Procedure in this stage"),h("button",{class:"btn sm ghost",type:"button",onclick:()=>{ UI.caseTab="life"; viewCase(c.id); }},t("މުޅި އިޖުރާއަތު ›","Whole procedure ›")),h("div",{class:"list"},checks.map(checkRow))):null,
    it.apps.length||it.orders.length? panel("pen",t("ހުށަހެޅުންތަކާއި އަމުރުތައް","Applications and orders"),null,h("div",{class:"list"},it.apps.map(appRow),it.orders.map(ordRow))):null,
    it.docs.length? panel("doc",t("ލިޔެކިޔުން","Documents"),null,h("div",{class:"list"},it.docs.map(docRow))):null,
    it.events.length? h("details",{class:"card jev"},h("summary",null,t("މި މަރުހަލާގައި ހިނގި ކަންތައްތައް","What happened in this stage")+" · "+it.events.length),
      h("div",{class:"tl"},it.events.map(x=>h("div",{class:"tli"},h("div",{class:"n mut sm"},fDT(x.at)),h("div",null,x.text))))):null);
}
/* the trial hearings are over: closed under s.151 (or s.203), or the case is at the judgment */
function jHearingsOver(c){ const x=c.dates||{}; return !!x.closedAt||c.stage==="judg"; }

/* when the hearings close, go straight to the record gathered for the judgment */
const _moveStageJ=moveStage;
moveStage=async function(c,target){
  const before=c.stage; await _moveStageJ(c,target);
  if(target==="judg"&&c.stage==="judg"&&before!=="judg"&&c.group!=="ord"&&c.type!=="enforce"){
    UI.caseTab="ready"; UI.jCase=c.id; UI.jStage="judg";
    if(caseRoute()?.[1]===c.id) viewCase(c.id); else location.hash="#c-"+c.id+"/ready";
  }
};

/* ---------- ready for judgment: the record of the earlier stages, in one place ---------- */
function caseReady(c,body){
  c.ready=c.ready||{};
  const crim=c.group==="crim", x=c.dates||{};
  const PLEA={admit:t("ކުށަށް އިއުތިރާފުވި","Admitted"),deny:t("ދައުވާއަށް އިންކާރުކުރި","Denied"),silent:t("ޖަވާބުދާރީނުވި","No answer")};
  const ch=c.charges||[], ev=c.evidence||[], apps=c.apps||[];
  const held=(c.hearings||[]).filter(y=>y.status!=="sched").sort((a,b)=>D(a.at)-D(b.at));
  const gaps=[];
  const pend=ev.filter(e=>e.status==="pend"); if(pend.length) gaps.push(t(pend.length+" ހެކި އަދި ހުށަނާޅާ: ",pend.length+" item(s) of evidence not yet heard: ")+pend.map(e=>e.label).join("، "));
  const pa=apps.filter(a=>a.status==="pend"); if(pa.length) gaps.push(t(pa.length+" ހުށަހެޅުމެއް ނިންމާފައެއް ނުވޭ.",pa.length+" application(s) not yet decided."));
  if(crim&&ch.some(y=>!y.plea)&&!x.prelimConfessed) gaps.push(t("ބައެއް ދައުވާއަށް ޖަވާބުދާރީވި ގޮތް ރެކޯޑުކޮށްފައެއް ނުވޭ.","The answer to some charges is not recorded."));
  if(!x.closedAt&&c.type==="trial") gaps.push(t("ޝަރީއަތުގެ އަޑުއެހުން ނިމުނުކަން ރެކޯޑުކޮށްފައެއް ނުވޭ (151 ވަނަ މާއްދާ).","The close of the hearings is not recorded (s.151)."));
  const sch=(c.hearings||[]).filter(y=>y.status==="sched"&&!/judg|sent/.test(y.kind)); if(sch.length) gaps.push(t(sch.length+" އަޑުއެހުމެއް އަދި ތާވަލުގައި.",sch.length+" hearing(s) still scheduled."));
  const oc=typeof openChecks==="function"?openChecks(c,Math.max(0,stageIdx(c,"judg")-1)):[]; if(oc.length) gaps.push(t(oc.length+" އިޖުރާއަތު ފުރިހަމަވެފައެއް ނުވޭ: ",oc.length+" procedure step(s) open: ")+oc.slice(0,3).map(checkText).join("؛ "));
  const COUTL=COUT[crim?"crim":"civ"];
  const saveR=k=>async v=>{ c.ready[k]=v; await saveCase(c); };
  const charges=h("section",{class:"panel"},h("div",{class:"ph"},h("h2",null,I("scale"),crim?t("1. ދައުވާތަކާއި ކަނޑައަޅާ ގޮތް","1. Charges and your findings"):t("1. ދައުވާއާއި ކަނޑައަޅާ ގޮތް","1. Claims and your findings"))),
    h("div",{class:"pb"},ch.length? h("div",{class:"list"},ch.map((y,i)=>h("div",{class:"jrc"},
      h("div",null,h("b",null,(i+1)+". "+(y.text||"—")),y.arts||y.law?h("span",{class:"sm mut"}," · "+[y.law,y.arts].filter(Boolean).join(" ")):null),
      crim? h("div",{class:"sm"},h("span",{class:"lb"},t("ޖަވާބުދާރީވި ގޮތް ","ANSWER ")),y.plea?PLEA[y.plea]||y.plea:(x.prelimConfessed?PLEA.admit:"—")):null,
      h("div",{class:"fgrid"},fld(t("ކަނޑައަޅާ ގޮތް","Finding"),sel(y.outcome,optsOf(COUTL),async v=>{ y.outcome=v; y.decidedAt=v?isoD(new Date()):""; logEv(c,t("ހުކުމް: ","Verdict: ")+kName(COUTL.slice(1),v)+" · "+String(y.text||"").slice(0,40)); await saveCase(c); })),
        fld(t("ސަބަބު (ކުރުކޮށް)","Why (in brief)"),area(y.why,async v=>{ y.why=v; await saveCase(c); },2),true))))) : h("div",{class:"mut"},t("ދައުވާއެއް ލިޔެފައެއް ނުވޭ.","No charge or claim entered."))));
  const HST={held:t("ބޭއްވި","Held"),adj:t("ފަސްކުރި","Adjourned")};
  const course=panel("cal",t("2. މައްސަލަ ކުރިއަށް ދިޔަ ގޮތް","2. How the case went"),null,
    h("div",{class:"sm mut",style:"margin-bottom:6px"},[x.prelimAt?t("އިބްތިދާއީ އަޑުއެހުން ","Preliminary hearing ")+fD(x.prelimAt):"",x.prelimConfessed?t("އިއުތިރާފުވި","admitted"):"",x.pleaDealAt?t("އިއުތިރާފުގެ އެއްބަސްވުން ","plea agreement ")+fD(x.pleaDealAt):"",x.closedAt?t("އަޑުއެހުން ނިމުނީ ","hearings closed ")+fD(x.closedAt):""].filter(Boolean).join(" · ")),
    held.length? h("div",{class:"list"},held.map(y=>h("div",{class:"jh"},h("div",null,h("b",null,fD(y.at)+" · "+DVU((HK[y.kind]||[y.kind])[0]))," ",h("span",{class:"pill "+(y.status==="held"?"done":"due")},HST[y.status]||y.status)),
      y.outcome?h("div",{class:"sm"},h("b",null,t("ނަތީޖާ: ","Outcome: ")),y.outcome):null,y.adjWhy?h("div",{class:"sm"},h("b",null,t("ފަސްކުރި ސަބަބު: ","Adjourned: ")),y.adjWhy):null,
      y.minutes?h("div",{class:"jmin"},y.minutes):h("div",{class:"sm mut"},t("މަހުޒަރެއް ނެތް.","No minutes."))))) : h("div",{class:"mut"},t("ބޭއްވި އަޑުއެހުމެއް ނެތް.","No hearing held yet.")));
  const by=e=>e.by==="b"?roleName(c,"b"):e.by==="c"?t("ކޯޓު","Court"):roleName(c,"a");
  const cn=id=>{ const i=ch.findIndex(y=>y.id===id); return i<0?"":String(i+1); };
  const evid=panel("search",t("3. ހެކި","3. Evidence"),h("button",{class:"btn sm ghost",type:"button",onclick:()=>{ UI.caseTab="evid"; viewCase(c.id); }},t("ބަދަލުކުރުން ›","Edit ›")),
    ev.length? tbl([t("#","#"),t("ހެކި","Evidence"),t("ބާވަތް","Kind"),t("ހުށަހެޅި ފަރާތް","By"),t("ދައުވާ","Charges"),t("ހާލަތު","Status")],
      ev.map((e,i)=>h("tr",{class:"ev "+e.status},h("td",{class:"n"},String(i+1)),h("td",null,h("b",null,e.label),e.folio?h("span",{class:"sm mut"}," · "+t("ސަފުހާ ","folio ")+e.folio):null,e.note?h("div",{class:"sm mut"},e.note):null),h("td",null,kName(EKIND,e.kind)),h("td",null,by(e)),h("td",{class:"n"},(e.charges||[]).map(cn).filter(Boolean).join("، ")||t("ހުރިހާ","all")),h("td",null,kName(ESTAT,e.status)))),700)
      : h("div",{class:"mut"},t("ހެކީގެ ލިސްޓުގައި ހެއްކެއް ނެތް.","No evidence listed.")));
  const decided=apps.slice().sort((a,b)=>D(a.filedAt)-D(b.filedAt));
  const rulings=panel("pen",t("4. ހުށަހެޅުންތަކާއި ނިންމުންތައް","4. Applications and rulings"),null,
    decided.length? h("div",{class:"list"},decided.map(a=>h("div",{class:"jh"},h("div",null,h("b",null,fD(a.filedAt)+" · "+kName(AKIND,a.kind)+" · "+by(a))," ",h("span",{class:"pill "+(a.status==="pend"?"due":"done")},kName(ASTAT,a.status))),
      a.text?h("div",{class:"sm"},a.text):null,a.response?h("div",{class:"sm"},h("b",null,t("ޖަވާބު: ","Reply: ")),a.response):null,a.reasons?h("div",{class:"sm"},h("b",null,t("ކޯޓުގެ ނިންމުން: ","Ruling: ")),a.reasons):null)))
      : h("div",{class:"mut"},t("ހުށަހެޅުމެއް ނެތް.","No applications.")));
  const subs=panel("users",crim?t("5. ދިފާއާއި ހުލާސާ ބަޔާން","5. Defence and closing statements"):t("5. ދިފާއާއި ހުލާސާ ބަޔާން","5. Defence and closing submissions"),null,
    h("div",{class:"fgrid"},
      fld(crim?t("ދައުވާ ލިބޭ ފަރާތުގެ ބަޔާނާއި ދިފާ","The accused's account and defence"):t("ދައުވާ ލިބޭ ފަރާތުގެ ދިފާ","The respondent's defence"),area(c.ready.defence,saveR("defence"),4),true),
      fld(t("ހުލާސާ ބަޔާން (ދެފަރާތުން)","Closing statements (both sides)"),area(c.ready.closing,saveR("closing"),4),true),
      fld(t("ފަރާތްތަކުން ފާހަގަކުރި އެހެން ނުކުތާ","Other points the parties raised"),area(c.ready.points,saveR("points"),3),true)),
    h("div",{class:"bar",style:"margin-top:6px"},h("button",{class:"btn sm",type:"button",onclick:async()=>{
      const L=held.filter(y=>y.kind==="closing"||/ހުލާސާ|closing/i.test(y.minutes||"")).map(y=>fD(y.at)+": "+y.minutes).filter(s=>s.length>14);
      if(!L.length){ toast(t("މަހުޒަރުތަކުގައި ހުލާސާ ބަޔާނެއް ނުފެނުނު.","No closing statements found in the minutes.")); return; }
      c.ready.closing=[c.ready.closing,...L].filter(Boolean).join("\n"); await saveCase(c); caseReady(c,body); }},t("މަހުޒަރުތަކުން ހުލާސާ ބަޔާން ނެގުން","Take the closing statements from the minutes"))));
  const P=partiesOf(c,"b");
  const cust=crim? panel("clock",t("6. ބަންދާއި ކުރީގެ ރެކޯޑު","6. Custody and record"),null,
    h("div",{class:"list"},P.map(p=>h("div",null,h("b",null,p.name),p.dob?h("span",{class:"sm mut"}," · "+t("އުފަން ","born ")+fD(p.dob)+(x.arrestedAt?" · "+t("ހައްޔަރުކުރިއިރު ","at arrest ")+jAgeAt(p.dob,x.arrestedAt):"")):null,
      p.custody?h("span",{class:"pill due",style:"margin-inline-start:6px"},t("ބަންދުގައި","in custody")):null))),
    x.arrestedAt?h("div",{class:"sm"},t("ހައްޔަރުކުރި ތާރީހު: ","Arrested: ")+fDT(x.arrestedAt)):null,
    h("div",{class:"sm mut"},t("ބަންދުގައި ހުރި މުއްދަތު އަދަބުން އުނިކުރުން (186 ވަނަ މާއްދާ) ހުކުމުގެ ބައި 08 ގައި.","Time in custody to be deducted (s.186) goes in box 08 of the judgment.")),
    typeof priorCases==="function"?priorCases(c):null):null;
  R(body,
    h("section",{class:"card jready-card"},
      h("div",{class:"bar",style:"justify-content:space-between;align-items:flex-start"},
        h("div",null,h("h2",{style:"margin:0"},t("ހުކުމަށް ތައްޔާރު","Ready for judgment")),
          h("p",{class:"sm mut",style:"margin:4px 0 0"},t("ކުރީގެ މަރުހަލާތަކުގައި ރެކޯޑުކުރި ކަންތައްތައް މިތާ އެއްކޮށްފައި. ބަލައި، ކޮންމެ ދައުވާއެއް ކަނޑައަޅާ ގޮތް ފާހަގަކުރުމަށްފަހު، ހުކުމުގެ ފައިލު ފުރުން.","What was recorded in the earlier stages, in one place. Check it, mark your finding on each charge, then fill the judgment's case file."))),
        h("div",{class:"bar"},h("button",{class:"btn ai",type:"button",onclick:()=>jFillJudgment(c)},I("spark"),t("ހުކުމުގެ ފައިލު ފުރުން","Fill the judgment's case file")),
          h("button",{class:"btn",type:"button",onclick:()=>{ UI.caseTab="dv"; viewCase(c.id); }},I("scale"),t("ހުކުމް ލިޔުން","Write the judgment")))),
      gaps.length? h("div",{class:"note",style:"margin-top:10px"},h("b",null,t("ހުކުމްކުރުމުގެ ކުރިން ބަލަންވީ: ","Check before judgment: ")),h("ul",{style:"margin:4px 0 0"},gaps.map(g=>h("li",null,g))))
        : h("div",{class:"note blue",style:"margin-top:10px"},t("ރެކޯޑުގައި ބާކީ ކަމެއް ނުފެނުނު.","Nothing outstanding found in the record."))),
    charges,course,evid,rulings,subs,cust);
}
function jAgeAt(dob,at){ const b=D(dob), a=D(at); if(!b||!a) return ""; let n=a.getFullYear()-b.getFullYear(); if(a<new Date(a.getFullYear(),b.getMonth(),b.getDate())) n--; return t(n+" އަހަރު",n+" years"); }

/* ---------- filling the judgment's case file from the record ---------- */
const JLAW={"9/2014":"pc","17/2014":"soa","17/2010":"wa","2/2000":"aca","17/2011":"da","32/2015":"ta"};
const JEV_CRIM={wit:"Witness testimony in court (s.37(ހ))",doc:"Document (ch. 6)",exh:"Material evidence (s.86)",exp:"Expert opinion (s.122)",av:"Audio or video (s.88)"};
const JEV_CIV={wit:"Witness, oral testimony (s.202)",doc:"Document",exp:"Expert report (s.350)"};
function jLine(y){ return fD(y.at)+" · "+DV((HK[y.kind]||[y.kind])[0])+(y.status==="adj"?" · ފަސްކުރި"+(y.adjWhy?": "+y.adjWhy:""):"")+(y.outcome?" · "+y.outcome:"")+(y.minutes?"\n"+y.minutes:""); }
function jPayload(c){
  const crim=c.group==="crim", x=c.dates||{}, R0=c.ready||{};
  const held=(c.hearings||[]).filter(y=>y.status!=="sched").sort((a,b)=>D(a.at)-D(b.at));
  const B=partiesOf(c,"b")[0]||{}, A=partiesOf(c,"a")[0]||{};
  const appL=a=>fD(a.filedAt)+" · "+DV(AKIND.find(k=>k[0]===a.kind)?.[1]||a.kind)+": "+(a.text||"")+(a.status!=="pend"?" → "+DV(ASTAT.find(k=>k[0]===a.status)?.[1]||a.status)+(a.reasons?": "+a.reasons:""):"");
  const ev=(c.evidence||[]).filter(e=>e.status==="heard"||e.status==="rej");
  if(crim){
    const trialStart=jStarts(c).trial;
    const PLEA={admit:"ކުށަށް އިއުތިރާފުވި",deny:"ދައުވާއަށް އިންކާރުކުރި",silent:"ޖަވާބުދާރީނުވި"};
    return {
      prelimOn:x.prelimAt?isoD(D(x.prelimAt)):"",
      plea:(c.charges||[]).map((y,i)=>(i+1)+". "+(y.text||"")+": "+(PLEA[y.plea]||(x.prelimConfessed?PLEA.admit:"-"))).join("\n"),
      confession:x.prelimConfessed?"އިބްތިދާއީ އަޑުއެހުމުގައި ކުށަށް އިއުތިރާފުވި"+(x.prelimAt?" ("+fD(x.prelimAt)+")":""):"",
      pleaDeal:x.pleaDealAt?"އިއުތިރާފުގެ އެއްބަސްވުން ގަބޫލުކުރީ "+fD(x.pleaDealAt):"",
      pretrial:(c.apps||[]).filter(a=>a.kind==="ptm"||(trialStart&&D(a.filedAt)<trialStart)).map(appL).join("\n"),
      hearings:held.filter(y=>!["prelim","remand","review","ordh"].includes(y.kind)).map(jLine).join("\n\n"),
      rulings:(c.apps||[]).filter(a=>a.kind!=="ptm"&&a.status!=="pend"&&!(trialStart&&D(a.filedAt)<trialStart)).map(appL).concat((c.evidence||[]).filter(e=>e.status==="rej").map(e=>e.label+": ހެކީގެ ގޮތުގައި ގަބޫލުނުކުރި"+(e.note?" · "+e.note:""))).join("\n"),
      defence:R0.defence||"", closing:R0.closing||"", args:R0.points||"", closedOn:x.closedAt?isoD(D(x.closedAt)):"",
      accusedCounsel:B.lawyer||"", accusedAge:B.dob||"",
      evidence:ev.map(e=>({party:e.by==="b"?"Defence":"State",kind:JEV_CRIM[e.kind]||"Other",degree:"first",title:e.label||"",summary:[e.note,e.status==="rej"?"ހެކީގެ ގޮތުގައި ގަބޫލުނުކުރި":""].filter(Boolean).join(" · "),cross:"",ref:e.folio?"ސަފުހާ "+e.folio:""})),
      charges:(c.charges||[]).map(y=>({law:JLAW[String(y.law||"").trim()]||(y.law?"other":"pc"),art:y.arts||"",offence:y.text||"",grade:"",particulars:y.why||"",verdict:y.outcome==="guilty"?"proved":y.outcome==="notguilty"?"notproved":"",agg:{},mit:{},adj:0,adjWhy:"",depart:"",departWhy:"",sentence:y.sentence||"",alt:""}))
    };
  }
  const first=held.find(y=>/first/.test(y.kind));
  return {
    claimantCounsel:A.lawyer||"", respondentCounsel:B.lawyer||"",
    remedy:(c.charges||[]).map((y,i)=>(i+1)+". "+(y.text||"")).join("\n"),
    defDenied:R0.defence||"",
    prelim:first?jLine(first):"",
    interim:(c.apps||[]).filter(a=>a.status!=="pend").map(appL).join("\n"),
    procedure:held.filter(y=>y!==first).map(jLine).concat(R0.closing?["ހުލާސާ ބަޔާން:\n"+R0.closing]:[]).join("\n\n"),
    args:R0.points||"", closedOn:x.closedAt?isoD(D(x.closedAt)):"",
    evidence:ev.map(e=>({party:e.by==="b"?"Respondent":"Claimant",kind:JEV_CIV[e.kind]||"Other",title:e.label||"",summary:[e.note,e.status==="rej"?"ހެކީގެ ގޮތުގައި ގަބޫލުނުކުރި":""].filter(Boolean).join(" · "),cross:"",ref:e.folio?"ސަފުހާ "+e.folio:""}))
  };
}
async function jFillJudgment(c){
  const kind=benchKindOf(c);
  const box=h("div",{style:"display:none"}); document.body.appendChild(box);
  toast(t("ހުކުމުގެ ފައިލު ފުރަނީ…","Filling the judgment's case file…"));
  let E=null; try{ E=await embedShow(kind,box,c,"in"); }catch(e){ console.error(e); }
  if(!E||!E.api||typeof E.api.fill!=="function"){ box.remove(); toast(t("ހުކުމުގެ ބައި ލޯޑެއް ނުވި.","The judgment part did not load.")); return; }
  const n=await E.api.fill(jPayload(c));
  box.remove();
  if(n<0){ toast(t("ހުކުމުގެ ބައިގައި މަސައްކަތެއް ކުރަމުން ދަނީ. ނިމުމުން އަލުން.","The judgment part is busy. Try again when it finishes.")); return; }
  c.ready=c.ready||{}; c.ready.filledAt=isoDT(new Date()); logEv(c,DV("ހުކުމުގެ ފައިލު ރެކޯޑުން ފުރީ")); await saveCase(c);
  UI.caseTab="file"; viewCase(c.id); window.scrollTo({top:0});
  toast(n? t(n+" ބައި ފުރިއްޖެ. ކުރިން ލިޔެފައިވާ ބައިތަކަށް ބަދަލެއް ނުގެނެވޭ. ބަލައި ފާސްކުރުމަށްފަހު ހުކުމް ލިޔުން.",n+" box(es) filled. Boxes you had already written are left as they were. Check them, then write the judgment.")
    : t("ފުރެން ހުސް ބައެއް ނެތް: ހުރިހާ ބައެއް ކުރިން ލިޔެފައި.","Nothing to fill: those boxes are already written."));
}
