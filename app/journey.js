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
  if(c.type!=="enforce"){ const d=M.find(m=>m[0]==="dec"); if(d) d[4].unshift(c.group==="ord"?["ready","އަމުރަށް ތައްޔާރު","Ready for the order"]:["ready","ހުކުމަށް ތައްޔާރު","Ready for judgment"]); }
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
  const head=h("header",{class:"qcase chead"},
    h("div",{class:"top1"},h("b",{class:"cno"},c.no||"—"),chip(c),phasePill(c),c.inCustody?h("span",{class:"pill due"},t("ބަންދުގައި","In custody")):null,tkOver?h("span",{class:"pill over"},tkOver+" "+t("ފަހަނައަޅާފައި","overdue")):null,
      inb?h("a",{class:"btn sm ai",href:"#inbox"},I("spark"),inb+" "+t("ކަށަވަރުކުރަން ބާކީ","in inbox")):null),
    h("h1",null,vsLine(c)),
    h("div",{class:"mut"},[[c.offence,c.laws].filter(Boolean).join(" · ").slice(0,200),t("ފަނޑިޔާރު: ","Judge: ")+(c.judge||Store.settings.judge||"—")].filter(Boolean).join(" · ")),
    jTools(c,go,ord),
    stages);
  const body=h("div",{class:"jmain"});
  /* one list of every part of the case, in groups: no tabs inside tabs */
  const secs=h("nav",{class:"qsecs","aria-label":t("މައްސަލައިގެ ބައިތައް","Case sections")},picker,
    M.map(m=>[h("div",{class:"gl"},t(m[2],m[3])),m[4].map(([k,dv,en])=>{ const b=h("button",{type:"button",class:UI.caseTab===k?"on":"","aria-current":UI.caseTab===k?"page":null},t(dv,en),counts[k]?h("span",{class:"ct"+(k==="tasks"&&tkOver?" red":"")},counts[k]):null); b.onclick=()=>go(k); return b; })]));
  R(V,noteBar(),head,h("div",{class:"qcbody"},secs,h("div",{class:"qcmain"},body,UI.caseTab==="over"?jSide(c,M,counts,tkOver,go):null)));
  /* where the sections slide sideways (iPad upright), keep the open one in view */
  if(typeof drawBack==="function") drawBack();
  requestAnimationFrame(()=>{ const on=secs.querySelector("button.on"); if(on&&secs.scrollWidth>secs.clientWidth+2){ const a=secs.getBoundingClientRect(), b=on.getBoundingClientRect(); secs.scrollLeft+=(b.left+b.width/2)-(a.left+a.width/2); } });
  (TABS[UI.caseTab]||jJourney)(c,body);
};

/* the side: who, what is charged or claimed, the evidence, what is due, and every section of the case */
/* one toolbar under the case details: everyday actions together, the judgment apart at the far end; the step that fits now is the filled button */
function jTools(c,go,ord){
  const atJudg=c.stage==="judg"||(!!(c.dates||{}).closedAt&&!(c.dates||{}).judgedAt);
  const todayH=(c.hearings||[]).find(x=>x.status==="sched"&&D(x.at)&&isoD(D(x.at))===isoD(new Date()));
  const b=(cls,icon,label,fn)=>h("button",{class:("btn "+cls).trim(),type:"button",onclick:fn},I(icon),label);
  const judg=[ "scale",ord?t("އަމުރު ލިޔުން","Write the order"):t("ހުކުމް ލިޔުން","Write the judgment"),()=>go(c.type==="enforce"?"dv":"ready")];
  const sched=["cal",t("އަޑުއެހުމެއް ތާވަލުކުރުން","Schedule a hearing"),()=>addHearing(c)];
  /* the one step that fits now is the filled button; everything else sits in one menu */
  const primary=todayH?["play",t("މިއަދުގެ އަޑުއެހުން ފެށުން","Start today's hearing"),()=>runHearing(c.id,todayH.id)]:atJudg?judg:sched;
  const rest=[todayH?sched:null,primary===judg?sched:judg,
    ["pen",c.group==="crim"||ord?t("ފޯމު / އަމުރު","Forms and orders"):t("ކޯޓު އަމުރެއް ނެރުން","Court order"),()=>{ if(c.group==="crim"||ord) go("forms"); else orderForm(c,null); }],
    ["upload",t("ލިޔުމެއް އިތުރުކުރުން","Add a paper"),()=>{ UI.intakeCase=c.id; location.hash="#intake"; }]].filter(x=>x&&x!==primary);
  return h("div",{class:"jtools bar"},b("dk big",...primary),
    h("details",{class:"th-more"},h("summary",{class:"btn"},I("more"),t("އެހެން ކަންތައް","Other actions")),h("div",{class:"th-menu"},rest.map(x=>b("sm",...x)))));
}
function jSide(c,M,counts,tkOver,go){
  const crim=c.group==="crim"||c.group==="ord";
  const PLEA={admit:t("އިއުތިރާފުވި","Admitted"),deny:t("އިންކާރުކުރި","Denied"),silent:t("ޖަވާބުނުދިން","No answer")};
  const more=k=>h("button",{class:"btn sm ghost",type:"button",onclick:()=>go(k)},t("ހުޅުވުން ›","Open ›"));
  const tk=tasksOf(c).filter(d=>!d.done).sort((a,b)=>D(a.due)-D(b.due));
  const ch=c.charges||[], ev=c.evidence||[];
  return h("aside",{class:"jside qfacts"},
    panel("users",t("ފަރާތްތައް","Parties"),more("parties"),
      ["a","b"].map(r=>h("div",{class:"jsl"},h("div",{class:"lb"},roleName(c,r)),partiesOf(c,r).length? partiesOf(c,r).map(p=>h("div",null,h("b",null,p.name),p.lawyer?h("span",{class:"sm mut"}," · "+t("ވަކީލު ","counsel ")+p.lawyer):null,p.custody?h("span",{class:"pill due",style:"margin-inline-start:6px"},t("ބަންދުގައި","custody")):null)):h("div",{class:"mut"},"—")))),
    panel("scale",crim?t("ދައުވާތައް","Charges"):t("ދައުވާއާއި އެދޭ ގޮތް","Claims"),more("charges"),
      ch.length? h("ol",{class:"jcl"},ch.map(x=>h("li",null,h("span",null,x.text||"—"),x.arts?h("span",{class:"sm mut"}," · "+[x.law,x.arts].filter(Boolean).join(" ")):null," ",
        x.outcome?h("span",{class:"pill done"},kName(COUT[crim?"crim":"civ"],x.outcome)):x.plea?h("span",{class:"pill ok"},PLEA[x.plea]||x.plea):null))): h("div",{class:"mut sm"},t("ނެތް.","None."))),
    panel("search",t("ހެކި","Evidence"),more("evid"),
      ev.length? h("div",{class:"bar"},ESTAT.map(s=>{ const n=ev.filter(e=>e.status===s[0]).length; return n?h("span",{class:"pill ev-"+s[0]},t(s[1],s[2])+" "+n):null; })): h("div",{class:"mut sm"},t("ހެކީގެ ލިސްޓުގައި އަދި ހެއްކެއް ނެތެވެ.","No evidence listed."))),
    panel("clock",t("މުއްދަތުތައް","Deadlines"),more("tasks"),
      tk.length? h("div",{class:"list"},tk.slice(0,4).map(d=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",{class:"sm"},d.title),h("span",{class:"pill "+urg(d.due)},whenTxt(d.due))))): h("div",{class:"mut sm"},t("ނެތް.","None."))));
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
  const ordR=c.group==="ord"&&c.type!=="enforce"&&cur&&(c.hearings||[]).some(x=>x.status==="held")&&!(c.dates||{}).orderAt;
  const ready=ordR||c.group!=="ord"&&c.type!=="enforce"&&(stage==="judg"||(cur&&jHearingsOver(c)))? h("section",{class:"card jready-card"},
      h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("h3",{style:"margin:0"},c.group==="ord"?t("އަމުރަށް ތައްޔާރު","Ready for the order"):t("ހުކުމަށް ތައްޔާރު","Ready for judgment")),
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
      h("div",{class:"bar"},move))),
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
  if(c.group==="ord") return caseReadyOrder(c,body);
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
  const offD=h("input",{class:"inp",type:"date",value:x.offenceAt?isoD(D(x.offenceAt)):"",style:"max-width:180px","aria-label":t("ކުށް ކުރި ތާރީހު","Date of the offence")});
  offD.onchange=async()=>{ c.dates.offenceAt=offD.value; await saveCase(c); caseReady(c,body); };
  const cust=crim? panel("clock",t("6. ބަންދާއި ކުރީގެ ރެކޯޑު","6. Custody and record"),null,
    h("div",{class:"bar",style:"margin-bottom:8px"},h("span",{class:"sm"},t("ކުށް ކުރި ތާރީހު:","Date of the offence:")),offD,
      x.offenceAt?P.map(p=>p.dob?h("span",{class:"pill "+(jAgeN(p.dob,x.offenceAt)<18?"over":"ok")},(p.name||"")+" · "+jAgeAt(p.dob,x.offenceAt)+t(" ކުށް ކުރިއިރު"," at the offence")):null):h("span",{class:"sm mut"},t("ޢުމުރު ބަލަނީ މި ތާރީހުން (ކުޑަކުދިން: 18/2019، 21).","Age is taken on this date (children: Act 18/2019 s.21)."))),
    h("div",{class:"list"},P.map(p=>h("div",null,h("b",null,p.name),p.dob?h("span",{class:"sm mut"}," · "+t("އުފަން ","born ")+fD(p.dob)+(x.arrestedAt?" · "+t("ހައްޔަރުކުރިއިރު ","at arrest ")+jAgeAt(p.dob,x.arrestedAt):"")):null,
      p.custody?h("span",{class:"pill due",style:"margin-inline-start:6px"},t("ބަންދުގައި","in custody")):null))),
    x.arrestedAt?h("div",{class:"sm"},t("ހައްޔަރުކުރި ތާރީހު: ","Arrested: ")+fDT(x.arrestedAt)):null,
    jCustodyBox(c),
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
    typeof lookBox==="function"?lookBox(c,"judg"):null,
    charges,c.group==="fam"?jFamPanel(c,body):null,course,evid,rulings,subs,cust);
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
      accusedCounsel:B.lawyer||"", accusedAge:B.dob?(x.offenceAt?jAgeN(B.dob,x.offenceAt)+" އަހަރު (އުފަން "+fD(B.dob)+"؛ ކުށް ކުރީ "+fD(x.offenceAt)+")":fD(B.dob)):"",
      custodyCredit:(()=>{ const K=jCustody(c); return K.days? K.days+" ދުވަސް ("+K.periods.map(q=>fD(q.from)+" – "+fD(q.to)).join("؛ ")+")":""; })(),
      evidence:ev.map(e=>({party:e.by==="b"?"Defence":"State",kind:JEV_CRIM[e.kind]||"Other",degree:"first",title:e.label||"",summary:[e.note,e.status==="rej"?"ހެކީގެ ގޮތުގައި ގަބޫލުނުކުރި":""].filter(Boolean).join(" · "),cross:"",ref:e.folio?"ސަފުހާ "+e.folio:""})),
      charges:(c.charges||[]).map(y=>({law:JLAW[String(y.law||"").trim()]||(y.law?"other":"pc"),art:y.arts||"",offence:y.text||"",grade:"",particulars:y.why||"",verdict:y.outcome==="guilty"?"proved":y.outcome==="notguilty"?"notproved":"",agg:{},mit:{},adj:0,adjWhy:"",depart:"",departWhy:"",sentence:y.sentence||"",alt:""}))
    };
  }
  const first=held.find(y=>/first/.test(y.kind));
  return {
    claimantCounsel:A.lawyer||"", respondentCounsel:B.lawyer||"",
    remedy:(c.charges||[]).map((y,i)=>(i+1)+". "+(y.text||"")).join("\n"),
    claimFacts:c.group==="fam"?R0.grounds||"":"",
    capacity:c.group==="fam"&&(c.fields||{})["ކުދިން"]?"ކުދިން: "+c.fields["ކުދިން"]:"",
    defDenied:R0.defence||"",
    prelim:first?jLine(first):"",
    interim:(c.apps||[]).filter(a=>a.status!=="pend").map(appL).join("\n"),
    procedure:(c.group==="fam"&&(x.reconFrom||x.reconAt)?["ސުލްހަ: "+[x.reconFrom?"ފޮނުވީ "+fD(x.reconFrom):"",x.reconAt?"ނަތީޖާ ލިބުނީ "+fD(x.reconAt):""].filter(Boolean).join("، ")]:[]).concat(held.filter(y=>y!==first).map(jLine)).concat(R0.closing?["ހުލާސާ ބަޔާން:\n"+R0.closing]:[]).join("\n\n"),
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
  const pl=c.group==="ord"?jPayloadOrder(c):jPayload(c);
  const n=await E.api.fill(pl);
  box.remove();
  if(n<0){ toast(t("ހުކުމުގެ ބައިގައި މަސައްކަތެއް ކުރަމުން ދަނީ. ނިމުމުން އަލުން.","The judgment part is busy. Try again when it finishes.")); return; }
  c.ready=c.ready||{}; c.ready.filledAt=isoDT(new Date());
  try{ const f=E.api.form(); c.benchSeen={verdicts:(f.charges||[]).map(y=>y.verdict||""),outcome:f.outcome||""}; }catch(e){} logEv(c,DV("ހުކުމުގެ ފައިލު ރެކޯޑުން ފުރީ")); await saveCase(c);
  UI.caseTab="file"; viewCase(c.id); window.scrollTo({top:0});
  toast(n? t(n+" ބައި ފުރިއްޖެ. ކުރިން ލިޔެފައިވާ ބައިތަކަށް ބަދަލެއް ނުގެނެވޭ. ބަލައި ފާސްކުރުމަށްފަހު ހުކުމް ލިޔުން.",n+" box(es) filled. Boxes you had already written are left as they were. Check them, then write the judgment.")
    : t("ފުރެން ހުސް ބައެއް ނެތް: ހުރިހާ ބައެއް ކުރިން ލިޔެފައި.","Nothing to fill: those boxes are already written."));
}

/* ---------- the date of the offence: age is taken on it ---------- */
if(DATES.trial&&!DATES.trial.some(e=>e[0]==="offenceAt")) DATES.trial.unshift(["offenceAt","ކުށް ކުރި ތާރީހު","d"]);
function jAgeN(dob,at){ const b=D(dob), a=D(at); if(!b||!a) return NaN; let n=a.getFullYear()-b.getFullYear(); if(a<new Date(a.getFullYear(),b.getMonth(),b.getDate())) n--; return n; }

/* ---------- time in custody, from this court's own records ---------- */
function jCustody(c){
  const e=typeof personOf==="function"?personOf(c):null, L=e?e.cases.map(z=>z.c):[c]; if(!L.includes(c)) L.push(c);
  const stop=D((c.dates||{}).judgedAt)||new Date(), raw=[];
  const add=(from,to,label,o)=>{ from=D(from); to=D(to); if(!from||!to||isNaN(from)||isNaN(to)) return; if(to>stop) to=stop; if(to>from) raw.push({from,to,label,no:o.no||""}); };
  L.forEach(o=>{ const x=o.dates||{}, B=partiesOf(o,"b"), held=B.some(p=>p.custody);
    if(o.type==="remand"){
      const end=x.detainFrom&&x.detainDays? addD(D(x.detainFrom),+x.detainDays) : x.orderAt&&x.outcome&&x.outcome!=="detain"? D(x.orderAt) : held||x.outcome==="detain"? new Date() : x.orderAt? D(x.orderAt) : new Date();
      if(x.arrestedAt) add(x.arrestedAt,end,t("ހައްޔަރުކުރުމާއި ބަންދު","Arrest and remand"),o);
      else if(x.detainFrom) add(x.detainFrom,end,t("ބަންދު","Remand"),o);
    } else if(o.group==="crim"||o.type==="review"){
      if(x.arrestedAt&&!L.some(z=>z.type==="remand")) add(x.arrestedAt,x.detainOrderAt||(held?new Date():x.arrestedAt),t("ހައްޔަރުކުރުން","Arrest"),o);
      if(x.detainOrderAt) add(x.detainOrderAt,x.judgedAt||(held?new Date():(x.closedAt||x.detainOrderAt)),t("ޝަރީއަތް ނިމެންދެން ބަންދު","Detention until judgment"),o);
    } });
  raw.sort((a,b)=>a.from-b.from);
  const periods=[]; raw.forEach(q=>{ const l=periods[periods.length-1]; if(l&&q.from<=l.to){ if(q.to>l.to) l.to=q.to; l.label+=" + "+q.label; if(q.no&&!l.no.includes(q.no)) l.no+=", "+q.no; } else periods.push(Object.assign({},q)); });
  const days=periods.reduce((n,q)=>n+Math.ceil((q.to-q.from)/864e5),0);
  return {periods,days};
}
function jCustodyBox(c){
  const K=jCustody(c);
  return h("div",{class:"jcust"},h("div",{class:"lb"},t("ބަންދުގައި ހުރި މުއްދަތު (186 ވަނަ މާއްދާ)","TIME IN CUSTODY (s.186)")),
    K.periods.length? [h("table",{class:"grid",style:"margin:4px 0"},h("tbody",null,K.periods.map(q=>h("tr",null,h("td",{class:"n"},fD(q.from)+" – "+fD(q.to)),h("td",null,q.label,q.no?h("span",{class:"sm mut"}," · "+q.no):null),h("td",{class:"n"},Math.ceil((q.to-q.from)/864e5)+" "+t("ދުވަސް","days")))),
        h("tr",null,h("td",null),h("th",null,t("ޖުމްލަ","Total")),h("th",{class:"n"},K.days+" "+t("ދުވަސް","days"))))),
      h("div",{class:"sm mut"},t("މި ހިސާބު ހެދީ މި ކޯޓުގެ ރެކޯޑުން. އެހެން ކޯޓެއްގެ އަމުރަކުން ނުވަތަ އެހެން ތަނެއްގައި ބަންދުގައި ހުރި މުއްދަތު ހިމެނިފައެއް ނުވޭ. އަދަބުން އުނިކުރުމުގެ ކުރިން ބަންދުގެ ރެކޯޑާ އަޅާކިޔާ.","Worked out from this court's own records. Time held on another court's order, or elsewhere, is not counted. Check it against the custody record before deducting."))]
    : h("div",{class:"sm mut"},t("މި ކޯޓުގެ ރެކޯޑުގައި ބަންދުގައި ހުރި މުއްދަތެއް ނެތް.","No time in custody in this court's records.")));
}

/* ---------- family: reconciliation, children and the grounds ---------- */
function jFamPanel(c,body){
  const x=c.dates||{}, R0=c.ready, rec=(c.hearings||[]).filter(y=>y.kind==="famrecon"&&y.status!=="sched");
  c.fields=c.fields||{};
  return panel("users",t("ސުލްހައާއި ކުދިން","Reconciliation and children"),null,
    h("div",{class:"sm"},[x.reconFrom?t("ސުލްހައަށް ފޮނުވީ ","Sent to reconciliation ")+fD(x.reconFrom):t("ސުލްހައަށް ފޮނުވި ތާރީހެއް ނެތް","No date sent to reconciliation"),x.reconAt?t("ނަތީޖާ ލިބުނީ ","result received ")+fD(x.reconAt):""].filter(Boolean).join(" · ")),
    rec.map(y=>h("div",{class:"jmin",style:"margin-top:6px"},fD(y.at)+(y.outcome?" · "+y.outcome:"")+(y.minutes?"\n"+y.minutes:""))),
    h("div",{class:"note",style:"margin-top:8px"},t("ފަސްޚު ސުލްހައަށް ނުފޮނުވޭ. ތަލާގާއި ޚުލުޢު: އާއިލާ ގާނޫނު 23، 24، 25.","Fasakh is not sent to reconciliation. Talaq and khul': Family Act ss.23–25.")),
    h("div",{class:"fgrid",style:"margin-top:8px"},
      fld(t("އެދޭ ގޮތާއި ބިނާކުރާ ސަބަބު (ތަލާގު / ޚުލުޢު / ފަސްޚު)","What is sought and the grounds (talaq / khul' / fasakh)"),area(R0.grounds,async v=>{ R0.grounds=v; await saveCase(c); },3),true),
      fld(t("ކުދިން (ނަމާއި އުފަން ތާރީހު)","Children (names, dates of birth)"),area(c.fields["ކުދިން"],async v=>{ c.fields["ކުދިން"]=v; await saveCase(c); },2),true)));
}

/* ---------- ready for the order: remand, bail, review and other applications ---------- */
function caseReadyOrder(c,body){
  c.ready=c.ready||{};
  const x=c.dates||{}, R0=c.ready, B=partiesOf(c,"b"), ev=c.evidence||[];
  const held=(c.hearings||[]).filter(y=>y.status!=="sched").sort((a,b)=>D(a.at)-D(b.at));
  const gaps=[];
  if(!held.length) gaps.push(t("އަޑުއެހުމެއް އަދި ބާއްވާފައެއް ނުވޭ.","No hearing held yet."));
  if(c.type==="remand"&&!x.arrestedAt) gaps.push(t("ހައްޔަރުކުރި ވަގުތު ރެކޯޑުކޮށްފައެއް ނުވޭ (58 ވަނަ މާއްދާ).","The time of arrest is not recorded (s.58)."));
  if(c.type==="remand"&&x.arrestedAt&&x.courtAt&&(D(x.courtAt)-D(x.arrestedAt))>864e5) gaps.push(t("ކޯޓަށް ހާޒިރުކުރީ ހައްޔަރުކުރިތާ 24 ގަޑިއިރަށްވުރެ ފަހުން: ސަބަބާއި ލިޔުން (58(ނ)-(ރ)).","Produced more than 24 hours after arrest: the reason and the document (s.58(ނ)-(ރ))."));
  (c.apps||[]).filter(a=>a.status==="pend").forEach(a=>gaps.push(t("ނިންމަން ބާކީ ހުށަހެޅުމެއް: ","Undecided application: ")+kName(AKIND,a.kind)));
  const e=typeof personOf==="function"?personOf(c):null, others=e?e.cases.map(z=>z.c).filter(o=>o.id!==c.id):[];
  const saveR=k=>async v=>{ R0[k]=v; await saveCase(c); };
  R(body,
    h("section",{class:"card jready-card"},
      h("div",{class:"bar",style:"justify-content:space-between;align-items:flex-start"},
        h("div",null,h("h2",{style:"margin:0"},t("އަމުރަށް ތައްޔާރު","Ready for the order")),
          h("p",{class:"sm mut",style:"margin:4px 0 0"},t("ހުށަހެޅުމާއި، އަޑުއެހުމާއި، ބަންދުގެ ރެކޯޑު މިތާ އެއްކޮށްފައި. ބަލައި، އަމުރުގެ ފައިލު ފުރުން.","The application, the hearing and the custody record, in one place. Check it, then fill the order's case file."))),
        h("div",{class:"bar"},h("button",{class:"btn ai",type:"button",onclick:()=>jFillJudgment(c)},I("spark"),t("އަމުރުގެ ފައިލު ފުރުން","Fill the order's case file")),
          h("button",{class:"btn",type:"button",onclick:()=>{ UI.caseTab="dv"; viewCase(c.id); }},I("scale"),t("އަމުރު ލިޔުން","Write the order")))),
      gaps.length? h("div",{class:"note",style:"margin-top:10px"},h("b",null,t("ބަލަންވީ: ","Check: ")),h("ul",{style:"margin:4px 0 0"},gaps.map(g=>h("li",null,g))))
        : h("div",{class:"note blue",style:"margin-top:10px"},t("ރެކޯޑުގައި ބާކީ ކަމެއް ނުފެނުނު.","Nothing outstanding found in the record."))),
    typeof lookBox==="function"?lookBox(c,"judg"):null,
    panel("doc",t("1. ހުށަހެޅުން","1. The application"),null,
      h("div",null,h("b",null,typeName(c)),c.partyA?h("span",{class:"sm mut"}," · "+c.partyA):null),
      (c.charges||[]).length? h("ol",{class:"jcl",style:"margin-top:6px"},c.charges.map(y=>h("li",null,y.text||"—",y.arts?h("span",{class:"sm mut"}," · "+[y.law,y.arts].filter(Boolean).join(" ")):null))):null,
      c.summary? h("div",{class:"jmin",style:"margin-top:6px"},c.summary):null,
      h("div",{class:"sm mut",style:"margin-top:6px"},[x.arrestedAt?t("ހައްޔަރުކުރީ ","Arrested ")+fDT(x.arrestedAt):"",x.courtAt?t("ކޯޓަށް ހާޒިރުކުރީ ","Produced ")+fDT(x.courtAt):"",x.appliedAt?t("ހުށަހެޅީ ","Applied ")+fD(x.appliedAt):""].filter(Boolean).join(" · "))),
    panel("cal",t("2. އަޑުއެހުން","2. The hearing"),null,
      held.length? h("div",{class:"list"},held.map(y=>h("div",{class:"jh"},h("b",null,fDT(y.at)+" · "+DVU((HK[y.kind]||[y.kind])[0])),y.outcome?h("div",{class:"sm"},y.outcome):null,y.minutes?h("div",{class:"jmin"},y.minutes):null)))
        : h("div",{class:"mut"},t("ބޭއްވި އަޑުއެހުމެއް ނެތް.","No hearing held yet."))),
    panel("users",t("3. ދެފަރާތުން ބުނި ގޮތް","3. What each side said"),null,h("div",{class:"fgrid"},
      fld(t("އެދުނު ފަރާތް / ދައުލަތުން ބުނި ގޮތާއި ހުށަހެޅި ހެކި","What the applicant or the State said, and its evidence"),area(R0.state,saveR("state"),3),true),
      fld(t("ތުހުމަތުކުރެވޭ ފަރާތް ނުވަތަ ވަކީލު ބުނި ގޮތް","What the suspect or counsel said"),area(R0.defence,saveR("defence"),3),true))),
    panel("clock",t("4. ބަންދުގެ ރެކޯޑު","4. Custody record"),null,
      B.map(p=>h("div",null,h("b",null,p.name||""),p.idNo?h("span",{class:"sm mut"}," · "+p.idNo):null,p.custody?h("span",{class:"pill due",style:"margin-inline-start:6px"},t("ބަންދުގައި","in custody")+(p.custodyUntil?" · "+fDT(p.custodyUntil):"")):null)),
      jCustodyBox(c),
      others.length? h("div",{style:"margin-top:8px"},h("div",{class:"lb"},t("މި މީހާގެ އެހެން މައްސަލަތައް","THIS PERSON'S OTHER MATTERS")),h("div",{class:"list"},others.map(o=>{ const y=o.dates||{}; return h("div",{class:"sm"},caseLink(o)," · ",typeName(o),y.orderAt?" · "+fD(y.orderAt):"",y.detainDays?" · "+y.detainDays+t(" ދުވަސް"," days"):"",o.status==="closed"?" · "+t("ނިމިފައި","closed"):""); }))):null),
    ev.length? panel("search",t("5. ހެކި","5. Evidence"),null,h("ol",{class:"jcl"},ev.map(y=>h("li",null,y.label,y.folio?h("span",{class:"sm mut"}," · "+y.folio):null)))):null);
}
function jPayloadOrder(c){
  const x=c.dates||{}, R0=c.ready||{}, B=partiesOf(c,"b")[0]||{};
  const held=(c.hearings||[]).filter(y=>y.status==="held").sort((a,b)=>D(a.at)-D(b.at)), last=held[held.length-1];
  const e=typeof personOf==="function"?personOf(c):null, others=e?e.cases.map(z=>z.c).filter(o=>o.id!==c.id):[];
  const prev=others.filter(o=>(o.dates||{}).orderAt).sort((a,b)=>D(a.dates.orderAt)-D(b.dates.orderAt));
  const priors=others.filter(o=>o.group==="crim"&&(o.dates||{}).judgedAt);
  const lastDet=prev.filter(o=>o.type==="remand"||o.type==="review").map(o=>o.dates.orderAt).concat(x.detainOrderAt?[x.detainOrderAt]:[]).sort().pop();
  const said=R0.state||"", def=R0.defence||"";
  return {p:{arrestedAt:x.arrestedAt||"",arrestedOn:x.arrestedAt?isoD(D(x.arrestedAt)):"",enteredAt:x.courtAt||"",
    heardOn:last?isoD(D(last.at)):"",hearingOn:last?isoD(D(last.at)):"",facts:c.summary||"",idNo:B.idNo||"",dob:B.dob||"",counsel:B.lawyer||"",
    evidence:(c.evidence||[]).map(y=>y.label).filter(Boolean).join("\n"),
    record:priors.map(o=>(o.no||"")+" · "+(o.offence||typeName(o))+" · ހުކުމް "+fD(o.dates.judgedAt)).join("\n"),
    previous:prev.map(o=>(o.no||"")+" · "+DV((TYPES[o.type]||{}).dv||o.type)+" · "+fD(o.dates.orderAt)+(o.dates.detainDays?" · "+o.dates.detainDays+" ދުވަސް":"")).join("\n"),
    lastOrder:lastDet?isoD(D(lastDet)):"",
    state:said,stateSaid:said,appSaid:said,agencySaid:said,detSaid:said,pgSaid:said,reasonsAsked:said,pgReasons:said,
    defence:def,defSaid:def,reply:def}};
}

/* ---------- a verdict changed in the judgment flows back to the case; one set on Ready is not undone ---------- */
const _embedSyncJ=embedSync;
embedSync=async function(kind,f){
  await _embedSyncJ(kind,f);
  const c=f&&f.courtId&&caseById(f.courtId); if(!c) return;
  const seen=c.benchSeen=c.benchSeen||{verdicts:[],outcome:""}; let ch=false;
  if(kind==="crim"&&(f.type==="trial"||!f.type)&&Array.isArray(f.charges)){
    const V0={proved:"guilty",notproved:"notguilty",noresp:"notguilty"};
    const same=f.charges.length===(c.charges||[]).length;
    f.charges.forEach((y,i)=>{ const v=y.verdict||""; if(v===(seen.verdicts[i]||"")) return; seen.verdicts[i]=v; ch=true;
      const z=same&&c.charges[i], o=V0[v]; if(z&&o&&z.outcome!==o){ z.outcome=o; z.decidedAt=isoD(new Date()); logEv(c,"ހުކުމުގެ ފައިލުން: "+COUT.crim.find(k=>k[0]===o)[1]+" · "+String(z.text||"").slice(0,40)); }
      if(z&&y.sentence&&String(y.sentence).trim()) z.sentence=y.sentence; });
  }
  if(kind==="civ"&&f.outcome&&f.outcome!==seen.outcome&&EMB.civ&&EMB.civ.api&&EMB.civ.api.hasDraft()){
    seen.outcome=f.outcome; ch=true;
    const o={full:"granted",part:"partly",dismissed:"refused"}[f.outcome], L=c.charges||[];
    if(o&&(f.outcome!=="part"||L.length===1)) L.forEach(z=>{ if(z.outcome!==o){ z.outcome=o; z.decidedAt=isoD(new Date()); } });
    if(o) logEv(c,"ހުކުމުގެ ފައިލުން: "+COUT.civ.find(k=>k[0]===o)[1]);
  }
  if(ch) await saveCase(c);
};

/* ---------- Today: the judgments and orders waiting to be written ---------- */
function jDueList(){
  return Store.cases.filter(c=>c.status!=="closed"&&c.type!=="enforce"&&(c.group==="ord"? (c.hearings||[]).some(x=>x.status==="held")&&!(c.dates||{}).orderAt
      : c.stage==="judg"||!!(c.dates||{}).closedAt&&!(c.dates||{}).judgedAt))
    .map(c=>{ const x=c.dates||{}; return {c,due:c.group==="crim"&&x.closedAt?addD(D(x.closedAt),30):null,cite:c.group==="crim"&&x.closedAt?"ގާނޫނު 151(ބ)":""}; })
    .sort((a,b)=>(a.due||9e15)-(b.due||9e15));
}
const _viewTodayJ=viewToday;
viewToday=function(){
  _viewTodayJ();
  const L=jDueList(); if(!L.length) return;
  const col=V.querySelector(".qday > .qsec"); if(!col) return;
  const P=h("div",{class:"qlist jtoday"},L.slice(0,8).map(({c,due,cite})=>h("div",{class:"qrow"},h("span",{class:"dot "+(due?urg(isoD(due)):"due")}),
      h("div",{class:"bd"},h("b",null,(c.partyB||c.title||c.no).slice(0,60)),h("span",{class:"mut"},h("a",{href:"#c-"+c.id,class:"n"},c.no)," · ",typeName(c)+(due?" · "+t("ހުކުމްކުރަންވީ ","due ")+fD(due)+" ("+cite+")":""))),
      h("div",{class:"ac"},due?h("span",{class:"od "+urg(isoD(due))},whenTxt(isoD(due))):null,
        h("a",{class:"btn sm dk",href:"#c-"+c.id+"/ready"},I("scale"),c.group==="ord"?t("އަމުރު ލިޔުން","Write the order"):t("ހުކުމް ލިޔުން","Write the judgment"))))));
  const third=col.children[2];
  col.insertBefore(h("h2",{style:"margin-top:10px"},t("ހުކުމް / އަމުރު ލިޔަން","Judgments and orders to write"),h("span",{class:"n"},String(L.length))),third||null);
  col.insertBefore(P,third||null);
};
