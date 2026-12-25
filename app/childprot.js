/* Qaziyya: child protection cases, under the Child Rights Protection Act 19/2019 (ss.76-101, 127, 133).
   A family case with no reconciliation, no claim and no costs. It ends in one of three orders: a temporary
   assessment order (5 days at most), a protection order, or a supervision order.
   Kept here: the steps of the hearing, the three order forms, the next step, and the windows that record them.
   The dates and time limits are in core.js; the checklist is in proc.json; the words to say are in scripts-data.js. */
"use strict";

/* ---------- the hearing: the titles match the script, which puts the words to say under each step ---------- */
CIV_SCRIPTS.childprot={t:"ކުޑަކުދިން ރައްކާތެރިކުރުމުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ހުޅުވުން","ހާޒިރުވެފައިވާ ފަރާތްތަކާއި، ކުއްޖާއާ އޮންނަ ގުޅުން ރެކޯޑުކުރުން. ކުއްޖާގެ ނަން އާންމުވިޔަ ނުދިނުން.","ކުޑަކުދިންގެ ހައްގު 8، 133"],
  ["އެދޭ އަމުރު","އެދެނީ ކޮން އަމުރަކަށްކަމާއި، އެކަމުގެ ސަބަބު ބަޔާންކުރުން.","ކުޑަކުދިންގެ ހައްގު 79، 80، 88، 89"],
  ["މައިންބަފައިންގެ ޖަވާބު","މައިންބަފައިންނަށް ނުވަތަ ބެލެނިވެރިންނަށް ޖަވާބުދާރީވުމުގެ ފުރުސަތު ދިނުން.","ކުޑަކުދިންގެ ހައްގު 78، 81، 94"],
  ["ކުއްޖާގެ ހިޔާލު","އުމުރާއި ގާބިލުކަމަށް ބަލައި، ކުއްޖާގެ ރައުޔު އެހުން.","ކުޑަކުދިންގެ ހައްގު 8، 9"],
  ["ރިޕޯޓާއި އެންމެ ކުޑަ ފިޔަވަޅު","ވެލްފެއަރ ރިޕޯޓު ބަލައި، ކުއްޖާ އާއިލާއާއެކު ބަހައްޓައިގެން ފުދޭތޯ ބެލުން.","ކުޑަކުދިންގެ ހައްގު 93، 97، 127"],
  ["ނިންމުން","ސަބަބާއެކު ނިންމުން އިއްވުން. އެސެސްމަންޓު އަމުރެއްގެ މުއްދަތު 5 ދުވަހަށްވުރެ ދިގެއް ނުވާނެއެވެ.","ކުޑަކުދިންގެ ހައްގު 81، 82، 83، 90، 93"],
  ["މައިންބަފައިންނާ ބައްދަލުކުރުން","ކުއްޖާ ވަކިކުރާނަމަ، ބައްދަލުކުރުމުގެ އިންތިޒާމު ބަލައި، ދެފަރާތުގެ ހިޔާލު ހޯދުން.","ކުޑަކުދިންގެ ހައްގު 91، 92"],
  ["އަމުރު އެންގުމާއި އިސްތިއުނާފު","އަމުރުގެ ކޮޕީ ދީ، އެއިގެ މާނައާއި އިސްތިއުނާފުގެ ހައްގު ކިޔައިދިނުން.","ކުޑަކުދިންގެ ހައްގު 86، 94"]]};

/* ---------- the three orders: draft wording until the magistrate approves it in Settings ---------- */
const CFPS="ޗައިލްޑް އެންޑް ފެމިލީ ޕްރޮޓެކްޝަން ސަރވިސް", BLANK="………";
{ const kid=["child","ކުއްޖާގެ ނަން","text",c=>childName(c)||BLANK,"The child's name"], why=["reason","ސަބަބު","area",BLANK,"Reasons"];
  ORDER_TPL.cpassess={only:"childprot",dv:"ވަގުތީ އެސެސްމަންޓު އަމުރު",en:"Temporary assessment order",to:true,toDef:CFPS,f:[kid,["may","އަމުރުގެ ދަށުން ކުރެވޭނެ ކަންކަން (82)","area","1. ކުއްޖާއާ ގުޅުން ބެހެއްޓުން.\n2. ކުއްޖާއަށް ކޮންމެހެން ބޭނުންވާ މެޑިކަލް އެގްޒެމިނޭޝަން ހެއްދުމާއި ފަރުވާ ދިނުން.","What may be done under the order (s.82)"],["days","މުއްދަތު (ދުވަސް، އެންމެ ގިނަވެގެން 5)","text","5","Length (days, 5 at most)"],["until","އަމުރު ހަމަވާ ތާރީހު","d",null,"The day the order ends"],why],
    body:"{{child}} އަކީ އަޅާލުމާއި ރައްކާތެރިކަން ބޭނުންވެފައިވާ ކުއްޖެއްތޯ ކަށަވަރުކުރުމުގެ ތަހުގީގެއް ކުރިއަށް ގެންދަންޖެހޭކަމާއި، އެކަން ވަގުތީ އެސެސްމަންޓު އަމުރަކާ ނުލައި އެދެވޭ ގޮތެއްގައި ކުރިއަށް ނުގެންދެވޭނެކަން މި ކޯޓަށް ގަބޫލުކުރެވޭތީ، ކުޑަކުދިންގެ ހައްގުތައް ހިމާޔަތްކުރުމުގެ ގާނޫނު (19/2019) ގެ 81 ވަނަ މާއްދާގެ ދަށުން، {{to}} އަށް ތިރީގައިވާ ކަންކަން ކުރުމުގެ ބާރު މި އަމުރުން ދެމެވެ.\n{{may}}\nމި އަމުރުގެ މުއްދަތަކީ، އަމުރު ނެރޭ ތާރީހުން ފެށިގެން {{days}} ދުވަހެވެ. މި އަމުރު ހަމަވާނީ {{until}} ގައެވެ.\n{{reason}}\nމި އަމުރު އިސްތިއުނާފުކުރުމުގެ ހައްގު ކުއްޖާގެ މައިންބަފައިންނަށް ނުވަތަ ބެލެނިވެރިޔާއަށް ލިބިގެންވެއެވެ."};
  ORDER_TPL.cpprotect={only:"childprot",dv:"ރައްކާތެރިކުރުމުގެ އަމުރު",en:"Protection order",to:true,toDef:CFPS,f:[kid,["place","ކުއްޖާ ބަލަހައްޓާނެ ފަރާތް","text",BLANK,"Who will care for the child"],["contact","މައިންބަފައިންނާ ބައްދަލުކުރުމުގެ އިންތިޒާމު (92)","area",BLANK,"Contact with the parents (s.92)"],why],
    body:"{{child}} އަކީ އަޅާލުމާއި ރައްކާތެރިކަން ބޭނުންވެފައިވާ ކުއްޖެއްކަމާއި، އުޅެމުންދިޔަ ތަނުގައި ބަހައްޓައިފިނަމަ އިތުރު ގެއްލުމެއް ލިބިދާނެކަން މި ކޯޓަށް ގަބޫލުކުރެވޭތީ، ކުޑަކުދިންގެ ހައްގުތައް ހިމާޔަތްކުރުމުގެ ގާނޫނު (19/2019) ގެ 90 ވަނަ މާއްދާގެ ދަށުން، މައިންބަފައިންނާ ނުވަތަ ބެލެނިވެރިޔާއާ އަނބުރާ ހަވާލުކުރެވެންދެން، ނުވަތަ ރައްކާތެރިކަން ފޯރުކޮށްދެވޭނެ ދާއިމީ އެހެން ގޮތެއް ހަމަޖެހެންދެން، އެ ކުއްޖާ {{place}} ގެ ބެލުމުގެ ދަށުގައި ބެހެއްޓުމަށް {{to}} އަށް އަމުރުކުރަމެވެ.\nމައިންބަފައިންނާ ބައްދަލުކުރުން: {{contact}}\n{{reason}}\nމި އަމުރު އިސްތިއުނާފުކުރުމުގެ ހައްގު ކުއްޖާގެ މައިންބަފައިންނަށް ނުވަތަ ބެލެނިވެރިންނަށް ލިބިގެންވެއެވެ."};
  ORDER_TPL.cpsuper={only:"childprot",dv:"ސުޕަވިޒަން އަމުރު",en:"Supervision order",to:true,toDef:CFPS,f:[kid,["how","ބަލަހައްޓާނެ ގޮތް","area",BLANK,"How the child will be supervised"],["report","ކޯޓަށް ރިޕޯޓުކުރަންވީ ގޮތް","text",BLANK,"How to report to the court"],["term","މުއްދަތު","text",BLANK,"How long it lasts"],why],
    body:"ކުޑަކުދިންގެ ހައްގުތައް ހިމާޔަތްކުރުމުގެ ގާނޫނު (19/2019) ގެ 93 ވަނަ މާއްދާގެ ދަށުން، {{child}} މައިންބަފައިންނާ ނުވަތަ ބެލެނިވެރިޔާއާ ވަކިނުކޮށް، އެ ކުއްޖާ އުޅޭނޫޅޭގޮތް ގާތުން ބަލައި މޮނިޓަރކުރުމަށް {{to}} އަށް އަމުރުކުރަމެވެ.\nބަލަހައްޓާނެ ގޮތް: {{how}}\nކޯޓަށް ރިޕޯޓުކުރުން: {{report}}\nމުއްދަތު: {{term}}\n{{reason}}\nމި އަމުރު އިސްތިއުނާފުކުރުމުގެ ހައްގު ކުއްޖާގެ މައިންބަފައިންނަށް ނުވަތަ ބެލެނިވެރިންނަށް ލިބިގެންވެއެވެ."};
}
const CP_FORM={assess:"cpassess",protect:"cpprotect",super:"cpsuper"};
const cpName=k=>{ const o=CP_RESULTS.find(r=>r[0]===k); return o?t(o[1],o[2]):""; };

/* ---------- windows ---------- */
/* what is asked for, and the dates the limits run from */
function childDetails(c){
  const x=c.dates, q={askedKind:x.askedKind||"",filedOn:x.filedOn||isoD(new Date()),takenAt:x.takenAt||"",kids:(c.fields||{})["ކުދިން"]||""};
  openModal(mhead(t("ހުށަހެޅުމުގެ ތަފްސީލު","About the application"),c.no),h("div",{class:"fgrid"},
      fld(t("އެދޭ އަމުރު","Order asked for"),sel(q.askedKind,[["",t("އަމުރު ހޮއްވާ","Choose the order")]].concat(CP_ORDERS.map(o=>[o[0],t(o[1],o[2])])),v=>q.askedKind=v)),
      fld(t("ކޯޓަށް ހުށަހެޅި ދުވަސް","Filed in court"),inp(q.filedOn,v=>q.filedOn=v,{type:"date"})),
      fld(t("ކުއްޖާ ދައުލަތުގެ ބެލުމުގެ ދަށަށް ގެނެސްފައިވާނަމަ، ގެނައި ދުވަސް","If the child was taken into State care, the date"),inp(q.takenAt,v=>q.takenAt=v,{type:"date"})),
      fld(t("ކުއްޖާގެ ނަމާއި އުފަން ތާރީހު","The child's name and date of birth"),area(q.kids,v=>q.kids=v,2),true)),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
        if(!q.askedKind){ toast(t("އެދޭ އަމުރު ހޮއްވާ.","Choose the order asked for.")); return; }
        Object.assign(x,{askedKind:q.askedKind,filedOn:q.filedOn,takenAt:q.takenAt}); c.fields=c.fields||{}; c.fields["ކުދިން"]=q.kids;
        logEv(c,"އެދޭ އަމުރު: "+(CP_ORDERS.find(o=>o[0]===q.askedKind)||[])[1]); closeModal(); await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); }},t("ރައްކާކުރުން","Save")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
const cpDaysOk=v=>Number.isInteger(+v)&&+v>=1&&+v<=5;
/* the decision: which order, and for an assessment order how many days; then its form opens, filled from this */
function recordChildOrder(c){
  const x=c.dates, q={kind:x.orderKind||x.askedKind||"",on:x.judgedAt||isoD(new Date()),days:x.assessDays||"5",next:x.nextReportAt||""}, box=h("div");
  const draw=()=>R(box,h("div",{class:"fgrid"},
      fld(t("ނިންމުން","Decision"),sel(q.kind,[["",t("ނިންމުން ހޮއްވާ","Choose a decision")]].concat(CP_RESULTS.map(o=>[o[0],t(o[1],o[2])])),v=>{ q.kind=v; draw(); })),
      fld(t("ނިންމި ދުވަސް","Decided on"),inp(q.on,v=>q.on=v,{type:"date"})),
      q.kind==="assess"?fld(t("މުއްދަތު (ދުވަސް، އެންމެ ގިނަވެގެން 5)","Length (days, 5 at most)"),inp(q.days,v=>q.days=v,{type:"number",min:1,max:5})):null,
      q.kind==="super"?fld(t("މޮނިޓަރކުރުމުގެ ފުރަތަމަ ރިޕޯޓު ލިބެންވީ ދުވަސް","First monitoring report due"),inp(q.next,v=>q.next=v,{type:"date"})):null),
    q.kind==="refused"&&x.takenAt?h("div",{class:"note",style:"margin-top:8px"},t("ކުއްޖާ ހުރީ ދައުލަތުގެ ބެލުމުގެ ދަށުގައެވެ. މައިންބަފައިންނާ އަނބުރާ ހަވާލުކުރާނެ ގޮތާއި ގަޑި އެންގުން.","The child is in State care. Say how and when the child goes back to the parents.")):null,
    !x.reportInAt&&q.kind&&q.kind!=="refused"?h("div",{class:"note",style:"margin-top:8px"},t("ވެލްފެއަރ ރިޕޯޓު ލިބުނުކަން ރެކޯޑުކޮށްފައެއް ނުވެއެވެ. ނިންމުމުގައި އެ ރިޕޯޓަށް ރިއާޔަތްކުރަންޖެހެއެވެ (127).","The welfare report is not recorded as received. The decision must take it into account (s.127).")):null);
  draw();
  openModal(mhead(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),c.no),box,h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
      if(!q.kind||!D(q.on)){ toast(t("ނިންމުމާއި ތާރީހު ހޮއްވާ.","Choose the decision and its date.")); return; }
      if(q.kind==="assess"&&!cpDaysOk(q.days)){ toast(t("އެސެސްމަންޓު އަމުރެއް ނެރެވޭނީ 1 އިން 5 ދުވަހަށެވެ (83).","An assessment order lasts 1 to 5 days (s.83).")); return; }
      Object.assign(x,{orderKind:q.kind,judgedAt:q.on,assessDays:q.kind==="assess"?String(+q.days):"",extDays:"",copyAt:"",nextReportAt:q.kind==="super"?q.next:""});
      const o=CP_RESULTS.find(r=>r[0]===q.kind), end=cpEnds(x);
      logEv(c,"ނިންމުން: "+o[1]+(end?" · "+x.assessDays+" ދުވަސް":""));
      closeModal(); await saveCase(c); await moveStage(c,"appeal");
      if(CP_FORM[q.kind]&&!$("modal").classList.contains("on")) childOrderForm(c); }},t("ރެކޯޑުކޮށް، އަމުރު ލިޔުން","Record, then write the order")),
    h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
function childOrderForm(c){ const x=c.dates, end=cpEnds(x); orderForm(c,null,{tpl:CP_FORM[x.orderKind],fields:end?{days:String(+x.assessDays),until:isoD(end)}:{}}); }
/* an assessment order can be extended by 5 days at most, and only after reasonable work under it (s.84) */
function extendChildOrder(c){
  const x=c.dates, q={days:""};
  openModal(mhead(t("އެސެސްމަންޓު އަމުރު އިތުރުކުރުން","Extend the assessment order"),c.no),
    h("p",{class:"mut",style:"margin:0"},t("އިތުރުކުރެވޭނީ، އެކަށީގެންވާ މަސައްކަތް ކޮށްގެންވެސް އަމުރުގެ މަގުސަދު ހާސިލުވެފައި ނުވާނަމައެވެ (84(ނ)). އެއީ ވެސް 5 ދުވަހަށްވުރެ ގިނަނޫން މުއްދަތަކަށެވެ (84(ރ)).","Only if reasonable work was done under the order and its purpose is still not met (s.84(ނ)), and by no more than 5 days (s.84(ރ)).")),
    h("div",{class:"fgrid"},fld(t("އިތުރުކުރާ ދުވަސް (އެންމެ ގިނަވެގެން 5)","Extend by (days, 5 at most)"),inp("",v=>q.days=v,{type:"number",min:1,max:5}))),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
        if(!cpDaysOk(q.days)){ toast(t("އިތުރުކުރެވޭނީ 1 އިން 5 ދުވަހަށެވެ (84).","It can be extended by 1 to 5 days (s.84).")); return; }
        x.extDays=String(+q.days); logEv(c,"އެސެސްމަންޓު އަމުރު އިތުރުކުރީ: "+x.extDays+" ދުވަސް"); closeModal(); await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); }},t("ރެކޯޑުކުރުން","Record")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}

/* a monitoring report under a supervision order (s.93): when the next one is due, or that the order is over */
function childReportIn(c){
  const x=c.dates; let next="";
  openModal(mhead(t("މޮނިޓަރކުރުމުގެ ރިޕޯޓު","Monitoring report"),c.no),h("div",{class:"fgrid"},fld(t("ދެން އޮތް ރިޕޯޓު ލިބެންވީ ދުވަސް (އިތުރު ރިޕޯޓެއް ނެތްނަމަ ހުސްކޮށް ބާއްވާ)","Next report due (leave empty if no more are needed)"),inp("",v=>next=v,{type:"date"}))),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ x.nextReportAt=next; logEv(c,"މޮނިޓަރކުރުމުގެ ރިޕޯޓު ލިބުނީ (93)"+(next?" · ދެން އޮތް ރިޕޯޓު: "+fD(next):"")); closeModal(); await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); }},t("ރެކޯޑުކުރުން","Record")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}

/* ---------- record buttons in the hearing ---------- */
function childHearingQuick(c,x,Q,then){
  const d=c.dates, on=()=>isoD(D(x.at));
  if(!d.reportAskedAt&&!d.reportInAt) Q(t("ވެލްފެއަރ ރިޕޯޓަކަށް އެންގީ","Welfare report asked for"),()=>{ d.reportAskedAt=on(); c.timeline.push({at:x.at,text:"ކުއްޖާގެ ވެލްފެއަރ ރިޕޯޓަކަށް އެންގީ (127)"}); });
  if(!d.reportInAt) Q(t("ވެލްފެއަރ ރިޕޯޓު ލިބުނީ","Welfare report received"),()=>{ d.reportInAt=on(); c.timeline.push({at:x.at,text:"ކުއްޖާގެ ވެލްފެއަރ ރިޕޯޓު ލިބުނީ (127)"}); });
  Q(t("ނިންމައިފި · ރައްކާކުރުމުން އަމުރު ލިޔަން","Decided · write the order after saving"),()=>{ then(()=>recordChildOrder(c)); });
}

/* ---------- the next step ---------- */
const _nextStepCP=nextStep;
nextStep=function(c){
  if(c.type!=="childprot"||c.status==="closed") return _nextStepCP(c);
  const x=c.dates||(c.dates={}), n=nextSched(c), now=isoD(new Date()), L=(title,why,...acts)=>({title,why,acts:acts.filter(Boolean)});
  const set=(k,ev)=>async()=>{ x[k]=k==="untold"?"1":now; logEv(c,ev); await saveCase(c); };
  const hear=n?nsBtn(t("އަޑުއެހުން ހުޅުވުން","Open the hearing")+" · "+fDT(n.at),()=>runHearing(c.id,n.id),"dk"):nsBtn(t("އަޑުއެހުން ތާވަލުކުރުން","Schedule the hearing"),()=>addHearing(c,{kind:"famprot"}),"dk");
  const dl=deadlines(c).find(d=>d.key==="cpDecide"), by=dl?t("ކޯޓުން ނިންމަންޖެހޭ ފަހު ދުވަހަކީ ","The court must decide by ")+fD(dl.due):"";
  if(!x.judgedAt){
    if(!x.askedKind) return L(t("އެދެނީ ކޮން އަމުރަކަށްކަން ރެކޯޑުކުރުން","Record which order is asked for"),t("އެއީ އެސެސްމަންޓު އަމުރެއްތޯ، ރައްކާތެރިކުރުމުގެ އަމުރެއްތޯ، ނުވަތަ ސުޕަވިޒަން އަމުރެއްތޯ · މުއްދަތުތައް ގުނެނީ މި ތާރީހުތަކުންނެވެ","An assessment, protection or supervision order · the time limits run from these dates"),nsBtn(t("ތަފްސީލު ލިޔުން","Enter the details"),()=>childDetails(c),"dk"));
    if(!x.servedOn&&!+x.untold) return L(t("މައިންބަފައިންނަށް ނުވަތަ ބެލެނިވެރިންނަށް އެންގުން","Tell the parents or guardians"),
      (x.askedKind==="assess"?t("ނާންގައި ބެލޭނީ، އެންގުމުން ކުށުގެ ތަހުގީގަށް ހުރަސްއެޅިދާނެނަމަ، ނުވަތަ ނުރައްކަލަކީ މައިންބަފައިންގެ ފަރާތުން އޮތް ކަމެއްނަމައެވެ (78(ނ)، 81(ނ))","It can be heard without telling them only if that could hinder a criminal investigation, or if the danger comes from the parents (ss.78(ނ), 81(ނ))"):t("އަމުރު ނެރުމުގެ ކުރިން އެ ފަރާތްތަކަށް ޖަވާބުދާރީވުމުގެ ފުރުސަތު ދޭންޖެހެއެވެ (94)","They must have a chance to answer before the order is made (s.94)"))+(by?" · "+by:""),
      nsBtn(t("މިއަދު އެންގީ","Told today"),set("servedOn","މައިންބަފައިންނަށް / ބެލެނިވެރިންނަށް އެންގީ"),"dk"),x.askedKind==="assess"?nsBtn(t("ނާންގައި ބެލުން","Hear it without telling them"),set("untold","މައިންބަފައިންނަށް ނާންގައި ބެލުމަށް ނިންމީ (81(ނ))")):null,n?hear:null);
    const rep=!x.reportInAt&&(x.reportAskedAt?nsBtn(t("ވެލްފެއަރ ރިޕޯޓު ލިބުނީ","Welfare report received"),set("reportInAt","ކުއްޖާގެ ވެލްފެއަރ ރިޕޯޓު ލިބުނީ (127)")):nsBtn(t("މިއަދު ވެލްފެއަރ ރިޕޯޓަކަށް އެންގީ","Welfare report asked for today"),set("reportAskedAt","ކުއްޖާގެ ވެލްފެއަރ ރިޕޯޓަކަށް އެންގީ (127)")));
    const held=(c.hearings||[]).some(y=>y.status==="held");
    return L(held&&!n?t("ނިންމުން","Decide"):t("ކުއްޖާގެ ރައްކާތެރިކަމާ ގުޅޭ އަޑުއެހުން","The child protection hearing"),[t("އެދެނީ: ","Asked for: ")+cpName(x.askedKind),by].filter(Boolean).join(" · "),
      held&&!n?null:hear,rep,nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>recordChildOrder(c),held&&!n?"dk":""),held&&!n?nsBtn(t("އިތުރު އަޑުއެހުމެއް","Another hearing"),()=>addHearing(c,{kind:"famprot"})):null);
  }
  const end=cpEnds(x), ap=deadlines(c).find(d=>/^appeal/.test(d.key)), made=x.orderKind&&x.orderKind!=="refused", written=(c.orders||[]).some(o=>o.tpl===CP_FORM[x.orderKind]);
  const watch=x.orderKind==="super"&&x.nextReportAt;
  const over=!watch&&(!end||D(now)>end)&&(!ap||dayDiff(D(now),ap.due)>0);
  return L(cpName(x.orderKind)||t("ނިންމިއްޖެ","Decided"),
    [end?t("އަމުރު ހަމަވަނީ ","The order ends ")+fD(end):"",ap?t("އިސްތިއުނާފު: 30 ދުވަސް، ","Appeal: 30 days, to ")+fD(ap.due)+t(" އަށް. 19/2019 ގައި މުއްދަތެއް ބަޔާންކޮށްފައެއް ނެތް؛ މި ކޯޓުގެ އަމަލު ކަށަވަރުކުރުން",". Act 19/2019 gives no period; confirm this court's practice"):""].filter(Boolean).join(" · "),
    made&&!written&&CP_FORM[x.orderKind]?nsBtn(t("އަމުރު ލިޔުން","Write the order"),()=>childOrderForm(c),"dk"):null,
    made&&!x.copyAt?nsBtn(t("މައިންބަފައިންނަށް ކޮޕީ ދީ، ކިޔައިދީފި","Parents given a copy, and told"),set("copyAt","އަމުރުގެ ކޮޕީ މައިންބަފައިންނަށް ދީ، އިސްތިއުނާފުގެ ހައްގު ކިޔައިދީފި"),written?"dk":""):null,
    end&&!x.extDays?nsBtn(t("މުއްދަތު އިތުރުކުރުން","Extend it"),()=>extendChildOrder(c)):null,
    watch?nsBtn(t("މޮނިޓަރކުރުމުގެ ރިޕޯޓު ލިބުނީ","Monitoring report received"),()=>childReportIn(c)):null,
    over?nsBtn(t("ނިންމާލުން","Close"),()=>moveStage(c,"closed")):null);
};

/* a time limit that only needs the day something was done */
function taskDay(c,d,key,label){ const x=c.dates; const i=h("input",{class:"inp",type:"date",value:isoD(new Date())});
    openModal(mhead(d.title,c.no),h("div",{class:"cite"},d.cite||""),fld(label,i),h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ if(!D(i.value)){ toast(t("ތާރީހު ލިޔުއްވާ.","Enter the date.")); return; } x[key]=i.value; logEv(c,label+": "+fD(i.value)); closeModal(); await saveCase(c); }},t("ރައްކާކުރުން","Save")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));  }
/* a time limit opened from a list goes straight to what answers it */
const _doTaskCP=doTask;
doTask=function(c,d){
  if(c.type!=="childprot") return _doTaskCP(c,d);
  const k=d.key||"";
  if(k==="cpFile") return childDetails(c);
  if(k==="cpDecide") return recordChildOrder(c);
  if(k==="cpReport") return taskDay(c,d,"reportAskedAt",t("ވެލްފެއަރ ރިޕޯޓަށް އެންގި ދުވަސް","Welfare report asked for on"));
  if(k==="cpCopy") return taskDay(c,d,"copyAt",t("އަމުރުގެ ކޮޕީ މައިންބަފައިންނަށް ދިން ދުވަސް","Copy given to the parents on"));
  if(k==="t_serve") return taskDay(c,d,"servedOn",t("މައިންބަފައިންނަށް އެންގި ދުވަސް","Parents told on"));
  if(k.startsWith("cpWatch_")) return childReportIn(c);
  return _doTaskCP(c,d);
};

/* ---------- on the "ready" page, in place of reconciliation ---------- */
function childPanel(c){
  const x=c.dates||{}, R0=c.ready; c.fields=c.fields||{};
  const row=(l,v)=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",{class:"mut"},l),h("span",null,v||"—"));
  return panel("users",t("ކުއްޖާއާއި އެދޭ އަމުރު","The child and the order asked for"),h("button",{class:"btn sm",type:"button",onclick:()=>childDetails(c)},I("pen"),t("ބަދަލުކުރުން","Change")),
    h("div",{class:"list sm"},row(t("އެދޭ އަމުރު","Order asked for"),cpName(x.askedKind)),row(t("ދައުލަތުގެ ބެލުމުގެ ދަށަށް ގެނެސްފައި","Taken into State care"),x.takenAt?fD(x.takenAt):""),
      row(t("މައިންބަފައިންނަށް އެންގި","Parents told"),x.servedOn?fD(x.servedOn):+x.untold?t("ނާންގައި ބެލުމަށް ނިންމައިފި (81(ނ))","Heard without telling them (s.81(ނ))"):""),row(t("ވެލްފެއަރ ރިޕޯޓު","Welfare report"),x.reportInAt?t("ލިބުނީ ","received ")+fD(x.reportInAt):x.reportAskedAt?t("އެންގީ ","asked for ")+fD(x.reportAskedAt):"")),
    h("div",{class:"fgrid",style:"margin-top:8px"},
      fld(t("އެދޭ ސަބަބާއި، ކުއްޖާއަށް އޮތް ނުރައްކާ","The grounds, and the danger to the child"),area(R0.grounds,async v=>{ R0.grounds=v; await saveCase(c); },3),true),
      fld(t("ކުއްޖާގެ ނަމާއި އުފަން ތާރީހު","The child's name and date of birth"),area(c.fields["ކުދިން"],async v=>{ c.fields["ކުދިން"]=v; await saveCase(c); },2),true)));
}
