/* Qaziyya: civil cases, step by step, under the Civil Procedure Act 32/2021 and the Magistrate Courts Regulation 2026/R-60.
   The case reaches the magistrate registered; from there:
   service of the claim (every attempt recorded; summons, red notice, public notice) → acknowledgment and defence clocks →
   default judgment, admission and time to pay, or defence and reply → preliminary hearing (settlement, mediation, track, s.189 form) →
   directions and hearings (witnesses in the s.202 order, absences under the Regulation, postponements per party) →
   judgment, report, costs (Ch.25) → appeal period and an enforcement case of its own.
   Inheritance cases follow the tharika steps. The court's own targets are shown beside the statutory limits.
   Loaded after flow.js; it reuses the helpers there. */

const CA="މަދަނީ އިޖުރާއަތު ", CR="ގަވާއިދު 2026/R-60 ", TGT="ކޯޓުގެ މަގްސަދު";
/* the court's own targets (working days, days or months), agreed with the magistrate; Settings can change them */
const CIV_T0={defjudg:7,prelim:7,track:3,judg:14,report:15,small:4,fast:9,multi:12,tharika:3,enf:6};
const civT=k=>{ const v=(Store.settings.civTargets||{})[k]; return v===""||v==null||isNaN(+v)?CIV_T0[k]:+v; };
const addM=(d,m)=>{ const x=new Date(D(d)); x.setMonth(x.getMonth()+m); return x; };
const DV=s=>DVU(s);

/* ---------- the enforcement case: a case of its own, with its own number ---------- */
TYPES.civenf={g:"civ",dv:"ހުކުމް ތަންފީޒުކުރުމުގެ މައްސަލަ",pre:"CV"};
TYPES_EN.civenf="Enforcement of a civil judgment";
DATES.civenf=[["#","ތަންފީޒުކުރުމަށް އެދުން"].map(DV),["filedOn",DV("ތަންފީޒުކުރަން އެދި ހުށަހެޅި ދުވަސް"),"d"],["servedOn",DV("ދަރަނިވެރިޔާއަށް އަމުރު ރައްދުކުރި ދުވަސް"),"d"],["planAt",DV("ފައިސާ ދައްކާނެ ތާވަލު ކަނޑައެޅި ދުވަސް"),"d"],
  ["custodyAt",DV("ބަންދުގައި ބަހައްޓައިގެން ހާޒިރުކުރަން އަމުރުކުރި ދުވަސް (ގަވާއިދު 33)"),"d"],["passportAt",DV("ޕާސްޕޯޓު ހިފަހައްޓަން އަމުރުކުރި ދުވަސް (ގަވާއިދު 35)"),"d"],["enforcedAt",DV("ތަންފީޒުކޮށް ނިމުނު ދުވަސް"),"d"]].concat(ENF_DATES.map(x=>[x[0],DV(x[1]),x[2]]));

/* ---------- the dates the civil steps record ---------- */
DATES.civil.push(["#",DV("ރައްދުކުރުމާއި ފަހުގެ މަރުހަލާތައް")],
  ["addrAskAt",DV("އެޑްރެސް ސާފުކުރަން ދައުވާކުރާ ފަރާތަށް އެންގި ދުވަސް (ގަވާއިދު 30)"),"d"],["addrGivenAt",DV("އެޑްރެސް ސާފުކޮށް ލިބުނު ދުވަސް"),"d"],
  ["defaultReqAt",DV("ގައިރު ހާޒިރުގައި ހުކުމްކުރަން އެދުނު ދުވަސް (113)"),"d"],["admitAt",DV("ދައުވާއަށް އެއްބަސްވި ދުވަސް (125)"),"d"],["payPlanAt",DV("ފައިސާ ދައްކާނެ ގޮތް ކަނޑައެޅި ދުވަސް (134، 135)"),"d"],
  ["prelimAt",DV("އިބްތިދާއީ އަޑުއެހުން ބޭއްވި ދުވަސް (185)"),"d"],["settledAt",DV("ސުލްހައިގެ އެއްބަސްވުމުގައި ސޮއިކުރި ދުވަސް (194)"),"d"],["trackFormAt",DV("189 ވަނަ މާއްދާގެ ފޯމު ފޮނުވި ދުވަސް"),"d"],
  ["aguFrom",DV("އަގު ކަނޑައަޅާ ކޮމިޓީއަށް ފޮނުވި ދުވަސް"),"d"],["aguDue",DV("ކޮމިޓީގެ ރިޕޯޓު ލިބެންވީ ދުވަސް"),"d"],["aguAt",DV("ކޮމިޓީގެ ރިޕޯޓު ލިބުނު ދުވަސް"),"d"],
  ["costsAt",DV("ޝަރީއަތުގެ ޚަރަދު ނަގައިދިނުމަށް އަމުރުކުރި ދުވަސް (276)"),"d"],["costsPaidAt",DV("ޚަރަދު ދެއްކި ދުވަސް"),"d"]);

/* ---------- applications in civil cases ---------- */
AKIND.splice(AKIND.length-1,0,
  ["juris",DV("ކޯޓުގެ އިހްތިސާސާމެދު ސުވާލު (110)"),"Jurisdiction challenge (s.110)"],
  ["setaside",DV("ގައިރު ހާޒިރުގައި ކުރި ހުކުމް ބާތިލުކުރުމަށް (124، 213)"),"Set aside a judgment given in absence (ss.124, 213)"],
  ["withdraw",DV("ދައުވާ އަނބުރާ ގެނައުމަށް (23 ވަނަ ބާބު)"),"Withdrawal of the claim (Ch.23)"],
  ["interim",DV("ވަގުތީ އަމުރަކަށް (22 ވަނަ ބާބު)"),"Interim order (Ch.22)"],
  ["summary",DV("ޝަރީއަތް ހިންގުމަކާ ނުލައި ނިންމުމަށް (164)"),"Judgment without a trial (s.164)"],
  ["payplan",DV("ފައިސާ ދެއްކުމަށް ވަގުތު / ތާވަލު (133، 136)"),"Time to pay (ss.133, 136)"],
  ["leave",DV("ކޯޓުގެ ހުއްދައަށް"),"The court's leave"]);

/* ---------- time limits and targets added to the civil ones ---------- */
const _deadlinesC=deadlines;
deadlines=function(c){
  const out=_deadlinesC(c);
  if(c.group!=="civ") return out;
  const x=c.dates||{}, A=(key,title,due,cite)=>{ if(due&&!isNaN(due)) out.push({key,title:DV(title),due:isoDT(due),cite,done:!!(c.doneDl||{})[key]}); };
  const filed=x.filedOn||c.created;
  if(c.type==="civenf"){
    cpaEnforce(x,A,CA);
    if(filed&&!x.enforcedAt) A("tEnf","ތަންފީޒުކޮށް ނިންމުން ("+civT("enf")+" މަސް)",addM(filed,civT("enf")),TGT);
    return out;
  }
  /* service and the address (Regulation, chapter 7) */
  if(x.addrAskAt&&!x.addrGivenAt&&!x.servedOn) A("addr7","ދައުވާކުރާ ފަރާތުން އެޑްރެސް ސާފުކޮށް އަންގަންވީ (7 ދުވަސް)",addD(D(x.addrAskAt),7),CR+"30(ހ)");
  (c.hearings||[]).forEach(y=>{ if(y.medicalDue&&!y.medicalAt) A("med_"+y.id,"މެޑިކަލް ފޯމު ހުށަހަޅަންވީ (48 ގަޑިއިރު)",D(y.medicalDue),CR+"40(ހ)"); });
  /* default judgment and admission: the court's target for deciding them */
  if(x.defaultReqAt&&!x.judgedAt) A("tDefault","ގައިރު ހާޒިރުގައި ކުރަން އެދުނު ހުކުމް ("+civT("defjudg")+" މަސައްކަތު ދުވަސް)",addWD(D(x.defaultReqAt),civT("defjudg")),TGT+" · "+CA+"113–118");
  if(x.admitAt&&!x.judgedAt) A("tAdmit","ދައުވާއަށް އެއްބަސްވުމުން ހުކުމް ("+civT("defjudg")+" މަސައްކަތު ދުވަސް)",addWD(D(x.admitAt),civT("defjudg")),TGT+" · "+CA+"127، 134");
  /* the papers close; then the preliminary hearing */
  const close=papersClosed(c);
  if(close&&!x.prelimAt&&!x.trackAt&&!x.judgedAt&&!x.settledAt) A("tPrelim","އިބްތިދާއީ އަޑުއެހުން ("+civT("prelim")+" މަސައްކަތު ދުވަސް)",addWD(close,civT("prelim")),TGT+" · "+CA+"185");
  if(x.prelimAt&&!x.trackAt&&!x.adrFrom&&!x.mediateFrom&&!x.settledAt&&!x.judgedAt) A("tTrack","ޓްރެކް ކަނޑައަޅައި ނޯޓިސް ދިނުން ("+civT("track")+" މަސައްކަތު ދުވަސް)",addWD(D(x.prelimAt),civT("track")),TGT+" · "+CA+"181، 183");
  if(x.adrEnd&&!x.trackAt&&!x.settledAt&&!x.judgedAt) A("tTrack2","ހައްލުނުވުމުން ޓްރެކް ކަނޑައެޅުން ("+civT("track")+" މަސައްކަތު ދުވަސް)",addWD(D(x.adrEnd),civT("track")),TGT+" · "+CA+"195");
  /* judgment and report: the court's targets inside the Act's limits */
  if(x.closedAt&&!x.judgedAt) A("tJudg","ހުކުމްކުރުން ("+civT("judg")+" ދުވަސް)",addD(D(x.closedAt),civT("judg")),TGT);
  /* the whole case, by track */
  const tk=trackKey(c), months=tk==="civ-small"?civT("small"):tk==="civ-fast"?civT("fast"):tk==="civ-multi"?civT("multi"):c.type==="inherit"?civT("tharika"):0;
  if(months&&filed&&!x.judgedAt) A("tWhole","މުޅި މައްސަލަ ނިންމުން ("+months+" މަސް)",addM(filed,months),TGT);
  /* the Agu Committee's report */
  if(x.aguFrom&&x.aguDue&&!x.aguAt) A("agu","އަގު ކަނޑައަޅާ ކޮމިޓީގެ ރިޕޯޓު",D(x.aguDue),t("ފަނޑިޔާރުގެ އިރުޝާދު","The magistrate's direction"));
  /* costs */
  if(x.costsAt&&!x.costsPaidAt) A("costs14","ޝަރީއަތުގެ ޚަރަދު ދައްކަންވީ (14 ދުވަސް)",addD(D(x.costsAt),14),CA+"276(ހ)");
  /* applications the court must decide */
  (c.apps||[]).filter(a=>a.status==="pend"&&a.filedAt).forEach(a=>{
    if(a.kind==="interim") A("app_"+a.id,"ވަގުތީ އަމުރާމެދު ގޮތެއް ނިންމަންވީ (14 ދުވަސް)",cpaDue(a.filedAt,14),CA+"240(ހ)");
    if(a.kind==="juris") A("app_"+a.id,"އިހްތިސާސާމެދު ސުވާލަށް ނިންމުން",addWD(D(a.filedAt),civT("defjudg")),TGT+" · "+CA+"110");
  });
  return out;
};
/* the day the pleadings close: the reply, or 14 days after the defence reached the claimant */
function papersClosed(c){ const x=c.dates||{}; if(!x.defenceAt) return null;
  if(x.defReplyAt) return D(x.defReplyAt);
  if(x.defenceCopyAt) return cpaDue(x.defenceCopyAt,14);
  return null; }

/* ---------- service: every attempt recorded ---------- */
const SERVE_M=[
  ["person","ހަމަ އެ މީހާއާ ހަވާލުކުރި","Handed to the person","28(ހ)"],
  ["home","އެޑްރެހުގައި ދިރިއުޅޭ މީހަކާ ހަވާލުކުރި","Left with someone living at the address","28(ނ)"],
  ["lawyer","ވަކީލު / ތަމްސީލުކުރާ މީހާއާ ހަވާލުކުރި","Handed to the lawyer or representative","28(ނ)"],
  ["email","ދީފައިވާ އީމެއިލް ނުވަތަ މެސެޖިންގ އެކައުންޓަށް","Email or messaging account the party gave","28(ށ)"],
  ["affix","3 ފަހަރު ނުލިބުމުން އެޑްރެހުގައި ތަތްކުރި","Fixed at the address after 3 attempts","28(ރ)"],
  ["island","އެ ރަށެއްގެ ކޯޓު މެދުވެރިކޮށް","Through the court of that island","37(ހ)"],
  ["post","ޕޯސްޓް / ކޫރިއަރ","Post or courier","37(ހ)"],
  ["red","ދާއިމީ އެޑްރެހުގައި ރަތް ނޯޓިސް","Red notice at the permanent address","31(ށ)"],
  ["public","ކޯޓަށް ހާޒިރުވުމަށް އިއުލާނުކުރުން","Public notice","32(ހ)"]].map(m=>[m[0],DV(m[1]),m[2],m[3]]);
const SERVE_W=[["claim","ދައުވާ ފޯމު","Claim form"],["hearing","އަޑުއެހުމަށް ހާޒިރުވުން","Summons to a hearing"],["judg","ހުކުމް / ރިޕޯޓު","Judgment or report"],["other","އެހެން ލިޔުމެއް","Another document"]].map(m=>[m[0],DV(m[1]),m[2]]);
const servesOf=(c,p,what)=>(c.service||[]).filter(s=>(!p||s.to===p.id)&&(!what||s.what===what));

/* what the Regulation says to do next for one party, from the attempts so far */
function serviceAdvice(c,p){
  const L=servesOf(c,p,"claim"), ok=L.find(s=>s.ok);
  if(ok) return {done:true,text:t("ރައްދުކުރެވިއްޖެ: ","Served: ")+fD(ok.at)+" · "+t(...(SERVE_M.find(m=>m[0]===ok.method)||[,"",""]).slice(1,3))};
  const has=m=>L.some(s=>s.method===m), atAddr=L.filter(s=>!s.ok&&["person","home"].includes(s.method)).length, x=c.dates||{};
  if(has("public")) return {text:t("އިއުލާނުކުރުމަށްފަހުވެސް ހާޒިރުނުވެއްޖެނަމަ ގައިރު ހާޒިރުގައި ކުރިއަށް ގެންދެވިދާނެ","If the party still does not attend after the public notice, the case may proceed in their absence"),cite:CR+"32(ށ)"};
  if(has("red")) return {text:t("ރަތް ނޯޓިހަށް ހާޒިރުނުވެއްޖެނަމަ: ކޯޓަށް ހާޒިރުވުމަށް އިއުލާނުކުރުން","If the red notice is not answered: public notice"),cite:CR+"32(ހ)",next:"public"};
  if(x.addrAskAt&&!x.addrGivenAt) return {text:t("ދައުވާކުރާ ފަރާތުން އެޑްރެސް ސާފުކުރަން ބާކީ. ނުލިބިއްޖެނަމަ ދައުވާ ފޯމު ބާތިލުކުރެވިދާނެ (30(ށ))، ނުވަތަ ދާއިމީ އެޑްރެހަށް (31)","Waiting for the claimant to clarify the address. If not, the claim form may be struck out (30(ށ)), or serve at the permanent address (31)"),cite:CR+"30، 31"};
  if(atAddr>=3&&!has("affix")) return {text:t("3 ފަހަރު ނުލިބުނީ: އަމުރު އެޑްރެހުގައި ތަތްކުރެވިދާނެ","Three attempts failed: the order may be fixed at the address"),cite:CR+"28(ރ)",next:"affix"};
  if(atAddr>=1) return {text:t(atAddr+" ފަހަރު ނުލިބުނު. އަނެއްކާ ދިއުން، ނުވަތަ އެޑްރެސް ސާފު ނޫންނަމަ ދައުވާކުރާ ފަރާތަށް އެންގުން (7 ދުވަސް)",atAddr+" attempt(s) failed. Try again, or if the address is unclear ask the claimant to clarify it (7 days)"),cite:CR+"28(ރ)، 30"};
  return {text:t("ދައުވާ ފޯމާއި ލިޔެކިޔުމުގެ ކޮޕީ ރައްދުކުރުން","Serve the claim form and copies of the papers"),cite:CA+"100، 101 · "+CR+"28"};
}

function recordService(c,preset){
  const P=partiesOf(c,"b").concat(partiesOf(c,"a"),partiesOf(c,"o"));
  const q=Object.assign({id:uid(),at:isoD(new Date()),to:(P[0]||{}).id||"",what:"claim",method:"person",by:"",ok:true,note:""},preset||{});
  const okSel=sel(q.ok?"1":"0",[["1",t("ރައްދުކުރެވުނު","Served")],["0",t("ރައްދުނުކުރެވުނު","Not served")]],v=>q.ok=v==="1");
  openModal(mhead(t("ރައްދުކުރުމުގެ މަސައްކަތެއް ރެކޯޑުކުރުން","Record a service attempt"),c.no),
    h("div",{class:"fgrid"},
      fld(t("ފަރާތް","Party"),sel(q.to,P.map(p=>[p.id,(p.name||roleName(c,p.role))+" · "+roleName(c,p.role)]),v=>q.to=v)),
      fld(t("ލިޔުން","Document"),sel(q.what,SERVE_W.map(w=>[w[0],t(w[1],w[2])]),v=>q.what=v)),
      fld(t("ތާރީހު","Date"),inp(q.at,v=>q.at=v,{type:"date"})),
      fld(t("ގޮތް","Method"),sel(q.method,SERVE_M.map(m=>[m[0],t(m[1],m[2])+" ("+m[3]+")"]),v=>q.method=v)),
      fld(t("ރައްދުކުރި މުވައްޒަފު / ކޯޓު","Served by"),inp(q.by,v=>q.by=v)),
      fld(t("ނަތީޖާ","Result"),okSel)),
    fld(t("ނޯޓު","Note"),area(q.note,v=>q.note=v,2),true),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
      c.service=c.service||[]; c.service.push(q);
      const p=P.find(z=>z.id===q.to), m=SERVE_M.find(z=>z[0]===q.method);
      logEv(c,DV((q.ok?"ރައްދުކުރެވުނީ: ":"ރައްދުނުކުރެވުނު: ")+(SERVE_W.find(w=>w[0]===q.what)||[,""])[1]+" · "+(p&&p.name||"")+" · "+(m?m[1]:"")+(q.note?" · "+q.note:"")));
      let to=null;
      if(q.ok&&q.what==="claim"&&p&&p.role==="b"&&!c.dates.servedOn){ c.dates.servedOn=q.at; if(q.method==="island"||q.method==="post"){} to="served"; }
      closeModal(); await saveCase(c); if(to&&stageIdx(c,to)>stageIdx(c,c.stage)) await moveStage(c,to);
    }},t("ރައްކާކުރުން","Save")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}

/* the court's papers: summons, red notice, public notice, track notice, the s.189 form, directions */
function courtLine(){ return DV(Store.settings.court||""); }
function signOff(){ return ["",fD(new Date()),"",DV(Store.settings.judge||"")+"",DV("މެޖިސްޓްރޭޓް")]; }
function partyLine(p){ return [p.name,p.idNo?DV("އައިޑީ ކާޑު ނަންބަރު: ")+p.idNo:"",p.address?DV("އެޑްރެސް: ")+p.address:""].filter(Boolean).join("، "); }
/* the notice wording: the magistrate can edit it in Settings; {claimant} and {when} are filled in */
const NOTICE_T0={
  summons:"{claimant} ހުށަހަޅާފައިވާ ދައުވާ ފޯމާއި، ދައުވާއާ ގުޅޭ ލިޔެކިޔުމުގެ ކޮޕީ މިއާއެކު ފޮނުވީމެވެ. ދައުވާ ފޯމު ލިބޭތާ 14 ދުވަހުގެ ތެރޭގައި ދައުވާއަށް ރައްދު ދޭންވާނެއެވެ (މަދަނީ އިޖުރާއަތުގެ ގާނޫނު 103). ދައުވާ ފޯމާ ހަވާލުވިކަން އަންގައިދޭ ލިޔުން ހުށަހަޅައިފިނަމަ، ދިފާއު ހުށަހަޅަންވާނީ 28 ދުވަހުގެ ތެރޭގައެވެ (142).",
  summonsY:"{claimant} ހުށަހަޅާފައިވާ މަދަނީ ދައުވާއާ ގުޅިގެން، {when} ގައި މި ކޯޓަށް ހާޒިރުވުމަށް އަންގަމެވެ.",
  summonsEnd:"މި އަމުރަށް އަމަލުނުކޮށްފިނަމަ، ގާނޫނު ހުއްދަކުރާ ހާލަތުގައި މައްސަލަ ގައިރު ހާޒިރުގައި ކުރިއަށް ގެންދެވިދާނެއެވެ (މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 40). ބަލިވެގެން ހާޒިރުނުވެވޭނަމަ، އަޑުއެހުމުގެ 1 ގަޑިއިރު ކުރިން ކޯޓަށް އަންގައި، 48 ގަޑިއިރުގެ ތެރޭގައި މެޑިކަލް ފޯމު ހުށަހަޅަންވާނެއެވެ.",
  red:"މަތީގައިވާ ފަރާތާ ދެކޮޅަށް މި ކޯޓަށް ހުށަހަޅާފައިވާ މަދަނީ ދައުވާއާ ގުޅިގެން، ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު ރައްދުކުރަން ކުރި މަސައްކަތްތައް ކާމިޔާބުނުވީތީ، މި ނޯޓިސް ދާއިމީ އެޑްރެހުގައި ތަތްކުރީމެވެ (މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 31(ށ)).\nމި ނޯޓިސް ތަތްކުރާތާ ……… ދުވަހުގެ ތެރޭގައި ކޯޓަށް ހާޒިރުވާން ނުވަތަ ކޯޓާ ގުޅުއްވާން އަންގަމެވެ. އެހެން ނޫންނަމަ، ކޯޓަށް ހާޒިރުވުމަށް އަންގައި އިއުލާނުކުރެވި، މައްސަލަ ގައިރު ހާޒިރުގައި ކުރިއަށް ގެންދެވިދާނެއެވެ (ގަވާއިދު 32).",
  publicEnd:"ހާޒިރުނުވެއްޖެނަމަ، މައްސަލަ ގައިރު ހާޒިރުގައި ކުރިއަށް ގެންގޮސް ގޮތެއް ނިންމުމުގެ އިހްތިޔާރު ކޯޓަށް ލިބިގެންވެއެވެ (މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 32(ށ)).",
  track:"މި މައްސަލަ ބަލާނީ {track} ގެ ދަށުން ކަމަށް ކަނޑައެޅިކަން މަދަނީ އިޖުރާއަތުގެ ގާނޫނުގެ 183 ވަނަ މާއްދާގެ ދަށުން އަންގަމެވެ.",
  trackForm:"ޓްރެކް ކަނޑައެޅިފައިވަނީ ވަގުތީ ގޮތުންނެވެ. މިއާއެކު ފޮނުވާ ފޯމު ފުރިހަމަކޮށް، ……… ގެ ކުރިން ކޯޓަށް ހުށަހަޅަންވާނެއެވެ. ފޯމު ހުށަނާޅައިފިނަމަ، ކޯޓަށް ފެންނަ ގޮތެއްގެ މަތިން އިރުޝާދު ދެވިދާނެއެވެ (189).",
  "dir-civ-small":"1. ޝަރީއަތުގެ އަޑުއެހުމުގެ މަދުވެގެން 14 ދުވަސް ކުރިން، ބޭނުންކުރާ ހުރިހާ ލިޔެކިޔުމެއް ދެފަރާތުން ކޯޓަށާއި އަނެއް ފަރާތަށް ހުށަހެޅުން (208(ށ)).\n2. ހެކިން ހާޒިރުކުރާނަމަ، ހެކިންގެ ނަމާއި ހެކިބަސް ދޭނެ ކަންތައް ……… ގެ ކުރިން އެންގުން.\n3. ޝަރީއަތުގެ ފަހު އަޑުއެހުމުގެ ނޯޓިސް 21 ދުވަސް ކުރިން (208(އ)).\n4. ހާޒިރުނުވެވޭ ފަރާތަކުން، އަޑުއެހުމުގެ 7 ދުވަސް ކުރިން ނޯޓިސް ދީގެން ގައިރު ހާޒިރުގައި ނިންމަން އެދެވިދާނެ (211).",
  "dir-civ-fast":"1. ޓްރެކްގެ ނޯޓިސް ދިނުމާއެކު ދެވޭ މި އިރުޝާދުތަކާ އެއްގޮތަށް، ޝަރީއަތުގެ އަޑުއެހުން 8 ހަފްތާގެ ތެރޭގައި (216(ނ)).\n2. ހެކި ހާމަކުރުން: ……… ގެ ކުރިން (217، 218).\n3. ހެކިންގެ ބަޔާން ބަދަލުކުރުން: ……… ގެ ކުރިން (217، 218).\n4. ހުނަރުވެރި ހެކި (ހުރިނަމަ): ކޮންމެ ދާއިރާއަކުން އެއް ހެކިވެރިއެއް، ރިޕޯޓު ……… ގެ ކުރިން (217، 218).\n5. ޝަރީއަތުގެ ކުރީގެ ޗެކްލިސްޓު ……… ގެ ކުރިން (221).\n6. ޝަރީއަތުގެ އަޑުއެހުމުގެ ނޯޓިސް، އަޑުއެހުމުގެ 3 ހަފްތާ ކުރިން (222(ށ)).",
  "dir-civ-multi":"1. މައްސަލަ ތަރުތީބުކުރުމުގެ ބައްދަލުވުން: ……… (226).\n2. ޚަސްމުން ފުރިހަމަކުރަންޖެހޭ ކަންކަމާއި ތާވަލު (227، 228).\n3. ލިޔެކިޔުން ހާމަކުރުމާއި ހެކިންގެ ބަޔާން: ……… ގެ ކުރިން.\n4. ހުނަރުވެރި ހެކި: ……… .\n5. ޝަރީއަތުގެ ކުރީގެ ޗެކްލިސްޓު (230) އަދި މުރާޖައާ (231): ……… .\n6. ޝަރީއަތުގެ އަޑުއެހުންތަކުގެ ތާވަލު (232)."
};
function noticeT(k,vars){
  const own=((Store.settings||{}).civNotices||{})[k];
  let s=DV(own!=null&&String(own).trim()?own:NOTICE_T0[k]||"");
  Object.entries(vars||{}).forEach(([a,b])=>{ s=s.split("{"+a+"}").join(b==null?"":String(b)); });
  return s;
}
function summonsText(c,p,y){
  const A=partiesOf(c,"a").map(z=>z.name).join("، ")||c.partyA||"";
  const L=[courtLine(),"",DV("ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު"),DV("ގަޒިއްޔާ ނަންބަރު: ")+(c.no||""),"",partyLine(p),""];
  /* with a hearing date: the date; and when the claim is still being served, the time to respond too */
  if(y) L.push(noticeT("summonsY",{claimant:DV(A),when:fDT(y.at)}));
  if(!y||!(c.dates||{}).servedOn) L.push(...(y?[""]:[]),noticeT("summons",{claimant:DV(A)}));
  L.push("",noticeT("summonsEnd"));
  return L.concat(signOff()).join("\n");
}
function redNoticeText(c,p){
  return [courtLine(),"",DV("ރަތް ނޯޓިސް"),DV("ގަޒިއްޔާ ނަންބަރު: ")+(c.no||""),"",partyLine(p),"",
    ...noticeT("red").split("\n")].concat(signOff()).join("\n");
}
function publicNoticeText(c,p,y){
  return [courtLine(),"",DV("އިއުލާން"),DV("ކޯޓަށް ހާޒިރުވުމަށް އެންގުން"),DV("ގަޒިއްޔާ ނަންބަރު: ")+(c.no||""),"",
    DV("މި ކޯޓަށް ހުށަހަޅާފައިވާ މަދަނީ ދައުވާއެއްގައި ދައުވާ ލިބޭ ފަރާތް ކަމުގައިވާ، ")+partyLine(p)+DV("، ")+(y?DV(fDT(y.at)+" ގައި"):DV("……… ގައި"))+DV(" މި ކޯޓަށް ހާޒިރުވުމަށް އަންގަމެވެ."),
    ...noticeT("publicEnd").split("\n")].concat(signOff()).join("\n");
}
function servicePanel(c){
  const B=partiesOf(c,"b");
  const rows=(c.service||[]).slice().sort((a,b)=>String(a.at).localeCompare(String(b.at)));
  const y=nextSched(c);
  const doc=(title,fn)=>async p=>{ await exportDocx(title+" · "+(p.name||""),fn(c,p,y),c); };
  return panel("doc",t("ރައްދުކުރުން","Service"),h("button",{class:"btn sm dk",type:"button",onclick:()=>recordService(c)},I("plus"),t("މަސައްކަތެއް ރެކޯޑުކުރުން","Record an attempt")),
    B.length?h("div",{class:"list"},B.map(p=>{ const a=serviceAdvice(c,p);
      return h("div",{class:"trow"},h("div",null,h("b",null,p.name||roleName(c,"b"))," ",a.done?h("span",{class:"pill done"},a.text):h("span",{class:"sm"},a.text),a.cite?h("span",{class:"cite"}," ("+a.cite+")"):null),
        a.done?null:h("div",{class:"bar",style:"flex-wrap:wrap;gap:4px"},
          h("button",{class:"btn sm",type:"button",onclick:()=>doc(DV("ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު"),summonsText)(p)},t("އަމުރު ޗާޕު","Print summons")),
          a.next==="affix"?h("button",{class:"btn sm",type:"button",onclick:()=>recordService(c,{to:p.id,method:"affix"})},t("ތަތްކުރި","Fixed at address")):null,
          h("button",{class:"btn sm",type:"button",onclick:()=>doc(DV("ރަތް ނޯޓިސް"),redNoticeText)(p)},t("ރަތް ނޯޓިސް","Red notice")),
          h("button",{class:"btn sm",type:"button",onclick:()=>doc(DV("އިއުލާން"),publicNoticeText)(p)},t("އިއުލާން","Public notice")),
          !(c.dates||{}).addrAskAt?h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ c.dates.addrAskAt=isoD(new Date()); logEv(c,DV("ދައުވާ ލިބޭ ފަރާތުގެ އެޑްރެސް 7 ދުވަހުގެ ތެރޭގައި ސާފުކުރަން ދައުވާކުރާ ފަރާތަށް އެންގީ (ގަވާއިދު 30)")); await saveCase(c); }},t("އެޑްރެސް ސާފުކުރަން އެންގުން","Ask the claimant for the address")):
          !(c.dates||{}).addrGivenAt?h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ c.dates.addrGivenAt=isoD(new Date()); logEv(c,DV("ދައުވާ ލިބޭ ފަރާތުގެ އެޑްރެސް ސާފުކޮށް ލިބުނީ")); await saveCase(c); }},t("އެޑްރެސް ލިބުނީ","Address received")):null)); })):h("div",{class:"mut sm"},t("ދައުވާ ލިބޭ ފަރާތެއް ލިޔެފައެއް ނުވޭ. ފަރާތްތައް ބައިން އިތުރުކުރައްވާ.","No respondent entered yet: add the parties first.")),
    rows.length?h("details",{class:"art",style:"margin-top:8px"},h("summary",null,t("ހުރިހާ މަސައްކަތެއް","Every attempt")+" · "+rows.length),
      h("table",{class:"grid"},h("thead",null,h("tr",null,[t("ތާރީހު","Date"),t("ފަރާތް","Party"),t("ލިޔުން","Document"),t("ގޮތް","Method"),t("ރައްދުކުރި","By"),t("ނަތީޖާ","Result"),""].map(x=>h("th",{scope:"col"},x)))),
        h("tbody",null,rows.map(s=>{ const p=(c.parties||[]).find(z=>z.id===s.to)||{}, m=SERVE_M.find(z=>z[0]===s.method)||[,"",""], w=SERVE_W.find(z=>z[0]===s.what)||[,"",""];
          return h("tr",null,h("td",{class:"n"},fD(s.at)),h("td",null,p.name||""),h("td",null,t(w[1],w[2])),h("td",null,t(m[1],m[2]),h("span",{class:"cite"}," "+(m[3]||""))),h("td",null,s.by||""),h("td",null,s.ok?h("span",{class:"pill done"},t("ލިބުނު","Served")):h("span",{class:"pill due"},t("ނުލިބުނު","Not served"))),
            h("td",null,h("button",{class:"btn sm ghost",type:"button","aria-label":t("ފުހެލުން","Delete"),onclick:async()=>{ c.service=c.service.filter(z=>z!==s); await saveCase(c); }},"✕"))); })))):null);
}

/* the clocks running now, with the days left */
const CLOCK_KEYS=/^(ack170|defence|juris|defreply|counter|addr7|setaside|tDefault|tAdmit|tPrelim|tTrack2?|judgDate|judg|tJudg|report|appeal|costs14|fast8|med_.+|app_.+)$/;
function civilClocks(c){
  const L=deadlines(c).filter(d=>!d.done&&CLOCK_KEYS.test(d.key)).sort((a,b)=>D(a.due)-D(b.due)).slice(0,6);
  if(!L.length) return null;
  return h("div",{class:"clocks",style:"display:flex;flex-wrap:wrap;gap:6px;margin-top:8px"},L.map(d=>{ const n=dayDiff(D(d.due),today0());
    return h("span",{class:"pill "+(n<0?"over":n<=3?"due":"ok"),title:d.cite||""},d.title+" · "+(n<0?t(-n+" ދުވަސް ފަހަނައަޅާ",-n+" d overdue"):n===0?t("މިއަދު","today"):t(n+" ދުވަސް ބާކީ",n+" d left"))); }));
}

/* ---------- the track ---------- */
const TRACKS_CIV=[["civ-small","ކުދި މައްސަލަތަކުގެ ޓްރެކް (178)","Small claims track (s.178)"],["civ-fast","އަވަސްނިޔާގެ ޓްރެކް (179)","Fast track (s.179)"],["civ-multi","ބޮޑެތި މައްސަލަތަކުގެ ޓްރެކް (180)","Multi-track (s.180)"]].map(x=>[x[0],DV(x[1]),x[2]]);
function suggestTrack(amt){ const a=+String(amt||"").replace(/[^\d.]/g,""); if(!a) return null; return a<300000?"civ-small":a<=1000000?"civ-fast":"civ-multi"; }
function chooseTrack(c){
  const amt=inp(c.claimAmt||"",v=>{ c.claimAmt=v; hint(); },{dir:"ltr",inputmode:"decimal",placeholder:"MVR"});
  const S={track:(c.proc&&/^civ-(small|fast|multi)$/.test(c.proc.track))?c.proc.track:(suggestTrack(c.claimAmt)||"civ-small"),form:false,at:isoD(new Date())};
  const box=h("div",{class:"sm"});
  const pick=sel(S.track,TRACKS_CIV.map(x=>[x[0],t(x[1],x[2])]),v=>S.track=v);
  const hint=()=>{ const s=suggestTrack(amt.value); R(box,s?[t("ދައުވާގެ އަދަދުން ހުށަހަޅާ ޓްރެކް: ","Suggested from the amount claimed: "),h("b",null,t(...TRACKS_CIV.find(x=>x[0]===s).slice(1))),t(" · 300,000 ރުފިޔާއަށް ދަށް: ކުދި؛ 1 މިލިއަނާ ހަމައަށް: އަވަސްނިޔާ؛ މީގެ މަތި: ބޮޑު. ބޮޑެތި ގާނޫނީ ނުކުތާ، ވަގުތީ ފަރުވާ ނުވަތަ ހެކީގެ ބާވަތަށް ބަލައި ބަދަލުކުރެވޭނެ (182)."," · Under MVR 300,000: small; up to 1 million: fast; above: multi. Weigh legal complexity, interim relief and the evidence (s.182).")]:t("ފައިސާގެ އަދަދެއް ނެތް މައްސަލައެއްނަމަ، ބާވަތަށް ބަލައި އެކަށީގެންވާ ޓްރެކް (181(ނ))","No amount: choose the track that fits the kind of case (s.181(ނ))")); if(s&&!pick.dataset.touched){ S.track=s; pick.value=s; } };
  pick.addEventListener("change",()=>pick.dataset.touched="1");
  const form=h("input",{type:"checkbox"}); form.onchange=()=>S.form=form.checked;
  openModal(mhead(t("ޓްރެކް ކަނޑައެޅުން","Set the track"),c.no),
    h("div",{class:"fgrid"},fld(t("ދައުވާގެ އަދަދު (ރުފިޔާ)","Amount claimed (MVR)"),amt),fld(t("ޓްރެކް","Track"),pick),fld(t("ނޯޓިސް ދިން ތާރީހު","Notice date"),inp(S.at,v=>S.at=v,{type:"date"}))),box,
    h("label",{class:"bar",style:"gap:6px;margin-top:8px"},form,t("އިތުރު މައުލޫމާތު ބޭނުންވާތީ 189 ވަނަ މާއްދާގެ ފޯމު ފޮނުވާ (ޓްރެކް ވަގުތީ ގޮތުން)","More information needed: send the s.189 form (track set provisionally)")),
    h("div",{class:"bar",style:"margin-top:10px"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
      c.proc=c.proc||{}; c.proc.track=S.track; c.dates.trackAt=S.at; if(S.form) c.dates.trackFormAt=S.at;
      const tn=t(...TRACKS_CIV.find(x=>x[0]===S.track).slice(1));
      logEv(c,DV("ޓްރެކް ކަނޑައެޅީ: ")+tn+(S.form?DV(" (ވަގުތީ ގޮތުން، 189 ވަނަ މާއްދާގެ ފޯމާއެކު)"):"")+DV(" · ނޯޓިސް 183"));
      closeModal(); await saveCase(c);
      await exportDocx(DV("ޓްރެކް ކަނޑައެޅުމުގެ ނޯޓިސް"),trackNoticeText(c,S),c);
      if(stageIdx(c,"evid")>stageIdx(c,c.stage)) await moveStage(c,"evid");
    }},t("ކަނޑައަޅައި ނޯޓިސް ޗާޕުކުރުން","Set it and print the notice")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
  hint();
}
function trackNoticeText(c,S){
  const tn=TRACKS_CIV.find(x=>x[0]===S.track)[1];
  const L=[courtLine(),"",DV("ޓްރެކް ކަނޑައެޅުމުގެ ނޯޓިސް"),DV("ގަޒިއްޔާ ނަންބަރު: ")+(c.no||""),"",
    noticeT("track",{track:tn})];
  if(S.form) L.push("",noticeT("trackForm"));
  L.push("",DV("ކުރިއަށް އޮތް އިރުޝާދުތައް:"),...directionsText(S.track).split("\n"));
  return L.concat(signOff()).join("\n");
}
/* standard directions for each track (ss.208, 215–218, 225–228); to be edited before issue */
function directionsText(track){
  return noticeT(NOTICE_T0["dir-"+track]?"dir-"+track:"dir-civ-small");
}

/* ---------- the Agu Committee: valuation and site visits on the magistrate's direction ---------- */
function aguPanel(c){
  const x=c.dates;
  if(!x.aguFrom) return null;
  return panel("search",t("އަގު ކަނޑައަޅާ ކޮމިޓީ","Agu Committee"),null,
    h("div",{class:"sm"},t("ފޮނުވީ: ","Referred: ")+fD(x.aguFrom)+(c.aguWhat?" · "+c.aguWhat:"")+(x.aguDue?" · "+t("ރިޕޯޓު ލިބެންވީ: ","Report due: ")+fD(x.aguDue):"")),
    x.aguAt?h("span",{class:"pill done"},t("ރިޕޯޓު ލިބުނީ ","Report received ")+fD(x.aguAt)):h("button",{class:"btn sm dk",type:"button",onclick:async()=>{ x.aguAt=isoD(new Date()); logEv(c,DV("އަގު ކަނޑައަޅާ ކޮމިޓީގެ ރިޕޯޓު ލިބުނީ")); await saveCase(c); }},t("ރިޕޯޓު ލިބުނީ","Report received")));
}
function referAgu(c){
  const q={what:c.aguWhat||"",due:isoD(addD(new Date(),14))};
  openModal(mhead(t("އަގު ކަނޑައަޅާ ކޮމިޓީއަށް ފޮނުވުން","Refer to the Agu Committee"),c.no),
    fld(t("ބަލަންޖެހޭ ކަންތައް (ބިމު / ތަން / މުދާ، ބެލުން، އަގު ކަނޑައެޅުން)","What to look at or value"),area(q.what,v=>q.what=v,3),true),
    fld(t("ރިޕޯޓު ލިބެންވީ ދުވަސް","Report due"),inp(q.due,v=>q.due=v,{type:"date"})),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ c.aguWhat=q.what; c.dates.aguFrom=isoD(new Date()); c.dates.aguDue=q.due; logEv(c,DV("އަގު ކަނޑައަޅާ ކޮމިޓީއަށް ފޮނުވީ: ")+q.what); closeModal(); await saveCase(c);
      await exportDocx(DV("އަގު ކަނޑައަޅާ ކޮމިޓީއަށް"),[courtLine(),"",DV("އަގު ކަނޑައަޅާ ކޮމިޓީއަށް"),DV("ގަޒިއްޔާ ނަންބަރު: ")+(c.no||""),"",DV("މި މައްސަލައާ ގުޅިގެން، ތިރީގައިވާ ކަންތައް ބަލައި ރިޕޯޓެއް "+fD(q.due)+" ގެ ކުރިން ކޯޓަށް ފޮނުއްވުން އެދެމެވެ:"),q.what].concat(signOff()).join("\n"),c); }},t("ފޮނުވައި ސިޓީ ޗާޕުކުރުން","Refer and print the letter")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}

/* ---------- costs (Ch.25) ---------- */
const COST_K=[["fee","ދައުވާ ފޯމު ހުށަހެޅުމުގެ ފީ","Claim form fee",1],["fee2","ކޯޓަށް ދެއްކި އެހެން ފީ","Other court fees",1],["lawyer","ވަކީލުގެ ފީ","Lawyer's fees",0],["wit","ހެކިންނާއި ހުނަރުވެރިންގެ ޚަރަދު","Witness and expert costs",0],["travel","ދަތުރުގެ ޚަރަދު","Travel",0],["other","އެހެން ޚަރަދު","Other",0]].map(x=>[x[0],DV(x[1]),x[2],x[3]]);
function costsEditor(c){
  const small=trackKey(c)==="civ-small";
  const L=clone(c.costs||[]); if(!L.length) L.push({k:"fee",amt:"",ok:true});
  const list=h("div",{class:"list"});
  const total=h("b",{class:"n"});
  const draw=()=>{ R(list,L.map((r,i)=>{ const K=COST_K.find(z=>z[0]===r.k)||COST_K[5]; const bar=small&&!K[3];
      return h("div",{class:"bar"},sel(r.k,COST_K.map(z=>[z[0],t(z[1],z[2])]),v=>{ r.k=v; draw(); }),inp(r.amt,v=>{ r.amt=v; sum(); },{dir:"ltr",inputmode:"decimal",style:"width:120px"}),
        bar?h("span",{class:"pill over"},t("ކުދި ޓްރެކްގައި ނުނަގައިދެވޭ (279)","Not recoverable on the small claims track (s.279)")):null,
        h("button",{class:"btn sm ghost",type:"button",title:t("ފުހެލުން","Remove"),"aria-label":t("ފުހެލުން","Remove"),onclick:()=>{ L.splice(i,1); draw(); }},"✕")); })); sum(); };
  const sum=()=>{ const s=L.reduce((n,r)=>{ const K=COST_K.find(z=>z[0]===r.k)||COST_K[5]; return n+(small&&!K[3]?0:(+String(r.amt).replace(/[^\d.]/g,"")||0)); },0); total.textContent=s.toLocaleString("en-US")+" MVR"; return s; };
  openModal(mhead(t("ޝަރީއަތުގެ ޚަރަދު ހިސާބުކުރުން","Assess the costs"),c.no+" · "+t("25 ވަނަ ބާބު","Ch.25")),
    small?h("div",{class:"note"},t("ކުދި މައްސަލަތަކުގެ ޓްރެކްގައި ނަގައިދެވޭނީ ފީތަކާއި 279 ވަނަ މާއްދާގައިވާ ޚަރަދުތައް އެކަނި.","Small claims track: only the fees and the items in s.279 can be awarded.")):null,
    list,h("div",{class:"bar"},h("button",{class:"btn sm",type:"button",onclick:()=>{ L.push({k:"other",amt:""}); draw(); }},I("plus"),t("އިތުރުކުރުން","Add a line")),h("span",null,t("ޖުމްލަ: ","Total: "),total)),
    h("p",{class:"sm mut"},t("ޚަރަދު ދައްކަންވާނީ އަމުރުގައިވާ ތާރީހުން 14 ދުވަހުގެ ތެރޭގައި (276(ހ)). ކޯޓަށް ރިއާޔަތްކުރާ ކަންކަން: 272؛ އެސެސްމަންޓް: 273.","Payable within 14 days of the order (s.276(ހ)). Matters to weigh: s.272; assessment: s.273.")),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ c.costs=L.filter(r=>r.amt!==""); c.costsTotal=sum(); c.dates.costsAt=c.dates.costsAt||isoD(new Date()); logEv(c,DV("ޝަރީއަތުގެ ޚަރަދު ކަނޑައެޅީ: ")+c.costsTotal.toLocaleString("en-US")+" MVR"); closeModal(); await saveCase(c);
      await exportDocx(DV("ޝަރީއަތުގެ ޚަރަދު"),[courtLine(),"",DV("ޝަރީއަތުގެ ޚަރަދު ނަގައިދިނުމުގެ އަމުރު"),DV("ގަޒިއްޔާ ނަންބަރު: ")+(c.no||""),""].concat(c.costs.map(r=>{ const K=COST_K.find(z=>z[0]===r.k)||COST_K[5]; return K[1]+": "+r.amt+" ރ"; }),["",DV("ޖުމްލަ: ")+c.costsTotal.toLocaleString("en-US")+DV(" ރުފިޔާ"),DV("މި ޚަރަދު، މި އަމުރުގެ ތާރީހުން ފެށިގެން 14 ދުވަހުގެ ތެރޭގައި ދައްކަންވާނެއެވެ (މަދަނީ އިޖުރާއަތުގެ ގާނޫނު 276(ހ)).")]).concat(signOff()).join("\n"),c); }},t("ރައްކާކޮށް އަމުރު ޗާޕުކުރުން","Save and print the order")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
  draw();
}

/* ---------- a new enforcement case from a judgment ---------- */
async function newCivEnforce(c){
  const n=newCase("civenf"); n.title=c.title; n.offence=c.offence; n.partyA=c.partyA; n.partyB=c.partyB;
  n.parties=clone(c.parties||[]).map(q=>Object.assign(q,{id:uid(),custody:false}));
  n.enfOf={no:c.no||"",judgedAt:(c.dates||{}).judgedAt||"",money:!!+(c.dates||{}).moneyJudg};
  n.dates.filedOn=isoD(new Date()); n.linked=[c.id]; c.linked=(c.linked||[]).concat(n.id);
  logEv(n,DV("ހުކުމް ތަންފީޒުކުރަން އެދުނީ. ހުކުމް: ")+(c.no||""));
  logEv(c,DV("ހުކުމް ތަންފީޒުކުރުމުގެ މައްސަލަ ހުޅުވީ: ")+n.no);
  await saveCase(c); await saveCase(n); await claimNo(n); UI.caseTab="over"; location.hash="#c-"+n.id;
}

/* ---------- the next step ---------- */
function civilStep(c,K){
  const {R0,nsBtn,nextOr}=K, x=c.dates, now=new Date();
  const dl=deadlines(c).filter(d=>!d.done), find=k=>dl.find(d=>d.key===k);
  const when=d=>d?d.title+": "+fD(d.due)+(d.cite?" ("+d.cite+")":""):"";
  const set=(k,text,to,extra)=>async()=>{ x[k]=isoD(new Date()); if(extra) extra(); logEv(c,DV(text)); await saveCase(c); if(to&&stageIdx(c,to)>stageIdx(c,c.stage)) await moveStage(c,to); };
  const appBtn=(kind,label)=>nsBtn(label,()=>editApp(c,{id:uid(),kind,by:kind==="withdraw"?"a":"b",filedAt:isoD(now),text:"",response:"",status:"pend",decidedAt:"",reasons:""}));
  if(c.type==="civenf") return enfStep(c,K);
  if(c.type==="inherit"){ const r=tharikaStep(c,K); if(r) return r; }
  if(isTransfer(c.type)){ const r=transferStep(c,K); if(r) return r; }
  /* after the judgment: report, costs, appeal period, enforcement */
  if(x.judgedAt){
    const ap=find("appeal");
    return R0(t("ހުކުމްކުރުމަށްފަހު: ރިޕޯޓު، ޚަރަދު، އިސްތިއުނާފުގެ މުއްދަތު","After judgment: report, costs, appeal period"),[when(find("report")),ap?t("އިސްތިއުނާފުގެ މުއްދަތު ހަމަވަނީ: ","Appeal period ends: ")+fD(ap.due)+" ("+ap.cite+")":""].filter(Boolean).join(" · "),
      [!x.reportAt?nsBtn(t("ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު","Disposal report"),()=>openDisposal(c),"dk"):null,
       !x.reportAt?nsBtn(t("ރިޕޯޓު ފޮނުވީ","Report sent"),set("reportAt","ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ޚަސްމުންނަށް ފޮނުވީ (269)")):null,
       nsBtn(t("ޝަރީއަތުގެ ޚަރަދު","Costs"),()=>costsEditor(c)),
       x.costsAt&&!x.costsPaidAt?nsBtn(t("ޚަރަދު ދެއްކީ","Costs paid"),set("costsPaidAt","ޝަރީއަތުގެ ޚަރަދު ދެއްކީ")):null,
       nsBtn(t("ތަންފީޒުކުރުމުގެ މައްސަލައެއް ހުޅުވުން","Open an enforcement case"),()=>newCivEnforce(c)),
       +x.absentJudg?appBtn("setaside",t("ބާތިލުކުރަން އެދުމެއް (124، 213)","Application to set aside")):null,
       ap&&dayDiff(now,D(ap.due))>0?nsBtn(t("މުއްދަތު ހަމަވެއްޖެ · ނިންމާލުން","Period over · close"),()=>closeCase(c,t("ހުކުމްކުރެވި، އިސްތިއުނާފުގެ މުއްދަތު ހަމަވެއްޖެ","Judged; appeal period over"))):null]);
  }
  /* hearings closed: judgment */
  if(x.closedAt||x.settledAt){
    return R0(x.settledAt?t("ސުލްހައިގެ އެއްބަސްވުމުގެ މައްޗަށް ހުކުމް (194)","Judgment on the settlement (s.194)"):t("ހުކުމް ލިޔެ އިއްވުން","Write and pronounce the judgment"),[when(find("tJudg")),when(find("judg")),when(find("judgDate"))].filter(Boolean).join(" · "),
      [nsBtn(t("ހުކުމް ލިޔުން","Write the judgment"),()=>{ UI.caseTab="dv"; viewCase(c.id); },"ai"),!x.judgDateSetAt?nsBtn(t("ހުކުމްކުރާ ތާރީހު އެންގީ","Judgment date notified"),set("judgDateSetAt","ހުކުމްކުރާނެ ތާރީހު ޚަސްމުންނަށް އެންގީ (259(ށ))")):null,
       nextOr("civjudg",t("ހުކުމް އިއްވުމުގެ މަޖިލިސް","Judgment hearing"),{kind:"civjudg"}),nsBtn(t("ހުކުމް އިއްވީ","Judgment pronounced"),set("judgedAt","ހުކުމް އިއްވީ","appeal"))]);
  }
  /* uncontested matters (Ch.15) */
  if(+x.uncontested&&!x.trackAt){
    if(!x.servedOn) return serveStep(c,K);
    return R0(t("އިހްތިލާފެއް ނެތް ބާވަތުގެ މައްސަލަ (15 ވަނަ ބާބު)","Uncontested matter (Ch.15)"),when(find("ack170")),
      [nextOr("civfirst",t("އަޑުއެހުމެއް ތާވަލުކުރުން","Schedule a hearing"),{kind:"civfirst"}),nsBtn(t("އިއުތިރާޒުކުރި · ޝަރީއަތަށް (172، 176)","Objection · to trial (ss.172, 176)"),set("defenceAt","ދައުވާ ލިބޭ ފަރާތުން އިއުތިރާޒުކުރި (172)","reply",()=>{ x.uncontested=""; })),
       nsBtn(t("ހިންގުން ނިމުނީ · ހުކުމަށް","Hearings closed · to judgment"),set("closedAt","ޝަރީއަތުގެ އަޑުއެހުން ނިމުނީ","judg"))]);
  }
  if(!x.servedOn) return serveStep(c,K);
  /* default judgment on request (Ch.10) */
  if(x.defaultReqAt) return R0(t("ގައިރު ހާޒިރުގައި ހުކުމް (113–118)","Judgment in default (ss.113–118)"),
    [when(find("tDefault")),t("115 ގެ ޝަރުތުތައް ފުރިހަމަވޭތޯ، 116 ގެ ހާލަތެއް ނެތްތޯ ބަލާ. ފައިސާގެ ދައުވާއެއްނަމަ ދައްކާނެ ތާރީހު ނުވަތަ އިންސްޓޯލްމަންޓް (118).","Check the s.115 conditions and that no s.116 bar applies. For money: date or instalments (s.118).")].filter(Boolean).join(" · "),
    [nsBtn(t("ހުކުމް ލިޔުން","Write the judgment"),()=>{ UI.caseTab="dv"; viewCase(c.id); },"ai"),nsBtn(t("ގައިރު ހާޒިރުގައި ހުކުމްކުރީ","Default judgment given"),set("judgedAt","ގައިރު ހާޒިރުގައި ހުކުމްކުރީ (113)","appeal",()=>{ x.absentJudg=1; c.proc=c.proc||{}; c.proc.track="civ-default"; }),"dk")]);
  /* admission (Ch.11) */
  if(x.admitAt) return R0(t("ދައުވާއަށް އެއްބަސްވުން (125–137)","Admission of the claim (ss.125–137)"),
    [when(find("tAdmit")),t("ފައިސާ ދެއްކުމަށް ވަގުތަށް އެދިފައިވާނަމަ: ދައުވާކުރާ ފަރާތް ގަބޫލުކުރޭތޯ (134)، ނުވަތަ ކޯޓުން ކަނޑައަޅާ (135: އަޑުއެހުމެއް ބާއްވާނަމަ 7 ދުވަސް ކުރިން ނޯޓިސް).","If time to pay was asked: does the claimant accept it (s.134), or the court sets it (s.135: 7 days' notice of any hearing).")].filter(Boolean).join(" · "),
    [nsBtn(t("ދެއްކާނެ ގޮތް ކަނޑައެޅީ","Payment terms set"),set("payPlanAt","ފައިސާ ދައްކާނެ ތާރީހާއި ރޭޓު ކަނޑައެޅީ (134، 135)")),nsBtn(t("ހުކުމް ލިޔުން","Write the judgment"),()=>{ UI.caseTab="dv"; viewCase(c.id); },"ai"),
     nsBtn(t("އެއްބަސްވުމުގެ މައްޗަށް ހުކުމްކުރީ","Judgment on admission given"),set("judgedAt","ދައުވާއަށް އެއްބަސްވުމުގެ މައްޗަށް ހުކުމްކުރީ (127، 128)","appeal",()=>{ x.moneyJudg=x.moneyJudg||1; c.proc=c.proc||{}; c.proc.track="civ-admit"; }),"dk")]);
  /* waiting for the response */
  if(!x.defenceAt){
    const due=find("defence")||find("ack170"), late=due&&D(due.due)<now;
    return R0(late?t("ދިފާއު ނުލިބި މުއްދަތު ހަމަވެއްޖެ","No defence and the time has passed"):t("ދައުވާއަށް ރައްދު: ހަވާލުވިކަމުގެ ލިޔުން، ދިފާއު ނުވަތަ އެއްބަސްވުން","The response: acknowledgment, defence or admission"),
      late?t("ދައުވާކުރާ ފަރާތް އެދިއްޖެނަމަ ގައިރު ހާޒިރުގައި ހުކުމްކުރެވޭނެ (113، 115). ދިފާއު ނުލިބި 6 މަސް ވެއްޖެނަމަ ދައުވާ ކުރިއަށް ނުގެންދެވޭނެ (150).","On the claimant's request, judgment may be given in default (ss.113, 115). After 6 months without a defence the claim cannot proceed (s.150)."):when(due),
      [!x.ackAt?nsBtn(t("ހަވާލުވިކަމުގެ ލިޔުން ލިބުނީ","Acknowledgment received"),set("ackAt","ދައުވާ ފޯމާ ހަވާލުވިކަން އަންގައިދޭ ލިޔުން ލިބުނީ (106)","reply")):null,
       nsBtn(t("ދިފާއު ލިބުނީ","Defence received"),set("defenceAt","ދައުވާއަށް ދިފާއު ހުށަހެޅީ (138)","reply",()=>{ x.defenceCopyAt=x.defenceCopyAt||isoD(new Date()); }),"dk"),
       nsBtn(t("ދައުވާއަށް އެއްބަސްވި","Admitted the claim"),set("admitAt","ދައުވާއަށް އެއްބަސްވި (125)","reply")),
       late?nsBtn(t("ގައިރު ހާޒިރުގައި ހުކުމްކުރަން އެދުނީ","Default judgment requested"),set("defaultReqAt","ގައިރު ހާޒިރުގައި ހުކުމްކުރަން ދައުވާކުރާ ފަރާތުން އެދުނީ (113، 117)"),"dk"):null,
       appBtn("juris",t("އިހްތިސާސާމެދު ސުވާލު (110)","Jurisdiction challenge (s.110)")),
       !x.counterAt?nsBtn(t("ރައްދު ދައުވާއެއް","Counterclaim filed"),set("counterAt","ރައްދު ދައުވާ / އިތުރު ދައުވާ ހުށަހެޅީ (145، 154)")):null]);
  }
  /* defence in: reply, then the preliminary hearing */
  if(!x.prelimAt&&!x.trackAt){
    const close=papersClosed(c), pt=find("tPrelim");
    return R0(close?t("އިބްތިދާއީ އަޑުއެހުން (185)","The preliminary hearing (s.185)"):t("ދިފާއުގެ ރައްދުގައި ޖަވާބު (146)","Reply to the defence (s.146)"),
      close?when(pt)+" · "+t("ސުލްހައަށް ބޭނުންތޯ، ކޯޓުން ބޭރުގައި (186) ނުވަތަ ކޯޓު މަރުހަލާގައި (187)، ނޫނީ ޓްރެކް","Settlement wanted? Out of court (s.186), court mediation (s.187), or the track"):when(find("defreply")),
      [!x.defenceCopyAt?nsBtn(t("ދިފާއުގެ ކޮޕީ ދައުވާކުރާ ފަރާތަށް ދިނީ","Defence copied to the claimant"),set("defenceCopyAt","ދިފާއުގެ ކޮޕީ ދައުވާކުރާ ފަރާތަށް ފޮނުވީ (144)")):null,
       !x.defReplyAt&&!close?nsBtn(t("ޖަވާބު ލިބުނީ","Reply received"),set("defReplyAt","ދިފާއުގެ ރައްދުގައި ޖަވާބު ހުށަހެޅީ (146)")):null,
       nextOr("civfirst",t("އިބްތިދާއީ އަޑުއެހުން ތާވަލުކުރުން","Schedule the preliminary hearing"),{kind:"civfirst",mustBy:pt?D(pt.due):null,why:pt?pt.title:""}),
       appBtn("summary",t("ޝަރީއަތަކާ ނުލައި ނިންމަން އެދުމެއް (164)","Application for judgment without trial (s.164)"))]);
  }
  /* settling, or the track */
  if(!x.trackAt){
    if(x.adrFrom&&!x.adrEnd) return R0(t("ކޯޓުން ބޭރުގައި ހައްލުކުރުން (186)","Settling out of court (s.186)"),when(find("adr")),[nsBtn(t("ސުލްހަވެއްޖެ","Settled"),set("settledAt","ސުލްހައިގެ އެއްބަސްވުމުގައި ސޮއިކުރި (194)","judg",()=>{ x.adrEnd=isoD(new Date()); }),"dk"),nsBtn(t("ހައްލުނުވި · ޓްރެކަށް","Not settled · set the track"),set("adrEnd","ކޯޓުން ބޭރުގައި ހައްލުނުވި (195)",null,()=>{}))]);
    if(x.mediateFrom) return R0(t("ކޯޓު މަރުހަލާގައި ހައްލުކުރުން (187، 190)","Court mediation (ss.187, 190)"),when(find("mediate")),[!x.mediateFirstAt?nsBtn(t("ފުރަތަމަ ބައްދަލުވުން ބޭއްވީ","First session held"),set("mediateFirstAt","ހައްލުކުރުމުގެ ފުރަތަމަ ބައްދަލުވުން ބޭއްވީ (190)")):null,nsBtn(t("ސުލްހަވެއްޖެ","Settled"),set("settledAt","ސުލްހައިގެ އެއްބަސްވުމުގައި ސޮއިކުރި (194)","judg"),"dk"),nsBtn(t("ހައްލުނުވި · ޓްރެކް","Not settled · track"),()=>chooseTrack(c))]);
    return R0(t("ޓްރެކް ކަނޑައަޅައި ނޯޓިސް (181–183)","Set the track and give notice (ss.181–183)"),when(find("tTrack")||find("tTrack2")),[nsBtn(t("ޓްރެކް ކަނޑައެޅުން","Set the track"),()=>chooseTrack(c),"dk")]);
  }
  /* trial: directions, hearings, closing */
  const tk=trackKey(c);
  return R0(t("ޝަރީއަތް: އިރުޝާދު، ހެކި، ފަހު ބަޔާން","Trial: directions, evidence, closing"),[when(find("fast8")),when(find("finalNotice")),when(find("tWhole"))].filter(Boolean).join(" · "),
    [nextOr(null,t("ޝަރީއަތުގެ އަޑުއެހުމެއް ތާވަލުކުރުން","Schedule a hearing"),{kind:"civev"}),
     nsBtn(t("އިރުޝާދުގެ ޑްރާފްޓު","Draft directions"),async()=>{ await newDocFromText(c,DV("އިރުޝާދު"),"order",directionsText(tk),false); toast(t("އިރުޝާދުގެ ޑްރާފްޓު ލިޔެކިޔުމަށް ލެވިއްޖެ.","Directions draft saved to the documents.")); }),
     !x.aguFrom?nsBtn(t("އަގު ކަނޑައަޅާ ކޮމިޓީއަށް","Refer to the Agu Committee"),()=>referAgu(c)):null,
     nsBtn(t("ޝަރީއަތުގެ އަޑުއެހުން ނިމުނީ","Hearings closed"),set("closedAt","ޝަރީއަތުގެ އަޑުއެހުން ނިމުނީ (203)","judg"))]);
}

/* a hearing held moves the civil steps on: the preliminary hearing (s.185) counts once held */
function onHearingHeld(c,x){
  if(c.group!=="civ"||!c.dates) return;
  if(x.kind==="civfirst"&&c.dates.defenceAt&&!c.dates.prelimAt&&!c.dates.trackAt&&!+c.dates.uncontested){ c.dates.prelimAt=isoD(D(x.at)); logEv(c,DV("އިބްތިދާއީ އަޑުއެހުން ބޭއްވީ (185)")); }
}
function serveStep(c,K){
  const {R0,nsBtn}=K, B=partiesOf(c,"b"), p=B.find(z=>!serviceAdvice(c,z).done)||B[0];
  const a=p?serviceAdvice(c,p):{text:t("ފަރާތްތައް ލިޔުން","Enter the parties")};
  return R0(t("ދައުވާ ފޯމު ދައުވާ ލިބޭ ފަރާތަށް ރައްދުކުރުން","Serve the claim form on the respondent"),a.text+(a.cite?" ("+a.cite+")":""),
    [nsBtn(t("މަސައްކަތެއް ރެކޯޑުކުރުން","Record a service attempt"),()=>recordService(c,p?{to:p.id}:{}),"dk"),
     p?nsBtn(t("އަމުރު ޗާޕުކުރުން","Print the summons"),()=>exportDocx(DV("ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު")+" · "+(p.name||""),summonsText(c,p,null),c)):null,
     !p?nsBtn(t("ފަރާތްތައް","Parties"),()=>{ UI.caseTab="parties"; viewCase(c.id); }):null]);
}

/* tharika: the death, the heirs, the estate and debts, the valuation, the division */
const THK=[["death","މަރުވިކަން ސާބިތުކުރުން","Prove the death"],["heirs","ވާރިސުން ކަނޑައެޅުން","Establish the heirs"],["estate","ތަރިކައާއި ދަރަނި ކަނޑައެޅުން","Establish the estate and debts"],["value","ތަރިކައިގެ އަގު ކަނޑައެޅުން","Value the estate"],["divide","ތަރިކަ ބެހުން (ހުކުމް ނުވަތަ ސެޓްފިކެޓް)","Divide (judgment or certificate)"]].map(x=>[x[0],DV(x[1]),x[2]]);
function tharikaStep(c,K){
  const {R0,nsBtn}=K; c.thk=c.thk||{};
  if(!(c.dates||{}).servedOn&&partiesOf(c,"b").length) return serveStep(c,K);
  const i=THK.findIndex(s=>!c.thk[s[0]]); if(i<0) return null;
  const s=THK[i], tw=deadlines(c).find(d=>d.key==="tWhole");
  return R0(t("ތަރިކަ: ","Tharika: ")+(i+1)+"/5 · "+t(s[1],s[2]),(tw?tw.title+": "+fD(tw.due)+" · ":"")+t("ބިމާއި ގޯތި ވާރިސުންނަށް (ބަހާ ގޮތަށް)","Land goes to the heirs"),
    [nsBtn(t("ފުރިހަމަވި","Done"),async()=>{ c.thk[s[0]]=isoD(new Date()); logEv(c,DV("ތަރިކަ: ")+s[1]); if(s[0]==="divide"){ c.dates.judgedAt=c.dates.judgedAt||isoD(new Date()); } await saveCase(c); if(s[0]==="divide"&&stageIdx(c,"appeal")>stageIdx(c,c.stage)) await moveStage(c,"appeal"); },"dk"),
     nsBtn(t("ވާރިސުންނާއި ތަރިކަ","Heirs and estate"),()=>{ UI.caseTab="heirs"; viewCase(c.id); }),
     s[0]==="value"&&!(c.dates||{}).aguFrom?nsBtn(t("އަގު ކަނޑައަޅާ ކޮމިޓީއަށް","Refer to the Agu Committee"),()=>referAgu(c)):null]);
}
/* the enforcement case: notice to the debtor, then the Act's chapter 32 and the Regulation's custody and passport steps */
function enfStep(c,K){
  const {R0,nsBtn,nextOr}=K, x=c.dates, E=c.enfOf||{};
  const set=(k,text)=>async()=>{ x[k]=isoD(new Date()); logEv(c,DV(text)); await saveCase(c); };
  if(!x.servedOn) return R0(t("ދަރަނިވެރިޔާއަށް ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު","Summon the judgment debtor"),t("ހުކުމް: ","Judgment: ")+(E.no||"")+" · "+CR+"29",
    [nsBtn(t("މަސައްކަތެއް ރެކޯޑުކުރުން","Record a service attempt"),()=>recordService(c,{what:"hearing"}),"dk"),nsBtn(t("ރައްދުކުރެވުނީ","Served"),set("servedOn","ދަރަނިވެރިޔާއަށް އަމުރު ރައްދުކުރެވުނީ"))]);
  if(x.enforcedAt) return R0(t("ތަންފީޒުކޮށް ނިމިއްޖެ","Enforced"),"",[nsBtn(t("މައްސަލަ ނިންމާލުން","Close the case"),()=>closeCase(c,t("ހުކުމް ތަންފީޒުކޮށް ނިމުނީ","Judgment enforced")),"dk")]);
  return R0(t("ތަންފީޒުކުރުން: ތާވަލު، ހިފެހެއްޓުމާއި ވިއްކުން، މުސާރައިން / ބޭންކުން، ހުސްކުރުން، ބަންދު، ޕާސްޕޯޓު","Enforcement: payment plan, seizure and sale, salary or bank deduction, eviction, custody, passport"),
    (deadlines(c).filter(d=>!d.done).sort((a,b)=>D(a.due)-D(b.due))[0]||{title:""}).title,
    [nextOr(null,t("ތަންފީޒުކުރުމުގެ އަޑުއެހުމެއް","Enforcement hearing"),{kind:"civev"}),
     !x.planAt?nsBtn(t("ދައްކާނެ ތާވަލު ކަނޑައެޅީ","Payment plan set"),set("planAt","ފައިސާ ދައްކާނެ ތާވަލު ކަނޑައެޅީ")):null,
     !x.seizeDecAt?nsBtn(t("މުދާ ހިފަހައްޓަން ނިންމީ","Seizure ordered"),set("seizeDecAt","މުދާ ހިފަހައްޓަން / ވިއްކަން ނިންމީ")):null,
     !x.garnNoticeAt?nsBtn(t("މުސާރަ / ބޭންކު: ގާނިޝީއަށް ނޯޓިސް","Garnishee notice"),set("garnNoticeAt","ގާނިޝީއަށް ނޯޓިސް ދިނީ (377)")):null,
     !x.custodyAt?nsBtn(t("ބަންދުގައި ހާޒިރުކުރުން (ގަވާއިދު 33)","Custody to appear (r.33)"),set("custodyAt","ބަންދުގައި ބަހައްޓައިގެން ހާޒިރުކުރަން އަމުރުކުރީ (ގަވާއިދު 33)")):null,
     !x.passportAt?nsBtn(t("ޕާސްޕޯޓު ހިފެހެއްޓުން (ގަވާއިދު 35)","Hold the passport (r.35)"),set("passportAt","ޕާސްޕޯޓު ހިފަހައްޓަން އަމުރުކުރީ (ގަވާއިދު 35)")):null,
     nsBtn(t("ތަންފީޒުކޮށް ނިމުނީ","Fully enforced"),set("enforcedAt","ހުކުމް ތަންފީޒުކޮށް ނިމުނީ"),"dk")]);
}

/* ---------- hearing mode: absences, settlement, track, closing, witnesses ---------- */
function civilHearingQuick(c,x,Q,after){
  const at=isoD(D(x.at));
  /* absences, under the Regulation */
  if(!isTransfer(c.type)) /* both sides, or someone sent for them, must be there: Law 9/68 s.1; no default judgment: s.173 */
  Q(t("ދައުވާ ލިބޭ ފަރާތް ހާޒިރުނުވި · ގައިރު ހާޒިރުގައި (ގަވާއިދު 40(ނ)، 47)","Respondent absent · proceed in absence (r.40(ނ), 47)"),()=>{ x.absent="b"; c.timeline.push({at:x.at,text:DV("ދައުވާ ލިބޭ ފަރާތް ހާޒިރުނުވުމުން ގައިރު ހާޒިރުގައި ކުރިއަށް ގެންދިޔައީ (ގަވާއިދު 40(ނ)، 47)")}); });
  Q(t("ބަލިވެގެން ހާޒިރުނުވި · މެޑިކަލް ފޯމު 48 ގަޑިއިރު (ގަވާއިދު 40(ހ))","Absent sick · medical form within 48 h (r.40(ހ))"),()=>{ x.medicalDue=isoDT(addH(D(x.at),48)); x.adjBy=x.adjBy||"def"; c.timeline.push({at:x.at,text:DV("ބަލިވެގެން ހާޒިރުނުވި؛ މެޑިކަލް ފޯމު 48 ގަޑިއިރުގެ ތެރޭގައި (ގަވާއިދު 40(ހ))")}); });
  if(x.medicalDue&&!x.medicalAt) Q(t("މެޑިކަލް ފޯމު ލިބުނީ","Medical form received"),()=>{ x.medicalAt=isoDT(new Date()); });
  Q(t("ދައުވާކުރާ ފަރާތް ހާޒިރުނުވި · ދައުވާ ފޯމު ބާތިލު (ގަވާއިދު 41)","Claimant absent · strike out the claim (r.41)"),()=>{ x.absent="a"; c.closedReason=DV("ދައުވާކުރާ ފަރާތް ހާޒިރުނުވުމުން ދައުވާ ފޯމު ބާތިލުކުރި (ގަވާއިދު 41)"); c.timeline.push({at:x.at,text:c.closedReason}); after(()=>closeCase(c,c.closedReason)); });
  Q(t("ހާޒިރުނުވުމުން ކެންސަލް (ގަވާއިދު 47)","Cancelled for absence (r.47)"),()=>{ x.cancelled=1; x.adjWhy=x.adjWhy||DV("15 މިނެޓު ވަންދެން ހާޒިރުނުވުމުން ކެންސަލްކުރި (ގަވާއިދު 47)"); });
  if(x.kind==="civfirst"){
    Q(t("ސުލްހަވި (194)","Settled (s.194)"),()=>{ c.dates.prelimAt=c.dates.prelimAt||at; c.dates.settledAt=at; c.timeline.push({at:x.at,text:DV("ސުލްހައިގެ އެއްބަސްވުމުގައި ސޮއިކުރި (194)")}); },"judg");
    Q(t("ކޯޓުން ބޭރުގައި ހައްލުކުރަން 30 ދުވަސް (186)","30 days to settle out of court (s.186)"),()=>{ c.dates.prelimAt=c.dates.prelimAt||at; c.dates.adrFrom=at; c.timeline.push({at:x.at,text:DV("ކޯޓުން ބޭރުގައި ހައްލުކުރުމަށް މުއްދަތު ދިނީ (186)")}); },"hear");
    Q(t("ކޯޓު މަރުހަލާގައި ހައްލުކުރުން (187)","Court mediation (s.187)"),()=>{ c.dates.prelimAt=c.dates.prelimAt||at; c.dates.mediateFrom=at; c.timeline.push({at:x.at,text:DV("ކޯޓު މަރުހަލާގައި ހައްލުކުރަން ފޮނުވީ (187)")}); },"hear");
    Q(t("ހައްލުކުރަން ބޭނުމެއް ނުވި · ޓްރެކް","No settlement wanted · set the track"),()=>{ c.dates.prelimAt=c.dates.prelimAt||at; c.timeline.push({at:x.at,text:DV("ހައްލުކުރަން ޚަސްމުން ބޭނުމެއް ނުވި (188)")}); after(()=>chooseTrack(c)); },"hear");
  }
  if(["civev","civfirst"].includes(x.kind)) Q(t("ޝަރީއަތުގެ އަޑުއެހުން ނިމުނީ (203)","Hearings closed (s.203)"),()=>{ c.dates.closedAt=at; c.timeline.push({at:x.at,text:DV("ފަހު ބަޔާން ހުށަހަޅައި ޝަރީއަތުގެ އަޑުއެހުން ނިމުނީ (203)")}); },"judg");
}
/* witnesses in the order s.202 sets: the claimant's (examination, cross, re-examination), then the respondent's */
function witnessBox(c,x){
  x.wit=x.wit||[];
  const box=h("div");
  const name=h("input",{class:"inp",placeholder:t("ހެކިވެރިޔާގެ ނަން","Witness's name")});
  const side=sel("a",[["a",t("ދައުވާކުރާ ފަރާތުގެ","Claimant's")],["b",t("ދައުވާ ލިބޭ ފަރާތުގެ","Respondent's")]],()=>{});
  const draw=()=>{ const L=x.wit.slice().sort((p,q)=>(p.side>q.side?1:p.side<q.side?-1:0));
    R(box,L.length?h("ol",{class:"list",style:"padding-inline-start:20px"},L.map(w=>{ const st=k=>{ const cb=h("input",{type:"checkbox",checked:!!w[k]}); cb.onchange=()=>w[k]=cb.checked; return cb; };
      return h("li",null,h("b",null,w.name)," · ",w.side==="a"?t("ދައުވާކުރާ ފަރާތުގެ","claimant's"):t("ދައުވާ ލިބޭ ފަރާތުގެ","respondent's"),
        h("label",{class:"bar",style:"gap:4px;display:inline-flex;margin-inline-start:8px"},st("sworn"),t("ހުވައި","oath")),
        h("label",{class:"bar",style:"gap:4px;display:inline-flex;margin-inline-start:8px"},st("ex"),t("ސުވާލު","exam")),
        h("label",{class:"bar",style:"gap:4px;display:inline-flex;margin-inline-start:8px"},st("cross"),t("ކްރޮސް","cross")),
        h("label",{class:"bar",style:"gap:4px;display:inline-flex;margin-inline-start:8px"},st("re"),t("ރީ-އެގްޒެމިން","re-exam")),
        h("button",{class:"btn sm ghost",type:"button",title:t("ފުހެލުން","Remove"),"aria-label":t("ފުހެލުން","Remove"),onclick:()=>{ x.wit=x.wit.filter(z=>z!==w); draw(); }},"✕")); })):h("div",{class:"sm mut"},t("ހެކިވެރިއެއް ނެތް","No witnesses yet"))); };
  draw();
  return h("details",{class:"art"},h("summary",null,t("ހެކިން (202 ގެ ތަރުތީބުން)","Witnesses (in the s.202 order)")),
    h("p",{class:"sm mut",style:"margin:4px 0"},t("ފުރަތަމަ ދައުވާކުރާ ފަރާތުގެ ހެކިން: ސުވާލު، ދެން ދައުވާ ލިބޭ ފަރާތުން ކްރޮސް (ދިން ހެކިބަހާ ގުޅޭ ކަންކަމަށް)، ދެން ރީ-އެގްޒެމިން. ދެން ދައުވާ ލިބޭ ފަރާތުގެ ހެކިން.","First the claimant's witnesses: examination, cross-examination by the respondent (limited to their evidence), re-examination. Then the respondent's witnesses.")),
    box,h("div",{class:"bar"},name,side,h("button",{class:"btn sm",type:"button",onclick:()=>{ if(!name.value.trim()){ toast(t("ހެކިވެރިޔާގެ ނަން ލިޔުއްވާ.","Enter the witness's name.")); name.focus(); return; } x.wit.push({id:uid(),name:name.value.trim(),side:side.value}); name.value=""; draw(); }},I("plus"),t("އިތުރުކުރުން","Add"))));
}

/* postponements per party (s.199): the reason kept, a warning from the third */
function civAdjWarn(c){
  const H=(c.hearings||[]).filter(y=>y.status==="adj"), W=[];
  [["state",t("ދައުވާކުރާ ފަރާތް","The claimant")],["def",t("ދައުވާ ލިބޭ ފަރާތް","The respondent")]].forEach(([k,who])=>{ const n=H.filter(y=>y.adjBy===k).length;
    if(n>=3) W.push(who+t(" "+n+" ފަހަރު ފަސްކުރުމަށް އެދިއްޖެ. ފަސްކުރެވޭނީ ބާރުނުފޯރާ ސަބަބަކަށް (199(ނ))، ސަބަބު ރެކޯޑުކޮށް، ޚަރަދުގައި ރިއާޔަތްކުރެވޭނެ (199(ރ)).",": "+n+" postponements. Only for causes beyond the party's control (s.199(ނ)); the reasons are recorded and weigh in costs (s.199(ރ)).")); });
  return W;
}

/* ---------- wiring into the next-step card, the overview and hearing mode ---------- */
const _nextStepC=nextStep;
nextStep=function(c){
  if(c.group==="civ"&&c.status!=="closed"){
    const n=nextSched(c);
    const nsBtnL=(label,fn,cls)=>h("button",{class:"btn "+(cls||""),type:"button",onclick:fn},label);
    const hearBtn=(kind,label,o)=>nsBtnL(label||t("އަޑުއެހުމެއް ތާވަލުކުރުން","Schedule the hearing"),()=>addHearing(c,Object.assign({kind},o||{})),"dk");
    const openH=y=>nsBtnL(t("އަޑުއެހުން ހުޅުވުން","Open the hearing")+" · "+fDT(y.at),()=>runHearing(c.id,y.id),"dk");
    const nextOr=(kind,label,o)=>n&&(!kind||n.kind===kind)?openH(n):hearBtn(kind,label,o);
    const R0=(title,why,acts,more)=>({title,why,acts:(acts||[]).filter(Boolean),more});
    try{ return civilStep(c,{R0,nsBtn:nsBtnL,hearBtn,openH,nextOr,n}); }catch(e){ console.error(e); }
  }
  return _nextStepC(c);
};
const _nextCardC=nextCard;
nextCard=function(c){
  const card=_nextCardC(c);
  if(c.group!=="civ") return card;
  civAdjWarn(c).forEach(w=>card.appendChild(h("div",{class:"note"},w)));
  const cl=civilClocks(c); if(cl) card.appendChild(cl);
  return card;
};
const _caseOverviewC=caseOverview;
caseOverview=function(c,body){
  _caseOverviewC(c,body);
  if(c.group!=="civ") return;
  const after=body.firstChild&&body.firstChild.nextSibling;
  const extra=[c.status!=="closed"?servicePanel(c):null,aguPanel(c)].filter(Boolean);
  extra.forEach(p=>body.insertBefore(p,after||null));
};

/* Settings: the court's civil targets */
function civTargetsPanel(){
  const S=Store.settings; S.civTargets=S.civTargets||{};
  const row=(k,dv,en)=>fld(t(dv,en),inp(String(civT(k)),async v=>{ S.civTargets[k]=v; await saveSettings(); },{dir:"ltr",inputmode:"numeric",style:"width:90px"}));
  return panel("clock",t("މަދަނީ މައްސަލަތަކުގެ މަގްސަދުތައް","Civil targets"),null,h("div",{class:"fgrid"},
    row("defjudg","ގައިރު ހާޒިރު / އެއްބަސްވުމުން ހުކުމް (މަސައްކަތު ދުވަސް)","Default or admission judgment (working days)"),
    row("prelim","ލިޔެކިޔުން ނިމުމުން އިބްތިދާއީ އަޑުއެހުން (މަސައްކަތު ދުވަސް)","Preliminary hearing after papers close (working days)"),
    row("track","ޓްރެކްގެ ނޯޓިސް (މަސައްކަތު ދުވަސް)","Track notice (working days)"),
    row("judg","ފަހު އަޑުއެހުމުން ހުކުމް (ދުވަސް)","Judgment after the last hearing (days)"),
    row("report","ރިޕޯޓު (ދުވަސް)","Disposal report (days)"),
    row("small","ކުދި ޓްރެކް: މުޅި މައްސަލަ (މަސް)","Small claims: whole case (months)"),
    row("fast","އަވަސްނިޔާ: މުޅި މައްސަލަ (މަސް)","Fast track: whole case (months)"),
    row("multi","ބޮޑު ޓްރެކް: މުޅި މައްސަލަ (މަސް)","Multi-track: whole case (months)"),
    row("tharika","ތަރިކަ (މަސް)","Tharika (months)"),
    row("enf","ތަންފީޒުކުރުމުގެ މައްސަލަ (މަސް)","Enforcement case (months)")));
}

/* Settings: the wording of the court's civil notices */
const NOTICE_LIST=[["summons","ހާޒިރުވުމުގެ އަމުރު: ދައުވާ ފޮނުވާއިރު","Summons: sending the claim"],["summonsY","ހާޒިރުވުމުގެ އަމުރު: އަޑުއެހުމަށް","Summons: to a hearing"],["summonsEnd","ހާޒިރުވުމުގެ އަމުރު: ފަހު ބައި","Summons: closing paragraph"],["red","ރަތް ނޯޓިސް","Red notice"],["publicEnd","އިއުލާން: ފަހު ބައި","Public notice: closing paragraph"],["track","ޓްރެކްގެ ނޯޓިސް","Track notice"],["trackForm","ޓްރެކްގެ ނޯޓިސް: 189 ވަނަ މާއްދާގެ ފޯމު","Track notice: s.189 form"],["dir-civ-small","އިރުޝާދު: ކުދި ޓްރެކް","Directions: small claims"],["dir-civ-fast","އިރުޝާދު: އަވަސްނިޔާ","Directions: fast track"],["dir-civ-multi","އިރުޝާދު: ބޮޑު ޓްރެކް","Directions: multi-track"]];
function noticePanel(){
  const S=Store.settings;
  const own=k=>(S.civNotices||{})[k]!=null&&String(S.civNotices[k]).trim()!=="";
  const TAGM={claimant:t("ދައުވާކުރާ ފަރާތުގެ ނަން","claimant's name"),when:t("އަޑުއެހުމުގެ ތާރީހާއި ގަޑި","hearing date and time"),track:t("ޓްރެކްގެ ނަން","the track")};
  const tags=k=>(DV(NOTICE_T0[k]).match(/\{\w+\}/g)||[]).map(x=>h("span",{style:"margin-inline-end:10px"},h("code",{dir:"ltr"},x)," = "+(TAGM[x.slice(1,-1)]||"")));
  const item=([k,dv,en])=>{
    const ta=area(own(k)?S.civNotices[k]:DV(NOTICE_T0[k]),()=>{},6,{dir:"rtl",class:"inp nt-area"});
    const st=h("span",{class:"pill "+(own(k)?"done":"")},own(k)?t("ބަދަލުކޮށްފައި","Your wording"):t("އަސްލު","Standard"));
    const mark=()=>{ R(st,own(k)?t("ބަދަލުކޮށްފައި","Your wording"):t("އަސްލު","Standard")); st.className="pill "+(own(k)?"done":""); };
    return h("details",{class:"art nt-item","data-k":k},h("summary",null,t(dv,en)," ",st),
      tags(k).length?h("div",{class:"sm mut"},t("މި ބަސްތައް އަމިއްލައަށް ފުރޭނެ: ","Filled in for you: "),...tags(k)):null,
      ta,
      h("div",{class:"bar",style:"margin-top:6px;gap:6px"},
        h("button",{class:"btn sm dk",type:"button",onclick:async()=>{ S.civNotices=S.civNotices||{}; const v=ta.value.trim(); if(v===DV(NOTICE_T0[k]).trim()) delete S.civNotices[k]; else S.civNotices[k]=v; await saveSettings(); mark(); toast(t("ރައްކާކުރެވިއްޖެ","Saved")); }},t("ރައްކާކުރުން","Save")),
        h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ if(S.civNotices) delete S.civNotices[k]; ta.value=DV(NOTICE_T0[k]); await saveSettings(); mark(); toast(t("އަސްލު ބަސް އަނބުރާ ގެނެވިއްޖެ","Standard wording restored")); }},t("އަސްލަށް","Restore standard"))));
  };
  return panel("doc",t("ނޯޓިސްތަކުގެ ބަސް","Notice wording"),null,
    h("div",{class:"sm mut",style:"margin-bottom:6px"},t("ކޯޓުގެ ނަމާއި، ގަޒިއްޔާ ނަންބަރާއި، ފަރާތުގެ މައުލޫމާތާއި، ސޮއި އަމިއްލައަށް ލިޔެވޭނެ. މިތަނުގައި ބަދަލުކުރެވޭނީ ނޯޓިސްގެ ބަސް. ……… އޮތް ތަންތަން ޗާޕުކުރުމަށްފަހު ފުރިހަމަކުރައްވާ.","The court's name, the case number, the party's details and the signature are added for you. Here you change only the wording. Fill in the ……… blanks in Word after printing.")),
    NOTICE_LIST.map(item));
}
const _viewSettingsC=viewSettings;
viewSettings=function(){ _viewSettingsC(); V.appendChild(civTargetsPanel()); V.appendChild(noticePanel()); };
/* the enforcement case shows its enforcement dates from the start */
const _datesForC=datesFor;
datesFor=function(c){ return c.type==="civenf"? DATES.civenf: _datesForC(c); };
