/* Qaziyya: proving a divorce, a doubt about a divorce, and going back to the marriage, ruju (type "divproof").
   Three matters in one kind of case, chosen in the details (dates.dpKind):
   - prove / doubt: filed as a separate case (Family Reg. 2022/R-99 art.37; Magistrate Courts Reg. 2026/R-60 art.84(ނ)); first category, cannot be settled
     outside court nor withdrawn (2022/G-26 arts.40, 42(ގ), 75(ށ)); only the two people of the marriage can bring it (2025/HC-A/70); one divorce however worded (Act 4/2000 s.29);
   - ruju: only after a divorce that can be taken back, within the waiting period (Act 4/2000 s.26; 2026/R-60 arts.89-92).
   Dates and time limits are in core.js; the checklists in proc.json (fam-divproof, fam-ruju); the words in scripts-data.js (proofdiv, ruju).
   Also here: the order that appoints a legal guardian (Act 4/2000 ss.46-51) and a temporary family order (2022/G-26 arts.71-74). */
"use strict";

/* ---------- the hearings: the titles match the scripts ---------- */
CIV_SCRIPTS.proofdiv={t:"ވަރި ސާބިތުކުރުމުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ފެށުން","ކާވެނީގެ ދެމީހުން ހާޒިރުތޯ ބެލުން. މީގެ އެކަކު މަރުވެފައިވާނަމަ، ވާރިސުންނަކަށް ނުހުށަހެޅޭ.","އާއިލީ ގަވާއިދު 37؛ މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 84(ނ)"],
  ["ބުނެވުނު އިބާރާތް","ބުނެވުނު ބަހާއި، ތާރީހާއި، ތަން ޖެހުން.","އާއިލާ 29"],
  ["އަނެއް ފަރާތުގެ ޖަވާބު","އިއުތިރާފުވޭތޯ ނުވަތަ އިންކާރުކުރޭތޯ.","އާއިލީ ގަވާއިދު 37"],
  ["ހެކި","ހެކިބަހާއި، މެސެޖު ނުވަތަ ލިޔުން.","އާއިލީ އިޖުރާއަތު 60"],
  ["އިއްދައާއި އޭގެ އަސަރު","އިއްދައާއި، ކުދިންގެ ހަރަދު.","އާއިލާ 26؛ މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 88، 89"],
  ["ނިންމުން","ވަރި ހިނގިތޯ، ކޮން ތާރީހަކުތޯ، ރުޖޫއަކުރެވޭތޯ ކަނޑައެޅުން. ސެޓުފިކެޓު 10 ދުވަހުގެ ތެރޭގައި.","އާއިލާ 29؛ މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 87"]]};
CIV_SCRIPTS.ruju={t:"ކާވެނި ރުޖޫއަކުރުމުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ފެށުން","ދެފަރާތް ހާޒިރުތޯ ބެލުން.","މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 90"],
  ["ރުޖޫއަކުރެވޭ ވަރިއެއްތޯ","ރަޖުއީ ވަރިއެއްކަމާއި، އިއްދަ ނުނިމޭކަން.","އާއިލާ 26؛ މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 89"],
  ["ދެފަރާތުގެ ބަސް","އަންހެންމީހާގެ އިއުތިރާޒެއް އޮތްތޯ.","އާއިލާ 26(ހ)"],
  ["ފުރަތަމަ ބަލަންޖެހޭ ކަންކަން","ޖޫރިމަނާ ދައްކައިފައިވުމާއި، ހަރަދު.","މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 91، 92"],
  ["ނިންމުން","ރުޖޫއަކޮށް، ރެޖިސްޓްރާރަށް އެންގުން.","އާއިލާ 26(ށ)"]]};

/* ---------- papers: draft wording until the magistrate approves it ---------- */
ORDER_TPL.famtemp={only:"divorce custody maint marriage paternity divproof",dv:"ވަގުތީ އަމުރު (އާއިލީ މައްސަލަ)",en:"Temporary order (family case)",to:true,f:[["act","ކުރަންޖެހޭ ނުވަތަ މަނާ ކަންތައް","area",BLANK,"What must be done, or not done"],["until","އަމުރު ހަމަވާ ތާރީހު","d",null,"The day the order ends"],["absent","ނެރުނު ގޮތް","text","ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހު","How it was made"],["reason","ސަބަބު","area",BLANK,"Reasons"]],
  body:"މި މައްސަލަ ނިމެންދެން އަޅަންޖެހޭ ފިޔަވަޅެއްކަމަށް މި ކޯޓަށް ގަބޫލުކުރެވޭތީ، އާއިލީ މައްސަލަތައް ހިންގުމުގެ އިޖުރާއަތުގެ އުސޫލު (2022/G-26) ގެ 71 ވަނަ މާއްދާގެ ދަށުން، {{absent}}، {{to}} އަށް ތިރީގައިވާ ގޮތަށް އަމުރުކުރަމެވެ.\n{{act}}\nސަބަބު: {{reason}}\nމި އަމުރު އޮންނާނީ {{until}} އާ ހަމައަށް، ނުވަތަ މި މައްސަލަ ނިމެންދެންނެވެ. މީގެ ކުރެ ކުރިން އަންނަ ދުވަހެއްގައެވެ. މި އަމުރާ މެދު އިސްތިއުނާފުކުރުމުގެ ހައްގު އޮތެވެ. ގައިރު ހާޒިރުގައި ނެރުނު އަމުރެއްނަމަ، އެ މުރާޖައާކޮށްދިނުމަށް މި ކޯޓުގައި އެދެވިދާނެއެވެ (73(ރ))."};
ORDER_TPL.famguard={only:"custody",dv:"ގާނޫނީ ބަލަދުވެރިޔަކު އައްޔަނުކުރުމުގެ އަމުރު",en:"Appointing a legal guardian",f:[["guard","އައްޔަނުކުރާ މީހާގެ ނަމާއި އައިޑީ ކާޑު ނަންބަރު","text",c=>partiesOf(c,"a").map(p=>p.name).filter(Boolean).join("، ")||BLANK,"The guardian's name and ID"],["kid","ކުއްޖާގެ ނަމާއި އުފަން ތާރީހު","text",c=>childName(c)||BLANK,"The child's name and date of birth"],["limits","ހުދޫދާއި، ހިސާބު ދެއްކުން","area","1. ކުއްޖާގެ މުދަލެއް ދިނުމާއި، ވިއްކުމާއި، ރަހުނުކުރުމާއި، ބަދަލުކުރުމާއި، އެއްއަހަރަށްވުރެ ދިގު މުއްދަތަކަށް ކުއްޔަށް ދިނުމުގެ ކުރިން، މި ކޯޓުގެ ހުއްދަ ހޯދުން.\n2. ކުއްޖާގެ ފައިސާއިން، މަހަކު 1,000 ރުފިޔާއަށްވުރެ ގިނައިން ހަރަދުކުރުމުގެ ކުރިން، މި ކޯޓުގެ ހުއްދަ ހޯދުން.","Limits, and accounts to be shown"],["reason","ސަބަބު","area",BLANK,"Reasons"]],
  body:"{{kid}} ގެ ޝަރުއީ ބަލަދުވެރިއެއް ނެތްކަން ސާބިތުވާތީއާއި، އެކުއްޖާގެ މަސްލަހަތަށް އިސްކަންދީގެން، އާއިލާއާބެހޭ ގާނޫނު (4/2000) ގެ 48 ވަނަ މާއްދާގެ ދަށުން، އެކުއްޖާގެ ގާނޫނީ ބަލަދުވެރިޔަކަށް {{guard}} އައްޔަނުކުރަމެވެ.\n{{limits}}\nސަބަބު: {{reason}}\nއެ ހުއްދަތަކެއް ނެތި ކުރެވޭ މުއާމަލާތެއް ވާނީ ބާތިލު މުއާމަލާތަކަށެވެ (50(ބ))."};

/* ---------- windows ---------- */
const dpRuju=c=>c.dates.dpKind==="ruju", dpOpt=(L,none)=>[["",none||t("ހޮއްވާ","Choose")]].concat(L.map(o=>[o[0],t(o[1],o[2])]));
function dpDetails(c){
  const x=c.dates, q={}, K=["dpKind","saidAt","knownAt","filedOn","dpHow","iddahEnd"], box=h("div",{style:"display:flex;flex-direction:column;gap:12px"}); K.forEach(k=>q[k]=x[k]||""); q.filedOn=q.filedOn||isoD(new Date());
  const day=(k,dv,en)=>fld(t(dv,en),inp(q[k],v=>{ q[k]=v; draw(); },{type:"date"}));
  const draw=()=>{ const r=q.dpKind==="ruju", stop=dpStop(q); R(box,h("div",{class:"fgrid"},fld(t("މިއީ","This is about"),sel(q.dpKind,dpOpt(DP_KINDS),v=>{ q.dpKind=v; draw(); }),true),
      day("filedOn","ކޯޓަށް ހުށަހެޅި ދުވަސް","Filed in court"),day("saidAt",r?"ވަރިވި ދުވަސް":"ވަރީގެ އިބާރާތް ބުނެވުނު ދުވަސް",r?"Divorced on":"The words were said on"),
      r?null:day("knownAt","އަންހެންމީހާއަށް އެކަން އެނގުނު ދުވަސް","The wife learned of it on"),
      r?fld(t("ވަރީގެ ބާވަތް","Kind of divorce"),sel(q.dpHow,dpOpt(DP_HOW),v=>{ q.dpHow=v; draw(); })):null,r?day("iddahEnd","އިއްދަ ނިމޭނެ ދުވަސް","The waiting period ends on"):null),
    stop.length?h("div",null,stop.map(([d,e])=>h("div",{class:"note",style:"margin-top:6px"},t(d,e)))):null); };
  draw();
  openModal(mhead(t("މައްސަލައިގެ ތަފްސީލު","About the case"),c.no),box,dvBar(t("ރައްކާކުރުން","Save"),async()=>{ if(!q.dpKind){ toast(t("މިއީ ކޮންކަމެއްގެ މައްސަލައެއްކަން ހޮއްވާ.","Choose what the case is about.")); return; }
    Object.assign(x,q); c.proc=c.proc||{}; c.proc.track=dpRuju(c)?"fam-ruju":"fam-divproof"; logEv(c,"މައްސަލައިގެ ބާވަތް: "+dvDv(DP_KINDS,q.dpKind)); closeModal(); await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); }));
}
/* what the law does not allow, from the dates and choices */
function dpStop(x){
  const out=[], A=(d,e)=>out.push([d,e]), on=D(x.filedOn)||new Date();
  if(x.dpKind==="ruju"){
    if(x.dpHow==="final") A("މި ބާވަތުގެ ވަރިއެއް ރުޖޫއައެއް ނުކުރެވޭނެއެވެ: ކޯޓުން ކޮށްދިން ވަރި (24)، ހުލްއު (27)، ފަސްހު (28). އާ ކާވެންޏެއް އެބަޖެހެއެވެ (26(ނ)).","This kind cannot be taken back: a divorce granted by the court (s.24), khul' (s.27) or fasakh (s.28). A new marriage is needed (s.26(ނ)).");
    if(D(x.iddahEnd)&&dayDiff(D(x.iddahEnd),today0())<0&&!x.judgedAt) A("އިއްދަ ނިމިފައިވާތީ، ރުޖޫއައެއް ނުކުރެވޭނެއެވެ. އާ ކާވެންޏެއް އެބަޖެހެއެވެ (2026/R-60 ގެ 89).","The waiting period is over, so ruju is not possible. A new marriage is needed (2026/R-60 art.89).");
  } else if(x.dpKind&&D(x.saidAt)&&dayDiff(on,D(x.saidAt))>3&&!(D(x.knownAt)&&dayDiff(on,D(x.knownAt))<=3)) A("ވަރިކުރިތާ 3 ދުވަހުގެ ތެރޭގައި ކޯޓަކަށް ނާންގައެވެ. އެއީ މައްސަލަ ބެލުމަކަށް ހުރަހެއް ނޫނެވެ؛ އެހެންނަމަވެސް 100 ރުފިޔާއާއި، ކޮންމެ ދުވަހަކަށް 1 ރުފިޔާގެ ޖޫރިމަނާއެއް އެބައޮތެވެ (2026/R-60 ގެ 84(ރ)، (ބ)).","The court was not told within 3 days. That does not stop the case, but there is a fine of MVR 100 and MVR 1 for each day (2026/R-60 art.84(ރ), (ބ)).");
  return out;
}
function dpDecide(c){
  const x=c.dates, r=dpRuju(c), L=DP_RESULTS.filter(o=>/^ruju/.test(o[0])===r), q={r:"",on:isoD(new Date())};
  openModal(mhead(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),c.no),h("div",{style:"display:flex;flex-direction:column;gap:12px"},dpStop(x).map(([d,e])=>h("div",{class:"note"},t(d,e))),
      h("div",{class:"fgrid"},fld(t("ނިންމުން","Decision"),sel("",dpOpt(L,t("ނިންމުން ހޮއްވާ","Choose a decision")),v=>q.r=v),true),fld(t("ނިންމި ދުވަސް","Decided on"),inp(q.on,v=>q.on=v,{type:"date"})))),
    dvBar(t("ރެކޯޑުކުރުން","Record"),async()=>{ if(!q.r||!D(q.on)){ toast(t("ނިންމުމާއި ތާރީހު ހޮއްވާ.","Choose the decision and its date.")); return; }
      Object.assign(x,{dpResult:q.r,judgedAt:q.on,closedAt:x.closedAt||q.on}); logEv(c,"ނިންމުން: "+dvDv(DP_RESULTS,q.r)); closeModal(); await saveCase(c); await moveStage(c,"appeal"); }));
}
/* record buttons in the hearing */
function dpHearingQuick(c,x,Q,then){ if(!c.dates.judgedAt) Q(t("ނިންމައިފި · ރައްކާކުރުމުން ނިންމުން ޖަހަން","Decided · enter it after saving"),()=>then(()=>dpDecide(c))); }

/* ---------- the next step ---------- */
const _nextStepDP=nextStep;
nextStep=function(c){
  if(c.type!=="divproof"||c.status==="closed") return _nextStepDP(c);
  const x=c.dates||(c.dates={}), r=dpRuju(c), n=nextSched(c), now=isoD(new Date()), kind=defaultHK(c), L=(title,why,...acts)=>({title,why:[].concat(why).filter(Boolean).join(" · "),acts:acts.filter(Boolean)});
  const set=(k,ev)=>async()=>{ x[k]=now; logEv(c,ev); await saveCase(c); }, det=cls=>nsBtn(t("ތަފްސީލު","Details"),()=>dpDetails(c),cls), stop=dpStop(x).map(z=>t(z[0],z[1]));
  if(!x.dpKind) return L(t("މިއީ ކޮންކަމެއްގެ މައްސަލައެއްކަން ޖެހުން","Record what this case is about"),t("ވަރި ސާބިތުކުރުން، ވަރިއާމެދު ޝައްކެއް، ނުވަތަ ކާވެނި ރުޖޫއަކުރުން. އިޖުރާއަތް ތަފާތު","Proving a divorce, a doubt about one, or going back to the marriage. The steps differ"),det("dk"));
  if(!x.judgedAt){
    const held=(c.hearings||[]).some(y=>y.status==="held")&&!n, hear=cls=>n?nsBtn(t("އަޑުއެހުން ހުޅުވުން","Open the hearing")+" · "+fDT(n.at),()=>runHearing(c.id,n.id),cls):nsBtn(t("އަޑުއެހުން ތާވަލުކުރުން","Schedule the hearing"),()=>addHearing(c,{kind}),cls);
    if(!x.servedOn) return L(t("އަނެއް ފަރާތަށް އެންގުން","Tell the other side"),[...stop,r?t("އިއްދަ ނިމުމުގެ ކުރިން ނިންމަންޖެހެއެވެ","It has to be decided before the waiting period ends"):t("މިއީ ފުރަތަމަ ގިންތީގެ (އަވަސް) މައްސަލައެކެވެ (2022/G-26، 40)","This is a first-category (urgent) case (2022/G-26 art.40)")],nsBtn(t("މިއަދު އެންގީ","Told today"),set("servedOn","އަނެއް ފަރާތަށް އެންގީ"),"dk"),hear(""),det(""));
    return L(held?t("ނިންމުން","Decide"):r?t("ދެފަރާތުގެ ބަސް އެހުން","Hear both of them"):t("ދެފަރާތުގެ ބަހާއި ހެކި އެހުން","Hear both sides and the evidence"),[...stop,r?t("ތިން ސުވާލު: ރަޖުއީ ވަރިއެއްތޯ؛ އިއްދައިގެ ތެރޭގައިތޯ؛ އަންހެންމީހާގެ މަގުބޫލު އިއުތިރާޒެއް އޮތްތޯ (26)","Three questions: can it be taken back; is it within the waiting period; does the wife object for a good reason (s.26)"):t("ސުވާލަކީ: އެ އިބާރާތް ބުނެވުނުތޯ، ކޮން ދުވަހަކުތޯ. ކިހާފަށަކުން ބުންޏަސް އެއްފަށެވެ (29)","The question: were the words said, and on what day. Whatever number was said, it is one (s.29)")],
      held?nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>dpDecide(c),"dk"):hear("dk"),held?nsBtn(t("އިތުރު އަޑުއެހުމެއް","Another hearing"),()=>addHearing(c,{kind})):nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>dpDecide(c)),det(""));
  }
  if(dpProved(x)&&!x.certAt) return L(x.certAskedAt?t("ވަރީގެ ސެޓުފިކެޓު ދޫކުރުން","Issue the divorce certificate"):t("ވަރީގެ ސެޓުފިކެޓަށް އެދުން","The divorce certificate is to be asked for"),t("އެދެންޖެހެނީ ސާބިތުވިތާ 7 ދުވަހުގެ ތެރޭގައެވެ. ކޯޓުން ދޫކުރަންޖެހެނީ 10 ދުވަހުގެ ތެރޭގައެވެ (2026/R-60 ގެ 87)","They apply within 7 days of the proof; the court issues it within 10 days (2026/R-60 art.87)"),
    x.certAskedAt?nsBtn(t("މިއަދު ދޫކުރީ","Issued today"),set("certAt","ވަރީގެ ސެޓުފިކެޓު ދޫކުރެވިއްޖެ"),"dk"):nsBtn(t("މިއަދު އެދިއްޖެ","Asked for today"),set("certAskedAt","ވަރީގެ ސެޓުފިކެޓަށް އެދިއްޖެ"),"dk"));
  if((x.dpResult==="rujuyes"||dpProved(x))&&!x.registrarAt) return L(x.dpResult==="rujuyes"?t("ކާވެނީގެ ރެޖިސްޓްރާރަށް އެންގުން","Tell the marriage registrar"):t("ވަރީގެ ދަފްތަރުގައި ޖެހުން","Enter it in the divorce register"),x.dpResult==="rujuyes"?t("ރުޖޫއަކުރެވުނު ކާވެނީގެ މައުލޫމާތު ކޯޓުން ފޮނުވަންޖެހެއެވެ (26(ށ))","The court has to send the information (s.26(ށ))"):t("ރެޖިސްޓްރާރަކު ނެތްނަމަ، އެ ދަފްތަރު ބަލަހައްޓަނީ އިސް މެޖިސްޓްރޭޓެވެ (2026/R-60 ގެ 86)","Where there is no registrar, the chief magistrate keeps that register (2026/R-60 art.86)"),nsBtn(t("މިއަދު ކުރެވިއްޖެ","Done today"),set("registrarAt",x.dpResult==="rujuyes"?"ރެޖިސްޓްރާރަށް އެންގީ":"ވަރީގެ ދަފްތަރުގައި ޖެހީ"),"dk"));
  return _nextStepDP(c);
};

/* a time limit opened from a list goes straight to what answers it */
const _doTaskDP=doTask;
doTask=function(c,d){
  if(c.type!=="divproof") return _doTaskDP(c,d);
  const k=d.key||"";
  if(k==="dpTell") return taskDay(c,d,"filedOn",t("ކޯޓަށް ހުށަހެޅި ދުވަސް","Filed in court on"));
  if(k==="dpIddah") return dpDecide(c);
  if(k==="dpCertAsk") return taskDay(c,d,"certAskedAt",t("ވަރީގެ ސެޓުފިކެޓަށް އެދުނު ދުވަސް","Certificate asked for on"));
  if(k==="dpCert") return taskDay(c,d,"certAt",t("ވަރީގެ ސެޓުފިކެޓު ދޫކުރި ދުވަސް","Certificate issued on"));
  return _doTaskDP(c,d);
};

/* on the "ready" page, in place of reconciliation */
function dpPanel(c){
  const x=c.dates||{}, R0=c.ready, row=(l,v)=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",{class:"mut"},l),h("span",null,v||"—")); c.fields=c.fields||{};
  return panel("users",t("ވަރީގެ މައުލޫމާތު","About the divorce"),h("button",{class:"btn sm",type:"button",onclick:()=>dpDetails(c)},I("pen"),t("ބަދަލުކުރުން","Change")),
    h("div",{class:"list sm"},row(t("މިއީ","This is about"),dvName(DP_KINDS,x.dpKind)),row(t("ވަރިކުރި، ނުވަތަ އެ އިބާރާތް ބުނެވުނު ދުވަސް","Divorced, or the words were said, on"),x.saidAt?fD(x.saidAt):""),row(t("އިއްދަ ނިމޭނެ ދުވަސް","The waiting period ends on"),x.iddahEnd?fD(x.iddahEnd):"")),
    dpStop(x).map(([d,e])=>h("div",{class:"note",style:"margin-top:6px"},t(d,e))),
    h("div",{class:"fgrid",style:"margin-top:8px"},fld(t("ބުނެވުނު އިބާރާތާއި، ދެފަރާތުގެ ބަސް","The words said, and what each side says"),area(R0.grounds,async v=>{ R0.grounds=v; await saveCase(c); },3),true),
      fld(t("ކުދިން (ނަމާއި އުފަން ތާރީހު)","Children (names, dates of birth)"),area(c.fields["ކުދިން"],async v=>{ c.fields["ކުދިން"]=v; await saveCase(c); },2),true)));
}
