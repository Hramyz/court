/* Qaziyya: domestic violence protection orders, under the Domestic Violence Prevention Act 3/2012. Two kinds of case, family cases with no reconciliation and no claim:
   - "domviol", the urgent order (ss.37-42): on the applicant's word alone, without telling the other side; 3 months at most, then permanent unless the court is asked (s.38(ށ));
   - "dvperm", the protection order (ss.18-34): after both sides are heard; the first is for 1 year at most.
   They share these windows, which read dates.askedKind (set by the type, KIND_OF_TYPE in core.js).
   High Court: calling the other side before an urgent order is wrong (2022/HC-A/169, 2024/HC-A/205); no custody or
   visiting terms in an urgent order (2024/HC-A/35); at a review the applicant still carries the burden (2023/HC-A/48).
   Kept here: the steps of the hearing, the order forms, the next step, and the windows that record them.
   The dates and time limits are in core.js; the checklists in proc.json (fam-domviol, fam-dvperm); the words to say in scripts-data.js and scripts-matters.js. */
"use strict";

/* ---------- the hearing: the titles match the script, which puts the words to say under each step ---------- */
CIV_SCRIPTS.domviol={t:"ގެވެށި އަނިޔާ: އަވަސް އަމުރުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ހުޅުވުން","އާންމުކޮށް ހުޅުވާނުލެވޭ މަޖިލީހެއްތޯ ނިންމުން. އަނެއް ފަރާތަކަށް ނާންގާނެ.","ގެވެށި އަނިޔާ 24(ނ)، 37، 56"],
  ["އެދޭ އަމުރާއި ގުޅުން","އަމުރު މިއަދު ނެރެންޖެހޭ ސަބަބާއި، ދެމެދުގައި އޮންނަ ގުޅުމަކީ ކޮބައިތޯ، އަދި ތިންވަނަ ފަރާތެއްނަމަ 23(ރ) ގެ 5 ކަންތައް ބެލުން.","ގެވެށި އަނިޔާ 3، 18، 19، 23"],
  ["ހިނގާފައިވާ ކަންތައްތައް","އެދޭ ފަރާތުގެ ވާހަކަ އަޑުއެހުން. ނުރައްކަލުގެ ބޮޑުމިނަށް ބެލުން.","ގެވެށި އަނިޔާ 4، 24، 39، 40"],
  ["އަނެއް ފަރާތުގެ ޖަވާބު","އަވަސް އަމުރެއް އަލުން ބަލާއިރު އެކަނި. އަމުރު ނެރުމުގެ ކުރިން މި ބައެއް ނުކުރެވޭނެ.","ގެވެށި އަނިޔާ 37، 41، 42"],
  ["ކުއްޖާގެ ބަސް","ކުއްޖަކު ހިމެނޭނަމަ: އިޖުތިމާއީ ހިދުމަތްދޭ މުވައްޒަފެއްގެ ހާޒިރުގައި އެކަނި.","ގެވެށި އަނިޔާ 20، 26"],
  ["އަމުރުގައި ހިމަނާ ޝަރުތުތައް","އެދޭ ޝަރުތުތައް އެކައެއްކޮން ބެލުން. މި އަމުރުގައި ހަޒާނަތާއި ބައްދަލުކުރުން ކަނޑައެޅުމެއް ނެތް.","ގެވެށި އަނިޔާ 28، 29، 30، 31"],
  ["ނިންމުން","ސަބަބާއެކު ނިންމުން އިއްވުން. އެންމެ ގިނަވެގެން 3 މަސް.","ގެވެށި އަނިޔާ 37، 38، 39، 40، 41(ށ)"],
  ["އަމުރު ކިޔައިދިނުމާއި އިސްތިއުނާފު","އަމުރާ ޚިލާފުވުމުގެ ނަތީޖާއާއި، އަމުރަށް ބަދަލުގެންނާނެ ގޮތް ކިޔައިދިނުން. ކޮޕީ ފުލުހުންނަށާއި އޮތޯރިޓީއަށް.","ގެވެށި އަނިޔާ 35، 41، 43، 44، 45"]]};

/* ---------- the orders: draft wording until the magistrate approves it in Settings ---------- */
const DV_CONDS="1. ރައްކާތެރިކުރެވޭ ފަރާތަށް އެއްވެސް އަނިޔާއެއް ނުކުރުމާއި، އަނިޔާކުރާނެކަމުގެ ބިރު ނުދެއްކުން.\n2. އެ ފަރާތުގެ މުދަލަކަށް ގެއްލުމެއް ނުދިނުން.\n3. އެ ފަރާތް ދިރިއުޅޭ ގެއަށާއި، މަސައްކަތްކުރާ ތަނަށް ނުދިޔުން.\n4. ފޯނު، މެސެޖު ނުވަތަ އެހެން ގޮތަކުން އެ ފަރާތާ ނުގުޅުން.\n5. މި ކަންކަން އެހެން މީހަކު މެދުވެރިކޮށްވެސް ނުކުރުން.";
{ const who=["who","ރައްކާތެރިކުރެވޭ ފަރާތް","text",c=>partiesOf(c,"a").map(p=>p.name).filter(Boolean).join("، ")||BLANK,"The protected person"], kids=["kids","އަމުރުގެ ރައްކާތެރިކަން ލިބޭ ކުދިން (26)","text",c=>childName(c)||"ނެތް","Children also protected (s.26)"],
    conds=["conds","ޝަރުތުތައް (28، 29)","area",DV_CONDS,"Conditions (ss.28, 29)"], until=["until","އަމުރު ހަމަވާ ތާރީހު","d",null,"The day the order ends"], why=["reason","ސަބަބު","area",BLANK,"Reasons"],
    breach="މި އަމުރާ ޚިލާފުވުމަކީ ކުށެކެވެ. ފުރަތަމަ ފަހަރުގެ އަދަބަކީ، ގިނަވެގެން 6 މަސްދުވަހުގެ ޖަލު ހުކުމެއް، ނުވަތަ ގިނަވެގެން 15,000 ރުފިޔާގެ ޖޫރިމަނާއެކެވެ (35).";
  ORDER_TPL.dvurgent={only:"domviol",dv:"ރައްކާތެރިކުރުމުގެ އަވަސް އަމުރު",en:"Urgent protection order",to:true,toDef:"ދިވެހި ފުލުހުންގެ ހިދުމަތް",f:[who,kids,conds,until,why],
    body:"{{who}} ގެ ވާހަކަ އަޑުއެހުމަށްފަހު، ގެވެށި އަނިޔާގެ އަމަލެއް ހިނގާފައިވާކަމަށް، ހިނގަމުންދާކަމަށް ނުވަތަ ހިނގާފާނެކަމަށް މި ކޯޓަށް ގަބޫލުކުރެވޭތީއާއި، އަނެއް ފަރާތުގެ ވާހަކަ އެހުމާ ހަމަޔަށް މަޑުކުރުމަކީ ނުރައްކަލެއް ކުރިމަތިވެދާނެ ކަމެއްކަމަށް ފެންނާތީ، ގެވެށި އަނިޔާ ހުއްޓުވުމުގެ ގާނޫނު (3/2012) ގެ 37 ވަނަ މާއްދާގެ ދަށުން، މަތީގައި ބަޔާންކޮށްފައިވާ ފަރާތުގެ މައްޗަށް މި އަވަސް އަމުރު ނެރެ، ތިރީގައިވާ ޝަރުތުތަކަށް ތަބާވުމަށް އަމުރުކުރަމެވެ.\n{{conds}}\nމި އަމުރުގެ ރައްކާތެރިކަން ލިބޭ ކުދިން: {{kids}}\nމި އަމުރު ތަންފީޒުކުރުމަށް {{to}} އަށް އަންގަމެވެ.\nމިއީ ވަގުތީ އަމުރެކެވެ. މި އަމުރު އޮންނާނީ {{until}} އާ ހަމަޔަށެވެ. 3 މަސްދުވަހުގެ ތެރޭގައި މި އަމުރު ނިމުމަކަށް ނުގެނެސް، އަމުރު ނިސްބަތްވާ ފަރާތުން ކޯޓަށް މައްސަލައެއް ހުށަނާޅައިފިނަމަ، މިއީ ދާއިމީ އަމުރަކަށް ބަދަލުވާނެއެވެ (38).\nއަމުރު ނިސްބަތްވާ ފަރާތަށް، މި އަމުރަށް އިއުތިރާޒްކުރުމާއި، އަމިއްލަ ވާހަކަ އަޑުއެހުމަށް އެދުމާއި، އަމުރަށް ބަދަލުގެނައުމަށް ނުވަތަ ބާތިލުކުރުމަށް ކޯޓުގައި އެދުމުގެ ހައްގު ލިބިގެންވެއެވެ (41).\n"+breach+"\n{{reason}}"};
  ORDER_TPL.dvorder={only:"dvperm",dv:"ގެވެށި އަނިޔާއިން ރައްކާތެރިކުރުމުގެ އަމުރު",en:"Protection order (after hearing both sides)",to:true,toDef:"ދިވެހި ފުލުހުންގެ ހިދުމަތް",f:[who,kids,conds,["special","ޚާއްސަ ޝަރުތުތައް (31): ގެދޮރު، ވަގުތީ ހަޒާނަތާއި ބައްދަލުކުރުން، ބަދަލު","area","ނެތް","Special conditions (s.31): the home, interim custody and visits, compensation"],until,why],
    body:"ދެފަރާތުގެ ވާހަކަ އަޑުއަހައި، ހުށަހެޅިފައިވާ ހެކި ވަޒަންކުރިއިރު، ގެވެށި އަނިޔާގެ އަމަލެއް ހިނގާފައިވާކަމަށް، ހިނގަމުންދާކަމަށް ނުވަތަ ހިނގާފާނެކަމަށް މި ކޯޓަށް ގަބޫލުކުރެވޭތީއާއި، {{who}} ރައްކާތެރިކުރުމަށް މި އަމުރު ކޮންމެހެން ބޭނުންވާތީ، ގެވެށި އަނިޔާ ހުއްޓުވުމުގެ ގާނޫނު (3/2012) ގެ 24 ވަނަ މާއްދާގެ ދަށުން، މަތީގައި ބަޔާންކޮށްފައިވާ ފަރާތަށް، ތިރީގައިވާ ޝަރުތުތަކަށް ތަބާވުމަށް އަމުރުކުރަމެވެ.\n{{conds}}\nޚާއްސަ ޝަރުތުތައް: {{special}}\nމި އަމުރުގެ ރައްކާތެރިކަން ލިބޭ ކުދިން: {{kids}}\nމި އަމުރު ތަންފީޒުކުރުމަށް {{to}} އަށް އަންގަމެވެ.\nމި އަމުރު އޮންނާނީ {{until}} އާ ހަމަޔަށެވެ. މުއްދަތު އިތުރުކުރުމަށް އެދޭނަމަ، އެ މުއްދަތު ހަމަވުމުގެ 7 ދުވަސްކުރިން ކޯޓަށް ހުށަހަޅަންވާނެއެވެ (32).\nމި އަމުރަށް ބަދަލުގެނައުމަށް ނުވަތަ ބާތިލުކުރުމަށް، ދެފަރާތުން ކޮންމެ ފަރާތަކަށްވެސް ކޯޓުގައި އެދެވިދާނެއެވެ (33، 34).\n"+breach+"\n{{reason}}"};
  ORDER_TPL.dvchange={only:"domviol dvperm",dv:"ރައްކާތެރިކުރުމުގެ އަމުރަކަށް ބަދަލުގެނައުމުގެ އަމުރު",en:"Changing or extending a protection order",to:true,toDef:"ދިވެހި ފުލުހުންގެ ހިދުމަތް",f:[["refOrder","ބަދަލުގެންނަ އަމުރުގެ ނަންބަރު","text",BLANK,"No. of the order being changed"],["refDate","އެ އަމުރު ނެރުނު ތާރީހު","d",null,"Date of that order"],["change","ގެންނަ ބަދަލު","area",BLANK,"The change"],until,why],
    body:"މި ކޯޓުން {{refDate}} ގައި ނެރުނު {{refOrder}} ނަންބަރުގެ ރައްކާތެރިކުރުމުގެ އަމުރަށް، ގެވެށި އަނިޔާ ހުއްޓުވުމުގެ ގާނޫނު (3/2012) ގެ ދަށުން، ތިރީގައިވާ ބަދަލު ގެންނަމެވެ.\n{{change}}\nއެ އަމުރު އޮންނާނީ {{until}} އާ ހަމަޔަށެވެ. އެ އަމުރުގެ އެހެން ޝަރުތުތައް ކުރީގައިވާ ގޮތުގައި ދެމިއޮންނާނެއެވެ. މި ބަދަލު ތަންފީޒުކުރުމަށް {{to}} އަށް އަންގަމެވެ.\n{{reason}}"};
}
CIV_SCRIPTS.dvperm={t:"ގެވެށި އަނިޔާ: ދާއިމީ އަމުރުގެ އަޑުއެހުން",steps:CIV_SCRIPTS.domviol.steps.map(z=>z.slice())};
{ const S=CIV_SCRIPTS.dvperm.steps, set=(i,d,r)=>{ S[i][1]=d; if(r) S[i][2]=r; };
  set(0,"އަނެއް ފަރާތަށް އަންގާފައިވޭތޯ ބެލުން. އާންމުކޮށް ހުޅުވާނުލެވޭ މަޖިލީހެއްތޯ ނިންމުން.");
  set(1,"ދެމެދުގައި އޮންނަ ގުޅުމަކީ ކޮބައިތޯ، އަދި ތިންވަނަ ފަރާތެއްނަމަ 23(ރ) ގެ 5 ކަންތައް ބެލުން.");
  set(2,"އެދޭ ފަރާތުގެ ވާހަކައާއި ހެކި. އަނިޔާގެ އަމަލެއް ހިނގިތޯ، އަދި އަމުރު ކޮންމެހެން ބޭނުންތޯ.","ގެވެށި އަނިޔާ 4، 24(ހ)");
  set(3,"އަނެއް ފަރާތުގެ ވާހަކައާއި ހެކި އެހުން. މި ބައެއް ދޫކޮށްލެވޭނެ ގޮތެއް ނެތް.","ގެވެށި އަނިޔާ 24، 37(ހ)");
  set(5,"އެދޭ ޝަރުތުތައް އެކައެއްކޮން ބެލުން. ގެދޮރާއި، ވަގުތީ ހަޒާނަތާއި، ބަދަލުގެ ޚާއްސަ ޝަރުތުތައްވެސް ކަނޑައެޅިދާނެ (31).");
  set(6,"ސަބަބާއެކު ނިންމުން އިއްވުން. ފުރަތަމަ ފަހަރު އެންމެ ގިނަވެގެން 1 އަހަރު.","ގެވެށި އަނިޔާ 24، 32"); }
const DV_FORM={urgent:"dvurgent",ordinary:"dvorder"};
const dvName=(L,k)=>{ const o=L.find(r=>r[0]===k); return o?t(o[1],o[2]):""; }, dvDv=(L,k)=>(L.find(r=>r[0]===k)||[])[1]||"";

/* ---------- windows ---------- */
const DV_FIVE=[["އަނިޔާލިބޭ މީހާ ހަގީގަތުގައިވެސް މި އަމުރަށް އެދެން ބޭނުންވޭ","The victim truly wants the order"],["ހުށަހަޅާފައިވަނީ އެ މީހަކު ކަނޑައެޅި ފަރާތް","The one applying is the person the victim chose"],["ކަނޑައަޅާފައިވަނީ އެ މީހެއްގެ ފުރިހަމަ އިޚްތިޔާރުގައި","The choice was fully free"],["ތިންވަނަ ފަރާތް އެކަމަށް އެއްބަސްވޭ","The third party agrees"],["ދެމެދުގައި މަސްލަހަތުގެ ފުށުއެރުމެއް ނެތް","There is no conflict of interest between them"]];
const dvBar=(label,save)=>h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:save},label),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel")));
/* what is asked for, who asks, and the five points the court must be sure of when a third party asks (s.23(ރ)) */
function dvDetails(c){
  const x=c.dates, q={via:x.via||"self",filedOn:x.filedOn||isoD(new Date()),kids:(c.fields||{})["ކުދިން"]||"",five:new Set(+x.thirdOk?[0,1,2,3,4]:[])}, box=h("div",{style:"display:flex;flex-direction:column;gap:12px"});
  const draw=()=>R(box,h("div",{class:"fgrid"},
      fld(t("ހުށަހެޅި ފަރާތް","Who is applying"),sel(q.via,DV_VIA.map(o=>[o[0],t(o[1],o[2])]),v=>{ q.via=v; draw(); })),
      fld(t("ކޯޓަށް ހުށަހެޅި ދުވަސް","Filed in court"),inp(q.filedOn,v=>q.filedOn=v,{type:"date"})),
      fld(t("ހިމެނޭ ކުދިން (ނަމާއި އުފަން ތާރީހު)","Children involved (name and date of birth)"),area(q.kids,v=>q.kids=v,2),true)),
    q.via==="third"?h("div",{class:"note"},h("b",null,t("ކޯޓުން ކަށަވަރުކުރަންޖެހޭ 5 ކަންތައް (23(ރ))","Five things the court must make sure of (s.23(ރ))")),
      DV_FIVE.map(([dv,en],i)=>{ const cb=h("input",{type:"checkbox",onchange:e=>e.target.checked?q.five.add(i):q.five.delete(i)}); cb.checked=q.five.has(i); return h("label",{class:"bar",style:"gap:8px;margin-top:6px"},cb,h("span",{style:"flex:1"},t(dv,en))); })):null);
  draw();
  openModal(mhead(t("ހުށަހެޅުމުގެ ތަފްސީލު","About the application"),c.no),box,dvBar(t("ރައްކާކުރުން","Save"),async()=>{
    Object.assign(x,{via:q.via,filedOn:q.filedOn,thirdOk:q.via==="third"&&q.five.size===5?"1":""}); c.fields=c.fields||{}; c.fields["ކުދިން"]=q.kids;
    logEv(c,"ހުށަހެޅި ފަރާތް: "+dvDv(DV_VIA,q.via)+(+x.thirdOk?" · 23(ރ) ގެ 5 ކަންތައް ކަށަވަރުކުރެވިއްޖެ":"")); closeModal(); await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); }));
}
/* the urgent path is left: the other side is to be called and heard first (2022/HC-A/169, para 24) */
async function dvToOrdinary(c){ setType(c,"dvperm"); logEv(c,"ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހު ނިންމުމަށް، ދާއިމީ އަމުރުގެ އިޖުރާއަތަށް"); await saveCase(c); toast(t("މިހާރު އަނެއް ފަރާތަށް އަންގާ.","Now call the other side.")); }
/* the end date, held to what the Act allows */
const dvUntilOk=(kind,on,until)=>D(until)&&dayDiff(D(until),D(on))>0&&dayDiff(D(until),dvCap(kind,on))<=0;
function recordDvOrder(c){
  const x=c.dates, q={kind:x.orderKind||x.askedKind||"",on:x.judgedAt||isoD(new Date()),until:x.untilAt||""}, box=h("div");
  if(!q.until&&dvCap(q.kind,q.on)) q.until=isoD(dvCap(q.kind,q.on));
  const reset=()=>{ q.until=dvCap(q.kind,q.on)?isoD(dvCap(q.kind,q.on)):""; draw(); };
  const draw=()=>R(box,h("div",{class:"fgrid"},
      fld(t("ނިންމުން","Decision"),sel(q.kind,[["",t("ނިންމުން ހޮއްވާ","Choose a decision")]].concat(DV_RESULTS.filter(o=>o[0]===x.askedKind||o[0]==="refused").map(o=>[o[0],t(o[1],o[2])])),v=>{ q.kind=v; reset(); })),
      fld(t("ނިންމި ދުވަސް","Decided on"),inp(q.on,v=>{ q.on=v; reset(); },{type:"date"})),
      dvCap(q.kind,q.on)?fld(q.kind==="urgent"?t("އަމުރު ހަމަވާ ދުވަސް (އެންމެ ގިނަވެގެން 3 މަސް)","Ends on (3 months at most)"):t("އަމުރު ހަމަވާ ދުވަސް (އެންމެ ގިނަވެގެން 1 އަހަރު)","Ends on (1 year at most)"),inp(q.until,v=>q.until=v,{type:"date"})):null),
    q.kind==="urgent"?h("div",{class:"note",style:"margin-top:8px"},x.servedOn?t("މި މައްސަލައިގައި އަނެއް ފަރާތަށް އަންގާފައިވެއެވެ. ދެފަރާތް ގެނެސްގެން އަޑުއަހާފައިވާނަމަ، ނެރޭންވީ އާންމު އަމުރެކެވެ (ހައިކޯޓު 2022/HC-A/169).","The other side was told of this case. If both sides were called and heard, make an ordinary order instead (High Court 2022/HC-A/169)."):t("އެކަށީގެންވާ ސަބަބަކާއެކު ޝައްކުކުރެވޭނަމަ، ނުވަތަ ނުހިނގާކަމަށްވުރެ ހިނގާކަމަށް ބެލެވޭނަމަ ފުދެއެވެ (2022/HC-A/169). ހަޒާނަތެއް ނުވަތަ ކުއްޖާއާ ބައްދަލުކުރާނެ ގަޑިއެއް މި އަމުރެއްގައި ނުކަނޑައަޅާށެވެ (2024/HC-A/35).","Reasonable suspicion, or more likely than not, is enough (2022/HC-A/169). Do not set custody or visiting times in this order (2024/HC-A/35).")):null,
    q.kind==="ordinary"&&!x.servedOn?h("div",{class:"note",style:"margin-top:8px"},t("އަނެއް ފަރާތަށް އެންގިކަން ރެކޯޑުކޮށްފައެއް ނުވެއެވެ. އާންމު އަމުރެއް ނެރެވޭނީ ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހުގައެވެ (37(ހ)).","The other side is not recorded as told. An ordinary order is made only after hearing both sides (s.37(ހ)).")):null,
    q.kind&&q.kind!=="refused"&&x.via==="third"&&!+x.thirdOk?h("div",{class:"note",style:"margin-top:8px"},t("ތިންވަނަ ފަރާތެއް މެދުވެރިކޮށް ހުށަހަޅާއިރު ކަށަވަރުކުރަންޖެހޭ 5 ކަންތައް އަދި ނުބެލޭ (23(ރ)).","The five points on a third-party application are not confirmed yet (s.23(ރ)).")):null,
    q.kind==="refused"?h("div",{class:"note",style:"margin-top:8px"},t("އެ މީހެއްގެ ނިޔަތު ސާބިތުނުވުމަކީ، ނުވަތަ އަނިޔާ ފުލުހުންނަށް ރިޕޯޓުކޮށްފައިނެތުމަކީ އަމުރު ނުނެރެން ފުދޭ ސަބަބެއް ނޫން (2026/HC-A/60، 2022/HC-A/169).","That intent was not shown, or that the violence was not reported to the police, is not a reason to refuse (2026/HC-A/60, 2022/HC-A/169).")):null);
  draw();
  openModal(mhead(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),c.no),box,dvBar(t("ރެކޯޑުކޮށް، އަމުރު ލިޔުން","Record, then write the order"),async()=>{
    if(!q.kind||!D(q.on)){ toast(t("ނިންމުމާއި ތާރީހު ހޮއްވާ.","Choose the decision and its date.")); return; }
    if(q.kind!=="refused"&&!dvUntilOk(q.kind,q.on,q.until)){ toast(q.kind==="urgent"?t("އަވަސް އަމުރެއް އޮންނާނީ އެންމެ ގިނަވެގެން 3 މަހެވެ (38).","An urgent order lasts 3 months at most (s.38)."):t("ފުރަތަމަ އަމުރު އޮންނާނީ އެންމެ ގިނަވެގެން 1 އަހަރެވެ (32).","The first order lasts 1 year at most (s.32).")); return; }
    Object.assign(x,{orderKind:q.kind,judgedAt:q.on,untilAt:q.kind==="refused"?"":q.until,toldAt:"",copyAt:"",askedAt:"",askedWhat:"",reviewAt:"",reviewKind:""});
    logEv(c,"ނިންމުން: "+dvDv(DV_RESULTS,q.kind)+(x.untilAt?" · "+fD(x.untilAt)+" އަށް":""));
    closeModal(); await saveCase(c); await moveStage(c,"appeal",true);
    if(DV_FORM[q.kind]&&!$("modal").classList.contains("on")) dvOrderForm(c); }));
}
function dvOrderForm(c){ const x=c.dates; orderForm(c,null,{tpl:DV_FORM[x.orderKind],fields:x.untilAt?{until:x.untilAt}:{}}); }
/* after the order: either side comes back to object, or to change, end or extend it (ss.32-34, 41) */
function dvAsk(c,what){
  const x=c.dates, q={on:isoD(new Date()),what:what||(x.orderKind==="urgent"?"object":"change")};
  openModal(mhead(t("އަމުރާ ގުޅިގެން ހުށަހެޅި އެދުމެއް","A request about the order"),c.no),h("div",{class:"fgrid"},fld(t("އެދެނީ","Asks to"),sel(q.what,DV_ASKS.map(o=>[o[0],t(o[1],o[2])]),v=>q.what=v)),fld(t("ހުށަހެޅި ދުވަސް","Filed on"),inp(q.on,v=>q.on=v,{type:"date"}))),
    dvBar(t("ރެކޯޑުކުރުން","Record"),async()=>{ if(!D(q.on)){ toast(t("ތާރީހު ލިޔުއްވާ.","Enter the date.")); return; }
      Object.assign(x,{askedAt:q.on,askedWhat:q.what,reviewAt:"",reviewKind:""}); logEv(c,"އެދުން: "+dvDv(DV_ASKS,q.what)); closeModal(); await saveCase(c);
      const last=dvExtBy(x); toast(q.what==="extend"&&last&&D(q.on)>last?t("ކަނޑައެޅިފައިވަނީ މުއްދަތު ހަމަވުމުގެ 7 ދުވަސްކުރިން ހުށަހެޅުމަށެވެ (32(ށ)).","This is late: it had to be filed 7 days before the order ends (s.32(ށ))."):t("ރައްކާކުރެވިއްޖެ. ދެފަރާތުގެ ވާހަކަ އެހުމަށް އަޑުއެހުމެއް ތާވަލުކުރައްވާ.","Saved. Schedule a hearing with both sides.")); }));
}
/* the decision on that request, with both sides heard (s.41(ށ)) */
function dvReview(c){
  const x=c.dates, q={kind:"",on:isoD(new Date()),until:x.untilAt||""}, box=h("div"), urgent=x.orderKind==="urgent";
  const opts=DV_REVIEW.filter(o=>o[0]!=="extended"||!urgent);
  const draw=()=>R(box,h("div",{class:"fgrid"},fld(t("ނިންމުން","Decision"),sel(q.kind,[["",t("ނިންމުން ހޮއްވާ","Choose a decision")]].concat(opts.map(o=>[o[0],t(o[1],o[2])])),v=>{ q.kind=v; draw(); })),fld(t("ނިންމި ދުވަސް","Decided on"),inp(q.on,v=>q.on=v,{type:"date"})),
      q.kind==="extended"?fld(t("އަމުރު ހަމަވާ އައު ދުވަސް","New end date"),inp(q.until,v=>q.until=v,{type:"date"})):null),
    h("div",{class:"note",style:"margin-top:8px"},q.kind==="ended"?t("ނިމުމަކަށް ގެނެވޭނީ، އަމުރު ދެމިއޮތުމުގެ ހާލަތު ބަދަލުވެއްޖެނަމަ ނުވަތަ ނިމިއްޖެނަމައެވެ (34(ށ)). އަވަސް އަމުރެއްގައި، އަމުރު ބޭނުންވާކަން ސާބިތުކުރަންޖެހެނީ އެއަށް އެދުނު ފަރާތުންނެވެ (2023/HC-A/48).","End it when the need for it has changed or passed (s.34(ށ)). For an urgent order, the person who asked for it must still show it is needed (2023/HC-A/48)."):t("ކުރިން ދެފަރާތުގެ ވާހަކަ އަޑުއަހަންޖެހެއެވެ (41(ށ)).","Both sides must be heard first (s.41(ށ)).")));
  draw();
  openModal(mhead(t("އެދުމާމެދު ނިންމުން","Decide the request"),x.askedWhat?dvName(DV_ASKS,x.askedWhat):c.no),box,dvBar(t("ރެކޯޑުކުރުން","Record"),async()=>{
    if(!q.kind||!D(q.on)){ toast(t("ނިންމުމާއި ތާރީހު ހޮއްވާ.","Choose the decision and its date.")); return; }
    if(q.kind==="extended"&&!(D(q.until)&&(!x.untilAt||dayDiff(D(q.until),D(x.untilAt))>0))){ toast(t("އައު ދުވަހަކީ މިހާރުގެ މުއްދަތަށްވުރެ ފަހުގެ ދުވަހަކަށްވާންވާނެ.","The new date must be later than the present one.")); return; }
    Object.assign(x,{reviewAt:q.on,reviewKind:q.kind},q.kind==="extended"?{untilAt:q.until}:{},q.kind==="kept"?{}:{toldAt:"",copyAt:""}); if(!x.askedAt) x.askedAt=q.on;
    logEv(c,"އެދުމާމެދު ނިންމުން: "+dvDv(DV_REVIEW,q.kind)+(q.kind==="extended"?" · "+fD(q.until)+" އަށް":"")); closeModal(); await saveCase(c);
    if(q.kind==="kept") return toast(t("ރައްކާކުރެވިއްޖެ.","Saved."));
    const o=(c.orders||[]).filter(z=>/^dv/.test(z.tpl)).slice(-1)[0]||{}, f={refOrder:o.no||null,refDate:isoD(D(o.issuedAt||x.judgedAt)),until:x.untilAt};
    orderForm(c,null,{tpl:q.kind==="ended"?"annul":"dvchange",fields:f}); }));
}

/* ---------- record buttons in the hearing ---------- */
function dvHearingQuick(c,x,Q,then){
  const d=c.dates;
  if(!d.judgedAt&&d.askedKind==="urgent") Q(t("ދެފަރާތުގެ ވާހަކަ އަހަން ޖެހޭ · ދާއިމީ އަމުރުގެ އިޖުރާއަތަށް","Both sides must be heard · to the order made after hearing both"),()=>{ setType(c,"dvperm"); c.timeline.push({at:x.at,text:"ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހު ނިންމުމަށް، ދާއިމީ އަމުރުގެ އިޖުރާއަތަށް"}); });
  Q(d.judgedAt?t("އެދުމާމެދު ނިންމައިފި","Request decided"):t("ނިންމައިފި · ރައްކާކުރުމުން އަމުރު ލިޔަން","Decided · write the order after saving"),()=>{ then(()=>d.judgedAt?dvReview(c):recordDvOrder(c)); });
}

/* ---------- the next step ---------- */
function dvNext(c){
  const x=c.dates||(c.dates={}), n=nextSched(c), now=isoD(new Date()), L=(title,why,...acts)=>({title,why:[].concat(why).filter(Boolean).join(" · "),acts:acts.filter(Boolean)});
  const set=(k,ev)=>async()=>{ x[k]=now; logEv(c,ev); await saveCase(c); }, urgent=x.askedKind==="urgent",
    det=x.via?null:nsBtn(t("ތަފްސީލު ޖެހުން","Enter the details"),()=>dvDetails(c));   /* who applies, and the children */
  const hear=cls=>n?nsBtn(t("އަޑުއެހުން ހުޅުވުން","Open the hearing")+" · "+fDT(n.at),()=>runHearing(c.id,n.id),cls):nsBtn(t("އަޑުއެހުން ތާވަލުކުރުން","Schedule the hearing"),()=>addHearing(c,{kind:defaultHK(c)}),cls);
  if(!x.judgedAt){
    if(x.via==="third"&&!+x.thirdOk) return L(t("ތިންވަނަ ފަރާތާ ގުޅޭ 5 ކަންތައް ކަށަވަރުކުރުން","Confirm the five points on the third party"),t("އެދެނީ އަނިޔާލިބޭ މީހާގެ ބަދަލުގައި އެހެން މީހެކެވެ (23(ރ))","Someone else is applying for the victim (s.23(ރ))"),nsBtn(t("5 ކަންތައް ބެލުން","Go through the five points"),()=>dvDetails(c),"dk"),hear(""));
    const held=(c.hearings||[]).some(y=>y.status==="held")&&!n;
    if(urgent) return L(held?t("އަވަސް އަމުރާމެދު ނިންމުން","Decide the urgent order"):t("އެދޭ ފަރާތުގެ ވާހަކަ މިހާރު އެހުން","Hear the applicant now, alone"),
      [t("އަނެއް ފަރާތަކަށް ނާންގާނެ، އަދި ހާޒިރެއް ނުކުރާނެ (37؛ ހައިކޯޓު 2022/HC-A/169، 2024/HC-A/205)","Do not tell or summon the other side (s.37; High Court 2022/HC-A/169, 2024/HC-A/205)"),t("ގާނޫނުގައި ގަޑިއިރެއް ކަނޑައަޅާފައެއް ނުވޭ؛ ކުރަންވީ ލަސްނުކޮށް","The Act sets no number of hours; do it without delay")],
      held?null:n?hear("dk"):nsBtn(t("މިހާރު އަޑުއެހުން","Hear it now"),()=>startNow(c,defaultHK(c)),"dk"),nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>recordDvOrder(c),held?"dk":""),nsBtn(t("ދެފަރާތުގެ ވާހަކަ އަހަން ޖެހޭ","Both sides must be heard"),()=>dvToOrdinary(c)),det);
    if(!x.servedOn) return L(t("އަނެއް ފަރާތަށް އަންގައި، އަޑުއެހުން ތާވަލުކުރުން","Tell the other side, and schedule the hearing"),t("އާންމު އަމުރެއް ނެރެވޭނީ ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހުގައެވެ (37(ހ))","An ordinary order is made only after hearing both sides (s.37(ހ))"),nsBtn(t("މިއަދު އެންގީ","Told today"),set("servedOn","އަނެއް ފަރާތަށް އެންގީ"),"dk"),hear(""),nsBtn(t("ނުރައްކާ އިތުރުވެއްޖެނަމަ: އަވަސް އަމުރު","If the danger grows: urgent order"),async()=>{ setType(c,"domviol"); logEv(c,"ނުރައްކާ އިތުރުވެގެން، އަވަސް އަމުރުގެ އިޖުރާއަތަށް"); await saveCase(c); }),det);
    return L(held?t("ނިންމުން","Decide"):t("ދެފަރާތުގެ ވާހަކަ އެހުން","Hear both sides"),t("ދެ ސުވާލު: އަނިޔާގެ އަމަލެއް ހިނގިތޯ، ހިނގަމުންދޭތޯ ނުވަތަ ހިނގާފާނެތޯ؛ އަދި އަމުރު ކޮންމެހެން ބޭނުންތޯ (24(ހ))","Two questions: did violence happen, is it happening or may it happen; and is the order necessary (s.24(ހ))"),
      held?null:hear("dk"),nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>recordDvOrder(c),held?"dk":""),held?nsBtn(t("އިތުރު އަޑުއެހުމެއް","Another hearing"),()=>addHearing(c,{kind:defaultHK(c)})):null);
  }
  const made=x.orderKind&&x.orderKind!=="refused", ended=x.reviewKind==="ended", end=dvEnds(x), ap=deadlines(c).find(d=>/^appeal/.test(d.key)), open=x.askedAt&&!x.reviewAt, past=end&&D(now)>end, last=dvAtCap(x);
  const apT=ap?t("އިސްތިއުނާފު: ","Appeal: ")+fD(ap.due)+t(" އަށް. 3/2012 ގައި ވަކި މުއްދަތެއް ނެތް؛ މި ކޯޓުގެ އަމަލު ކަށަވަރުކުރުން"," at the latest. Act 3/2012 gives no period of its own; confirm this court's practice"):"";
  const written=(c.orders||[]).some(o=>o.tpl===DV_FORM[x.orderKind]), apOver=!ap||dayDiff(D(now),ap.due)>0, close=()=>nsBtn(t("ނިންމާލުން","Close"),()=>moveStage(c,"closed"));
  if(open) return L(t("ހުށަހެޅި އެދުމާމެދު، ދެފަރާތުގެ ވާހަކަ އަހައި ނިންމުން","Hear both sides and decide the request"),[t("އެދެނީ: ","Asks to: ")+dvName(DV_ASKS,x.askedWhat),end?(last?t("ނިންމަންވީ 3 މަސް ހަމަވުމުގެ ކުރިން: ","Decide before the 3 months end: "):t("އަމުރު ހަމަވަނީ ","The order ends "))+fD(end):""],hear("dk"),nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>dvReview(c)));
  return L(ended?t("އަމުރު ނިމުމަކަށް ގެނެވިއްޖެ","The order has been ended"):past&&last?t("އަވަސް އަމުރު ދާއިމީ އަމުރަކަށް ބަދަލުވެއްޖެ (38(ށ))","The urgent order has become permanent (s.38(ށ))"):dvName(DV_RESULTS,x.orderKind)||t("ނިންމިއްޖެ","Decided"),
    [end&&!past?(last?t("3 މަސް ހަމަވަނީ ","The 3 months end ")+fD(end)+t("، އެހިނދުން ދާއިމީ އަމުރަކަށްވޭ. އިންސާފަށް ބޭނުންނަމަ، އެއަށްކުރިން ދެފަރާތުގެ ވާހަކަ އަހަންވާނެ (42)","; it then becomes permanent. Hear both sides before that if fairness needs it (s.42)"):t("އަމުރު ހަމަވަނީ ","The order ends ")+fD(end)):past&&!last&&!ended?t("އަމުރުގެ މުއްދަތު ހަމަވެއްޖެ ","The order ended on ")+fD(end):"",apT],
    made&&!written&&!ended?nsBtn(t("އަމުރު ލިޔުން","Write the order"),()=>dvOrderForm(c),"dk"):null,
    made&&!x.copyAt?nsBtn(t("ކޮޕީ ފުލުހުންނަށާއި އޮތޯރިޓީއަށް ފޮނުވައިފި","Copy sent to the police and the Authority"),set("copyAt","އަމުރުގެ ކޮޕީ ފުލުހުންނަށާއި ފެމިލީ ޕްރޮޓެކްޝަން އޮތޯރިޓީއަށް ފޮނުވައިފި (44)"),written||ended?"dk":""):null,
    made&&!x.toldAt?nsBtn(t("އަމުރު ނިސްބަތްވާ ފަރާތަށް ދީ، ކިޔައިދީފި","Handed and explained to the person bound"),set("toldAt","އަމުރު ނިސްބަތްވާ ފަރާތާ އަމުރު ހަވާލުކޮށް، ނަތީޖާއާއި ހައްގުތައް ކިޔައިދީފި (41، 43)")):null,
    made&&!ended&&(!past||last)?nsBtn(t("އެދުމެއް ހުށަހެޅިއްޖެ","A request came in"),()=>dvAsk(c)):null,
    x.orderKind==="urgent"&&!ended&&!past?nsBtn(t("ދެފަރާތުގެ ވާހަކަ އެހުން (42)","Hear both sides (s.42)"),()=>n?runHearing(c.id,n.id):addHearing(c,{kind:defaultHK(c),mustBy:end,why:t("3 މަސް ހަމަވުމުގެ ކުރިން (42)","Before the 3 months end (s.42)")})):null,
    apOver&&(!made||(x.copyAt&&x.toldAt&&(x.orderKind!=="urgent"||past||ended)))?close():null);
}

/* a time limit opened from a list goes straight to what answers it */
function dvTask(c,d){
  const k=d.key||"";
  if(k==="dvNow") return recordDvOrder(c);
  if(k==="dvCopy") return taskDay(c,d,"copyAt",t("ކޮޕީ ފުލުހުންނަށާއި އޮތޯރިޓީއަށް ފޮނުވި ދުވަސް","Copy sent to the police and the Authority on"));
  if(k==="dvTell") return taskDay(c,d,"toldAt",t("އަމުރު ނިސްބަތްވާ ފަރާތަށް ދީ، ކިޔައިދިން ދުވަސް","Handed and explained to the person bound on"));
  if(k==="dvReq") return dvReview(c);
  if(k==="dvExt") return dvAsk(c,"extend");
  if(k==="dvEnd") return dvAsk(c);
  if(k==="t_serve") return taskDay(c,d,"servedOn",t("އަނެއް ފަރާތަށް އެންގި ދުވަސް","Other side told on"));
  return false;
}

/* ---------- on the "ready" page, in place of reconciliation ---------- */
function dvPanel(c){
  const x=c.dates||{}, R0=c.ready; c.fields=c.fields||{};
  const row=(l,v)=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",{class:"mut"},l),h("span",null,v||"—"));
  return panel("users",t("އެދޭ ފަރާތާއި ހާލަތު","Who is applying, and the situation"),h("button",{class:"btn sm",type:"button",onclick:()=>dvDetails(c)},I("pen"),t("ބަދަލުކުރުން","Change")),
    h("div",{class:"list sm"},row(t("ހުށަހެޅި ފަރާތް","Who is applying"),dvName(DV_VIA,x.via||"self")+(x.via==="third"?" · "+(+x.thirdOk?t("5 ކަންތައް ކަށަވަރުކުރެވިއްޖެ","five points confirmed"):t("5 ކަންތައް އަދި ނުބެލޭ","five points not confirmed")):"")),
      row(t("އަނެއް ފަރާތަށް އެންގި","Other side told"),x.servedOn?fD(x.servedOn):x.askedKind==="urgent"?t("އަވަސް އަމުރެއްގައި ނާންގާނެ (37)","Not told for an urgent order (s.37)"):"")),
    h("div",{class:"fgrid",style:"margin-top:8px"},
      fld(t("ހިނގާފައިވާ ކަންތައްތަކާއި، އޮތް ނުރައްކާ","What happened, and the danger"),area(R0.grounds,async v=>{ R0.grounds=v; await saveCase(c); },3),true),
      fld(t("ހިމެނޭ ކުދިން (ނަމާއި އުފަން ތާރީހު)","Children involved (name and date of birth)"),area(c.fields["ކުދިން"],async v=>{ c.fields["ކުދިން"]=v; await saveCase(c); },2),true)),
    h("p",{class:"sm mut",style:"margin:8px 0 0"},t("އަމުރާ ޚިލާފުވެއްޖެކަމަށް ބުނެފިނަމަ، އެއީ ފުލުހުން ބަލައި، ވަކި ޖިނާއީ މައްސަލައެއްގެ ގޮތުގައި ކޯޓަށް އަންނަންޖެހޭ ކަމެކެވެ (35).","If someone says the order was broken, that goes to the police and comes to court as a separate criminal case (s.35).")));
}
