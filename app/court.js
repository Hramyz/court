/* Qaziyya: the court record, arranged as the judiciary's ICMS arranges it.
   Phases, parties and charges, the evidence list with folios, the hearing progress table, applications and
   motions, tasks (from the procedure and by hand), fill-in court orders, documents by section and source,
   people in detention, the time-limit schedule, the events log and recusals. */
"use strict";

/* ---------- phases: every case is in one of four, the stages stay inside them ---------- */
const PHASES=[["reg","ރަޖިސްޓަރީކުރެވިފައި","Registered"],["pre","ޝަރީއަތުގެ ކުރީގެ މަރުހަލާ","Pre-trial"],["trial","ޝަރީއަތް ހިންގުން","Trial"],["closed","މައްސަލަ ނިމިފައި","Closed"]];
const PHASE_OF={
  crim:{filed:"reg",prelim:"pre",disc:"pre",ptm:"pre",trial:"trial",judg:"trial",appeal:"closed",closed:"closed"},
  civ:{filed:"reg",served:"reg",reply:"pre",hear:"trial",evid:"trial",judg:"trial",appeal:"closed",closed:"closed"},
  ord:{app:"reg",hear:"trial",decided:"closed",appeal:"closed",closed:"closed"},
  fam:{filed:"reg",served:"reg",recon:"pre",hear:"trial",judg:"trial",appeal:"closed",closed:"closed"}
};
const phaseOf=c=>c.status==="closed"?"closed":dvCase(c)&&c.dates.askedAt&&!c.dates.reviewAt?"trial":(   /* a request to change or end the order is being heard */
  (PHASE_OF[c.group]||{})[c.stage]||"reg");
const phaseName=k=>{ const p=PHASES.find(x=>x[0]===k)||PHASES[0]; return t(p[1],p[2]); };
function phasePill(c){ const k=phaseOf(c); return h("span",{class:"ph-pill "+k},phaseName(k)); }

/* ---------- parties: several on each side, each with ID card, address, counsel and custody ---------- */
const ROLE={
  crim:{a:["ދައުވާކުރާ ފަރާތް","Prosecution"],b:["ދައުވާ ލިބޭ ފަރާތް","Accused"]},
  ord:{a:["އެދި ހުށަހަޅާ ފަރާތް","Applicant"],b:["ތުހުމަތުކުރެވޭ މީހާ","Subject"]},
  civ:{a:["ދައުވާކުރާ ފަރާތް","Claimant"],b:["ދައުވާލިބޭ ފަރާތް","Respondent"]},
  fam:{a:["މައްސަލަ ހުށަހެޅި ފަރާތް","Applicant"],b:["ދައުވާލިބޭ ފަރާތް","Respondent"]}
};
const roleName=(c,r)=>isTransfer(c.type)? (r==="o"?t("އިއުތިރާޒުކުރުމުގެ ހައްގު އޮތް، ނުވަތަ އެހެން ފަރާތް","Someone who may object, or another party"):c.type==="sale"?(r==="a"?t("ވިއްކާ ފަރާތް","Seller"):t("ގަންނަ ފަރާތް","Buyer")):c.type==="will"&&r==="a"?t("ވަސިއްޔަތްކުރާ މީހާ، ނުވަތަ ހުށަހެޅި ފަރާތް","Maker of the will, or applicant"):c.type==="swap"?(r==="a"?t("ފުރަތަމަ ތަނުގެ ވެރިފަރާތް","Owner of the first place"):t("ދެވަނަ ތަނުގެ ވެރިފަރާތް","Owner of the second place")):c.type==="divide"?(r==="a"?t("ހުށަހެޅި ފަރާތް","Applicant"):t("އެހެން ބެހެނިވެރިން","The other owners")):(r==="a"?t("ދޭ ފަރާތް","Giver"):t("ލިބޭ ފަރާތް","Receiver"))): (c.type==="divh"||c.type==="divw")&&r!=="o"? ((r==="a")===(c.type==="divh")?t("ފިރިމީހާ","Husband"):t("އަނބިމީހާ","Wife")): dvCase(c)&&r!=="o"? (r==="a"?t("އެދޭ ފަރާތް","Applicant"):t("އަމުރު ނިސްބަތްވާ ފަރާތް","Person the order binds")): c.type==="childprot"&&r!=="a"? (r==="b"?t("މައިންބަފައިން / ބެލެނިވެރިން","Parents or guardians"):t("ކުއްޖާއާއި އެހެން ފަރާތްތައް","The child and others")): r==="o"?t("އެހެން ފަރާތް","Other party"):t(...(ROLE[c.group]||ROLE.crim)[r]);
const partiesOf=(c,r)=>(c.parties||[]).filter(p=>!r||p.role===r);
/* the short fields the judgment pages and the AI read stay in step with the parties and charges */
function syncAB(c){
  if(Array.isArray(c.parties)&&c.parties.length){
    c.partyA=partiesOf(c,"a").map(p=>p.name).filter(Boolean).join("، ");
    c.partyB=partiesOf(c,"b").map(p=>p.name).filter(Boolean).join("، ");
    c.inCustody=partiesOf(c,"b").some(p=>p.custody);
  }
  if(Array.isArray(c.charges)&&c.charges.length){
    c.offence=c.charges.map(x=>x.text).filter(Boolean).join("؛ ");
    c.laws=c.charges.map(x=>[x.law,x.arts].filter(Boolean).join(" ")).filter(Boolean).join("؛ ");
  }
  if(!c.title&&(c.partyB||c.partyA)) c.title=c.partyB||c.partyA;
}
/* the judgment page edits names and the charge as text: carry that back where it is unambiguous */
function abToParties(c){
  c.parties=c.parties||[]; c.charges=c.charges||[];
  [["a",c.partyA],["b",c.partyB]].forEach(([r,v])=>{ v=String(v||"").trim(); if(!v) return; const L=partiesOf(c,r);
    if(!L.length) c.parties.push(newParty(r,v)); else if(L.length===1&&!/،/.test(v)) L[0].name=v; });
  const lw=String(c.laws||"").trim();
  if(lw&&c.charges.length===1&&!/؛/.test(lw)){ const x=c.charges[0]; if([x.law,x.arts].filter(Boolean).join(" ")!==lw){ x.law=lw; x.arts=""; } }
  const o=String(c.offence||"").trim();
  if(o){ if(!c.charges.length) c.charges.push(newCharge(o,c.laws)); else if(c.charges.length===1&&!/؛/.test(o)) c.charges[0].text=o; }
}
const newParty=(role,name)=>({id:uid(),role,name:name||"",idNo:"",dob:"",sex:"",nat:"ދިވެހި",address:"",phone:"",lawyer:"",custody:false,custodyWhere:"",custodyUntil:"",note:""});
const newCharge=(text,law)=>({id:uid(),no:"",text:text||"",law:law||"",arts:"",party:"",plea:"",outcome:"",sentence:"",decidedAt:""});
/* cases from before this change get parties and charges from what they already hold */
function migrateCourt(c){
  if(!c||!c.id) return c;
  if(!Array.isArray(c.parties)){ c.parties=[];
    if(c.partyA) c.parties.push(newParty("a",c.partyA));
    if(c.partyB){ const p=newParty("b",c.partyB); p.custody=!!c.inCustody; c.parties.push(p); } }
  if(!Array.isArray(c.charges)){ c.charges=[]; if(c.offence) c.charges.push(newCharge(c.offence,c.laws)); }
  ["evidence","apps","orders","recusals"].forEach(k=>{ if(!Array.isArray(c[k])) c[k]=[]; });
  (c.docs||[]).forEach(d=>{ d.sec=d.sec||secGuess(d.kind); d.src=d.src||(d.ai||d.kind!=="source"?"court":"init"); });
  (c.files||[]).forEach(f=>{ f.sec=f.sec||"case"; f.src=f.src||"init"; });
  return c;
}

/* ---------- documents: fixed sections and where each paper came from ---------- */
const DSEC=[["case","މައްސަލައިގެ ލިޔެކިޔުން","Case documents"],["evid","ހެކި","Evidence"],["stmt","ބަޔާނާއި މަހުޒަރު","Statements and minutes"],["rec","ރެކޯޑިންގާއި އޭގެ ލިޔުން","Recordings and transcripts"],["ord","ކޯޓު އަމުރުތައް","Orders"],["judg","ހުކުމް","Judgment"],["admin","އިދާރީ ލިޔެކިޔުން","Administrative"],["res","ދިރާސާ","Research"]];
const DSRC=[["init","މައްސަލަ ހުށަހެޅިއިރު","Initial submission"],["supp","ފަހުން އިތުރަށް ހުށަހެޅި","Supplementary submission"],["court","ކޯޓުން ތައްޔާރުކުރި","Added by the court"]];
const secName=k=>{ const s=DSEC.find(x=>x[0]===k)||DSEC[0]; return t(s[1],s[2]); };
const srcName=k=>{ const s=DSRC.find(x=>x[0]===k)||DSRC[2]; return t(s[1],s[2]); };
function secGuess(kind){ if(kind==="minutes") return "stmt"; if(/judg/.test(kind||"")) return "judg"; if(kind==="note"||kind==="source") return "case"; if(DOCK[kind]&&DOCK[kind].proc||/order|remand|bail|review|habeas|property|ord/.test(kind||"")) return "ord"; return "case"; }

/* ---------- the evidence list: each witness or exhibit, its folio, the charges it goes to, and whether it was heard ---------- */
const EKIND=[["wit","ޝަފަހީ ހެކި (ހެކިވެރިޔާ)","Witness"],["doc","ކިތާބީ ހެކި","Document"],["exh","މާއްދީ ހެކި","Exhibit"],["exp","ހަބީރުގެ ރައުޔު","Expert evidence"],["av","އިލެކްޓްރޯނިކް ހެކި (ވީޑިއޯ / އަޑު)","Video / audio"]];
const ESTAT=[["pend","ހުށަހަޅަން ބާކީ","To be heard"],["heard","ހުށަހެޅިއްޖެ","Heard"],["absent","ހެކިވެރިޔާ ހާޒިރުނުވި","Did not attend"],["waived","ހުށަނާޅާ ދޫކޮށްލި","Withdrawn"],["rej","ހެކީގެ ގޮތުގައި ގަބޫލުނުކުރެވުނު","Not admitted"]];
const kName=(L,k)=>{ const s=L.find(x=>x[0]===k)||L[0]; return t(s[1],s[2]); };

/* ---------- applications and motions ---------- */
const AKIND=[["ptm","ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުން (ގަވާއިދު 117)","Pre-trial motion"],["bail","ކަފާލަތުގެ ދަށުން ނުވަތަ ޝަރުތުކޮށް ބަންދުން ދޫކުރުމަށް","Release / bail"],["adj","ޝަރީއަތް ފަސްކުރުމަށް","Adjournment"],["obj","އިއުތިރާޒުކުރުން","Objection"],["amend","ދައުވާއަށް ބަދަލު ގެނައުމަށް","Amendment of the claim"],["evid","ހެކި ހާމަކުރުމަށް","Evidence / disclosure"],["travel","ފުރައިގެން ދިއުމުގެ ހުއްދައަށް / ޕާސްޕޯޓު ދޫކުރުމަށް","Travel / passport"],["dismiss","ދައުވާ ބާތިލުކުރުމަށް","Dismissal"],["other","އެހެނިހެން","Other"]];
const ASTAT=[["pend","ނިންމަން ބާކީ","Pending"],["granted","ގަބޫލުކުރި","Granted"],["partly","ބައެއް ގަބޫލުކުރި","Partly granted"],["refused","ގަބޫލުނުކުރި","Refused"],["withdrawn","އަނބުރާ ގެނައި","Withdrawn"]];

/* ---------- tasks: what the procedure asks of the court, worked out from the record, plus the magistrate's own ---------- */
function officeTasks(c){
  if(c.status==="closed") return [];
  const out=[], x=c.dates||{}, done=c.doneDl||{}, created=D(c.created)||new Date();
  const A=(key,title,due,cite)=>{ if(due&&!isNaN(due)) out.push({key,title,due:isoDT(due),cite:cite||"",done:!!done[key],office:true}); };
  if(!(c.hearings||[]).length) A("t_first",t("ފުރަތަމަ އަޑުއެހުން ތާވަލުކުރުން","Schedule the first hearing"),addWD(created,noRecon(c)?1:5));
  if(c.type==="trial"&&!x.papersServed) A("t_serve",t("މައްސަލައިގެ ހުރިހާ ލިޔެކިޔުމުގެ ކޮޕީ ދައުވާ ލިބޭ ފަރާތަށް ފޮނުވުން","Send copies of all the papers to the accused"),addWD(D(x.acceptedAt)||created,5),"ގަވާއިދު 108(ހ)");
  if((c.group==="civ"||c.group==="fam")&&c.type!=="marriage"&&!protCase(c)&&!(c.type==="famtemp"&&(+x.exParte||x.judgedAt))&&!(UNC_TYPES.includes(c.type)&&!partiesOf(c,"b").length)&&!x.servedOn) A("t_serve",t("ދައުވާ ދައުވާލިބޭ ފަރާތަށް ރައްދުކުރުން","Serve the claim on the respondent"),addWD(created,5));
  if(c.type==="dvperm"&&!x.servedOn&&!x.judgedAt) A("t_serve",t("އަނެއް ފަރާތަށް އެންގުން","Tell the other side"),addWD(created,1),"ގެވެށި އަނިޔާ 37(ހ)");
  if(c.type==="childprot"&&!x.servedOn&&!+x.untold&&!x.judgedAt) A("t_serve",t("މައިންބަފައިންނަށް ނުވަތަ ބެލެނިވެރިންނަށް އެންގުން","Tell the parents or guardians"),addWD(created,1),"ކުޑަކުދިންގެ ހައްގު 94");
  (c.hearings||[]).filter(y=>y.status==="held"&&!y.recordDoc&&!y.noRecord).forEach(y=>A("t_min_"+y.id,t("ކާތިބުގެ ފުރިހަމަ މަހުޒަރު ހަވާލުކުރުން: ","File the clerk's full record: ")+fD(y.at),addWD(D(y.at),2)));
  (c.apps||[]).filter(a=>a.status==="pend").forEach(a=>A("t_app_"+a.id,t("ހުށަހެޅުމާމެދު ގޮތެއް ނިންމުން: ","Decide the application: ")+kName(AKIND,a.kind),addWD(D(a.filedAt)||created,5)));
  if(c.group==="crim"&&x.judgedAt&&!(c.docs||[]).some(d=>d.sec==="judg"&&d.status==="final")) A("t_copy",t("ހުކުމުގެ ކޮޕީ ފަރާތްތަކަށް ދިނުން","Give the parties a copy of the judgment"),addWD(D(x.judgedAt),2));
  if(phaseOf(c)==="trial"&&(c.evidence||[]).some(e=>e.status==="absent")) A("t_absent",t("ހާޒިރުނުވި ހެކިވެރިން ހާޒިރުކުރުމަށް އަމުރުކުރުން","Order the absent witnesses to be brought"),addWD(new Date(),1));
  partiesOf(c).filter(p=>p.custody&&p.custodyUntil).forEach(p=>A("t_cust_"+p.id,t("ބަންދުގެ މުއްދަތު ހަމަވުން: ","Detention ends: ")+(p.name||""),D(p.custodyUntil)));
  return out;
}
const tasksOf=c=>deadlines(c).concat(officeTasks(c)).sort((a,b)=>D(a.due)-D(b.due));
function allTasks(){ const L=[]; Store.cases.forEach(c=>(c.status==="closed"?juvenileReviews(c):tasksOf(c)).forEach(d=>{ if(!d.done) L.push({c,d}); })); return L.sort((a,b)=>D(a.d.due)-D(b.d.due)); }
async function setTaskDone(c,d,on){ if(d.partyId&&d.key.startsWith("juvenileReview_")) return doTask(c,d); if(d.manual){ const m=c.manualDl.find(x=>"m_"+x.id===d.key); if(m) m.done=on; } else { c.doneDl=c.doneDl||{}; c.doneDl[d.key]=on; } if(on) logEv(c,t("ފުރިހަމަވި: ","Done: ")+d.title); await saveCase(c); }

/* ---------- people in detention ---------- */
function detainees(){
  const L=[];
  Store.cases.filter(c=>c.status!=="closed").forEach(c=>{
    partiesOf(c,"b").filter(p=>p.custody).forEach(p=>L.push({c,p,until:p.custodyUntil||remandEnd(c)}));
    if(c.type==="remand"&&!partiesOf(c,"b").some(p=>p.custody)){ const x=c.dates||{}; const e=remandEnd(c)||(x.arrestedAt&&!x.orderAt? isoDT(addH(D(x.arrestedAt),24)):""); /* arrested, not yet before the court: held until the 24 hours run out */ if(e) L.push({c,p:partiesOf(c,"b")[0]||{name:c.partyB||c.title},until:e}); }
  });
  return L.sort((a,b)=>(a.until?D(a.until):9e15)-(b.until?D(b.until):9e15));
}
function remandEnd(c){ const x=c.dates||{}; if(c.type!=="remand"||!x.detainFrom||!x.detainDays) return ""; const d=D(x.detainFrom); return d? isoDT(addD(d,+x.detainDays)):""; }

/* ---------- the events log: everything done in the case, dated ---------- */
function logEv(c,text){ c.timeline=c.timeline||[]; c.timeline.push({at:isoDT(new Date()),text}); }

/* ---------- small helpers ---------- */
const daysSince=v=>{ const d=D(v); return d? dayDiff(new Date(),d):null; };
const lastHeld=c=>(c.hearings||[]).filter(x=>x.status!=="sched"&&D(x.at)<=new Date()).sort((a,b)=>D(b.at)-D(a.at))[0];
const nextSched=c=>(c.hearings||[]).filter(x=>x.status==="sched"&&D(x.at)>=today0()).sort((a,b)=>D(a.at)-D(b.at))[0];
function vsLine(c){ const A=partiesOf(c,"a"), B=partiesOf(c,"b"); const lb=k=>roleName(c,k).toUpperCase();
  return h("div",{class:"vs"},h("span",{class:"lb"},lb("a")),h("b",null,A.map(p=>p.name).join("، ")||c.partyA||"—"),h("span",{class:"vsx"},"vs"),h("span",{class:"lb"},lb("b")),h("b",null,B.map(p=>p.name).join("، ")||c.partyB||"—")); }
async function saveSync(c){ syncAB(c); await saveCase(c); }
function tbl(head,rows,minW){ return h("div",{class:"scroll"},h("table",{class:"grid",style:minW?"min-width:"+minW+"px":""},h("thead",null,h("tr",null,head.map(x=>h("th",{scope:"col"},x)))),h("tbody",null,rows))); }

/* ======================================================================
   Case pages
   ====================================================================== */
function caseParties(c,body){
  const rows=["a","b","o"].map(r=>{ const L=partiesOf(c,r);
    return panel("users",roleName(c,r)+(L.length?" · "+L.length:""),h("button",{class:"btn sm",type:"button",onclick:()=>editParty(c,newParty(r),true)},I("plus"),t("އިތުރުކުރުން","Add")),
      L.length? h("div",{class:"list"},L.map(p=>h("div",{class:"bar",style:"justify-content:space-between;align-items:flex-start"},
        h("div",null,h("b",null,p.name||"—"),p.custody?h("span",{class:"pill due",style:"margin-inline-start:8px"},t("ބަންދުގައި","In custody")+(p.custodyUntil?" · "+fD(p.custodyUntil):"")):null,
          h("div",{class:"sm mut"},[p.idNo&&N(p.idNo),p.dob&&(fD(p.dob)+" ("+ageOf(p.dob)+" "+t("އަހަރު","yrs")+")"),p.address,p.phone&&N(p.phone)].filter(Boolean).flatMap((x,i)=>i?[" · ",x]:[x])),
          p.lawyer?h("div",{class:"sm"},t("ވަކީލު: ","Counsel: ")+p.lawyer):null),
        h("button",{class:"btn sm",type:"button",onclick:()=>editParty(c,p,false)},t("ބަދަލުކުރުން","Edit"))))): h("div",{class:"mut sm"},t("ނެތް.","None."))); });
  R(body,...rows);
}
const ageOf=dob=>{ const d=D(dob); if(!d) return ""; const n=new Date(); let a=n.getFullYear()-d.getFullYear(); if(n<new Date(n.getFullYear(),d.getMonth(),d.getDate())) a--; return a; };
function editParty(c,p,isNew){
  const q=Object.assign({},p);
  const f=(k,l,ty)=>fld(l,inp(q[k],v=>q[k]=v,ty?{type:ty}:null));
  const cust=h("input",{type:"checkbox",checked:!!q.custody}); cust.onchange=()=>q.custody=cust.checked;
  openModal(mhead(isNew?t("ފަރާތެއް އިތުރުކުރުން","Add a party"):t("ފަރާތް","Party"),roleName(c,q.role)),
    h("div",{class:"fgrid"},fld(t("ބައި","Role"),sel(q.role,["a","b","o"].map(r=>[r,roleName(c,r)]),v=>q.role=v)),f("name",t("ނަން","Name")),f("idNo",t("އައިޑީ ކާޑު / ރަޖިސްޓްރީ ނަންބަރު","ID card / registration no.")),f("dob",t("އުފަން ތާރީހު","Date of birth"),"date"),
      fld(t("ޖިންސު","Sex"),sel(q.sex,[["",""],["m",t("ފިރިހެން","Male")],["f",t("އަންހެން","Female")]],v=>q.sex=v)),f("nat",t("ގައުމު","Nationality")),f("address",t("އެޑްރެސް","Address")),f("phone",t("ފޯނު","Phone")),f("lawyer",t("ވަކީލު","Counsel"))),
    q.role==="b"? h("div",{class:"card fgrid",style:"align-items:end"},h("label",{class:"bar"},cust,t("ބަންދުގައި","In custody")),f("custodyWhere",t("ބަންދުކޮށްފައިވާ ތަން","Held at")),f("custodyUntil",t("ބަންދުގެ މުއްދަތު ހަމަވާ ތާރީހު","Detention ends"),"datetime-local")):null,
    q.role==="b"&&c.type==="remand"&&q.custody?f("reviewedAt",t("ބަންދު މުރާޖައާކުރި ފަހު ވަގުތު","Last judicial custody review"),"datetime-local"):null,
    fld(t("ނޯޓު","Note"),area(q.note,v=>q.note=v,2),true),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ if(!q.name.trim()){ toast(t("ނަން ލިޔުން ލާޒިމުވެއެވެ.","Enter the name.")); return; }
        if(q.reviewedAt!==p.reviewedAt&&q.reviewedAt){
          if(!D(q.reviewedAt)||D(q.reviewedAt)>new Date()||D(q.reviewedAt)<D(c.dates.orderAt)){ toast(t("ތާރީޚު ބަލާ","Check the review date against the order date and today.")); return; }
          logEv(c,t("ބަންދު މުރާޖައާކުރި","Custody review recorded")+" · "+q.name+" · "+q.reviewedAt);
        }
        const custodyWas=isNew?"":p.custody||"";
        if(isNew){ c.parties.push(q); logEv(c,t("ފަރާތް އިތުރުކުރީ: ","Party added: ")+q.name); } else { Object.assign(p,q); }
        if(custodyWas!==(q.custody||"")) logEv(c,(q.custody?t("ބަންދުގައި: ","In custody: "):t("ބަންދުން ދޫކުރެވުނު: ","Released: "))+q.name);
        closeModal(); await saveSync(c); }},t("ރައްކާކުރުން","Save")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel")),
      !isNew?h("button",{class:"btn ghost red",type:"button",onclick:async()=>{ c.parties=c.parties.filter(x=>x.id!==p.id); if(!partiesOf(c,p.role).length){ if(p.role==="a") c.partyA=""; if(p.role==="b") c.partyB=""; } logEv(c,t("ފަރާތް ނަގާލީ: ","Party removed: ")+p.name); closeModal(); await saveSync(c); }},t("ނަގާލުން","Remove")):null));
}

const PLEA=[["",""],["admit","ކުށަށް އިއުތިރާފުވި","Admitted"],["deny","ދައުވާއަށް އިންކާރުކުރި","Denied"],["silent","ދައުވާއަށް ޖަވާބުދާރީނުވި","No answer"]];
const COUT={crim:[["",""],["guilty","ކުށް ސާބިތުވި","Proved"],["notguilty","ކުށް ސާބިތުނުވި","Not proved"],["dismissed","ދައުވާ ބާތިލުކުރި","Dismissed"],["withdrawn","ދައުވާ އަނބުރާ ގެނައި","Withdrawn"]],
  civ:[["",""],["granted","ދައުވާ ސާބިތުވި","Granted"],["partly","ބައެއް ސާބިތުވި","Partly granted"],["refused","ދައުވާ ސާބިތުނުވި","Refused"],["withdrawn","ދައުވާ އަނބުރާ ގެނައި","Withdrawn"]]};
const optsOf=L=>L.map(x=>[x[0],x[0]?t(x[1],x[2]):"—"]);
function caseCharges(c,body){
  const crim=c.group==="crim"||c.group==="ord";
  const B=partiesOf(c,"b");
  const rows=c.charges.map((x,i)=>{ const S=async()=>{ await saveSync(c); };
    return h("section",{class:"panel"},h("div",{class:"ph"},h("h2",null,h("span",{class:"n"},String(i+1).padStart(2,"0")),x.no?h("span",{class:"n mut"},x.no):null,h("span",null,x.text?x.text.slice(0,80):t("(ނުލިޔެވޭ)","(blank)"))),
        h("button",{class:"btn sm ghost red",type:"button",onclick:async()=>{ c.charges=c.charges.filter(y=>y.id!==x.id); if(!c.charges.length){ c.offence=""; c.laws=""; } logEv(c,t("ދައުވާ ނަގާލީ: ","Charge removed: ")+x.text); await S(); }},t("ނަގާލުން","Remove"))),
      h("div",{class:"pb fgrid"},
        fld(crim?t("ދައުވާ ނަންބަރު","Charge no."):t("ނަންބަރު","No."),inp(x.no,async v=>{ x.no=v; await S(); },{dir:"ltr"})),
        fld(crim?t("ކުށް","Offence"):t("ދައުވާ / އެދޭ ގޮތް","Claim / relief"),area(x.text,async v=>{ x.text=v; await S(); },2),true),
        fld(t("ގާނޫނު","Law"),inp(x.law,async v=>{ x.law=v; await S(); })),
        fld(t("މާއްދާ","Articles"),inp(x.arts,async v=>{ x.arts=v; await S(); })),
        B.length>1? fld(t("ދައުވާ ލިބޭ ފަރާތް","Against"),sel(x.party,[["",t("ހުރިހާ","All")]].concat(B.map(p=>[p.id,p.name])),async v=>{ x.party=v; await S(); })):null,
        fld(crim?t("ދައުވާއަށް ޖަވާބުދާރީވި ގޮތް","Plea"):t("ދައުވާއަށް ދިން ޖަވާބު","Answer"),sel(x.plea,optsOf(PLEA),async v=>{ x.plea=v; logEv(c,t("ޖަވާބުދާރީވި ގޮތް: ","Plea: ")+kName(PLEA.slice(1),v)+" · "+x.text.slice(0,40)); await S(); })),
        fld(t("ނިންމުން","Verdict"),sel(x.outcome,optsOf(COUT[crim?"crim":"civ"]),async v=>{ x.outcome=v; x.decidedAt=v?isoD(new Date()):""; logEv(c,t("ހުކުމް: ","Verdict: ")+kName(COUT[crim?"crim":"civ"].slice(1),v)+" · "+x.text.slice(0,40)); await S(); })),
        fld(crim?t("އަދަބު","Sentence"):t("ހުކުމްކުރި ގޮތް","Order made"),inp(x.sentence,async v=>{ x.sentence=v; await S(); })))); });
  R(body,h("div",{class:"card bar",style:"justify-content:space-between"},h("span",{class:"mut sm"},crim?t("ކޮންމެ ދައުވާއެއް ވަކިން: ދައުވާ ނަންބަރު، ކުށް، ގާނޫނާއި މާއްދާ، ދައުވާއަށް ޖަވާބުދާރީވި ގޮތް، ހުކުމާއި އަދަބު.","Each charge on its own: number, offence, law and articles, plea, verdict and sentence."):t("ކޮންމެ ދައުވާއެއް ނުވަތަ އެދޭ ގޮތެއް ވަކިން.","Each claim or relief on its own.")),
      h("button",{class:"btn dk sm",type:"button",onclick:async()=>{ c.charges.push(newCharge()); await saveCase(c); }},I("plus"),crim?t("ދައުވާއެއް އިތުރުކުރުން","Charge"):t("ދައުވާއެއް","Claim"))),
    rows.length?rows:h("div",{class:"card empty"},t("އަދި ދައުވާއެއް ރެކޯޑުކޮށްފައެއް ނުވެއެވެ.","No charges yet.")));
}

function caseEvidence(c,body){
  const fs=UI.evF||"all";
  const L=c.evidence.filter(e=>fs==="all"||e.status===fs);
  const cn=id=>{ const i=c.charges.findIndex(x=>x.id===id); return i<0?"":String(i+1); };
  const cnt=k=>c.evidence.filter(e=>e.status===k).length;
  const seg=h("div",{class:"tabs"},[["all",t("ހުރިހާ","All")+" "+c.evidence.length]].concat(ESTAT.map(s=>[s[0],t(s[1],s[2])+" "+cnt(s[0])])).map(([k,tx])=>{ const b=h("button",{type:"button",class:fs===k?"on":""},tx); b.onclick=()=>{ UI.evF=k; caseEvidence(c,body); }; return b; }));
  R(body,
    h("div",{class:"card bar",style:"justify-content:space-between"},seg,h("div",{class:"bar"},h("button",{class:"btn sm",type:"button",onclick:()=>printEvidence(c)},I("doc"),t("ޗާޕުކުރުން","Print")),h("button",{class:"btn dk sm",type:"button",onclick:()=>editEvidence(c,null)},I("plus"),t("ހެއްކެއް","Evidence")))),
    h("section",{class:"panel"},L.length? tbl([t("#","#"),t("ހެކި","Evidence"),t("ބާވަތް","Kind"),t("ސަފުހާ ނަންބަރު","Folio"),t("ހުށަހެޅި ފަރާތް","By"),t("ދައުވާ","Charges"),t("ހާލަތު","Status"),t("ތާރީހު","Date"),""],
      L.map(e=>h("tr",{class:"ev "+e.status},h("td",{class:"n"},String(c.evidence.indexOf(e)+1).padStart(2,"0")),h("td",null,h("b",null,e.label),e.note?h("div",{class:"sm mut"},e.note):null),h("td",null,kName(EKIND,e.kind)),h("td",{class:"n"},e.folio||""),h("td",null,e.by==="b"?roleName(c,"b"):e.by==="c"?t("ކޯޓު","Court"):roleName(c,"a")),
        h("td",{class:"n"},(e.charges||[]).map(cn).filter(Boolean).join("، ")||t("ހުރިހާ","all")),
        h("td",null,sel(e.status,ESTAT.map(s=>[s[0],t(s[1],s[2])]),async v=>{ e.status=v; if(v==="heard"&&!e.at) e.at=isoD(new Date()); logEv(c,kName(ESTAT,v)+": "+e.label); await saveCase(c); })),
        h("td",{class:"n"},e.at?fD(e.at):""),h("td",null,h("button",{class:"btn sm",type:"button",onclick:()=>editEvidence(c,e)},t("ބަދަލުކުރުން","Edit"))))),860)
      : h("div",{class:"empty"},t("ހެއްކެއް ނެތެވެ. ކޮންމެ ހެކިވެރިއަކާއި ހެއްކެއް، ސަފުހާ ނަންބަރާއި، އެ ހެކި ހުށަހަޅަނީ ކޮން ދައުވާއަކަށްކަމާއެކު ލިޔުން.","No evidence listed. Add each witness and exhibit with its folio and the charges it goes to."))),
    h("div",{class:"sm mut"},t("މި ލިސްޓު ހިމެނެނީ ހުކުމް ލިޔާ ބައިތަކާއި އޭއައި ބަލާ ރެކޯޑުގައެވެ.","This list is part of the record the AI and the judgment steps read.")));
}
function editEvidence(c,e){
  const isNew=!e; const q=Object.assign({id:uid(),kind:"wit",label:"",folio:"",by:"a",charges:[],status:"pend",at:"",note:""},e||{});
  const chs=h("div",{class:"bar"},c.charges.map((x,i)=>{ const cb=h("input",{type:"checkbox",checked:(q.charges||[]).includes(x.id)}); cb.onchange=()=>{ q.charges=cb.checked?(q.charges||[]).concat(x.id):(q.charges||[]).filter(y=>y!==x.id); }; return h("label",{class:"bar",style:"gap:4px"},cb,(i+1)+". "+(x.text||"").slice(0,40)); }));
  openModal(mhead(isNew?t("ހެއްކެއް އިތުރުކުރުން","Add evidence"):t("ހެކި","Evidence"),c.no),
    h("div",{class:"fgrid"},fld(t("ހެކި (ނަމާއި ތަފްސީލު)","Evidence (name and detail)"),inp(q.label,v=>q.label=v),true),fld(t("ބާވަތް","Kind"),sel(q.kind,EKIND.map(s=>[s[0],t(s[1],s[2])]),v=>q.kind=v)),
      fld(t("ސަފުހާ ނަންބަރު","Folio"),inp(q.folio,v=>q.folio=v,{dir:"ltr"})),fld(t("ހުށަހެޅި ފަރާތް","Produced by"),sel(q.by,[["a",roleName(c,"a")],["b",roleName(c,"b")],["c",t("ކޯޓު","Court")]],v=>q.by=v)),
      fld(t("ހާލަތު","Status"),sel(q.status,ESTAT.map(s=>[s[0],t(s[1],s[2])]),v=>q.status=v)),fld(t("ހުށަހެޅި / ހެކިބަސް ނެގި ތާރީހު","Date heard"),inp(q.at,v=>q.at=v,{type:"date"}))),
    c.charges.length? fld(t("ހެކި ހުށަހަޅަނީ ކޮން ދައުވާއަކަށް","Goes to which charges (none ticked = all)"),chs,true):null,
    fld(t("ނޯޓު (މިސާލު: ހާޒިރުނުވި ސަބަބު، ބުނި ކަމުގެ ހުލާސާ)","Note (e.g. why absent, what was said)"),area(q.note,v=>q.note=v,3),true),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ if(!q.label.trim()){ toast(t("ހެކި ލިޔުން ލާޒިމުވެއެވެ.","Enter the evidence.")); return; } if(isNew){ c.evidence.push(q); logEv(c,t("ހެކީގެ ލިސްޓަށް އިތުރުކުރީ: ","Evidence listed: ")+q.label); } else Object.assign(e,q); closeModal(); await saveCase(c); }},t("ރައްކާކުރުން","Save")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel")),
      !isNew?h("button",{class:"btn ghost red",type:"button",onclick:async()=>{ c.evidence=c.evidence.filter(x=>x.id!==e.id); closeModal(); await saveCase(c); }},t("ނަގާލުން","Remove")):null));
}
function evidenceText(c){ return c.evidence.map((e,i)=>(i+1)+". "+e.label+" ("+kName(EKIND,e.kind)+(e.folio?"، ސަފުހާ "+e.folio:"")+"): "+kName(ESTAT,e.status)+(e.at?" "+e.at:"")+(e.note?" · "+e.note:"")).join("\n"); }

/* the hearing-by-hearing progress table */
function progressRows(c){
  const H=(c.hearings||[]).slice().sort((a,b)=>D(a.at)-D(b.at));
  return H.map((x,i)=>{ const nx=H[i+1]; const a=x.att||{};
    return {x,date:x.at,kind:DVU((HK[x.kind]||[x.kind])[0]),what:x.outcome||(x.minutes||"").split("\n").filter(Boolean)[0]||(x.status==="sched"?t("ތާވަލުކޮށްފައި","Scheduled"):""),
      att:[a.a&&roleName(c,"a"),a.b&&roleName(c,"b"),a.law&&t("ވަކީލު","Counsel")].filter(Boolean).join("، "),cust:a.cust,why:x.adjWhy||"",next:nx?nx.at:"",status:x.status}; });
}
function caseProgress(c,body){
  const L=progressRows(c);
  R(body,h("div",{class:"card bar",style:"justify-content:space-between"},h("span",{class:"sm mut"},t("ކޮންމެ އަޑުއެހުމެއް ވަކި ސަތަރެއްގައި. ބަދަލުކުރެވޭނީ އަޑުއެހުން ހުޅުވައިގެންނެވެ.","One row per hearing. Change a row by opening its hearing.")),
      h("div",{class:"bar"},h("button",{class:"btn sm",type:"button",onclick:()=>printProgress(c)},I("doc"),t("ޗާޕުކުރުން","Print")),h("button",{class:"btn sm dk",type:"button",onclick:()=>addHearing(c)},I("plus"),t("އަޑުއެހުމެއް ތާވަލުކުރުން","Hearing")))),
    h("section",{class:"panel"},L.length? tbl(["#",t("ތާރީހު","Date"),t("އަޑުއެހުން","Hearing"),t("ހިނގި ގޮތް","What happened"),t("ހާޒިރުވި","Attended"),t("ބަންދުގައި","In custody"),t("ފަސްކުރި ސަބަބު","Why adjourned"),t("ދެން ތާރީހު","Next date"),""],
      L.map((r,i)=>h("tr",{class:r.status==="adj"?"adj":""},h("td",{class:"n"},i+1),h("td",{class:"n"},fDT(r.date)),h("td",null,r.kind),h("td",null,r.what),h("td",null,r.att),h("td",null,r.cust?t("އާނ","Yes"):""),h("td",null,r.why),h("td",{class:"n"},r.next?fD(r.next):""),
        h("td",null,h("button",{class:"btn sm",type:"button",onclick:()=>runHearing(c.id,r.x.id)},t("ހުޅުވުން","Open"))))),900)
      : h("div",{class:"empty"},t("އަޑުއެހުމެއް ނެތް.","No hearings."))));
}

function caseApps(c,body){
  R(body,h("div",{class:"card bar",style:"justify-content:space-between"},h("span",{class:"sm mut"},t("ފަރާތްތަކުން ހުށަހަޅާ ކޮންމެ ހުށަހެޅުމެއް: ހުށަހެޅި ފަރާތާއި ތާރީހު، އަނެއް ފަރާތުގެ ޖަވާބާއި ކޯޓުން ނިންމި ގޮތް.","Each application or motion: who, when, the response and the decision.")),h("button",{class:"btn dk sm",type:"button",onclick:()=>editApp(c,null)},I("plus"),t("ހުށަހެޅުމެއް","Application"))),
    h("section",{class:"panel"},c.apps.length? tbl([t("ތާރީހު","Filed"),t("ބާވަތް","Kind"),t("ހުށަހެޅި ފަރާތް","By"),t("ހުށަހެޅުން","Application"),t("ހާލަތު","Status"),""],
      c.apps.slice().sort((a,b)=>D(b.filedAt)-D(a.filedAt)).map(a=>h("tr",null,h("td",{class:"n"},fD(a.filedAt)),h("td",null,kName(AKIND,a.kind)),h("td",null,a.by==="b"?roleName(c,"b"):a.by==="c"?t("ކޯޓު","Court"):roleName(c,"a")),h("td",null,(a.text||"").slice(0,140)),
        h("td",null,h("span",{class:"pill "+(a.status==="pend"?"due":a.status==="granted"?"done":"ok")},kName(ASTAT,a.status)),a.decidedAt?h("div",{class:"sm mut"},fD(a.decidedAt)):null),h("td",null,h("button",{class:"btn sm",type:"button",onclick:()=>editApp(c,a)},t("ހުޅުވުން","Open"))))),760)
      : h("div",{class:"empty"},t("ހުށަހެޅުމެއް ނެތެވެ.","No applications."))));
}
function editApp(c,a){
  const isNew=!a; const q=Object.assign({id:uid(),kind:"bail",by:"b",filedAt:isoD(new Date()),text:"",response:"",status:"pend",decidedAt:"",reasons:""},a||{});
  openModal(mhead(isNew?t("ހުށަހެޅުމެއް","New application"):kName(AKIND,q.kind),c.no),
    h("div",{class:"fgrid"},fld(t("ބާވަތް","Kind"),sel(q.kind,AKIND.map(s=>[s[0],t(s[1],s[2])]),v=>q.kind=v)),fld(t("ހުށަހެޅި ފަރާތް","By"),sel(q.by,[["a",roleName(c,"a")],["b",roleName(c,"b")],["c",t("ކޯޓު","Court")]],v=>q.by=v)),fld(t("ހުށަހެޅި ތާރީހު","Filed on"),inp(q.filedAt,v=>q.filedAt=v,{type:"date"}))),
    fld(t("ހުށަހެޅުން","Application"),area(q.text,v=>q.text=v,3),true),fld(t("އަނެއް ފަރާތުގެ ޖަވާބު","Response"),area(q.response,v=>q.response=v,3),true),
    h("div",{class:"fgrid"},fld(t("ނިންމުން","Decision"),sel(q.status,ASTAT.map(s=>[s[0],t(s[1],s[2])]),v=>q.status=v)),fld(t("ނިންމި ތާރީހު","Decided on"),inp(q.decidedAt,v=>q.decidedAt=v,{type:"date"}))),
    fld(t("ނިންމުމުގެ ސަބަބު","Reasons"),area(q.reasons,v=>q.reasons=v,3),true),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ if(q.status!=="pend"&&!q.decidedAt) q.decidedAt=isoD(new Date());
        if(isNew){ c.apps.push(q); logEv(c,t("ކޯޓަށް ހުށަހެޅުމެއް ހުށަހެޅީ: ","Application filed: ")+kName(AKIND,q.kind)); } else { if(a.status!==q.status) logEv(c,t("ހުށަހެޅުމާމެދު ނިންމީ: ","Application decided: ")+kName(AKIND,q.kind)+" · "+kName(ASTAT,q.status)); Object.assign(a,q); }
        closeModal(); await saveCase(c); }},t("ރައްކާކުރުން","Save")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel")),
      q.status!=="pend"? h("button",{class:"btn",type:"button",onclick:()=>{ closeModal(); orderForm(c,null,{kind:q.kind}); }},I("pen"),t("އަމުރެއް ނެރުން","Issue an order")):null,
      !isNew?h("button",{class:"btn ghost red",type:"button",onclick:async()=>{ c.apps=c.apps.filter(x=>x.id!==a.id); closeModal(); await saveCase(c); }},t("ފުހެލުން","Delete")):null));
}

function caseTasks(c,body){
  const L=tasksOf(c);
  const mt=h("input",{class:"inp",placeholder:t("މަސައްކަތް","Task")}), md=h("input",{class:"inp",type:"datetime-local"});
  const row=d=>{ const cb=h("input",{type:"checkbox",checked:d.done,"aria-label":t("ފުރިހަމަވި","Done")}); cb.onchange=()=>setTaskDone(c,d,cb.checked);
    return h("div",{class:"bar",style:"justify-content:space-between;opacity:"+(d.done?.55:1)},h("label",{class:"bar",style:"gap:10px"},cb,h("span",null,h("b",null,d.title),h("div",{class:"cite"},fDT(d.due)+(d.cite?" · "+d.cite:"")+" · "+(d.manual?t("ފަނޑިޔާރު ކަނޑައެޅި","own"):d.office?t("ކޯޓުގެ މަސައްކަތް","court task"):t("ގާނޫނީ މުއްދަތު","statutory"))))),h("span",{class:"pill "+(d.done?"done":urg(d.due))},d.done?t("ފުރިހަމަވި","Done"):whenTxt(d.due))); };
  R(body,panel("check",t("މަސައްކަތްތަކާއި މުއްދަތުތައް","Tasks and time limits"),null,
      h("p",{class:"sm mut",style:"margin:0 0 8px"},t("ގާނޫނީ މުއްދަތުތަކާއި ކޯޓުގެ މަސައްކަތްތައް ހިސާބުކުރެވެނީ މައްސަލައިގެ ރެކޯޑުންނެވެ. މަސައްކަތު ދުވަސް ގުނާއިރު ބަންދު ދުވަސްތައް ނުގުނޭނެއެވެ.","Statutory limits and court tasks are worked out from the record. Working days skip days off.")),
      L.length? h("div",{class:"list"},L.map(row)): h("div",{class:"empty"},t("މަސައްކަތެއް ނެތެވެ.","No tasks.")),
      h("h3",{style:"margin:14px 0 6px"},t("މަސައްކަތެއް އިތުރުކުރުން","Add a task")),h("div",{class:"fgrid"},mt,md),h("button",{class:"btn sm",style:"margin-top:8px",type:"button",onclick:async()=>{ if(!mt.value||!md.value){ toast(t("މަސައްކަތާއި ތާރީހު ލިޔުން ލާޒިމުވެއެވެ.","Enter both.")); return; } c.manualDl=c.manualDl||[]; c.manualDl.push({id:uid(),title:mt.value,due:md.value,cite:"",done:false}); await saveCase(c); }},I("plus"),t("އިތުރުކުރުން","Add"))),
    datesPanel(c));
}
/* the key dates the limits are worked out from */
function datesPanel(c){
  const dd=datesFor(c); c.dates=c.dates||{};
  const grid=h("div",{class:"fgrid"},dd.map(([k,l,ty,en])=>dateField(c.dates,k,en?t(l,en):l,ty,async v=>{ c.dates[k]=v; logEv(c,l+": "+(v||"—")); await saveCase(c); })));
  if(c.type==="trial") grid.appendChild(fld("އިބްތިދާއީ އަޑުއެހުމުގައި އިއުތިރާފުވި",sel(c.dates.prelimConfessed?"1":"",[["","ނޫން / ނޭނގޭ"],["1","އާނ"]],async v=>{ c.dates.prelimConfessed=!!v; await saveCase(c); })));
  return panel("cal",t("ތާރީހުތައް","Key dates"),null,grid);
}

function caseEvents(c,body){
  const L=(c.timeline||[]).slice().sort((a,b)=>D(b.at)-D(a.at));
  R(body,panel("clock",t("ހިނގި ކަންތައްތައް","Events"),h("span",{class:"sm mut"},L.length),
    L.length? h("div",{class:"tl"},L.map(x=>h("div",{class:"tli"},h("div",{class:"n mut sm"},fDT(x.at)),h("div",null,x.text)))): h("div",{class:"empty"},t("ނެތް.","None."))));
}

/* when a judge must step aside, and how: JSC regulation 2026/R-35 (arts 3, 4, 6, 8), Magistrate Courts Regulation arts 23, 24 */
const RECUSE_KIN=[["އަނބިމީހާ ނުވަތަ ފިރިމީހާ","Wife or husband"],["މައިންބަފައިން، ދޮންމަންމައާއި ދޮންބައްޕަ ވެސް","Parents, step-parents too"],["ދަރިންނާއި، ދޮންދަރިންނާއި، އެމީހުންގެ ދަރިން","Children, stepchildren, and their children"],["ކާފައާއި މާމަ، ދޮން ކާފައާއި ދޮން މާމަ ވެސް","Grandparents, step-grandparents too"],["އެއްބަނޑު ނުވަތަ އެއްބަފާ އަހުންނާއި އުހުތުންނާއި، އެމީހުންގެ ދަރިން","Brothers and sisters, full or half, and their children"],["ބޮޑުބޭބޭއިންނާއި ބޮޑުދައިތައިން","Uncles and aunts"],["ދެބެންގެ ދެދަރިން","First cousins"],["ޅީދަރިންނާއި ދަނބިދަރިން","Sons-in-law and daughters-in-law"],["ބަފާބެއާއި މައިދައިތަ","Parents-in-law"],["ޅިޔަން ފަހަރިން","Brothers-in-law and sisters-in-law"],["ފޮސްޓަރ ނުވަތަ ގާނޫނީ ބެލެނިވެރިއެއްގެ ގޮތުން ބަލާ ކުދިން","Children you care for as foster parent or legal guardian"],["ޝަރުއީގޮތުން ބަލަދުއެރުމުގެ ހާލަތެއް އުފަންވެފައިވާ މީހުން (މިއީ ގަވާއިދުގެ ލަފުޒެވެ. މުރާދު ސާފުނުވާނަމަ އިސް މެޖިސްޓްރޭޓާ ސުވާލުކުރުން)","Item 12, \u201cޝަރުއީގޮތުން ބަލަދުއެރުމުގެ ހާލަތެއް އުފަންވެފައިވާ މީހުން\u201d: we are not sure of its meaning, so ask the chief magistrate"],["ތިމާގެ މީހަކަށް ނުވިޔަސް، އެއްގޭގައި އެކުގައި ދިރިއުޅޭ މީހުން","People who live in the same home as you, related or not"]];
const RECUSE_LINK=[["ކުރިން އެ މައްސަލައިގައި ވަކާލާތުކޮށްދީ، ގާނޫނީ ލަފާދީ، ނުވަތަ ހެއްކެއްގެ ގޮތުގައި ހާޒިރުވެފައިވުން","You acted as a lawyer in this case, gave legal advice on it, or were a witness in it"],["މަތީގައިވާ ތިމާގެ މީހަކު މައްސަލައިގައި ގާނޫނީ ވަކީލެއްގެ ގޮތުގައި ހާޒިރުވުން","One of the people above appears in it as a lawyer"],["ތިބާއަށް ނުވަތަ އާއިލާގެ މެންބަރަކަށް އެ މައްސަލައިން ސީދާ މަންފާއެއް ނުވަތަ ގެއްލުމެއް އޮތުން","You or a family member stands to gain or lose directly"],["މައްސަލައިގެ ފަރާތަކާއެކު ނުނިމިވާ މާލީ މުއާމަލާތެއް އޮތުން. މާލީ އިދާރާތަކާއި، ދައުލަތުގެ އިދާރާތަކާއި، ސަރުކާރު ހިއްސާވާ ކުންފުނިތަކާއެކު ކޮށްފައިވާ މުއާމަލާތް ނުހިމެނެއެވެ","You have an unfinished money matter with a party, such as a loan. Dealings with banks and other financial institutions, State institutions and companies the government has a share in do not count"],["މުސްތަގިއްލުކަމާއެކު ނިންމިދާނެކަމަށް ތިބާއަށް ނުވަތަ ސަބަބުވެރި މީހަކަށް ގަބޫލުނުކުރެވުން","You do not accept, or a reasonable person would not accept, that you can decide it independently"]];
const RECUSE_STEPS=[["ލިޔުމުން އެދި ހުށަހަޅާ، ސަބަބު ތަފްސީލުކޮށް. ހުށަހަޅާނީ ޖުޑީޝަލް ދާއިރާގެ އިސް މެޖިސްޓްރޭޓަށެވެ. އިސް މެޖިސްޓްރޭޓު ތަނާޒުލުވާނަމަ، ޖުޑީޝަލް ސަރވިސް ކޮމިޝަނަށެވެ.","Ask in writing, with detailed reasons, to the chief magistrate of the judicial division. The chief magistrate asks the Judicial Service Commission."],["ގޮތެއް ނިންމާނީ 3 މަސައްކަތު ދުވަހުގެ ތެރޭގައެވެ. ބަންދުގެ މައްސަލަތަކާއި ކޯޓު އަމުރަށް އެދޭ މައްސަލަތަކުގައި ވެސް މިގޮތަށެވެ.","The decision comes within 3 working days. The same goes for detention matters and requests for court orders."],["ތަނާޒުލުވެވޭނީ ހުއްދަ ލިޔުމުން ލިބުމުންނެވެ. އެ ލިޔުން މައްސަލައިގެ ފައިލަށް ލާ.","You step aside only once written permission arrives. Put it on the case file."],["އިސް މެޖިސްޓްރޭޓު މައްސަލަ ހަވާލުކުރާނީ އެ ކޯޓުގެ އެހެން މެޖިސްޓްރޭޓަކާއެވެ. ނެތްނަމަ ދާއިރާގެ އެހެން މެޖިސްޓްރޭޓަކާއެވެ. އެވެސް ނެތްނަމަ ޖުޑީޝަލް ސަރވިސް ކޮމިޝަނުން ނިންމައެވެ.","The chief magistrate gives the case to another magistrate of the same court; if there is none, to another in the division; if none there either, the Judicial Service Commission decides."]];
function recusalGuide(title,open){
  const L=(A,tag)=>h(tag||"ul",{class:"rec-l"},A.map(x=>h("li",null,t(x[0],x[1]))));
  const d=h("details",{class:"art rec-g"},h("summary",null,I("book")," ",title||t("ތަނާޒުލުވާންޖެހޭ ހާލަތްތަކާއި އެކަން ކުރާނެ ގޮތް","When you must step aside, and how")),
    h("h4",null,t("މި މީހުން މައްސަލައިގައި ހިމެނޭނަމަ ތަނާޒުލުވާންވާނެ","Step aside if any of these people is in the case")),L(RECUSE_KIN,"ol"),
    h("h4",null,t("މި ގުޅުންތަކުން ގުޅުމެއް އޮތްނަމަ ވެސް","Also if you have one of these links to it")),L(RECUSE_LINK),
    h("h4",null,t("ކުރާނެ ގޮތް","What to do")),L(RECUSE_STEPS,"ol"),
    scrCite("2026-R-35:3,4,6 2026-R-60:23,24 13-2010:40-3"));
  d.open=!!open; return d; }
function caseRecusals(c,body){
  const j=h("input",{class:"inp"}), to=h("input",{class:"inp"}), why=h("input",{class:"inp"}), at=h("input",{class:"inp",type:"date",value:isoD(new Date())}), perm=h("input",{class:"inp",type:"date"});
  const hits=conflictsOf(c);
  R(body,panel("flag",t("ފަނޑިޔާރު ތަނާޒުލުވުމާއި މައްސަލަ ތަހުވީލުކުރުން","Recusals and transfers"),null,
    hits.length?h("div",{class:"note"},t("ތިބާގެ ލިސްޓުގައިވާ ނަމެއް މި މައްސަލައިގައި އެބައޮތް: ","Someone on your own list is in this case: ")+hits.join("، ")):null,
    c.recusals.length? h("div",{class:"list"},c.recusals.map(r=>h("div",null,h("b",null,r.judge+(r.to?" → "+r.to:"")),h("div",{class:"sm mut"},fD(r.at)+(r.reason?" · "+r.reason:"")+" · "+(r.perm?t("ލިޔުމުން ހުއްދަ ލިބުނު ތާރީހު: ","Written permission: ")+fD(r.perm):t("ލިޔުމުން ލިބުނު ހުއްދައެއް ރެކޯޑުކޮށްފައެއް ނެތް","No written permission recorded")))))): h("div",{class:"mut sm"},t("ނެތް.","None.")),
    recusalGuide(null,!c.recusals.length),
    h("div",{class:"fgrid",style:"margin-top:12px"},fld(t("ތަނާޒުލުވި ފަނޑިޔާރު","Judge who stepped aside"),j),fld(t("މައްސަލަ ހަވާލުކުރެވުނު ފަނޑިޔާރު","Judge who took the case"),to),fld(t("ސަބަބު","Reason"),why),fld(t("ލިޔުމުން ހުއްދަ ލިބުނު ތާރީހު","Date of the written permission"),perm),fld(t("ތަނާޒުލުވި ތާރީހު","Date of stepping aside"),at)),
    h("button",{class:"btn sm",style:"margin-top:8px",type:"button",onclick:async()=>{ if(!j.value.trim()){ toast(t("ފަނޑިޔާރުގެ ނަން ލިޔުން ލާޒިމުވެއެވެ.","Enter the judge.")); return; } c.recusals.push({id:uid(),judge:j.value.trim(),to:to.value.trim(),reason:why.value.trim(),at:at.value,perm:perm.value}); if(to.value.trim()) c.judge=to.value.trim(); logEv(c,t("މައްސަލަ އެހެން ފަނޑިޔާރަކާ ހަވާލުކުރެވުނު: ","Judge changed: ")+j.value.trim()+" → "+to.value.trim()); await saveCase(c); }},I("plus"),t("ރެކޯޑުކުރުން","Record"))));
}

/* documents and evidence: one place for drafted papers and stored originals, by section and source */
function caseRecords(c,body){
  const fs=UI.recSec||"all", fsrc=UI.recSrc||"all";
  const items=(c.docs||[]).map(d=>({k:"doc",o:d,sec:d.sec,src:d.src,at:d.updated,name:d.title})).concat((c.files||[]).map(f=>({k:"file",o:f,sec:f.sec,src:f.src,at:(f.versions[f.versions.length-1]||{}).at,name:f.name})));
  const L=items.filter(x=>(fs==="all"||x.sec===fs)&&(fsrc==="all"||x.src===fsrc)).sort((a,b)=>String(a.sec).localeCompare(String(b.sec))||D(b.at)-D(a.at));
  const cnt=k=>items.filter(x=>x.sec===k).length;
  const secs=h("div",{class:"tabs"},[["all",t("ހުރިހާ","All")+" "+items.length]].concat(DSEC.filter(s=>cnt(s[0])).map(s=>[s[0],t(s[1],s[2])+" "+cnt(s[0])])).map(([k,tx])=>{ const b=h("button",{type:"button",class:fs===k?"on":""},tx); b.onclick=()=>{ UI.recSec=k; caseRecords(c,body); }; return b; }));
  const srcs=h("div",{class:"tabs"},[["all",t("ހުރިހާ މަސްދަރެއް","Any source")]].concat(DSRC.map(s=>[s[0],t(s[1],s[2])])).map(([k,tx])=>{ const b=h("button",{type:"button",class:fsrc===k?"on":""},tx); b.onclick=()=>{ UI.recSrc=k; caseRecords(c,body); }; return b; }));
  const fi=h("input",{type:"file",multiple:true,style:"display:none"});
  fi.onchange=async()=>{ for(const f of fi.files){ try{ const r=await storeOriginal(c,f); if(r){ r.sec=fs==="all"?"case":fs; r.src=fsrc==="all"?"init":fsrc; } }catch(e){ console.error(e); toast(t("ރައްކާ ނުކުރެވުނު: ","Could not store: ")+f.name); } } await saveCase(c); };
  const pdfs=items.filter(x=>x.k==="file"&&/\.pdf$/i.test(x.name)&&(fs==="all"||x.sec===fs));
  R(body,
    h("div",{class:"card",style:"display:flex;flex-direction:column;gap:8px"},h("div",{class:"bar",style:"justify-content:space-between"},secs,
        h("div",{class:"bar"},pdfs.length>1?h("button",{class:"btn sm",type:"button",onclick:()=>mergePdfs(c,pdfs.map(x=>x.o))},I("clip"),t("PDF އެއްކުރުން","Merge PDF")+" ("+pdfs.length+")"):null,
          h("button",{class:"btn sm",type:"button",onclick:async()=>{ const d=await newDocFromText(c,"ލިޔުމެއް","note","",false); d.sec=fs==="all"?"case":fs; d.src="court"; await saveCase(c); openDoc(c.id,d.id); }},I("pen"),t("ލިޔުމެއް","Write")),
          h("label",{class:"btn dk sm"},I("upload"),t("އަޕްލޯޑު","Upload"),fi))),srcs),
    h("section",{class:"panel"},L.length? tbl([t("ނަން","Name"),t("ބައި","Section"),t("މަސްދަރު","Source"),t("ސަފުހާ ނަންބަރު","Folio"),t("ލިޔުމުގެ ނަންބަރު","Ref."),t("ތާރީހު","Date"),""],
      L.map(x=>h("tr",null,h("td",null,h("b",null,x.name)," ",x.k==="doc"?docChip(x.o):h("span",{class:"chip gr"},(x.o.versions||[]).length>1?(x.o.versions.length+" "+t("ވާޝަން","versions")):t("އަސްލު","original"))),
        h("td",null,secName(x.sec)),h("td",null,srcName(x.src)),h("td",{class:"n"},x.o.folio||""),h("td",{class:"n"},x.o.ref||""),h("td",{class:"n"},fD(x.at)),
        h("td",null,h("div",{class:"bar",style:"gap:4px;flex-wrap:nowrap"},x.k==="doc"? h("button",{class:"btn sm",type:"button",onclick:()=>openDoc(c.id,x.o.id)},t("ހުޅުވުން","Open")): h("button",{class:"btn sm",type:"button",onclick:()=>downloadOriginal(x.o,x.o.versions[x.o.versions.length-1])},I("down")),
          h("button",{class:"btn sm ghost",type:"button",title:t("ބައި، ސަފުހާ ނަންބަރު","Section, folio"),onclick:()=>editRecMeta(c,x.o)},I("pen")))))),820)
      : h("div",{class:"empty"},t("ލިޔުމެއް ނެތެވެ.","No documents."))));
}
function editRecMeta(c,o){
  const q={sec:o.sec,src:o.src,folio:o.folio||"",ref:o.ref||""};
  openModal(mhead(t("ލިޔުމުގެ ތަފްސީލު","Document details"),o.title||o.name),
    h("div",{class:"fgrid"},fld(t("ބައި","Section"),sel(q.sec,DSEC.map(s=>[s[0],t(s[1],s[2])]),v=>q.sec=v)),fld(t("މަސްދަރު","Source"),sel(q.src,DSRC.map(s=>[s[0],t(s[1],s[2])]),v=>q.src=v)),
      fld(t("ސަފުހާ ނަންބަރު (މިސާލު: 12-18)","Folio (e.g. 12-18)"),inp(q.folio,v=>q.folio=v,{dir:"ltr"})),fld(t("ލިޔުމުގެ ނަންބަރު","Reference no."),inp(q.ref,v=>q.ref=v,{dir:"ltr"}))),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ Object.assign(o,q); closeModal(); await saveCase(c); }},t("ރައްކާކުރުން","Save")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
async function mergePdfs(c,files){
  try{
    if(!window.PDFLib) await loadScript("lib/pdf-lib.min.js");
    toast(t("PDF އެއްކުރަނީ…","Merging…"),20000);
    const out=await PDFLib.PDFDocument.create();
    for(const f of files){ const v=f.versions[f.versions.length-1]; let b=await fetch("/_blob/"+v.asset).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); });
      const src=await PDFLib.PDFDocument.load(b,{ignoreEncryption:true}); const pages=await out.copyPages(src,src.getPageIndices()); pages.forEach(p=>out.addPage(p)); }
    const bytes=await out.save(); const blob=new Blob([bytes],{type:"application/pdf"});
    const name=(String(c.no||"case").replace(/[\/\\]/g,"-"))+"_bundle.pdf";
    await saveBlobAs(name,blob);
    toast(t("އެއްކުރެވިއްޖެ.","Merged."));
  }catch(e){ console.error(e); toast(t("PDF އެއް ނުކުރެވުނު.","Could not merge the PDFs.")); }
}

/* ======================================================================
   Fill-in court orders: the court's standard forms, filled from the case, not written by the AI
   ====================================================================== */
const ORDER_TPL={
  produce:{dv:"ބަންދުގައި ބަހައްޓައިގެން ކޯޓަށް ހާޒިރުކުރުމުގެ އަމުރު",en:"Production order",to:true,f:[["appearAt","ހާޒިރުކުރަންވީ ތާރީހާއި ގަޑި","dt"],["hearing","ޝަރީއަތުގެ މަޖިލިސް","text","މި މައްސަލައިގެ ޝަރީއަތުގެ މަޖިލިސް"],["reason","ސަބަބު","area",""]],
    body:"މަތީގައި ބަޔާންކޮށްފައިވާ ފަރާތް، {{appearAt}} ގައި ބާއްވާ {{hearing}} އަށް، ބަންދުގައި ބަހައްޓައިގެން މި ކޯޓަށް ހާޒިރުކުރުމަށް {{to}} އަށް އަމުރުކުރަމެވެ.\n{{reason}}"},
  summons:{dv:"ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު",en:"Summons",f:[["appearAt","ހާޒިރުވާންވީ ތާރީހާއި ގަޑި","dt"],["hearing","ޝަރީއަތުގެ މަޖިލިސް","text","މި މައްސަލައިގެ ޝަރީއަތުގެ މަޖިލިސް"]],
    body:"މަތީގައި ބަޔާންކޮށްފައިވާ މައްސަލައާ ގުޅިގެން، {{appearAt}} ގައި ބާއްވާ {{hearing}} އަށް މި ކޯޓަށް ހާޒިރުވުމަށް އަމުރުކުރަމެވެ. މި އަމުރު ރައްދުވުމަށްފަހު، މަގްބޫލު އުޒުރެއް ނެތި ކޯޓަށް ހާޒިރުނުވެއްޖެނަމަ، ބަންދުގައި ބަހައްޓައިގެން ކޯޓަށް ހާޒިރުކުރުމުގެ އިޚްތިޔާރު ފަނޑިޔާރަށް ލިބިގެންވެއެވެ."},
  release:{dv:"ބަންދުން ދޫކުރުމުގެ އަމުރު",en:"Release order",to:true,f:[["when","ދޫކުރަންވީ ވަގުތު","text","މި އަމުރު ލިބުމާއެކު"],["reason","ސަބަބު","area",""]],
    body:"ކުށުގެ ތުހުމަތުގައި ބަންދުކޮށްފައިވާ، މަތީގައި ބަޔާންކޮށްފައިވާ ފަރާތް، {{when}} ބަންދުން ދޫކޮށްލުމަށް {{to}} އަށް އަމުރުކުރަމެވެ.\n{{reason}}"},
  bailcond:{dv:"ޝަރުތުކޮށް ބަންދުން ދޫކުރުމުގެ އަމުރު",en:"Release on conditions",to:true,f:[["conditions","ޝަރުތުތައް","area","1. ކޯޓުން ހާޒިރުވުމަށް އަންގާ ކޮންމެ ފަހަރަކު ކޯޓަށް ހާޒިރުވުން.\n2. މި މައްސަލައިގެ ހެކިންނާ ގުޅުމެއް ނުބެހެއްޓުން.\n3. ކޯޓުގެ ހުއްދައެއް ނެތި ރަށުން ބޭރަށް ނުފުރުން."],["bond","ކަފާލަތުގެ ފައިސާ (ރުފިޔާ)","text",""]],
    body:"ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނުގެ 60 ވަނަ މާއްދާގެ (ރ) ގެ ދަށުން، ކުށުގެ ތުހުމަތުގައި ބަންދުކޮށްފައިވާ، މަތީގައި ބަޔާންކޮށްފައިވާ ފަރާތް، ތިރީގައިވާ ޝަރުތުތަކާއެކު ބަންދުން ދޫކޮށްލުމަށް {{to}} އަށް އަމުރުކުރަމެވެ.\n{{conditions}}\n{{bond}}\nމި ޝަރުތުތަކާ ޚިލާފުވެއްޖެނަމަ، މި މައްސަލައިގައި އެ ފަރާތް ބަންދުކުރުމުގެ އިޚްތިޔާރު ފަނޑިޔާރަށް ލިބިގެންވެއެވެ."},
  passhold:{dv:"ޕާސްޕޯޓު ނުވަތަ ޓްރެވަލް ޑޮކިއުމަންޓް ހިފެހެއްޓުމާއި ފުރުން މަނާކުރުމުގެ އަމުރު",en:"Passport hold and travel ban",to:true,f:[["until","މުއްދަތު","text","މި މައްސަލަ ނިމެންދެން"],["reason","ސަބަބު","area",""]],
    body:"ޖިނާއީ ކުށެއްގެ ތުހުމަތާ ގުޅިގެން، މަތީގައި ބަޔާންކޮށްފައިވާ ފަރާތުގެ ޕާސްޕޯޓު ނުވަތަ ޓްރެވަލް ޑޮކިއުމަންޓް {{until}} ހިފަހައްޓައި، އެ ފަރާތް ދިވެހިރާއްޖެއިން ބޭރަށް ފުރުން މަނާކުރުމަށް {{to}} އަށް އަމުރުކުރަމެވެ. މި އަމުރުގެ ކޮޕީއެއް މޯލްޑިވްސް އިމިގްރޭޝަނަށާއި، އަމުރު ނިސްބަތްވާ ފަރާތަށް ރައްދުކުރަންވާނެއެވެ.\n{{reason}}"},
  passrel:{dv:"ޕާސްޕޯޓު ނުވަތަ ޓްރެވަލް ޑޮކިއުމަންޓް ދޫކުރުމުގެ އަމުރު",en:"Passport release",to:true,f:[["refOrder","ހިފެހެއްޓުމުގެ އަމުރުގެ ނަންބަރު","text",""]],
    body:"މި ކޯޓުގެ {{refOrder}} ނަންބަރުގެ އަމުރުގެ ދަށުން ހިފަހައްޓާފައިވާ، މަތީގައި ބަޔާންކޮށްފައިވާ ފަރާތުގެ ޕާސްޕޯޓު ނުވަތަ ޓްރެވަލް ޑޮކިއުމަންޓް އެ ފަރާތާ ހަވާލުކުރުމަށާއި، އެ ފަރާތް ފުރުން މަނާކުރުން ނިމުމަކަށް ގެނައުމަށް {{to}} އަށް އަމުރުކުރަމެވެ. މި އަމުރުގެ ކޮޕީއެއް މޯލްޑިވްސް އިމިގްރޭޝަނަށް ރައްދުކުރަންވާނެއެވެ."},
  undertake:{dv:"ޝަރުތުކޮށް ބަންދުން ދޫކުރެވޭ ފަރާތުގެ އިގްރާރު",en:"Undertaking to keep conditions",sign:true,f:[["conditions","ޝަރުތުތައް","area","1. ކޯޓުން ހާޒިރުވުމަށް އަންގާ ކޮންމެ ފަހަރަކު ކޯޓަށް ހާޒިރުވުން.\n2. މި މައްސަލައިގެ ހެކިންނާ ގުޅުމެއް ނުބެހެއްޓުން."]],
    body:"އަހަރެން، މަތީގައި ބަޔާންކޮށްފައިވާ ފަރާތް، ތިރީގައިވާ ޝަރުތުތަކަށް ތަބާވާނެކަމަށް އިގްރާރުވަމެވެ.\n{{conditions}}\nމި ޝަރުތުތަކާ ޚިލާފުވެއްޖެނަމަ، މި މައްސަލައިގައި އަހަރެން ބަންދުކުރުމުގެ އިޚްތިޔާރު ފަނޑިޔާރަށް ލިބިގެންވާކަން އަހަރެންނަށް އެނގެއެވެ."},
  annul:{dv:"ކޯޓުން ނެރެފައިވާ އަމުރެއް ބާތިލުކުރުމުގެ އަމުރު",en:"Order setting aside an order",to:true,f:[["refOrder","ބާތިލުކުރާ އަމުރުގެ ނަންބަރު","text",""],["refDate","އެ އަމުރު ނެރުނު ތާރީހު","d"],["reason","ސަބަބު","area",""]],
    body:"މި ކޯޓުން {{refDate}} ގައި ނެރުނު {{refOrder}} ނަންބަރުގެ އަމުރު، މި އަމުރު ނެރުނު ތާރީހުން ފެށިގެން ބާތިލުކުރަމެވެ. މި އަމުރު ތަންފީޒުކުރުމަށް {{to}} އަށް އަންގަމެވެ.\n{{reason}}"}
};
/* the forms that fit the case: a protection order's own forms (only: its type) are for that kind of case, which takes no others but these two */
const orderKeys=c=>Object.keys(ORDER_TPL).filter(k=>protCase(c)?(ORDER_TPL[k].only||"").split(" ").includes(c.type)||k==="summons"||k==="annul":!ORDER_TPL[k].only||ORDER_TPL[k].only.split(" ").includes(c.type));
const AUTH_DEFAULT="ދިވެހި ފުލުހުންގެ ހިދުމަތް";
function tplOf(k){ const T=ORDER_TPL[k]; const o=(Store.settings.orderTpl||{})[k]; return o&&o.body?Object.assign({},T,{body:o.body,approved:o.approved}):T&&Object.assign({},T,{approved:APPROVED}); }
function orderFill(c,o){
  const T=tplOf(o.tpl); const v=Object.assign({},o.fields,{to:o.to||AUTH_DEFAULT});
  (T.f||[]).forEach(([k,,ty])=>{ if(ty==="dt"&&v[k]) v[k]=fDT(v[k]); if(ty==="d"&&v[k]) v[k]=fD(v[k]); if(k==="reason"&&v[k]) v[k]="ސަބަބު: "+v[k]; if(k==="bond"&&v[k]) v[k]="ކަފާލަތުގެ ފައިސާ: "+v[k]+" ރުފިޔާ"; });
  return T.body.replace(/\{\{(\w+)\}\}/g,(m,k)=>v[k]||"").replace(/\n{2,}/g,"\n").trim();
}
function orderText(c,o){
  const T=tplOf(o.tpl); const p=(c.parties||[]).find(x=>x.id===o.party)||partiesOf(c,"b")[0]||{};
  const S=Store.settings; const ch=c.charges.map(x=>x.text).filter(Boolean).join("؛ ")||c.offence||"";
  return [DVU(S.court||""),T.dv,t("އަމުރު ނަންބަރު: ","Order no.: ")+(o.no||""),"",
    "ފަރާތް:",
    "ނަން: "+(p.name||""),"އެޑްރެސް: "+(p.address||""),"އުފަން ތާރީހު: "+(p.dob?fD(p.dob)+" ("+ageOf(p.dob)+" އަހަރު)":""),"ޖިންސު: "+(p.sex==="m"?"ފިރިހެން":p.sex==="f"?"އަންހެން":""),"ގައުމު: "+(p.nat||""),"އައިޑީ ކާޑު ނަންބަރު: "+(p.idNo||""),"ފޯނު: "+(p.phone||""),"",
    "މައްސަލަ:","މައްސަލައިގެ ނަންބަރު: "+(c.no||""),"މައްސަލައިގެ ބާވަތް: "+(ch||DVU(kindOf(c).dv)),"ހުށަހެޅި ތާރީހު: "+fD((c.dates&&(c.dates.filedOn||c.dates.appliedAt))||c.created),"",
    "އަމުރު:",orderFill(c,o),"",
    "ނެރުނު ތާރީހާއި ގަޑި: "+fDT(o.issuedAt),"",
    T.sign?"އިގްރާރުވި ފަރާތުގެ ސޮއި / އިނގިލީގެ ނިޝާން: ____________":null,
    (S.judge||"")+"\n"+t("މެޖިސްޓްރޭޓް","Magistrate")].filter(x=>x!=null).join("\n");
}
function orderHTML(c,o){
  const T=tplOf(o.tpl); const p=(c.parties||[]).find(x=>x.id===o.party)||partiesOf(c,"b")[0]||{}; const S=Store.settings;
  const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
  const row=(a,b)=>"<tr><th>"+esc(a)+"</th><td><bdi>"+esc(b)+"</bdi></td></tr>";
  const ch=c.charges.map(x=>x.text).filter(Boolean).join("؛ ")||c.offence||DVU(kindOf(c).dv);
  return "<div class='ord'><div class='oh'><div class='ct'>"+esc(DVU(S.court||""))+"</div><div class='ot'>"+esc(T.dv)+"</div><div class='on' dir='ltr'>"+esc(o.no||"")+"</div></div>"+
    "<h4>ފަރާތް</h4><table>"+row("ނަން",p.name)+row("އެޑްރެސް",p.address)+row("އުފަން ތާރީހު",p.dob?fD(p.dob)+" ("+ageOf(p.dob)+" އަހަރު)":"")+row("ޖިންސު",p.sex==="m"?"ފިރިހެން":p.sex==="f"?"އަންހެން":"")+row("ގައުމު",p.nat)+row("އައިޑީ ކާޑު ނަންބަރު",p.idNo)+row("ފޯނު",p.phone)+"</table>"+
    "<h4>މައްސަލަ</h4><table>"+row("މައްސަލައިގެ ނަންބަރު",c.no)+row("މައްސަލައިގެ ބާވަތް",ch)+row("ހުށަހެޅި ތާރީހު",fD((c.dates&&(c.dates.filedOn||c.dates.appliedAt))||c.created))+"</table>"+
    "<h4>އަމުރު</h4><div class='ob'>"+esc(orderFill(c,o)).replace(/\n/g,"<br>")+"</div>"+
    "<div class='os'><div>ނެރުނު ތާރީހާއި ގަޑި: "+esc(fDT(o.issuedAt))+"</div>"+(T.sign?"<div class='sg'>އިގްރާރުވި ފަރާތުގެ ސޮއި / އިނގިލީގެ ނިޝާން</div>":"")+"<div class='sg'>"+esc(S.judge||"")+"<br>މެޖިސްޓްރޭޓް</div><div class='seal'>ކޯޓުގެ ސިއްކަ</div></div></div>";
}
function printHTML(html){
  let P=$("print"); if(!P){ P=h("div",{id:"print"}); document.body.appendChild(P); }
  /* the court's header: island and country under the court's name */
  const isl=COURT_ISLAND();
  html=String(html).replace(/(<div class='ct'>[^<]*<\/div>)/g,"$1<div class='ci'>"+isl.replace(/[&<>]/g,"")+" · ދިވެހިރާއްޖެ</div>");
  P.innerHTML=html; window.print();
}
function caseOrders(c,body){
  R(body,h("div",{class:"card bar",style:"justify-content:space-between"},h("span",{class:"sm mut"},t("ކޯޓުގެ ފޯމު އަމުރުތައް ފުރެނީ މައްސަލައިގެ ރެކޯޑުންނެވެ. ސަބަބު ބަޔާންކުރަންޖެހޭ އަމުރުތައް ލިޔެވެނީ «ނިންމުން» ގައެވެ.","Standard court forms, filled from the record. Reasoned orders are written under Decision.")),
      (c.group==="crim"||c.group==="ord")? h("button",{class:"btn dk",type:"button",onclick:()=>{ UI.caseTab="forms"; viewCase(c.id); }},I("doc"),t("ގަވާއިދުގެ ޖަދުވަލުތަކުގެ ފޯމުތައް","The regulation's official forms")): h("div",{class:"bar"},orderKeys(c).map(k=>h("button",{class:"btn sm",type:"button",onclick:()=>orderForm(c,null,{tpl:k})},I("plus"),t(ORDER_TPL[k].dv,ORDER_TPL[k].en))))),
    (c.orderDrafts||[]).map(d=>h("button",{class:"btn",type:"button",onclick:()=>orderForm(c,null,{draft:d})},I("pen"),t("ޑްރާފްޓު","Resume draft")+" · "+t(ORDER_TPL[d.tpl].dv,ORDER_TPL[d.tpl].en))),
    h("section",{class:"panel"},c.orders.length? tbl([t("ނަންބަރު","No."),t("އަމުރު","Order"),t("ފަރާތް","Party"),t("ނެރުނު","Issued"),""],
      c.orders.slice().reverse().map(o=>{ const p=(c.parties||[]).find(x=>x.id===o.party); return h("tr",null,h("td",{class:"n"},o.no||"—"),h("td",null,t(ORDER_TPL[o.tpl].dv,ORDER_TPL[o.tpl].en)),h("td",null,p?p.name:""),h("td",{class:"n"},fDT(o.issuedAt)),
        h("td",null,h("div",{class:"bar",style:"gap:4px"},h("button",{class:"btn sm",type:"button",onclick:()=>orderForm(c,o)},t("ހުޅުވުން","Open")),h("button",{class:"btn sm",type:"button",onclick:()=>printHTML(orderHTML(c,o))},t("ޗާޕުކުރުން","Print"))))); }),700)
      : h("div",{class:"empty"},t("އަދި އަމުރެއް ނެރެފައެއް ނުވެއެވެ.","No orders issued."))));
}
function orderForm(c,o,pre){
  pre=pre||{}; const kindTpl={bail:"bailcond",travel:"passhold"}[pre.kind];
  const isNew=!o; const q=pre.draft?clone(pre.draft):o?clone(o):{id:uid(),tpl:pre.tpl||kindTpl||orderKeys(c)[0],no:"",party:(partiesOf(c,"b")[0]||{}).id||"",to:(ORDER_TPL[pre.tpl]||{}).toDef||AUTH_DEFAULT,issuedAt:isoDT(new Date()),fields:Object.assign({},pre.fields)};
  const T=()=>tplOf(q.tpl);
  const box=h("div",{style:"display:flex;flex-direction:column;gap:12px"});
  const prev=h("div",{class:"ordprev"});
  const redraw=()=>{ prev.innerHTML=orderHTML(c,q); };
  /* the next hearing on the calendar fills the date and the sitting, when the order asks for them */
  const nh=(c.hearings||[]).filter(x=>x.status==="sched"&&D(x.at)>=new Date()).sort((a,b)=>D(a.at)-D(b.at))[0];
  const draw=()=>{ const TT=T(); const ks=(TT.f||[]).map(f=>f[0]);
    if(nh&&ks.includes("appearAt")&&q.fields.appearAt==null) q.fields.appearAt=nh.at;
    if(nh&&ks.includes("hearing")&&q.fields.hearing==null) q.fields.hearing=DVU((HK[nh.kind]||[t("ޝަރީއަތުގެ މަޖިލިސް","Hearing")])[0]);
    (TT.f||[]).forEach(([k,,,def])=>{ if(q.fields[k]==null&&def!=null) q.fields[k]=typeof def==="function"?def(c):def; });
    R(box,h("div",{class:"fgrid"},
        fld(t("އަމުރު","Order"),sel(q.tpl,[...new Set(orderKeys(c).concat(q.tpl))].map(k=>[k,t(ORDER_TPL[k].dv,ORDER_TPL[k].en)]),v=>{ q.tpl=v; draw(); })),
        fld(t("އަމުރު ނަންބަރު (ICMS)","Order no. (ICMS)"),inp(q.no,v=>{ q.no=v; redraw(); },{dir:"ltr",placeholder:"CO/…"})),
        fld(t("ފަރާތް","Party"),sel(q.party,(c.parties||[]).map(p=>[p.id,p.name+" · "+roleName(c,p.role)]),v=>{ q.party=v; redraw(); })),
        TT.to? fld(t("އަމުރު ތަންފީޒުކުރާނެ ފަރާތް","Directed to"),inp(q.to,v=>{ q.to=v; redraw(); })):null,
        fld(t("ނެރުނު ތާރީހާއި ގަޑި","Issued"),inp(q.issuedAt,v=>{ q.issuedAt=v; redraw(); },{type:"datetime-local"}))),
      h("div",{class:"fgrid"},(TT.f||[]).map(([k,l,ty,,en])=>fld(en?t(l,en):l,ty==="area"?area(q.fields[k],v=>{ q.fields[k]=v; redraw(); },3):inp(q.fields[k],v=>{ q.fields[k]=v; redraw(); },{type:ty==="dt"?"datetime-local":ty==="d"?"date":"text"}),ty==="area"))),
      !TT.approved? h("div",{class:"note"},t("މި ފޯމުގެ ލަފުޒަކީ ޑްރާފްޓެކެވެ. ކޯޓުގެ ފޯމާ އެއްގޮތަށް «ސެޓިންގްސް» އިން ބަދަލުކޮށް ކަށަވަރުކުރުން ލާޒިމުވެއެވެ.","This form's wording is a draft. Match it to the court's form and approve it in Settings.")):null,
      prev); redraw(); };
  /* the inputs update the preview as they change, not only on leaving the box */
  box.addEventListener("input",e=>{ const el=e.target; if(el&&el.onchange) el.onchange(); });
  openModal(mhead(isNew?t("ކޯޓު އަމުރެއް ނެރުން","Court order"):t(ORDER_TPL[q.tpl].dv,ORDER_TPL[q.tpl].en),c.no),box,
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ if(!q.party){ toast(t("ފަރާތެއް ހޮވުން ލާޒިމުވެއެވެ.","Pick the party.")); return; }
        const doc=(c.docs||[]).find(d=>d.id===q.docId);
        const version=isNew?1:(doc?.ver||o.version||1)+1;
        const party=(c.parties||[]).find(p=>p.id===q.party);
        if(!await confirmIssue(c,party?.name,t(T().dv,T().en),version)) return;
        q.version=version;
        if(isNew){ c.orders.push(q); logEv(c,t("އަމުރު ނެރުނީ: ","Order issued: ")+ORDER_TPL[q.tpl].dv+(q.no?" "+q.no:"")); const d=await newDocFromText(c,ORDER_TPL[q.tpl].dv+(q.no?" · "+q.no:""),"order",orderText(c,q),false); d.sec="ord"; d.src="court"; d.status="final"; q.docId=d.id; }
        else { const i=c.orders.findIndex(x=>x.id===q.id); c.orders[i]=q; if(q.docId){
          const old=await getDocText(q.docId).catch(()=>false);
          if(old===false){ toast(t("ކުރީގެ ލިޔުން ނުކިޔުނު. އަލުން މަސައްކަތްކުރައްވާ.","The earlier text could not be read. Try again.")); return; }
          await putDocText(q.docId,c.id,orderText(c,q),[...(old?.versions||[]),...(old?.text?[{at:old.updated,text:old.text}]:[])]);
          if(doc){doc.ver=version;doc.updated=isoDT(new Date());}
        } }
        c.orderDrafts=(c.orderDrafts||[]).filter(d=>d.id!==q.id);
        closeModal(); await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); }},t("އަމުރު ބެލުން","Review for issue")),
      isNew?h("button",{class:"btn",type:"button",onclick:async()=>{
        c.orderDrafts=(c.orderDrafts||[]).filter(d=>d.id!==q.id).concat(clone(q));closeModal();await saveCase(c);
      }},t("ޑްރާފްޓު ރައްކާކުރުން","Save draft")):null,
      h("button",{class:"btn",type:"button",onclick:()=>printHTML(orderHTML(c,q))},t("ޗާޕުކުރުން","Print")),
      h("button",{class:"btn",type:"button",onclick:()=>exportDocx(ORDER_TPL[q.tpl].dv,orderText(c,q),c)},I("down"),t("ވޯޑް","Word")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ނިންމާލުން","Close")),
      !isNew?h("button",{class:"btn ghost red",type:"button",onclick:async()=>{ c.orders=c.orders.filter(x=>x.id!==q.id); closeModal(); await saveCase(c); }},t("ފުހެލުން","Delete")):null));
  draw();
}
/* settings: the forms' wording, matched to the court's own */
function orderTplSettings(){
  const S=Store.settings; S.orderTpl=S.orderTpl||{};
  return panel("doc",t("ކޯޓު އަމުރުގެ ފޯމުތައް","Court order forms"),null,
    h("p",{class:"sm mut",style:"margin:0 0 8px"},t("{{appearAt}} ފަދަ ތަންތަން ފުރެނީ މައްސަލައިގެ ރެކޯޑުންނެވެ. ކޯޓުގެ ފޯމާ އެއްގޮތަށް ލަފުޒު ބަދަލުކޮށް، «ކަށަވަރުކުރީމެވެ» އަށް ފިއްތަވާ.","Parts like {{appearAt}} are filled from the case. Match the wording to the court's form, then approve.")),
    h("div",{class:"list"},Object.keys(ORDER_TPL).map(k=>{ const T=tplOf(k); const ta=h("textarea",{class:"inp",rows:4}); ta.value=T.body;
      return h("details",{class:"art"},h("summary",null,ORDER_TPL[k].dv," ",T.approved?h("span",{class:"pill done"},t("ކަށަވަރުކުރި","Approved")):h("span",{class:"pill due"},t("ޑްރާފްޓު","Draft"))),ta,
        h("div",{class:"sm mut"},"{{"+["to"].concat((ORDER_TPL[k].f||[]).map(x=>x[0])).join("}} {{")+"}}"),
        h("div",{class:"bar",style:"margin-top:6px"},h("button",{class:"btn sm dk",type:"button",onclick:async()=>{ S.orderTpl[k]={body:ta.value,approved:isoD(new Date())}; await saveSettings(); toast(t("ކަށަވަރުކުރެވިއްޖެ.","Approved.")); }},I("check"),t("ރައްކާކޮށް ކަށަވަރުކުރީމެވެ","Save and approve")),
          h("button",{class:"btn sm",type:"button",onclick:async()=>{ delete S.orderTpl[k]; await saveSettings(); }},t("އަސްލު ލަފުޒަށް","Reset")))); })));
}

/* printing the evidence list and the progress table */
function printEvidence(c){
  const esc=s=>String(s==null?"":s).replace(/[&<>]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[m]));
  const cn=id=>{ const i=c.charges.findIndex(x=>x.id===id); return i<0?"":String(i+1); };
  printHTML("<div class='ord'><div class='oh'><div class='ct'>"+esc(DVU(Store.settings.court||""))+"</div><div class='ot'>ހެކީގެ ލިސްޓު</div><div class='on' dir='ltr'>"+esc(c.no)+"</div></div><table class='pt'><tr><th>#</th><th>ހެކި</th><th>ސަފުހާ ނަންބަރު</th><th>ދައުވާ</th><th>ހާލަތު</th><th>ތާރީހު</th></tr>"+
    c.evidence.map((e,i)=>"<tr class='"+e.status+"'><td>"+(i+1)+"</td><td>"+esc(e.label)+(e.note?"<br><small>"+esc(e.note)+"</small>":"")+"</td><td dir='ltr'>"+esc(e.folio)+"</td><td>"+esc((e.charges||[]).map(cn).join("، ")||"ހުރިހާ")+"</td><td>"+esc(kName(ESTAT,e.status))+"</td><td>"+esc(e.at?fD(e.at):"")+"</td></tr>").join("")+"</table></div>");
}
function printProgress(c){
  const esc=s=>String(s==null?"":s).replace(/[&<>]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[m]));
  printHTML("<div class='ord'><div class='oh'><div class='ct'>"+esc(DVU(Store.settings.court||""))+"</div><div class='ot'>މައްސަލަ ކުރިއަށް ދިޔަ ގޮތުގެ ތާވަލު</div><div class='on' dir='ltr'>"+esc(c.no)+"</div></div><table class='pt'><tr><th>#</th><th>ތާރީހު</th><th>އަޑުއެހުން</th><th>ހިނގި ގޮތް</th><th>ހާޒިރުވި</th><th>ބަންދުގައި</th><th>ފަސްކުރި ސަބަބު</th><th>ދެން ތާރީހު</th></tr>"+
    progressRows(c).map((r,i)=>"<tr><td>"+(i+1)+"</td><td>"+esc(fDT(r.date))+"</td><td>"+esc(r.kind)+"</td><td>"+esc(r.what)+"</td><td>"+esc(r.att)+"</td><td>"+(r.cust?"އާނ":"")+"</td><td>"+esc(r.why)+"</td><td>"+esc(r.next?fD(r.next):"")+"</td></tr>").join("")+"</table></div>");
}

/* ======================================================================
   Pages across cases
   ====================================================================== */
/* people in detention, soonest expiry first */
function viewRemand(){
  const L=detainees();
  R(V,page(t("ބަންދުގައި ތިބޭ މީހުން","People in detention"),t("ބަންދުގެ މުއްދަތު ހަމަވާ ތަރުތީބުން","By when their detention ends")),
    qlist(L.map(x=>{ const hl=x.until?hoursLeft(x.until):null;
      return qitem({href:"#c-"+x.c.id,dot:hl==null?"":hl<0?"over":hl<48?"due":"ok",hot:hl!=null&&hl<48,title:x.p.name||"—",
        sub:[h("span",{class:"n"},x.c.no),x.p.idNo?" · "+x.p.idNo:"",x.c.offence?" · "+x.c.offence.slice(0,70):"",x.p.custodyWhere?" · "+x.p.custodyWhere:""," · ",x.until?t("ހަމަވާނީ ","ends ")+fDT(x.until):t("ހަމަވާ ތާރީހު ލިޔެފައި ނުވޭ","end not entered")],
        right:x.until?countdown(x.until):null}); }),t("ބަންދުގައި ތިބޭ މީހަކު ރެކޯޑުކޮށްފައެއް ނުވެއެވެ. ފަރާތްތަކުގެ މައުލޫމާތުގައި «ބަންދުގައި» ފާހަގަކުރުން.","No one is recorded in detention. Mark it on the party.")));
}
/* every running time limit and task, across cases */
function viewLimits(){
  const all=allTasks(); const fs=UI.limF||"over";
  const over=all.filter(a=>urg(a.d.due)==="over"), week=all.filter(a=>urg(a.d.due)!=="over"&&dayDiff(a.d.due,new Date())<=7);
  const L=fs==="over"?over:fs==="week"?week:all;
  const seg=h("div",{class:"tabs"},[["over",t("މުއްދަތު ފަހަނައަޅާފައި","Overdue")+" "+over.length],["week",t("7 ދުވަހުގެ ތެރޭ","Next 7 days")+" "+week.length],["all",t("ހުރިހާ","All")+" "+all.length]].map(([k,tx])=>{ const b=h("button",{type:"button",class:fs===k?"on":""},tx); b.onclick=()=>{ UI.limF=k; viewLimits(); }; return b; }));
  R(V,page(t("މުއްދަތުތަކާއި މަސައްކަތްތައް","Time limits and tasks"),t("ހުރިހާ މައްސަލައެއްގެ، މުއްދަތު ހަމަވާ ތަރުތީބުން","Across all cases, soonest first")),
    seg,
    qlist(L.map(({c,d})=>{ const u=urg(d.due);
      return qitem({dot:u,hot:u==="over",title:d.title,
        sub:[h("a",{href:"#c-"+c.id,class:"n"},c.no)," · ",(c.title||"").slice(0,60)," · ",fDT(d.due),d.cite?" · "+d.cite:""," · ",d.manual?t("ފަނޑިޔާރު ކަނޑައެޅި","own"):d.office?t("ކޯޓުގެ މަސައްކަތް","court task"):t("ގާނޫނީ","statutory")],
        right:[h("span",{class:"od "+u},whenTxt(d.due)),h("button",{class:"btn sm",type:"button",onclick:()=>doTask(c,d)},t("ކުރުން","Do it")),
          h("button",{class:"btn sm ghost",type:"button",title:t("ފުރިހަމަވި","Mark done"),"aria-label":t("ފުރިހަމަވި","Mark done"),onclick:async()=>{ await setTaskDone(c,d,true); viewLimits(); }},I("check"))]}); }),t("ނެތް.","Nothing here.")));
}
/* every court order issued, newest first */
function viewOrders(){
  const L=[]; Store.cases.forEach(c=>(c.orders||[]).forEach(o=>L.push({c,o})));
  L.sort((a,b)=>D(b.o.issuedAt)-D(a.o.issuedAt));
  const P=[]; Store.cases.forEach(c=>(c.apps||[]).filter(a=>a.status==="pend").forEach(a=>P.push({c,a})));
  R(V,page(t("ކޯޓު އަމުރުތަކާއި ހުށަހެޅުންތައް","Court orders and applications"),t("ނެރުނު އަމުރުތަކާއި ނިންމަން ބާކީ ހުށަހެޅުންތައް","Orders issued and applications waiting")),
    panel("inbox",t("ނިންމަން ބާކީ ހުށަހެޅުންތައް","Applications waiting")+" · "+P.length,null,P.length? h("div",{class:"list"},P.map(({c,a})=>h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,caseLink(c)," · ",kName(AKIND,a.kind),h("div",{class:"sm mut"},fD(a.filedAt)+" · "+(a.text||"").slice(0,90))),h("button",{class:"btn sm",type:"button",onclick:()=>editApp(c,a)},t("ހުޅުވުން","Open"))))): h("div",{class:"mut sm"},t("ނެތް.","None."))),
    h("h2",null,t("ނެރުނު އަމުރުތައް","Orders issued")),
    qlist(L.map(({c,o})=>qitem({lead:h("span",{class:"qav"},I("pen")),title:[t(ORDER_TPL[o.tpl].dv,ORDER_TPL[o.tpl].en),o.no?" · "+o.no:""],sub:[h("a",{href:"#c-"+c.id,class:"n"},c.no)," · ",fDT(o.issuedAt)],
      right:h("button",{class:"btn sm",type:"button",onclick:()=>printHTML(orderHTML(c,o))},I("doc"),t("ޗާޕުކުރުން","Print"))})),t("އަދި އަމުރެއް ނެރެފައެއް ނުވެއެވެ. އަމުރު ނެރެވޭނީ މައްސަލައިގެ «ކޯޓު އަމުރުތައް» އިންނެވެ.","No orders yet. Orders are issued from a case's Court orders.")));
}
