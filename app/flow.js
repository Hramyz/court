/* Qaziyya: what to do next.
   The Today screen, the next-step card on every case, urgent requests, the person's file,
   registrations, statistics, the cause list, moving a day, notices for Viber, and the search box.
   Loaded after the other scripts; it reuses their helpers. */

/* who caused an adjournment */
const ADJ_BY=[["state","ދައުލަތުގެ / އެދުނު ފަރާތުގެ ސަބަބުން","The State / applicant"],["def","ދިފާއުގެ / ދައުވާ ލިބޭ ފަރާތުގެ ސަބަބުން","The defence / respondent"],["wit","ހެކިވެރިޔާ ހާޒިރުނުވުމުން","A witness did not attend"],["court","ކޯޓުގެ ސަބަބުން","The court"],["other","އެހެން ސަބަބެއް","Other"]];
/* the agencies that apply for remand and orders (Settings can add to it) */
const AGENCIES0=["މޯލްޑިވްސް ޕޮލިސް ސަރވިސް","އެންޓި-ކޮރަޕްޝަން ކޮމިޝަން","މޯލްޑިވްސް އިންލަންޑް ރެވެނިއު އޮތޯރިޓީ","މޯލްޑިވްސް ކަސްޓަމްސް ސަރވިސް","މޯލްޑިވްސް އިމިގްރޭޝަން","ޕްރޮސިކިއުޓަރ ޖެނެރަލްގެ އޮފީސް"];
const agencies=()=>(Store.settings.agencies&&Store.settings.agencies.length)? Store.settings.agencies: AGENCIES0;
const isIcmsLess=c=>/^\d{4}\/\d{4}$/.test(String(c.no||""))||!!c.noTemp;      /* only Qaziyya's own running number so far */
const hoursLeft=v=>{ const d=D(v); return d? (d-new Date())/36e5:null; };
function countdown(v){ const hl=hoursLeft(v); if(hl==null) return null; const neg=hl<0, a=Math.abs(hl), hh=Math.floor(a), mm=Math.round((a-hh)*60);
  return h("span",{class:"cdn "+(neg?"over":hl<6?"due":"ok")},neg?t(hh+" ގަޑިއިރާއި "+mm+" މިނެޓް ފަހަނައަޅާފައި",hh+"h "+mm+"m overdue"):t(hh+" ގަޑިއިރާއި "+mm+" މިނެޓް ބާކީ",hh+"h "+mm+"m left")); }

/* ======================= Today ======================= */
function needsRegistering(c){ if(c.status==="closed"||c.sample&&!isIcmsLess(c)&&(c.hearings||[]).length) return false; const first=STAGES[c.group][0][0]; return c.stage===first&&(isIcmsLess(c)||!(c.hearings||[]).length); }
function stuckCases(){ const t0=today0(); return Store.cases.filter(c=>c.status!=="closed"&&!nextSched(c)).map(c=>{ const l=lastHeld(c); const since=l?D(l.at):D(c.created); return {c,days:since?dayDiff(t0,since):0}; }).filter(x=>x.days>=30).sort((a,b)=>b.days-a.days); }
function weekPlan(){ /* a case whose next statutory limit falls in the next 14 days with no hearing before it */
  const t0=today0(), L=[];
  Store.cases.filter(c=>c.status!=="closed").forEach(c=>{ const d=deadlines(c).filter(x=>!x.done&&D(x.due)>=t0&&dayDiff(x.due,t0)<=14).sort((a,b)=>D(a.due)-D(b.due))[0]; if(!d) return; const n=nextSched(c); if(n&&D(n.at)<=D(d.due)) return; L.push({c,d}); });
  return L.sort((a,b)=>D(a.d.due)-D(b.d.due));
}
function viewToday(){
  const now=new Date(), t0=today0(), en=Store.settings.lang==="en";
  const todays=allHearings().filter(a=>dayDiff(a.x.at,t0)===0).sort((a,b)=>D(a.x.at)-D(b.x.at));
  const tasks=allTasks().filter(a=>urg(a.d.due)==="over"||dayDiff(a.d.due,t0)<=7);
  const det=detainees().filter(x=>x.until).sort((a,b)=>D(a.until)-D(b.until)); const stuck=stuckCases(); const plan=weekPlan();
  const over=tasks.filter(({d})=>urg(d.due)==="over").length;
  const off=isOff(now)? (offName(now)||DV_D[now.getDay()]):"";
  const dateTxt=en?now.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}):DV_D[now.getDay()]+"، "+fD(now);
  /* 1. the hearings, in time order, each with one button */
  const hearRow=({c,x})=>{ const k=HK[x.kind]||[x.kind]; const held=x.status==="held";
    return h("div",{class:"qrow"+(held?"":" next")},h("div",{class:"tm"},fT(x.at),x.room?h("small",null,x.room):null),
      h("div",{class:"bd"},h("b",null,c.title||c.partyB||c.no),h("span",{class:"mut"},DVU(k[0])," · ",h("a",{href:"#c-"+c.id,class:"n"},c.no||"—"))),
      h("div",{class:"ac"},h("button",{class:"btn "+(held?"sm":"dk"),type:"button",onclick:()=>runHearing(c.id,x.id)},held?t("ބެލުން","View"):[I("play"),t("ފެށުން","Start")]))); };
  const upcoming=todays.length?[]:allHearings().filter(a=>D(a.x.at)>now&&a.x.status!=="held").sort((a,b)=>D(a.x.at)-D(b.x.at)).slice(0,3);
  const L1=todays.length? h("div",{class:"qlist"},todays.map(hearRow))
    : h("div",{class:"qlist"},h("div",{class:"qempty"},off?t("މިއަދަކީ ބަންދު ދުވަހެއް: ","A day off: ")+off:t("މިއަދަށް އަޑުއެހުމެއް ނެތް.","No hearings today.")),
        upcoming.map(({c,x})=>h("a",{class:"qrow",href:"#c-"+c.id},h("div",{class:"tm"},fT(x.at),h("small",null,fD(x.at))),h("div",{class:"bd"},h("b",null,c.title||c.partyB||c.no),h("span",{class:"mut"},t("ދެން އޮތް އަޑުއެހުން","Next hearing")," · ",h("span",{class:"n"},c.no))),h("span",null))));
  /* 2. one list of everything waiting on the judge, most urgent first */
  const W=[];
  tasks.forEach(({c,d})=>W.push({r:urg(d.due)==="over"?0:2,at:D(d.due),el:h("div",{class:"qrow"},h("span",{class:"dot "+urg(d.due)}),
    h("div",{class:"bd"},h("b",null,d.title),h("span",{class:"mut"},h("a",{href:"#c-"+c.id,class:"n"},c.no)," · ",(c.title||"").slice(0,60))),
    h("div",{class:"ac"},h("span",{class:"od "+urg(d.due)},urg(d.due)==="over"?t(Math.max(1,dayDiff(now,d.due))+" ދުވަސް ފަހަނައަޅާފައި",Math.max(1,dayDiff(now,d.due))+" d overdue"):whenTxt(d.due)),
      h("button",{class:"btn sm",type:"button",onclick:()=>doTask(c,d)},t("ކުރުން","Do it"))))}));
  plan.forEach(({c,d})=>W.push({r:1,at:D(d.due),el:h("div",{class:"qrow"},h("span",{class:"dot due"}),
    h("div",{class:"bd"},h("b",null,t("ތާވަލުކުރަންވީ: ","List it: ")+d.title),h("span",{class:"mut"},h("a",{href:"#c-"+c.id,class:"n"},c.no)," · ",t("ހަމަވާނީ ","limit ")+fD(d.due))),
    h("div",{class:"ac"},h("button",{class:"btn sm",type:"button",onclick:()=>addHearing(c,{mustBy:D(d.due),why:d.title})},t("ތާވަލު","List"))))}));
  stuck.forEach(({c,days})=>W.push({r:3,at:-days,el:h("a",{class:"qrow",href:"#c-"+c.id},h("span",{class:"dot"}),
    h("div",{class:"bd"},h("b",null,t("ހުއްޓިފައި: ","Stalled: ")+(c.title||c.no).slice(0,60)),h("span",{class:"mut"},h("span",{class:"n"},c.no)," · ",t(days+" ދުވަހު އަޑުއެހުމެއް ނެތް","no hearing for "+days+" days"))),h("span",null))}));
  W.sort((a,b)=>a.r-b.r||a.at-b.at);
  const SHOW=8, wl=h("div",{class:"qlist"}), drawW=all=>R(wl,W.length?(all?W:W.slice(0,SHOW)).map(x=>x.el):h("div",{class:"qempty"},t("މި ހަފްތާއަށް ކުރަން ބާކީ މަސައްކަތެއް ނެތް.","Nothing waiting on you this week.")),
    !all&&W.length>SHOW?h("a",{class:"qmore",href:"javascript:void 0",onclick:()=>drawW(true)},t("ހުރިހާ "+W.length+" ދައްކާ","Show all "+W.length)):null);
  drawW(false);
  /* 3. custody, soonest first */
  const cust=h("div",{class:"qlist"},det.length? det.slice(0,6).map(x=>h("a",{class:"qrow"+(hoursLeft(x.until)<48?" hot":""),href:"#c-"+x.c.id},h("span",{class:"dot "+(hoursLeft(x.until)<0?"over":hoursLeft(x.until)<48?"due":"ok")}),
      h("div",{class:"bd"},h("b",null,x.p.name||""),h("span",{class:"mut"},h("span",{class:"n"},x.c.no)," · ",fDT(x.until))),countdown(x.until)))
    : h("div",{class:"qempty"},t("ބަންދުގައި މީހަކު ނެތް.","No one in custody.")),det.length>6?h("a",{class:"qmore",href:"#remand"},t("ހުރިހާ "+det.length+" ›","All "+det.length+" ›")):null);
  const more=h("details",{class:"th-more"},h("summary",{class:"btn"},I("more"),t("އިތުރު","More")),h("div",{class:"th-menu"},
    h("button",{class:"btn sm",type:"button",onclick:()=>causeList()},I("list"),t("ކޯޓުގެ ތާވަލު ޗާޕުކުރުން","Print the cause list")),h("button",{class:"btn sm",type:"button",onclick:moveDay},I("cal"),t("ދުވަހެއްގެ އަޑުއެހުންތައް ބަދަލުކުރުން","Move a day")),h("button",{class:"btn sm",type:"button",onclick:endOfDay},I("check"),t("މިއަދުގެ ހުލާސާ","End of day"))));
  R(V,noteBar(),
    h("header",{class:"page-heading qhero"},h("div",null,h("div",{class:"dt"},dateTxt),h("h1",null,t("މިއަދު","Today"))),
      h("div",{class:"bar"},h("button",{class:"btn go",type:"button",onclick:urgentRequest},I("alert"),t("ކުއްލި އެދުމެއް","Urgent request")),h("a",{class:"btn",href:"#intake"},I("upload"),t("ޕީޖީގެ ޕީޑީއެފް / ލިޔުމަކުން","From the PG's PDF")),more)),
    h("div",{class:"qstats"},[["#cal",todays.length,t("މިއަދުގެ އަޑުއެހުން","hearings today"),""],["#deadlines",over,t("ފަހަނައަޅާފައި","overdue"),over?"red":""],["#remand",det.length,t("ބަންދުގައި","in custody"),det.some(x=>hoursLeft(x.until)<48)?"red":""]]
      .map(([href,n,l,tone])=>h("a",{class:"qstat "+tone,href},h("b",null,String(n)),h("span",null,l)))),
    h("div",{class:"qday"},
      h("div",{class:"qsec"},h("h2",null,t("މިއަދުގެ އަޑުއެހުންތައް","Hearings today"),todays.length?h("span",{class:"n"},String(todays.length)):null),L1,
        h("h2",{style:"margin-top:10px"},t("ތިބާއަށް ބަލަންޖެހޭ","Waiting on you"),W.length?h("span",{class:"n"},String(W.length)):null),wl),
      h("div",{class:"qsec"},h("h2",null,t("ބަންދުގައި ތިބޭ މީހުން","In custody")),cust,
        Store.inbox.length? [h("h2",{style:"margin-top:10px"},t("ކަށަވަރުކުރަން ހުށަހެޅުނު ލިޔުން","To check from the AI"),h("span",{class:"n"},String(Store.inbox.length))),h("div",{class:"qlist"},h("div",{class:"pb list"},Store.inbox.slice(-4).reverse().map(inboxRow)),h("a",{class:"qmore",href:"#inbox"},t("އިންބޮކްސް ހުޅުވާ ›","Open the inbox ›")))]:null)),
    !Store.cases.length? h("div",{class:"card"},h("h2",null,t("ފެށުމަށް","Getting started")),h("p",null,t("ޕީޖީއިން އީމެއިލް ކުރާ ޕީޑީއެފް ނުވަތަ ކޯޓަށް ހުށަހަޅާ ކޮންމެ ލިޔުމެއް އަޕްލޯޑުކުރެވޭނެއެވެ. ސެޓިންގްސްގައި ނަމޫނާ މައްސަލަތައް ވެސް ލޯޑުކުރެވޭނެއެވެ.","Upload the PG's PDF or any paper filed with the court. Sample cases can be loaded in Settings."))):null);
}

/* "Do it": the step a task asks for, done from the Today list */
function doTask(c,d){
  const k=d.key||"", open=tab=>{ closeModal(); UI.caseTab=tab||"over"; location.hash="#c-"+c.id; if(location.hash==="#c-"+c.id) viewCase(c.id); };
  if(d.partyId&&k.startsWith("juvenileReview_")) return editParty(c,c.parties.find(p=>p.id===d.partyId),false);
  if(k.startsWith("t_min_")){ const x=(c.hearings||[]).find(y=>"t_min_"+y.id===k); if(x) return attachRecord(c,x); }
  if(k.startsWith("t_app_")){ const a=(c.apps||[]).find(y=>"t_app_"+y.id===k); if(a) return editApp(c,a); }
  if(k==="appealReview") return recordHandover(c);
  if(k==="t_first") return addHearing(c);
  const setDate=(key,label,dt)=>{ const i=h("input",{class:"inp",type:dt?"datetime-local":"date",value:dt?isoDT(new Date()):isoD(new Date())});
    openModal(mhead(d.title,c.no),d.cite?h("div",{class:"cite"},d.cite):null,fld(label,i),h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ c.dates[key]=i.value; logEv(c,label+": "+fDT(i.value)); closeModal(); await saveCase(c); toast(t("ރެކޯޑުކުރެވިއްޖެ.","Recorded.")); }},t("ރެކޯޑުކުރުން","Record")),h("button",{class:"btn",type:"button",onclick:()=>open()},t("މައްސަލަ ހުޅުވުން","Open the case")))); };
  if(k==="t_serve") return setDate(c.group==="crim"?"papersServed":"servedOn",t("ލިޔެކިޔުން ފޮނުވި / ރައްދުކުރި ދުވަސް","Date served"));
  if(k==="banCopy") return setDate("banCopyAt",t("ކޮޕީ ފޮނުވި ވަގުތު","Copy sent at"),true);
  if(k==="hcfile") return setDate("hcSentAt",t("ފައިލު ހައިކޯޓަށް ފޮނުވި ދުވަސް","File sent to the High Court"));
  if(/^(judg|sent10|exp|deal5|chg5|start)$/.test(k)) return open("over");
  if(/^(review|reviewPG|review30)$/.test(k)) return open("over");
  if(k==="t_cust_"||k.startsWith("t_cust_")) return open("parties");
  openModal(mhead(d.title,c.no),h("div",{class:"sm"},fDT(d.due)+(d.cite?" · "+d.cite:"")),h("div",{class:"bar"},
    h("button",{class:"btn dk",type:"button",onclick:async()=>{ await setTaskDone(c,d,true); closeModal(); toast(t("ފުރިހަމަވިކަން ފާހަގަކުރެވިއްޖެ.","Marked done.")); }},I("check"),t("ފުރިހަމަވި","Done")),
    h("button",{class:"btn",type:"button",onclick:()=>open()},t("މައްސަލަ ހުޅުވުން","Open the case"))));
}

/* registering a new filing: the ICMS number, the date it was accepted, and the first hearing */
function registerCase(c){
  const no=inp(isIcmsLess(c)?"":c.no,null,{dir:"ltr",placeholder:t("ICMS ގެ ގަޒިއްޔާ ނަންބަރު","ICMS case number")});
  const acc=h("input",{class:"inp",type:"date",value:(c.dates&&(c.dates.acceptedAt||c.dates.filedOn||c.dates.appliedAt))||isoD(new Date())});
  openModal(mhead(t("މައްސަލަ ރަޖިސްޓަރީކުރުން","Register the filing"),c.title||""),
    h("div",{class:"fgrid"},fld(t("ICMS ނަންބަރު (ނެތްނަމަ "+c.no+")","ICMS number (else "+c.no+")"),no),fld(t("ބަލައިގަތް ދުވަސް","Accepted on"),acc)),
    jurisdictionBox(c),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ if(no.value.trim()&&no.value.trim()!==c.no){ c.no=no.value.trim(); delete c.noTemp; } const k=c.group==="crim"?"acceptedAt":c.group==="ord"?"appliedAt":"filedOn"; if(!c.dates[k]) c.dates[k]=acc.value; logEv(c,"ރަޖިސްޓަރީކުރީ: "+c.no); closeModal(); await saveCase(c); if(!(c.hearings||[]).some(x=>x.status==="sched")) addHearing(c,{why:t("ފުރަތަމަ އަޑުއެހުން (5 މަސައްކަތު ދުވަސް)","First hearing (5 working days)"),mustBy:addWD(D(acc.value)||new Date(),5)}); }},t("ރަޖިސްޓަރީކޮށް ފުރަތަމަ އަޑުއެހުން ތާވަލުކުރުން","Register and set the first hearing")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}

/* ======================= urgent requests: remand and orders, any hour ======================= */
function urgentRequest(){
  const st={type:"remand",agency:agencies()[0],name:"",idNo:"",arrestedAt:isoDT(new Date()),arrestForCourt:"",ban:"",offence:"",at:isoDT(new Date())};
  const KINDS=[["remand",t("ބަންދާމެދު ގޮތެއް ނިންމުން (ހައްޔަރުކޮށްފައި)","Remand: an arrested suspect")],["order",t("ކޯޓު އަމުރެއް (ހައްޔަރުކުރުން، ހޯދުން، ފުރުން މަނާކުރުން…)","A court order (arrest, search, travel ban…)")],["bail",t("ކަފާލަތު","Bail")],["review",t("ބަންދު މުރާޖައާކުރުން","Detention review")],["habeas",t("ހޭބިއަސް ކޯޕަސް","Habeas corpus")],["property",t("ހިފަހައްޓާފައިވާ މުދާ","Seized property")]];
  const box=h("div",{class:"fgrid"});
  const draw=()=>R(box,fld(t("ބާވަތް","Kind"),sel(st.type,KINDS,v=>{ st.type=v; draw(); })),fld(t("އެދޭ މުއައްސަސާ","Applying agency"),sel(st.agency,agencies().map(a=>[a,a]),v=>st.agency=v)),
    fld(t("ތުހުމަތުކުރެވޭ / ބަންދުގައިވާ މީހާގެ ނަން","Person's name"),inp(st.name,v=>st.name=v)),fld(t("އައިޑީ ކާޑު ނަންބަރު","ID card"),inp(st.idNo,v=>st.idNo=v,{dir:"ltr"})),
    fld(t("ކުށް","Offence"),inp(st.offence,v=>st.offence=v),true),
    st.type==="remand"? [fld(t("އުފަން ތާރީހު","Date of birth"),inp(st.dob||"",v=>st.dob=v,{type:"date"})),fld(t("ހައްޔަރުކުރި ވަގުތު","Arrested at"),inp(st.arrestedAt,v=>st.arrestedAt=v,{type:"datetime-local"})),dateField(st,"arrestForCourt",t("ކޯޓަށް ހާޒިރުކުރުމުގެ އަމުރެއް ތަންފީޒުކުރުމަށް ހައްޔަރުކުރީ","Arrested to enforce an order to appear"),"yn",v=>st.arrestForCourt=v)]:null,
    st.type==="order"? dateField(st,"ban",t("ފުރުން މަނާކުރުމަށް (24 ގަޑިއިރު)","Travel ban (24 h)"),"yn",v=>st.ban=v):null,
    fld(t("ކޯޓަށް ލިބުނު ވަގުތު","Received at"),inp(st.at,v=>st.at=v,{type:"datetime-local"})));
  draw();
  openModal(mhead(t("ކުއްލި އެދުމެއް","Urgent request"),t("ރޭގަނޑު، ހުކުރު ދުވަހު ނުވަތަ ބަންދު ދުވަހު ވެސް: ގަޑިއިރުން ގުނާނެ","Nights, Fridays and holidays too: counted in hours")),box,
    h("div",{class:"bar"},h("button",{class:"btn red",type:"button",onclick:async()=>{
      const c=newCase(st.type); c.title=(st.name||"")+(st.offence?" · "+st.offence:""); c.offence=st.offence; c.partyA=st.agency; c.partyB=st.name;
      c.parties=[newParty("a",st.agency),Object.assign(newParty("b",st.name),{idNo:st.idNo,dob:st.dob||"",custody:st.type==="remand"})];
      if(st.type==="remand"){ c.inCustody=true; c.dates.arrestedAt=st.arrestedAt; c.dates.courtAt=st.at; if(+st.arrestForCourt) c.dates.arrestForCourt=1; }
      else { c.dates.appliedAt=st.at; if(+st.ban) c.dates.travelBan=1; }
      c.hearings.push({id:uid(),at:st.at,kind:defaultHK(c),status:"sched",minutes:"",outcome:"",checks:{}});
      c.timeline.push({at:isoDT(new Date()),text:"ކުއްލި އެދުމެއް ލިބުނީ: "+st.agency});
      closeModal(); await saveCase(c); await claimNo(c); UI.caseTab="over"; location.hash="#c-"+c.id; }},I("alert"),t("ރަޖިސްޓަރީކޮށް ހުޅުވުން","Register and open")),
      h("a",{class:"btn ai",href:"#intake",onclick:closeModal},I("upload"),t("އެދުމުގެ ޕީޑީއެފް އޭއައި އަށް ކިޔަން","Read the request PDF with AI")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
/* open a hearing now, in the same sitting */
function startNow(c,kind){ const x={id:uid(),at:isoDT(new Date()),kind,status:"sched",minutes:"",outcome:"",checks:{}}; c.hearings.push(x); c.timeline.push({at:x.at,text:DVU((HK[kind]||[kind])[0])+": މި މަޖިލީހުގައި"}); saveCase(c).then(()=>runHearing(c.id,x.id)); }
async function closeCase(c,why){ c.stage="closed"; c.status="closed"; c.closedOn=isoD(new Date()); c.timeline.push({at:isoDT(new Date()),text:"މައްސަލަ ނިމުނީ: "+why}); await saveCase(c); toast(t("މައްސަލަ ނިމިއްޖެ.","Case closed.")); }

/* ======================= the next-step card ======================= */
function nsBtn(label,fn,cls){ return h("button",{class:"btn "+(cls||""),type:"button",onclick:fn},label); }
function nextStep(c){
  const x=c.dates||{}, S=c.stage, n=nextSched(c), now=new Date();
  const hearBtn=(kind,label,o)=>nsBtn(label||t("އަޑުއެހުމެއް ތާވަލުކުރުން","Schedule the hearing"),()=>addHearing(c,Object.assign({kind},o||{})),"dk");
  const openH=y=>nsBtn(t("އަޑުއެހުން ހުޅުވުން","Open the hearing")+" · "+fDT(y.at),()=>runHearing(c.id,y.id),"dk");
  const nextOr=(kind,label,o)=>n&&(!kind||n.kind===kind)? openH(n): hearBtn(kind,label,o);
  const R0=(title,why,acts,more)=>({title,why,acts:(acts||[]).filter(Boolean),more});
  if(c.status==="closed") return R0(t("މައްސަލަ ނިމިފައި","Closed"),c.closedReason?t("ނިމުނު ސަބަބު: ","Why: ")+c.closedReason:"",[c.type==="trial"&&judgedC(c)?nsBtn(t("އަދަބު ތަންފީޒުކުރަން އެދުމެއް","Sentence enforcement request"),()=>newEnforce(c)):null]);
  if(c.type==="enforce"){ const E=c.enf||{};
    if(S==="app"||S==="hear"){
      if(!E.origNo||!E.sentence) return R0(t("ތަންފީޒުކުރަން އެދޭ ހުކުމުގެ މައުލޫމާތު","The sentence to be enforced"),t("ހުކުމުގެ ގަޒިއްޔާ ނަންބަރާއި ކަނޑައެޅުނު އަދަބު ލިޔުން","Enter the case number and the sentence given"),[nsBtn(t("މައުލޫމާތު ލިޔުން","Enter the details"),()=>editEnf(c),"dk")]);
      if(!x.noticeAt) return R0(t("ކުށްވެރިޔާއަށް އެންގުން ފޮނުވުން","Send the notice to the convicted person"),t("ހުށަހެޅި ފޯމާއި ލިޔުންތަކުގެ ކޮޕީއާއެކު · އާއްމުކޮށް އެންމެ އެއް އަޑުއެހުން · އެފިޑެވިޓް 1 ގަޑިއިރު ކުރިން","With copies of the application · normally one hearing · affidavit 1 hour before"),
        [nsBtn(t("އެންގުން ފުރުން","Fill the notice"),()=>openForm(c,"enf-notice"),"dk"),nsBtn(t("މިއަދު ފޮނުވީ","Sent today"),async()=>{ c.dates.noticeAt=isoD(now); logEv(c,"އަދަބު ތަންފީޒުކުރަން ހުށަހެޅިކަން ކުށްވެރިޔާއަށް އެންގީ"); await saveCase(c); }),n?openH(n):hearBtn("enf",t("އަޑުއެހުން ތާވަލުކުރުން","Schedule the hearing"))]);
      return R0(t("އަދަބު މުރާޖައާކުރުމުގެ އަޑުއެހުން","Sentence review hearing"),t("ހާޒިރުނުވިނަމަ ޣައިރު ހާޒިރުގައި ނިންމިދާނެ","May be decided in absence if the person does not attend"),[n?openH(n):hearBtn("enf"),nsBtn(t("މި މަޖިލީހުގައި ބެލުން","Hear it now"),()=>startNow(c,"enf")),nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>recordEnf(c))]);
    }
    if(S==="decided") return R0(t("ނިންމިއްޔެ: ","Decided: ")+(E.result||""),"",[nsBtn(t("ނިންމި ގޮތުގެ ރިޕޯޓު","Decision report"),()=>openForm(c,"enf-decision"),"dk"),x.outcome!=="refuse"?nsBtn(t("ހުކުމް ތަންފީޒުކުރުމުގެ އަމުރު (17)","Enforcement order (17)"),()=>openForm(c,"j17"),"dk"):null,nsBtn(t("ނިންމާލުން","Close"),()=>moveStage(c,"closed"))]);
  }
  if(c.type==="trial"){
    if(S==="filed"){
      /* cases reach the magistrate already registered: no registration step */
      if(!x.papersServed) return R0(t("ހުރިހާ ލިޔެކިޔުމުގެ ކޮޕީ ދައުވާ ލިބޭ ފަރާތަށް ފޮނުވުން","Send copies of all the papers to the accused"),t("ބަލައިގަތް ދުވަހުން ފެށިގެން 5 މަސައްކަތު ދުވަހުގެ ތެރޭގައި · ގަވާއިދު 108(ހ)","Within 5 working days of acceptance · Reg 108(ހ)"),
        [nsBtn(t("މިއަދު ފޮނުވީ","Sent today"),async()=>{ c.dates.papersServed=isoD(now); logEv(c,"ލިޔެކިޔުމުގެ ކޮޕީ ދައުވާ ލިބޭ ފަރާތަށް ފޮނުވީ"); await saveCase(c); },"dk"),n?openH(n):hearBtn("prelim",t("އިބްތިދާއީ އަޑުއެހުން ތާވަލުކުރުން","Schedule the preliminary hearing"))]);
      return R0(t("އިބްތިދާއީ އަޑުއެހުން: ދައުވާ ކިޔައިދީ ޖަވާބު ނެގުން","Preliminary hearing: read the charge and take the plea"),t("އިއުތިރާފުވެއްޖެނަމަ އަވަސްނިޔާ (ގާނޫނު 162)؛ އިންކާރުކޮށްފިނަމަ ހެކި ހާމަކުރުން","Admitted → expedited trial; denied → disclosure"),[nextOr("prelim",t("އިބްތިދާއީ އަޑުއެހުން ތާވަލުކުރުން","Schedule the preliminary hearing"))]);
    }
    if(S==="prelim") return R0(t("ޖަވާބު ނެގުން: އިއުތިރާފު، އެއްބަސްވުމެއް ނުވަތަ އިންކާރު","Take the plea: admitted, plea agreement, or denied"),t("އަޑުއެހުން ހުޅުވައި ޖަވާބު ރެކޯޑުކުރުމުން މަރުހަލާ އަމިއްލައަށް ބަދަލުވާނެ","Open the hearing and record the plea; the stage follows"),[nextOr("prelim")]);
    if(S==="disc") return R0(t("ދައުވާ ކުރިއަށް ގެންދާނެ ތަނެއް އޮތްތޯ (115) ބެލުމުގެ އަޑުއެހުން","Case to answer (s.115) hearing"),(x.ptmBy?t("ކުރިން ހުށަހަޅާ ހުށަހެޅުމުގެ މުއްދަތު: ","Pre-trial motions by: ")+fD(x.ptmBy)+" · ":"")+t("ހެކި ހާމަކުރުމަށްފަހު","after disclosure"),[nextOr("s115")]);
    if(S==="ptm"){ const pend=(c.apps||[]).filter(a=>a.status==="pend"&&a.kind==="ptm");
      return R0(pend.length?t(pend.length+" ހުށަހެޅުމަކާމެދު ނިންމަން ބާކީ","Decide "+pend.length+" pre-trial motion(s)"):t("ކުރިން ހުށަހަޅާ ހުށަހެޅުންތައް، ނުވަތަ ޝަރީއަތަށް","Pre-trial motions, or on to trial"),t("ކޮޕީ 2 މަސައްކަތު ދުވަހުގެ ތެރޭ، ޖަވާބު 2 މަސައްކަތު ދުވަހުގެ ތެރޭ، 5 ދުވަސް ކުރިން އެންގުން · ގަވާއިދު 117","Copy in 2 WD, reply in 2 WD, 5 days' notice · Reg 117"),
        [pend.length?nsBtn(t("ހުށަހެޅުން ހުޅުވުން","Open the motion"),()=>editApp(c,pend[0]),"dk"):null,nextOr("ptm",t("ހުށަހެޅުމުގެ އަޑުއެހުން","Motions hearing")),nsBtn(t("ހުށަހެޅުމެއް ނެތް · ޝަރީއަތަށް","No motions · to trial"),()=>moveStage(c,"trial"))]); }
    if(S==="trial"){
      if(x.prelimConfessed||x.pleaChangedAt) return R0(t("އަވަސްނިޔާގެ ޝަރީއަތް","Expedited trial"),t("5 މަސައްކަތު ދުވަހުގެ ތެރޭގައި · ގަވާއިދު 111(ނ)، 122","Within 5 working days · Reg 111(ނ), 122"),[nextOr("exp",t("އަވަސްނިޔާގެ ޝަރީއަތް ތާވަލުކުރުން","Schedule the expedited hearing"),{mustBy:addWD(D(x.pleaChangedAt||x.prelimAt)||now,5)}),nsBtn(t("މި މަޖިލީހުގައި ފެށުން","Start it now"),()=>startNow(c,"exp"))]);
      const st=deadlines(c).find(d=>d.key==="start");
      return R0(t("ޝަރީއަތް: ހެކިބަސް، ހުލާސާ ބަޔާން، ނިންމާލުން","Trial: witnesses, closing, close the hearings"),st?t("ޝަރީއަތް ފަށަންވީ: ","Trial must start by: ")+fD(st.due)+" ("+st.cite+")":"",
        [nextOr(null,t("ޝަރީއަތުގެ މަޖިލީހެއް ތާވަލުކުރުން","Schedule a trial hearing"),{kind:"trial"}),hearBtn("status",t("ހާލަތު ބެލުމުގެ ބައްދަލުވުން","Status conference"))]);
    }
    if(S==="judg"){
      const due=deadlines(c).find(d=>d.key==="sent10"||d.key==="judg");
      return R0(t("ހުކުމް: ނިންމުމާއި އަދަބު","Judgment and sentence"),due?due.title+": "+fD(due.due)+" ("+due.cite+")":"",
        [nsBtn(t("ހުކުމް ލިޔުން","Write the judgment"),()=>{ UI.caseTab="dv"; viewCase(c.id); },"ai"),nsBtn(t("ޝަރީޢަތް ނިމުނު ގޮތުގެ ރިޕޯޓު","Disposal report"),()=>openDisposal(c),"dk"),nextOr(null,t("ހުކުމް އިއްވުމުގެ މަޖިލިސް","Judgment hearing"),{kind:x.guiltAt?"sent":"judg"}),nsBtn(t("އަދަބުގެ މިސާލުތައް","Sentences elsewhere"),()=>{ UI.caseTab="sent"; viewCase(c.id); })]);
    }
    if(S==="appeal"){
      const limits=deadlines(c);
      const ap=limits.find(d=>d.key==="appeal");
      const outstandingNotice=limits.some(d=>d.key==="appealNotice");
      if(x.appealFiledAt) return R0(t("އިސްތިއުނާފުގެ ފައިލު ހައިކޯޓަށް","Send the appeal file to the High Court"),t("7 ދުވަހުގެ ތެރޭގައި · ގަވާއިދު 168","Within 7 days · Reg 168"),[nsBtn(t("ފޮނުވީ","Sent"),async()=>{ c.dates.hcSentAt=isoD(now); await closeCase(c,"އިސްތިއުނާފަށް ހައިކޯޓަށް"); },"dk")]);
      return R0(t("ހުކުމް ތަންފީޒުކުރުމާއި އިސްތިއުނާފުގެ މުއްދަތު","Enforcement and the appeal period"),ap?t("އިސްތިއުނާފުގެ މުއްދަތު ހަމަވަނީ: ","Appeal period ends: ")+fD(ap.due)+" · "+t("ނަތީޖާ މަރުކަޒީ ޖިނާއީ ރެކޯޑަށް (ގަވާއިދު 164)","result to the criminal record (Reg 164)"):t("ރިޕޯޓު ހަވާލުކުރި ތާރީހު ބަލާ","Verify report handover in Key dates"),
        [nsBtn(t("އިސްތިއުނާފު ހުށަހެޅީ","Appeal filed"),async()=>{ c.dates.appealFiledAt=isoD(now); logEv(c,"އިސްތިއުނާފު ހުށަހެޅީ (ޖަދުވަލު 45)"); await saveCase(c); },"dk"),ap && !outstandingNotice && dayDiff(now,ap.due)>0 && nsBtn(t("މުއްދަތު ހަމަވެއްޖެ · ނިންމާލުން","Period over · close"),()=>moveStage(c,"closed"))]);
    }
  }
  if(c.group==="ord"){
    const dl=deadlines(c).filter(d=>!d.done&&/produce|court24|ban24/.test(d.key))[0];
    if(S==="app"||S==="hear"){
      const acts=[n?openH(n):nsBtn(t("މި މަޖިލީހުގައި ބެލުން","Hear it now"),()=>startNow(c,defaultHK(c)),"dk"),nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>recordOrder(c))];
      return R0(c.type==="remand"?t("ބަންދާމެދު ގޮތެއް ނިންމުން","Decide on detention"):t("އެދުމާމެދު ގޮތެއް ނިންމުން","Decide the application"),dl?[dl.title+" · "+dl.cite+" · ",countdown(dl.due)]:"",acts);
    }
    if(S==="decided"){ const ap=deadlines(c).find(d=>d.key==="appeal"); const e=c.type==="remand"?remandEnd(c):"";
      return R0(e?t("ބަންދު ހަމަވަނީ ","Detention ends ")+fDT(e):t("ނިންމިއްޖެ","Decided"),ap?t("އިސްތިއުނާފުގެ މުއްދަތު ހަމަވަނީ: ","Appeal period ends: ")+fD(ap.due):"",
        [nsBtn(t("އަމުރުގެ ފޯމު ފުރުން","Fill the order form"),()=>{ const f=formsFor(c).find(z=>z.r===2&&(z.f[4]==="ord"||z.f[4]==="dec")); if(f) openForm(c,f.f[0]); else { UI.caseTab="forms"; viewCase(c.id); } },"dk"),c.type==="remand"?nsBtn(t("މުއްދަތު އިތުރުކުރަން އެދުމެއް","Extension request"),()=>extendRemand(c)):null,nsBtn(t("ނިންމާލުން","Close"),()=>moveStage(c,"closed"))]); }
  }
  /* civil and family: to be gone through step by step next */
  const tk=tasksOf(c).filter(d=>!d.done)[0];
  return R0(stageName(c),tk?tk.title+" · "+fD(tk.due)+(tk.cite?" · "+tk.cite:""):"",[n?openH(n):hearBtn(defaultHK(c)),nsBtn(t("ދެން މަރުހަލާއަށް","Next stage"),()=>{ const st=STAGES[c.group], i=stageIdx(c,c.stage); if(st[i+1]) moveStage(c,st[i+1][0]); })]);
}
function nextCard(c){
  const ns=nextStep(c); const adj=(c.hearings||[]).filter(y=>y.status==="adj").length;
  const tasks=(c.status==="closed"?juvenileReviews(c):tasksOf(c)).filter(task=>!task.done);
  const review=tasks.find(task=>task.key.startsWith("juvenileReview_"));
  const scheduled=review&&(c.hearings||[]).find(h=>h.status==="sched"&&h.reviewParty===review.partyId&&h.reviewDue===review.due);
  const handover=tasks.find(task=>task.key==="appealReview");
  const priority=review||handover||tasks[0];
  const warns=[];
  if(adj>=3) warns.push(t("މި މައްސަލަ "+adj+" ފަހަރު ފަސްކޮށްފައި","Adjourned "+adj+" times")+" ("+ADJ_BY.map(a=>{ const k=(c.hearings||[]).filter(y=>y.status==="adj"&&y.adjBy===a[0]).length; return k?t(a[1],a[2])+": "+k:null; }).filter(Boolean).join("، ")+")");
  conflictsOf(c).forEach(m=>warns.push(t("އުޒުރުވެރިވުމާ ބެހޭ ލިސްޓުގައިވާ ނަމެއް: ","On your recusal list: ")+m));
  return h("section",{class:"card ns"},h("div",{class:"ns-l"},t("ދެން ކުރަންވީ","NEXT STEP")),priority?h("div",{class:"priority-task"},h("h2",null,priority.title),
    h("div",null,I("clock")," ",N(fDT(priority.due))," · ",urg(priority.due)==="over"?t("ފަހަނައަޅާފައި","Overdue"):t("މުއްދަތު","Due"),priority.cite?" · "+priority.cite:""),
    handover===priority?h("p",null,t("ރިޕޯޓު ހަވާލުކުރި ތާރީހު ބަލާ","The ordinary appeal period depends on when the appellant received the report.")):null,
    h("button",{class:"btn dk",type:"button",onclick:()=>review===priority?(scheduled?runHearing(c.id,scheduled.id):addHearing(c,{kind:"review",reviewParty:review.partyId,reviewDue:review.due,mustBy:D(review.due),why:review.title})):handover===priority?recordHandover(c):doTask(c,priority)},review===priority?(scheduled?t("އަޑުއެހުން ހުޅުވާ","Open scheduled review"):t("މުރާޖަޢާ ތާވަލުކުރުން","Schedule review")):handover===priority?t("ރިޕޯޓު ހަވާލުކުރި ތާރީހު","Confirm handover date"):t("މަސައްކަތް ހުޅުވާ","Open task"))):null,
    h(priority?"h3":"h2",null,ns.title),ns.why?h("div",{class:"sm"},ns.why):null,
    warns.map(w=>h("div",{class:"note"},w)),
    ns.acts.length?h("div",{class:"bar",style:"margin-top:8px"},ns.acts):null,typeof stepForms==="function"&&isCrim(c)?stepForms(c):null);
}
/* the overview gets the next step on top */
const _caseOverview=caseOverview;
caseOverview=function(c,body){
  const inner=h("div",{style:"display:flex;flex-direction:column;gap:16px"});
  R(body,nextCard(c),authorityPanel(c),jurisdictionBox(c),c.group==="crim"?priorCases(c):null,c.type==="bail"?bailPanel(c):null,c.type==="enforce"?enfPanel(c):null,(c.group==="ord"||c.group==="crim")?custodyLink(c):null,inner);
  _caseOverview(c,inner);
};

/* the decision on a remand or order application, recorded in one place */
function recordOrder(c){
  const x=c.dates, q={out:"",basis:"",days:"",from:isoDT(new Date()),banDays:x.banDays||""};
  const OUT=c.type==="remand"?[["detain",t("ބަންދުގައި ބެހެއްޓުން","Detain")],["cond",t("ޝަރުތުކޮށް ދޫކުރުން","Release on conditions")],["bail",t("ކަފާލަތުގައި ދޫކުރުން","Release on bail")],["free",t("ޝަރުތެއް ނެތި ދޫކުރުން","Release")]]:[["grant",t("އަމުރު ނެރުން","Granted")],["part",t("ބައެއް ގަބޫލުކުރި","Partly granted")],["refuse",t("ގަބޫލުނުކުރި","Refused")]];
  const box=h("div"); const warn=h("div",{class:"note",style:"display:none"});
  const chk=()=>{ const lim=remandLimit({basis:q.basis}); if(lim&&+q.days>lim.days){ warn.style.display="block"; warn.textContent=t("މި މާއްދާގެ ދަށުން ބަންދުކުރެވޭނީ "+lim.days+" ދުވަހަށް ("+lim.cite+")","Under this basis the limit is "+lim.days+" days ("+lim.cite+")"); } else warn.style.display="none"; };
  const draw=()=>{ R(box,h("div",{class:"fgrid"},fld(t("ނިންމުން","Decision"),sel(q.out,[["",t("ނިންމުން ހޮއްވާ","Choose a decision")],...OUT],v=>{ q.out=v; draw(); })),
    c.type==="remand"&&q.out==="detain"? [fld(t("މާއްދާ","Basis"),sel(q.basis,[["",t("މާއްދާ ހޮއްވާ","Select the recorded basis")],...REMAND_BASIS.map(b=>[b[0],t(b[1],b[2])])],v=>{ q.basis=v; draw(); })),q.basis!=="60sh"?fld(t("ދުވަސް","Days"),inp(q.days,v=>{ q.days=v; chk(); },{type:"number",oninput:e=>{ q.days=e.target.value; chk(); }})):null,fld(t("ފެށޭ ވަގުތު","From"),inp(q.from,v=>q.from=v,{type:"datetime-local"}))]:null,
    c.type==="order"&&+x.travelBan? fld(t("ފުރުން މަނާކުރާ ދުވަސް","Ban for (days)"),inp(q.banDays,v=>q.banDays=v,{type:"number"})):null),warn); chk(); };
  draw();
  openModal(mhead(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),c.no),box,
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
      if(!q.out){ toast(t("ނިންމުން ހޮއްވާ","Choose a decision first.")); return; }
      if(q.out==="detain"&&(!q.basis||!D(q.from)||(q.basis!=="60sh"&&(!Number.isFinite(+q.days)||+q.days<=0)))){
        toast(t("މާއްދާއާއި މުއްދަތު ބަލާ","Enter the recorded basis, start and duration.")); return;
      }
      const ver=(x.decisionVersion||0)+1;
      if(!await confirmIssue(c,partiesOf(c,"b").map(p=>p.name).join("، ")||c.partyB,OUT.find(row=>row[0]===q.out)[1],ver)) return;
      x.decisionVersion=ver;
      x.orderAt=isoDT(new Date());
      if(c.type==="remand"){ x.outcome=q.out; if(q.out==="detain"){ x.basis=q.basis; x.detainFrom=q.from; x.detainDays=q.basis==="60sh"?"":q.days; } else { x.basis=""; x.detainDays=""; x.detainFrom=""; }
        partiesOf(c,"b").forEach(p=>{ p.custody=q.out==="detain"; p.custodyUntil=q.out==="detain"&&x.detainDays? isoDT(addD(D(q.from),+x.detainDays)):""; }); c.inCustody=q.out==="detain"; }
      if(q.banDays) x.banDays=q.banDays;
      c.timeline.push({at:x.orderAt,text:"ނިންމުން: "+OUT.find(o=>o[0]===q.out)[1]+(q.out==="detain"?" · "+(REMAND_BASIS.find(b=>b[0]===q.basis)||[])[1]+(x.detainDays?" · "+x.detainDays+" ދުވަސް":""):"")});
      closeModal(); await saveCase(c); await moveStage(c,"decided"); if(!$("modal").classList.contains("on")) openForm(c,c.type==="remand"?(q.out==="detain"?"j36":"j03"):(formsFor(c).find(z=>z.r===2&&z.f[4]==="ord")||{f:["j13"]}).f[0]); }},t("ރެކޯޑުކޮށް އަމުރު ނެރުން","Record and issue the order")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
/* ======================= sentence enforcement ======================= */
const judgedC=c=>!!((c.dates||{}).judgedAt||c.sentence||(c.charges||[]).some(y=>y.sentence));
const ENF_GROUND0=[["fine","ޖޫރިމަނާ ނުދެއްކުން","Fine not paid"],["susp","ހުއްޓާލާފައިވާ އަދަބުގެ ޝަރުތު ފުށުއެރުން","Suspended sentence breached"],["comp","ގެއްލުމުގެ ބަދަލު ނުދިނުން","Compensation not paid"],["other","އެހެން","Other"]];
const ENF_GROUND=()=>ENF_GROUND0.map(g=>[g[0],t(g[1],g[2])]);
const ENF_OUT0=[["enforce","ކަނޑައެޅުނު އަދަބު ތަންފީޒުކުރުން","Enforce the sentence"],["revise","އަދަބު މުރާޖައާކޮށް ބަދަލުކުރުން","Review and change the sentence"],["refuse","އެދުން ގަބޫލުނުކުރުން","Refuse the application"]];
const ENF_OUT=()=>ENF_OUT0.map(g=>[g[0],t(g[1],g[2])]);
async function newEnforce(c){
  const n=newCase("enforce"); n.title=c.title; n.offence=c.offence; n.partyA=c.partyA; n.partyB=c.partyB; n.parties=clone(c.parties||[]).map(q=>Object.assign(q,{id:uid(),custody:false}));
  n.enf={origNo:c.no||"",origCourt:Store.settings.court||"",origFiled:(c.dates||{}).acceptedAt||c.created||"",judgedAt:(c.dates||{}).judgedAt||"",sentence:c.sentence||(c.charges||[]).map(y=>y.sentence).filter(Boolean).join("، "),served:"",ground:"fine"};
  n.dates.appliedAt=isoD(new Date()); n.linked=[c.id]; c.linked=(c.linked||[]).concat(n.id);
  n.timeline.push({at:isoDT(new Date()),text:"އަދަބު ތަންފީޒުކުރަން އެދުނީ. ހުކުމް: "+(c.no||"")});
  await saveCase(c); await saveCase(n); await claimNo(n); UI.caseTab="over"; location.hash="#c-"+n.id; editEnf(n);
}
function editEnf(c){ const E=c.enf=c.enf||{ground:"fine"};
  openModal(mhead(t("ތަންފީޒުކުރަން އެދޭ ހުކުމް","The sentence to be enforced"),c.no),h("div",{class:"fgrid"},
    fld(t("ހުކުމުގެ ގަޒިއްޔާ ނަންބަރު","Case number of the judgment"),inp(E.origNo||"",v=>E.origNo=v)),fld(t("ހުކުމްކުރި ކޯޓު","Court"),inp(E.origCourt||Store.settings.court||"",v=>E.origCourt=v)),
    fld(t("ހުށަހެޅުނު ތާރީޚު","Filed on"),inp(E.origFiled||"",v=>E.origFiled=v,{type:"date"})),fld(t("ހުކުމްކުރި ތާރީޚު","Judgment date"),inp(E.judgedAt||"",v=>E.judgedAt=v,{type:"date"})),
    fld(t("ކަނޑައެޅުނު އަދަބު","Sentence given"),area(E.sentence||"",v=>E.sentence=v,2)),fld(t("ތަންފީޒުކުރެވުނު މިންވަރު","Part already carried out"),area(E.served||"",v=>E.served=v,2)),
    fld(t("އެދޭ ސަބަބު","Ground"),sel(E.ground||"fine",ENF_GROUND(),v=>E.ground=v)),fld(t("ޕީޖީގެ ފޯމު / ރެފަރެންސް ނަންބަރު","PG form / reference no."),inp(c.refNo||"",v=>c.refNo=v))),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ closeModal(); await saveCase(c); }},t("ރައްކާކުރުން","Save")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
function enfPanel(c){ const E=c.enf||{};
  return h("section",{class:"card"},h("h3",null,t("ތަންފީޒުކުރަން އެދޭ ހުކުމް","Sentence to be enforced")),
    h("div",{class:"sm"},[E.origNo,E.judgedAt?fD(E.judgedAt):"",(ENF_GROUND0.find(g=>g[0]===E.ground)||[])[1]].filter(Boolean).join(" · ")),
    E.sentence?h("p",null,E.sentence):null,E.served?h("div",{class:"sm"},t("ތަންފީޒުކުރެވުނު: ","Carried out: ")+E.served):null,E.result?h("div",{class:"note"},t("ނިންމި ގޮތް: ","Decided: ")+E.result):null,
    h("div",{class:"bar"},h("button",{class:"btn",type:"button",onclick:()=>editEnf(c)},t("ބަދަލުކުރުން","Edit"))));
}
function recordEnf(c){ const E=c.enf=c.enf||{}, q={out:"enforce",present:E.present||"yes",text:E.result||""};
  const box=h("div",{class:"fgrid"},fld(t("ނިންމުން","Decision"),sel(q.out,ENF_OUT(),v=>q.out=v)),fld(t("ކުށްވެރިޔާ","Convicted person"),sel(q.present,[["yes",t("ހާޒިރުގައި","Present")],["no",t("ޣައިރު ހާޒިރުގައި","In absence")]],v=>q.present=v)),
    fld(t("ނިންމި ގޮތް (އަދަބު)","What was decided (sentence)"),area(q.text,v=>q.text=v,3,{placeholder:t("މިސާލު: ދައްކާނުލާ ޖޫރިމަނާއަށް ބަދަލުގައި ...","e.g. in place of the unpaid fine ...")})));
  openModal(mhead(t("އަދަބު މުރާޖައާކޮށް ނިންމުން","Record the sentence review"),c.no),box,h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
    const x=c.dates; x.orderAt=isoDT(new Date()); x.outcome=q.out; E.present=q.present; E.result=q.text||ENF_OUT0.find(o=>o[0]===q.out)[1];
    c.timeline.push({at:x.orderAt,text:"ނިންމުން: "+E.result+(q.present==="no"?" (ޣައިރު ހާޒިރުގައި)":"")});
    (c.hearings||[]).filter(y=>y.status==="sched"&&D(y.at)<=new Date()).forEach(y=>y.status="held");
    closeModal(); await saveCase(c); await moveStage(c,"decided"); if(!$("modal").classList.contains("on")) openForm(c,"enf-decision"); }},t("ރެކޯޑުކުރުން","Record")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
/* an extension is a new request with its own ICMS number, on the same person's file */
async function extendRemand(c){
  const n=newCase("remand"); const p=partiesOf(c,"b")[0]||{};
  n.title=c.title; n.offence=c.offence; n.partyA=c.partyA; n.partyB=c.partyB; n.parties=clone(c.parties||[]).map(q=>Object.assign(q,{id:uid()}));
  n.inCustody=true; n.dates.courtAt=isoDT(new Date()); n.dates.basis="60l"; n.linked=[c.id]; c.linked=(c.linked||[]).concat(n.id);
  n.hearings.push({id:uid(),at:isoDT(new Date()),kind:"remand",status:"sched",minutes:"",outcome:"",checks:{}});
  n.timeline.push({at:isoDT(new Date()),text:"ބަންދު އިތުރުކުރަން އެދުނީ. ކުރީގެ އަމުރު: "+(c.no||"")});
  await saveCase(c); await saveCase(n); await claimNo(n); UI.caseTab="over"; location.hash="#c-"+n.id;
}

/* ======================= jurisdiction: Courts Act, Schedule 5 ======================= */
const SCH5=[[/ޤަޞްދުގައި މީހ|ގަސްދުގައި މީހ|މީހުން މެރުމ|މީހަކު މެރުމ|މަރާލުމ/,"2(ހ)","ގަސްދުގައި މީހުން މެރުމުގެ ކުށް","Intentional murder"],[/މަސްތުވާ|17\/2011/,"2(ށ)","މަސްތުވާތަކެއްޗާ ބެހޭ ގާނޫނުގެ މައްސަލަ","Drugs Act case"],[/ވަގު ނޫޓ|ވަގު ކޮއިން/,"2(ރ)","ވަގު ނޫޓާއި ކޮއިން","Counterfeit currency"],[/ޓެރަރިޒަމ|ޓެރަރިސްޓ/,"2(ބ)","ޓެރަރިޒަމް","Terrorism"],[/ގަދަކަމުން ޒިނޭ|ރޭޕ/,"2(ކ)","ގަދަކަމުން ޒިނޭކުރުން","Rape"],[/ފިތުނަ|ދައުލަތާ އިދިކޮޅ/,"2(ޅ)","ދައުލަތާ އިދިކޮޅު ހަރަކާތާއި ފިތުނަ","Crimes against the State"]];
/* Bill 44/2026 to amend the Courts Act, as passed by the Majlis Judiciary Committee on 13 Dec 2026 (report M20/R/JD/2026/4,
   schedule 1, item 85): a new Schedule 5. Until the court sets the date it came into force, the current Schedule 5 is applied
   and the box only says what the bill would change. */
const SCH5_26=[[/ޤަޞްދުގައި މީހ|ގަސްދުގައި މީހ|މީހުން މެރުމ|މީހަކު މެރުމ|މަރާލުމ/,"2(ހ)","ގަސްދުގައި މީހުން މެރުމުގެ ކުށް","Intentional murder"],[/ޓްރެފިކ|ޓްރެފިކިންގ|traffick/i,"2(ށ)","މަސްތުވާތަކެތި ޓްރެފިކްކުރުން","Drug trafficking"],[/ވަގު ނޫޓ|ވަގު ކޮއިން/,"2(ރ)","ވަގު ނޫޓާއި ކޮއިން","Counterfeit currency"],[/ޓެރަރިޒަމ|ޓެރަރިސްޓ/,"2(ބ)","ޓެރަރިޒަމް","Terrorism"],[/ގަދަކަމުން ޒިނޭ|ރޭޕ/,"2(ޅ)","ގަދަކަމުން ޒިނޭކުރުން","Rape"]];
/* Members' amendment tabled for the 30th sitting, 15 Dec 2026: 2(ށ) excludes only drug-trafficking cases that carry the death
   penalty. Death is set in the Drugs Act only by s.112(ބ) (bringing in Schedule 1 drugs above the s.112(ޅ) weights). */
const SCH5_26F=[/(މަސްތުވާ|17\/2011)[\s\S]*(މަރުގެ އަދަބ|\b112\b)|(މަރުގެ އަދަބ|\b112\b)[\s\S]*(މަސްތުވާ|17\/2011)/,"2(ށ)","މަރުގެ އަދަބު ކަނޑައަޅާ މަސްތުވާތަކެތީގެ ކުށް (17/2011، 112(ބ))","Drug offence carrying the death penalty (Act 17/2011 s.112(ބ))"];
const ja26Rules=()=>(Store.settings||{}).ja26floor? SCH5_26.map(r=>r[1]==="2(ށ)"?SCH5_26F:r): SCH5_26;
const ja26From=()=>(Store.settings||{}).ja26||"";
const ja26On=c=>{ const f=ja26From(); if(!f) return false; const d=D(c&&(typeof filedOn==="function"?filedOn(c):c.created))||new Date(); return isoD(d)>=f; };
function jurisdictionFlags(c,rules){
  const neu=rules===undefined? ja26On(c): rules==="2026";
  const hay=DVN([c.offence,c.laws,c.title].concat((c.charges||[]).map(x=>x.text+" "+x.law)).join(" ")), out=[];
  if(c.group==="crim"||c.type==="remand"||c.type==="order") (neu?ja26Rules():SCH5).forEach(([re,n,dv,en])=>{ if(re.test(hay)||re.test(DVN(re.source))&&false) out.push({n,txt:t(dv,en)}); });
  const v=+String(c.value||"").replace(/[^\d.]/g,"");
  if(c.group==="crim"&&/ވައްކަނ|ޓެކުނ|ހިޔާނާތ|މަކަރާއި|ހީލަތ|ފޭރުނ/.test(hay)&&v>=(neu?1000000:100000)) out.push({n:"2(ނ)",txt:neu?t("ވައްކަން، ޓެކުން، ހިޔާނާތް، މަކަރާއި ހީލަތް ނުވަތަ ފޭރުމުގައި 1,000,000 ރުފިޔާ ނުވަތަ އެއަށްވުރެ ގިނަ","Theft, embezzlement, fraud or robbery of MVR 1 million or more"):t("ވައްކަން، ޓެކުން، ހިޔާނާތް، މަކަރާއި ހީލަތް ނުވަތަ ފޭރުމުގައި 100,000 ރުފިޔާ ނުވަތަ އެއަށްވުރެ ގިނަ","Theft, embezzlement, fraud or robbery of MVR 100,000 or more")});
  if(c.type==="trial"){ const atOff=!!D(c.dates&&c.dates.offenceAt), ref=D(c.dates&&c.dates.offenceAt)||D(c.dates&&c.dates.arrestedAt)||D(typeof filedOn==="function"?filedOn(c):c.created)||new Date();
    (c.parties||[]).filter(p=>p.role==="b"&&D(p.dob)).forEach(p=>{ const adult=new Date(D(p.dob)); adult.setFullYear(adult.getFullYear()+18);
      if(ref<adult) out.push({n:"18/2019 · 21",law:1,txt:t((p.name||"ތުހުމަތުކުރެވޭ ފަރާތް")+" ކުޑަކުއްޖެއް (18 އަހަރު ނުފުރޭ"+(atOff?" ކުށް ކުރި ތާރީޚުގައި":"")+"). ކުޑަކުދިން ކުރާ ކުށުގެ މައްސަލަ ފުރަތަމަ މަރުޙަލާގައި ބަލާނީ ޖުވެނައިލް ކޯޓުން."+(atOff?"":" ކުށް ކުރި ތާރީޚު ލިޔުއްވާ."),(p.name||"The accused")+" is a child (under 18"+(atOff?" on the date of the offence":"")+"). Offences by children are heard at first instance by the Juvenile Court."+(atOff?"":" Enter the date of the offence to be sure."))}); }); }
  if(neu? v>=10000000: v>=5000000) out.push(neu?{n:"2(ކ)",txt:t("10,000,000 ރުފިޔާ ނުވަތަ އެއަށްވުރެ ގިނަ","MVR 10 million or more")}:{n:"2(އ)",txt:t("5,000,000 ރުފިޔާ ނުވަތަ އެއަށްވުރެ ގިނަ","MVR 5 million or more")});
  return out;
}
function ja26Diff(c){
  if(ja26On(c)) return null;
  const a=jurisdictionFlags(c,"2010").filter(f=>!f.law), b=jurisdictionFlags(c,"2026").filter(f=>!f.law);
  const k=f=>/ވައްކަނ|Theft/.test(f.txt)?"theft":/މަސްތުވާ|Drug/.test(f.txt)?"drug":/ރުފިޔާ ނުވަތަ|MVR/.test(f.txt)?"value":f.txt;
  const gone=a.filter(f=>!b.some(g=>k(g)===k(f))), added=b.filter(g=>!a.some(f=>k(f)===k(g)));
  const drugs=gone.some(f=>k(f)==="drug");
  return gone.length||added.length? {gone,added,drugs}: null;
}
function ja26FloorBox(){
  const cb=h("input",{type:"checkbox",onchange:async e=>{ Store.settings.ja26floor=e.target.checked; await saveSettings(); }}); cb.checked=!!(Store.settings||{}).ja26floor;
  return h("label",{class:"bar sm",style:"margin-top:4px;gap:6px;cursor:pointer"},cb,t("15 ޑިސެމްބަރު 2026 ގެ ހުށަހެޅުމުން 2(ށ) އިސްލާހުކުރެވިއްޖެ (މަރުގެ އަދަބު ކަނޑައަޅާ ޓްރެފިކްކުރުމުގެ މައްސަލަ އެކަނި)","The 15 Dec 2026 amendment to 2(ށ) was passed (only drug trafficking carrying the death penalty)"));
}
function ja26Note(c){
  const d=ja26Diff(c); if(!d) return null;
  const when=h("input",{class:"inp",type:"date",style:"max-width:170px",value:ja26From(),onchange:async e=>{ Store.settings.ja26=e.target.value||""; await saveSettings(); }});
  return h("div",{class:"sm",style:"margin-top:8px;padding-top:8px;border-top:1px dashed var(--line2)"},
    h("div",null,h("b",null,t("ބިލު 44/2026 (ކޯޓުތަކުގެ ޤާނޫނަށް އިޞްލާޙު): ","Bill 44/2026 (Courts Act amendment): ")),
      t("ޖުޑީޝިއަރީ ކޮމިޓީން 13 ޑިސެމްބަރު 2026 ގައި ފާސްކުރި ގޮތަށް، ޖަދުވަލު 5 ބަދަލުވާނީ މިގޮތަށް. މިހާރު ޢަމަލުކުރެވެނީ ކުރީގެ ޖަދުވަލަށް.","As passed by the Judiciary Committee on 13 Dec 2026, the new Schedule 5 would change this. The current schedule still applies.")),
    d.gone.map(f=>h("div",null,"✓ ",t("މި ކޯޓުން ބެލޭނެ: ","Would be heard here: ")+f.txt+(d.drugs&&f.n==="2(ށ)"?t(" (ބިލުގައި ވަކިކުރަނީ ޓްރެފިކްކުރުމުގެ މައްސަލަ އެކަނި)"," (the bill excludes only drug trafficking)"):""))),
    d.added.map(f=>h("div",null,"✕ ",t("މި ކޯޓުން ނުބެލޭނެ: ","Would not be heard here: ")+f.txt+" ("+t("ބިލުގެ ޖަދުވަލު 5، ","bill's Sch. 5, ")+f.n+")")),
    h("div",{class:"bar",style:"margin-top:6px"},h("span",{class:"mut"},t("ބިލު ޤާނޫނަކަށްވެ ޢަމަލުކުރަން ފެށި ތާރީޚު:","Date the amendment came into force:")),when),ja26FloorBox());
}
function jurisdictionBox(c){
  const neu=ja26On(c), F=jurisdictionFlags(c), diff=ja26Note(c), island=(c.group==="civ"||c.group==="fam")&&(c.type==="inherit"||/ބިނ|ގޯތި|ޢިމާރާތ|އިމާރާތ|ތަރިކަ/.test(DVN(c.title+" "+c.offence)));
  const needV=(c.group==="crim"&&/ވައްކަނ|ޓެކުނ|ހިޔާނާތ|މަކަރާއި|ހީލަތ|ފޭރުނ/.test(DVN(c.offence+" "+(c.charges||[]).map(x=>x.text).join(" "))))||c.group==="civ";
  if(!F.length&&!island&&!needV&&!diff) return null;
  const v=inp(c.value||"",async val=>{ c.value=val; await saveCase(c); },{dir:"ltr",placeholder:"MVR",style:"max-width:180px"});
  return h("section",{class:"card"+(F.length?" warnc":"")},h("h3",{style:"margin-bottom:6px"},neu?t("ކޯޓުގެ އިޚްތިސާސް (ކޯޓުތަކުގެ ގާނޫނު، 2026 ގައި އިސްލާހުކުރި ޖަދުވަލު 5)","Jurisdiction (Courts Act, Schedule 5 as amended in 2026)"):t("ކޯޓުގެ އިޚްތިސާސް (ކޯޓުތަކުގެ ގާނޫނު، ޖަދުވަލު 5)","Jurisdiction (Courts Act, Schedule 5)")),
    F.map(f=>h("div",{class:"note"},t("މެޖިސްޓްރޭޓް ކޯޓަކުން ނުބެލޭނެ: ","Not for a magistrate court: ")+f.txt+" ("+(f.law?t("ޤާނޫނު ","Act ")+f.n:t("ޖަދުވަލު 5، ","Sch. 5, ")+f.n)+")")),
    island? h("div",{class:"sm"},neu?t("މި ޖުޑީޝަލް ދާއިރާގެ ރަށެއްގެ ބިމާއި ޢިމާރާތާއި ނުއުފުލޭ މުދަލުގެ މައްސަލަ ބަލާނީ މި ކޯޓުން، މަދަނީ އިޖުރާއަތުގެ ޤާނޫނުގައި އެހެން ގޮތަކަށް ނެތްނަމަ (ޖަދުވަލު 5، 3).","Land, buildings and other immovable property on an island of this judicial area are heard here, unless the Civil Procedure Act says otherwise (Sch. 5, item 3)."):t("މި ރަށުގެ ބިމާއި ޢިމާރާތާއި، ރަށްވެއްސެއްގެ ތަރިކައިގެ މައްސަލަ ބަލާނީ މި ކޯޓުން (ޖަދުވަލު 5، 3).","Land on the island and an islander's estate are heard here (Sch. 5, item 3).")):null,
    needV? h("div",{class:"bar",style:"margin-top:6px"},h("span",{class:"sm mut"},t("މައްސަލައިގެ އަގު / ފައިސާގެ އަދަދު:","Value involved:")),v):null,
    F.length&&c.status!=="closed"? h("div",{class:"bar",style:"margin-top:8px"},nsBtn(t("ޕީޖީއަށް / އެދުނު ފަރާތަށް އަނބުރާ ފޮނުވުން","Return to the PG / applicant"),async()=>{ c.closedReason=t("އިޚްތިސާސް ނެތުމުން އަނބުރާ ފޮނުވި","Returned: no jurisdiction")+" ("+F.map(f=>f.n).join("، ")+")"; await closeCase(c,c.closedReason); if(c.type==="trial") openForm(c,"j31"); },"red")):null,
    diff, neu&&(c.group==="crim"||c.type==="remand")? ja26FloorBox(): null);
}

/* ======================= people: one file for each person ======================= */
const pkey=p=>(p.idNo||"").trim().toUpperCase()||("n:"+DVN(p.name||"").trim());
const ORG_RE=/ޕޮލިސް|ޕްރޮސިކިއުޓަރ|ކޯޓު$|ކުންފުނި|ކޮމިޝަން|އޮތޯރިޓީ|ސަރވިސް|އިމިގްރޭޝަން|އޮފީސް/;
function peopleIndex(){
  const M=new Map();
  Store.cases.forEach(c=>(c.parties||[]).forEach(p=>{ if(!p.name||ORG_RE.test(p.name)) return; const k=pkey(p); if(!M.has(k)) M.set(k,{key:k,name:p.name,idNo:p.idNo||"",cases:[]}); const e=M.get(k); if(!e.cases.some(x=>x.c.id===c.id)) e.cases.push({c,p}); }));
  return [...M.values()];
}
function personOf(c){ const p=partiesOf(c,"b")[0]; return p&&p.name? peopleIndex().find(e=>e.key===pkey(p)):null; }
function custodyLink(c){ const e=personOf(c); if(!e||e.cases.length<2) return null;
  return h("section",{class:"card"},h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("b",null,e.name)," ",t("ގެ "+e.cases.length+" މައްސަލަ މި ކޯޓުގައި","has "+e.cases.length+" matters in this court")),h("a",{class:"btn sm",href:"#p-"+encodeURIComponent(e.key)},I("users"),t("މީހާގެ ފައިލު","Person's file")))); }
/* this court's earlier judgments against the same ID card */
function priorCases(c){
  const ids=partiesOf(c,"b").map(p=>(p.idNo||"").trim().toUpperCase()).filter(Boolean); if(!ids.length) return null;
  const L=Store.cases.filter(o=>o.id!==c.id&&o.group==="crim"&&(o.dates||{}).judgedAt&&partiesOf(o,"b").some(p=>ids.includes((p.idNo||"").trim().toUpperCase())));
  if(!L.length) return null;
  return h("section",{class:"card"},h("h3",{style:"margin-bottom:6px"},t("މި ކޯޓުން މި އައިޑީ ކާޑާ ދެކޮޅަށް ކުރީގައި ކުރި ހުކުމްތައް","Earlier judgments of this court against this ID")),
    h("div",{class:"list"},L.map(o=>h("div",{class:"trow"},h("div",null,caseLink(o)," ",h("span",{class:"sm"},o.title||""),h("div",{class:"sm mut"},(o.charges||[]).map(x=>(x.text||"")+(x.outcome?": "+x.outcome:"")+(x.sentence?" · "+x.sentence:"")).join(" | "))),h("span",{class:"sm n"},fD(o.dates.judgedAt))))),
    h("div",{class:"sm mut",style:"margin-top:6px"},t("ކުރީގެ ކުށުގެ ރެކޯޑު ހުށަހަޅަނީ ޕީޖީއިން (ގަވާއިދު 138، 140).","The PG submits the full record (Reg 138, 140).")));
}
function viewPeople(){
  const q=h("input",{class:"inp",value:UI.pplQ||"",placeholder:t("ނަމާއި އައިޑީ ކާޑުން ހޯދުން…","Search by name or ID…"),style:"flex:1 1 260px"});
  const box=h("div");
  const draw=()=>{ const w=DVN(UI.pplQ||"").split(/\s+/).filter(Boolean); const L=peopleIndex().filter(e=>!w.length||w.every(x=>DVN(e.name+" "+e.idNo).includes(x))).sort((a,b)=>b.cases.length-a.cases.length||a.name.localeCompare(b.name));
    R(box,L.length? h("section",{class:"panel"},tbl([t("ނަން","Name"),t("އައިޑީ","ID"),t("މައްސަލަ","Matters"),t("ބަންދުގައި","Custody"),t("ފަހުގެ މައްސަލަ","Latest"),""],L.slice(0,300).map(e=>{ const last=e.cases.slice().sort((a,b)=>D(b.c.created)-D(a.c.created))[0];
      return h("tr",null,h("td",null,h("a",{href:"#p-"+encodeURIComponent(e.key)},h("b",null,e.name))),h("td",{class:"n"},e.idNo),h("td",{class:"n"},e.cases.length),h("td",null,e.cases.some(x=>x.p.custody&&x.c.status!=="closed")?h("span",{class:"pill due"},t("ބަންދުގައި","Custody")):""),h("td",null,caseLink(last.c)," ",h("span",{class:"sm mut"},typeName(last.c))),h("td",null,h("a",{class:"btn sm",href:"#p-"+encodeURIComponent(e.key)},t("ފައިލު","File")))); }),700))
      : h("div",{class:"empty"},t("މީހަކު ނުފެނުނު.","No one found."))); };
  q.oninput=()=>{ UI.pplQ=q.value; draw(); };
  R(V,page(t("މީހުން","People"),t("ކޮންމެ މީހެއްގެ ހުރިހާ މައްސަލައެއް، ބަންދުގެ ތާރީހާއި ކަފާލަތު، އެއް ފައިލެއްގައި","Every matter of each person, with custody and bail, in one file")),h("div",{class:"card bar"},q),box); draw();
}
function viewPerson(key){
  const e=peopleIndex().find(x=>x.key===key); if(!e){ R(V,h("div",{class:"card"},t("ނުފެނުނު.","Not found."))); return; }
  const L=e.cases.slice().sort((a,b)=>D(a.c.created)-D(b.c.created));
  const rem=L.filter(x=>x.c.type==="remand"), held=rem.reduce((n,x)=>n+(+(x.c.dates||{}).detainDays||0),0);
  const ev=[]; L.forEach(({c})=>{ const x=c.dates||{};
    if(x.arrestedAt) ev.push([x.arrestedAt,t("ހައްޔަރުކުރި","Arrested"),c]);
    if(c.type==="remand"&&x.orderAt) ev.push([x.orderAt,(x.outcome==="detain"||!x.outcome)&&x.detainDays?t("ބަންދު: "+x.detainDays+" ދުވަސް","Remand: "+x.detainDays+" days")+(x.basis?" · "+((REMAND_BASIS.find(b=>b[0]===x.basis)||[])[1]||"").split(":")[0]:""):x.basis==="60sh"?t("ޝަރީއަތް ނިމެންދެން ބަންދު","Until the trial ends"):t("ނިންމި","Decided"),c]);
    if(c.type==="bail"&&x.orderAt) ev.push([x.orderAt,t("ކަފާލަތު","Bail"),c]);
    if(c.type==="review"&&x.orderAt) ev.push([x.orderAt,t("ބަންދު މުރާޖައާ","Detention review"),c]);
    if(c.type==="trial"){ if(x.acceptedAt||c.created) ev.push([x.acceptedAt||c.created,t("ދައުވާ ކުރި","Charged"),c]); if(x.judgedAt) ev.push([x.judgedAt,t("ހުކުމް","Judgment"),c]); }
    ((c.bail||{}).breaches||[]).forEach(b=>ev.push([b.at,t("ކަފާލަތުގެ ޝަރުތާ ހިލާފުވި","Bail breach"),c])); });
  ev.sort((a,b)=>D(a[0])-D(b[0]));
  R(V,page(e.name,(e.idNo?e.idNo+" · ":"")+t(e.cases.length+" މައްސަލަ",e.cases.length+" matters"),h("a",{class:"btn",href:"#people"},t("މީހުން","People"))),
    conflictHit(e.name+" "+e.idNo)? h("div",{class:"note"},t("މި ނަމަކީ ފަނޑިޔާރު އުޒުރުވެރިވާންޖެހިދާނެ ފަރާތެއްގެ ލިސްޓުގައިވާ ނަމެކެވެ.","This person is on your recusal list.")):null,
    h("div",{class:"row"},
      h("div",{class:"col3"},panel("clock",t("ބަންދާއި ކަފާލަތާއި ދައުވާގެ ތާރީހު","Custody, bail and charges"),null,
        ev.length? h("ol",{class:"tl"},ev.map(([at,tx,c])=>h("li",null,h("span",{class:"n sm"},fDT(at))," ",h("b",null,tx)," ",caseLink(c)))): h("div",{class:"mut"},"—"),
        h("div",{class:"sm",style:"margin-top:8px"},t("ބަންދު އަމުރުތަކުގެ ޖުމްލަ ދުވަސް: ","Total days in remand orders: "),h("b",{class:"n"},held),t(" (ހުކުމުގައި ހިސާބުކުރުމަށް، ގަވާއިދު 140)"," (for sentencing, Reg 140)")))),
      h("div",{class:"col2"},panel("folder",t("މައްސަލަތައް","Matters"),null,h("div",{class:"list"},L.map(({c,p})=>h("div",{class:"trow"},h("div",null,caseLink(c)," ",chip(c),h("div",{class:"sm mut"},(c.title||"").slice(0,60)+" · "+roleName(c,p.role))),phasePill(c))))))));
}

/* the magistrate's own list of people to recuse from */
function conflictHit(text){ const L=(Store.settings.conflicts||"").split(/\n/).map(s=>s.trim()).filter(Boolean); const hay=DVN(text||"").toUpperCase(); return L.find(n=>hay.includes(DVN(n).toUpperCase())); }
function conflictsOf(c){ return (c.parties||[]).map(p=>conflictHit((p.name||"")+" "+(p.idNo||""))?p.name:null).filter(Boolean); }

/* bail: the conditions, reporting and breaches */
function bailPanel(c){
  c.bail=c.bail||{conditions:"",report:"",surety:"",passport:"",breaches:[]};
  const b=c.bail, sv=async()=>saveCase(c);
  return panel("flag",t("ކަފާލަތުގެ ޝަރުތުތައް","Bail conditions"),null,
    h("div",{class:"fgrid"},fld(t("ޝަރުތުތައް","Conditions"),area(b.conditions,v=>{ b.conditions=v; sv(); },3),true),fld(t("ހާޒިރުވާންޖެހޭ ދުވަސްތައް","Reporting days"),inp(b.report,v=>{ b.report=v; sv(); })),fld(t("ޒާމިނު","Surety"),inp(b.surety,v=>{ b.surety=v; sv(); })),dateField(b,"passport",t("ޕާސްޕޯޓު ހިފެހެއްޓި","Passport held"),"yn",v=>{ b.passport=v; sv(); })),
    (b.breaches||[]).length? h("div",{class:"list",style:"margin-top:8px"},b.breaches.map(x=>h("div",{class:"trow"},h("span",null,x.note),h("span",{class:"n sm"},fDT(x.at))))):null,
    h("div",{class:"bar",style:"margin-top:8px"},nsBtn(t("ޝަރުތާ ހިލާފުވި","Record a breach"),()=>{ const n=area("",null,2); openModal(mhead(t("ކަފާލަތުގެ ޝަރުތާ ހިލާފުވުން","Bail breach"),c.no),fld(t("ތަފްސީލު","Details"),n,true),h("div",{class:"bar"},
      h("button",{class:"btn dk",type:"button",onclick:async()=>{ b.breaches=(b.breaches||[]).concat({at:isoDT(new Date()),note:n.value}); logEv(c,"ކަފާލަތުގެ ޝަރުތާ ހިލާފުވި: "+n.value); closeModal(); await saveCase(c); }},t("ރެކޯޑުކުރުން","Record")),
      h("button",{class:"btn red",type:"button",onclick:async()=>{ b.breaches=(b.breaches||[]).concat({at:isoDT(new Date()),note:n.value}); logEv(c,"ކަފާލަތުގެ ޝަރުތާ ހިލާފުވި: "+n.value); closeModal(); await saveCase(c); await extendRemand(c); }},t("ރެކޯޑުކޮށް ބަންދަށް އެދުމެއް ހުޅުވުން","Record and open a remand request")))); },"red")));
}

/* ======================= hearings: smart dates, notices, records, briefs ======================= */
function smartDates(c,at,chk,preset){
  const lim=(preset&&preset.mustBy)? {due:preset.mustBy,title:preset.why||""}: (()=>{ const d=deadlines(c).filter(x=>!x.done&&D(x.due)>=today0()).sort((a,b)=>D(a.due)-D(b.due))[0]; return d?{due:D(d.due),title:d.title+(d.cite?" ("+d.cite+")":"")}:null; })();
  const days=[]; let d=today0(); while(days.length<8){ if(!isOff(d)) days.push(new Date(d)); d=addD(d,1); }
  const cnt=day=>allHearings().filter(a=>a.x.status==="sched"&&dayDiff(a.x.at,day)===0).length;
  const time=()=>(at.value.split("T")[1]||"10:00");
  return h("div",{class:"card",style:"padding:10px 12px;display:flex;flex-direction:column;gap:6px"},
    lim? h("div",{class:"sm"},h("b",null,t("މި ތާރީހުގެ ކުރިން: ","Must be held by: ")+fD(lim.due))," · ",lim.title):null,
    h("div",{class:"bar",style:"gap:6px"},h("span",{class:"sm mut"},t("އެންމެ ކައިރި ދުވަސްތައް:","Earliest days:")),days.map(x=>{ const n=cnt(x), late=lim&&dayDiff(x,lim.due)>0;
      const b=h("button",{type:"button",class:"btn sm"+(late?" red":""),title:n+" "+t("އަޑުއެހުން","hearings")},DV_D[x.getDay()].slice(0,4)+" "+x.getDate()+" ",h("span",{class:"n mut"},"("+n+")"));
      b.onclick=()=>{ at.value=isoD(x)+"T"+time(); chk(); }; return b; })));
}
function viberText(c,x){
  const k=HK[x.kind]||[x.kind];
  return [Store.settings.court||"","ގަޒިއްޔާ ނަންބަރު: "+(c.no||""),DVU(k[0])+": "+DV_D[D(x.at).getDay()]+"، "+fD(x.at)+"، "+fT(x.at),(x.room?"ތަން: "+x.room:"ތަން: "+(Store.settings.court||"")),"ވަގުތަށް ހާޒިރުވުން އެދެމެވެ."].filter(Boolean).join("\n");
}
function noticeModal(c,x){
  const tx=viberText(c,x); const ta=area(tx,null,6); const ph=(c.parties||[]).filter(p=>p.phone).map(p=>h("div",{class:"sm"},h("b",null,p.name)," · ",h("span",{class:"n",dir:"ltr"},p.phone)));
  openModal(mhead(t("ނޯޓިސް: ވައިބަރަށް ކޮޕީކުރުން","Notice: copy for Viber"),c.no),ta,ph.length?h("div",null,ph):h("div",{class:"sm mut"},t("ފަރާތްތަކުގެ ފޯނު ނަންބަރު ފަރާތްތަކުގެ ބައިން ލިޔެވޭނެ.","Add phone numbers under Parties.")),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ try{ await navigator.clipboard.writeText(ta.value); }catch(e){} x.viber=isoDT(new Date()); logEv(c,"ނޯޓިސް ވައިބަރުން ފޮނުވަން ކޮޕީކުރީ: "+fDT(x.at)); closeModal(); await saveCase(c); toast(t("ކޮޕީކުރެވިއްޖެ. ވައިބަރުގައި ޕޭސްޓު ކުރައްވާ.","Copied. Paste it in Viber.")); }},t("ކޮޕީކޮށް ފޮނުވީކަން ރެކޯޑުކުރުން","Copy and record it as sent")),
      h("button",{class:"btn",type:"button",onclick:()=>printHTML('<div style="font:16px Faruma,serif;white-space:pre-wrap;direction:rtl;padding:40px">'+ta.value.replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</div>')},t("ޗާޕުކުރުން","Print")),
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ނުފޮނުވާ","Not now"))));
}
/* the clerk's full record: a Word file attached to the hearing */
function hearingRecordBtn(c,x){
  if(x.recordDoc){ const d=(c.docs||[]).find(y=>y.id===x.recordDoc); return h("span",{class:"bar sm"},h("span",{class:"pill done"},"✓ "+t("ކާތިބުގެ މަހުޒަރު","Clerk's record")),d?h("button",{class:"btn sm",type:"button",onclick:()=>openDoc(c.id,d.id)},t("ހުޅުވުން","Open")):null); }
  return h("button",{class:"btn sm",type:"button",onclick:()=>attachRecord(c,x)},I("upload"),t("ކާތިބުގެ ފުރިހަމަ މަހުޒަރު (ވޯޑް)","Attach the clerk's record (Word)"));
}
function attachRecord(c,x){
  const fi=h("input",{type:"file",accept:".docx,.doc,.pdf,.txt"});
  fi.onchange=async()=>{ const f=fi.files[0]; if(!f) return; try{ toast(t("ކިޔަނީ…","Reading…")); const fd=await readFile(f); const d=await newDocFromText(c,"ޝަރީއަތުގެ މަހުޒަރު (ކާތިބު)، "+fD(x.at),"minutes",fd.text||"",false); d.sec="stmt"; d.src="court"; x.recordDoc=d.id;
      try{ const o=await storeOriginal(c,f); if(o){ o.sec="stmt"; o.src="court"; } }catch(e){}
      logEv(c,"ކާތިބުގެ މަހުޒަރު ހަވާލުކުރީ: "+fD(x.at)); closeModal(); await saveCase(c); toast(t("ހަވާލުކުރެވިއްޖެ.","Attached.")); }catch(e){ console.error(e); toast(t("ފައިލު ނުކިޔެވުނު.","Could not read the file.")); } };
  openModal(mhead(t("ކާތިބުގެ ފުރިހަމަ މަހުޒަރު","The clerk's full record"),c.no+" · "+fDT(x.at)),h("p",{class:"sm mut"},t("ކާތިބު ލިޔުނު ވޯޑް ފައިލު. މަހުޒަރުގެ މަސައްކަތް ފުރިހަމަވާނީ މި ފައިލު ހަވާލުކުރުމުންނެވެ.","The Word file the clerk wrote. The minutes task closes when it is attached.")),h("label",{class:"btn dk"},I("upload"),t("ފައިލު ހޮވުން","Choose the file"),fi),
    h("div",{class:"bar"},h("button",{class:"btn",type:"button",onclick:async()=>{ x.noRecord=1; logEv(c,"މި އަޑުއެހުމަށް ކާތިބުގެ މަހުޒަރެއް ނުލިޔެ"); closeModal(); await saveCase(c); }},t("މި އަޑުއެހުމަށް މަހުޒަރެއް ނުލިޔޭ","No record for this hearing")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
/* a short AI brief of where the case stands, before the hearing */
function briefBox(c){
  const out=h("div");
  if(c.brief) R(out,h("div",{class:"card ai",style:"padding:8px 12px;margin-bottom:8px"},h("div",{class:"sm mut"},t("މައްސަލައިގެ ހުލާސާ (އޭއައި) · ","Case brief (AI) · ")+fDT(c.brief.at)),h("div",{style:"white-space:pre-wrap"},c.brief.text)));
  return h("div",null,h("div",{class:"bar",style:"margin-bottom:6px"},aiBtn(t("މައްސަލަ މިހާރު އޮތް ގޮތުގެ ހުލާސާ","Case brief"),async()=>{ const r=await ask("You are the magistrate's clerk. In formal Dhivehi (Dhivehi Academy spelling), write a brief of 3 to 5 short lines on where this case stands right now, for the magistrate to read before the hearing: the stage, what happened at the last hearing, witnesses heard and outstanding, pending applications, the next statutory limit with its date, and anything the magistrate must decide today. No advice on the outcome. Plain text only.\n\n"+caseRecord(c,{short:true}),{modelTier:"default"}); if(r.text){ c.brief={at:isoDT(new Date()),text:r.text.trim()}; await saveCase(c); R(out,h("div",{class:"card ai",style:"padding:8px 12px;margin-bottom:8px"},h("div",{style:"white-space:pre-wrap"},c.brief.text))); } },"sm")),out);
}

/* ======================= the cause list, moving a day, end of day ======================= */
function causeList(day){
  const d=day||today0(); const L=allHearings().filter(a=>dayDiff(a.x.at,d)===0&&a.x.status!=="adj");
  const esc=s=>String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const pick=h("input",{class:"inp",type:"date",value:isoD(d)}); pick.onchange=()=>{ closeModal(); causeList(D(pick.value)); };
  const html='<div style="direction:rtl;font-family:Faruma,serif;padding:24px"><h2 style="text-align:center">'+esc(Store.settings.court)+'</h2><h3 style="text-align:center">ޝަރީއަތުގެ މަޖިލީހުގެ ތާވަލު · '+esc(DV_D[d.getDay()]+"، "+fD(d))+'</h3><table style="width:100%;border-collapse:collapse" border="1" cellpadding="6"><tr><th>ގަޑި</th><th>ގަޒިއްޔާ ނަންބަރު</th><th>ފަރާތްތައް</th><th>އަޑުއެހުން</th><th>ތަން</th></tr>'+
    L.map(a=>'<tr><td>'+fT(a.x.at)+'</td><td>'+esc(a.c.no)+'</td><td>'+esc(vsPlain(a.c))+'</td><td>'+esc(DVU((HK[a.x.kind]||[a.x.kind])[0]))+'</td><td>'+esc(a.x.room||"")+'</td></tr>').join("")+'</table></div>';
  openModal(mhead(t("ކޯޓުގެ ތާވަލު","Cause list"),fD(d)),fld(t("ދުވަސް","Day"),pick),L.length? h("div",{class:"list"},L.map(a=>h("div",{class:"trow"},h("span",{class:"n"},fT(a.x.at)),h("span",null,a.c.no+" · "+vsPlain(a.c)),h("span",{class:"sm"},DVU((HK[a.x.kind]||[a.x.kind])[0]))))): h("div",{class:"empty"},t("މި ދުވަހަށް އަޑުއެހުމެއް ނެތް.","No hearings that day.")),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:()=>printHTML(html)},t("ޗާޕުކުރުން","Print")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ނިންމާލުން","Close"))));
}
const vsPlain=c=>{ const A=partiesOf(c,"a").map(p=>p.name).join("، "), B=partiesOf(c,"b").map(p=>p.name).join("، "); return (A&&B)? A+" ވ. "+B: (c.title||B||A||""); };
function moveDay(){
  const from=h("input",{class:"inp",type:"date",value:isoD(today0())}), to=h("input",{class:"inp",type:"date",value:isoD(addWD(today0(),1))}), why=inp("",null,{placeholder:t("ސަބަބު (މިސާލު: ފަނޑިޔާރު ބަލިވެގެން، ކަރަންޓު ކެނޑިގެން)","Why (e.g. illness, power cut, no ferry)")});
  const list=h("div"); const draw=()=>{ const L=allHearings().filter(a=>a.x.status==="sched"&&dayDiff(a.x.at,D(from.value))===0); R(list,L.length? h("div",{class:"list"},L.map(a=>h("div",{class:"trow"},h("span",{class:"n"},fT(a.x.at)),h("span",null,a.c.no+" · "+(a.c.title||""))))): h("div",{class:"mut sm"},t("އެ ދުވަހަށް ތާވަލުކުރެވިފައިވާ އަޑުއެހުމެއް ނެތް.","Nothing scheduled that day."))); };
  from.onchange=draw; draw();
  openModal(mhead(t("ދުވަހެއްގެ އަޑުއެހުންތައް ބަދަލުކުރުން","Move a whole day"),""),h("div",{class:"fgrid"},fld(t("މި ދުވަހުން","From"),from),fld(t("މި ދުވަހަށް","To"),to),fld(t("ސަބަބު","Reason"),why,true)),list,
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ const L=allHearings().filter(a=>a.x.status==="sched"&&dayDiff(a.x.at,D(from.value))===0); if(!L.length) return closeModal();
      if(!D(to.value)) return;
      for(const item of L){
        const warning=trialTimingWarning(item.c,item.x.kind,D(to.value));
        if(warning){ toast(item.c.no+" · "+warning); return; }
      }
      const texts=[]; for(const a of L){ const old=a.x.at; a.x.at=to.value+"T"+(old.split("T")[1]||"10:00"); a.x.adjBy="court"; a.c.timeline.push({at:isoDT(new Date()),text:"އަޑުއެހުން "+fDT(old)+" އިން "+fDT(a.x.at)+" އަށް ބަދަލުކުރީ"+(why.value?": "+why.value:"")}); await saveCase(a.c); texts.push(viberText(a.c,a.x)); }
      closeModal(); openModal(mhead(t("ބަދަލުކުރެވިއްޖެ · ނޯޓިސްތައް","Moved · notices"),L.length+" "+t("އަޑުއެހުން","hearings")),area(texts.join("\n\n———\n\n"),null,14),h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ try{ await navigator.clipboard.writeText(texts.join("\n\n")); toast(t("ކޮޕީކުރެވިއްޖެ.","Copied.")); }catch(e){} }},t("ކޮޕީކުރުން","Copy")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ނިންމާލުން","Close")))); }},t("ބަދަލުކުރުން","Move them")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
function endOfDay(){
  const t0=today0(), tm=addD(t0,1);
  const done=[]; Store.cases.forEach(c=>(c.timeline||[]).filter(e=>dayDiff(e.at,t0)===0).forEach(e=>done.push({c,e})));
  const held=allHearings().filter(a=>dayDiff(a.x.at,t0)===0&&a.x.status==="held"), left=allHearings().filter(a=>dayDiff(a.x.at,t0)===0&&a.x.status==="sched");
  const tomH=allHearings().filter(a=>dayDiff(a.x.at,tm)===0), tomT=allTasks().filter(a=>dayDiff(a.d.due,tm)===0), over=allTasks().filter(a=>urg(a.d.due)==="over");
  const sec=(title,items)=>h("div",null,h("h3",{style:"margin:10px 0 4px"},title+" · "+items.length),items.length?h("ul",{style:"margin:0;padding-inline-start:20px"},items):h("div",{class:"mut sm"},"—"));
  openModal(mhead(t("މިއަދުގެ ހުލާސާ","End of day"),fD(t0)),
    sec(t("ބޭއްވި އަޑުއެހުން","Hearings held"),held.map(a=>h("li",null,a.c.no+" · "+DVU((HK[a.x.kind]||[a.x.kind])[0])+(a.x.outcome?": "+a.x.outcome:"")))),
    left.length? sec(t("ނުބޭއްވި / ރެކޯޑު ނުކުރެވި","Not yet recorded"),left.map(a=>h("li",null,a.c.no+" · "+fT(a.x.at)," ",h("button",{class:"btn sm",type:"button",onclick:()=>{ closeModal(); runHearing(a.c.id,a.x.id); }},t("ހުޅުވުން","Open"))))):null,
    sec(t("މިއަދު ކުރެވުނު ކަންތައް","Done today"),done.slice(-25).map(({c,e})=>h("li",null,c.no+" · "+e.text))),
    sec(t("މާދަމާގެ އަޑުއެހުން","Tomorrow's hearings"),tomH.map(a=>h("li",null,fT(a.x.at)+" · "+a.c.no+" · "+DVU((HK[a.x.kind]||[a.x.kind])[0])))),
    sec(t("މާދަމާ ހަމަވާ މުއްދަތު","Due tomorrow"),tomT.map(a=>h("li",null,a.c.no+" · "+a.d.title))),
    sec(t("ފަހަނައަޅާފައިވާ","Overdue"),over.slice(0,15).map(a=>h("li",null,a.c.no+" · "+a.d.title))),
    h("div",{class:"bar",style:"margin-top:10px"},h("button",{class:"btn",type:"button",onclick:closeModal},t("ނިންމާލުން","Close"))));
}

/* ======================= registrations: agreements, powers of attorney, mortgages, wills (Sch. 5, 1(ވ)) ======================= */
const REGK=[["agr","އެއްބަސްވުން","Agreement"],["poa","ޕަވަރ އޮފް އެޓަރނީ","Power of attorney"],["mort","ރަހުނުގެ އެއްބަސްވުން","Mortgage"],["will","ވަސިއްޔަތު","Will"]];
Store.registry=null;
function regLoad(){
  if(Store.registry) return; Store.registry=[];
  if(Store.mode==="db"){ root().collection("registry").onSnapshot(s=>{ Store.registry=s.docs.map(d=>clone(d.data())); if((location.hash||"")==="#reg") route(); },e=>console.warn(e)); }
  else Store.registry=LS.get("registry")||[];
}
async function regSave(e){ const i=Store.registry.findIndex(x=>x.id===e.id); if(i<0) Store.registry.push(e); else Store.registry[i]=e;
  if(Store.mode==="db"){ try{ await root().collection("registry").doc(e.id).set(clone(e)); }catch(er){ toast(t("ރައްކާ ނުކުރެވުނު.","Could not save.")); } } else LS.set("registry",Store.registry); }
function regNextNo(){ const y=new Date().getFullYear(); const n=(Store.registry||[]).filter(e=>String(e.no).endsWith("/"+y)).length+1; return "R-"+String(n).padStart(4,"0")+"/"+y; }
function viewReg(){
  regLoad();
  const q=h("input",{class:"inp",value:UI.regQ||"",placeholder:t("ނަންބަރު، ފަރާތް…","Number, party…"),style:"flex:1 1 240px"});
  const box=h("div"); const draw=()=>{ const w=DVN(UI.regQ||"").split(/\s+/).filter(Boolean); const L=(Store.registry||[]).filter(e=>!w.length||w.every(x=>DVN(e.no+" "+e.parties+" "+e.note).includes(x))).sort((a,b)=>String(b.at).localeCompare(String(a.at)));
    R(box,L.length? h("section",{class:"panel"},tbl([t("ނަންބަރު","No."),t("ބާވަތް","Kind"),t("ފަރާތްތައް","Parties"),t("ތާރީހު","Date"),t("ކޮޕީ","Copy"),""],L.map(e=>h("tr",null,h("td",{class:"n"},e.no),h("td",null,kName(REGK,e.kind)),h("td",null,e.parties),h("td",{class:"n"},fD(e.at)),
      h("td",null,(e.files||[]).map(f=>h("button",{class:"btn sm",type:"button",onclick:()=>downloadOriginal(f,f.versions[f.versions.length-1])},I("down"),f.name))),h("td",null,h("button",{class:"btn sm",type:"button",onclick:()=>regEdit(e)},I("pen"))))),700))
      : h("div",{class:"empty"},t("ރަޖިސްޓަރީ ކުރެވިފައިވާ ލިޔުމެއް ނެތް.","Nothing registered yet."))); };
  q.oninput=()=>{ UI.regQ=q.value; draw(); };
  R(V,page(t("ރަޖިސްޓަރީކުރާ ލިޔުންތައް","Registrations"),(r=>t("އެއްބަސްވުމާއި، ޕަވަރ އޮފް އެޓަރނީއާއި، ރަހުނާއި، ވަސިއްޔަތު (ކޯޓުތަކުގެ ގާނޫނު، ޖަދުވަލު 5، "+r+")","Agreements, powers of attorney, mortgages and wills (Courts Act Sch. 5, "+r+")"))(ja26On(null)?"1(އ)":"1(ވ)"),h("button",{class:"btn dk",type:"button",onclick:()=>regEdit(null)},I("plus"),t("ރަޖިސްޓަރީކުރުން","Register"))),h("div",{class:"card bar"},q),box); draw();
}
function regEdit(e0){
  const e=e0? clone(e0): {id:uid(),no:regNextNo(),kind:"agr",parties:"",at:isoD(new Date()),note:"",files:[]};
  const fi=h("input",{type:"file",multiple:true,style:"display:none"}); const fl=h("div",{class:"sm"},(e.files||[]).map(f=>f.name).join("، "));
  fi.onchange=async()=>{ const holder={files:e.files,timeline:[]}; for(const f of fi.files){ try{ await storeOriginal(holder,f); }catch(er){ toast(t("ރައްކާ ނުކުރެވުނު: ","Could not store: ")+f.name); } } e.files=holder.files; R(fl,e.files.map(f=>f.name).join("، ")); };
  openModal(mhead(e0?t("ރަޖިސްޓަރީ","Registration"):t("އާ ރަޖިސްޓަރީއެއް","New registration"),e.no),
    h("div",{class:"fgrid"},fld(t("ނަންބަރު","No."),inp(e.no,v=>e.no=v,{dir:"ltr"})),fld(t("ބާވަތް","Kind"),sel(e.kind,REGK.map(k=>[k[0],t(k[1],k[2])]),v=>e.kind=v)),fld(t("ފަރާތްތައް (ނަމާއި އައިޑީ)","Parties (names and IDs)"),area(e.parties,v=>e.parties=v,2),true),fld(t("ތާރީހު","Date"),inp(e.at,v=>e.at=v,{type:"date"})),fld(t("ނޯޓު","Note"),inp(e.note,v=>e.note=v))),
    h("div",{class:"bar"},h("label",{class:"btn sm"},I("upload"),t("ލިޔުމުގެ ކޮޕީ","Copy of the document"),fi),fl),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ await regSave(e); closeModal(); viewReg(); }},t("ރައްކާކުރުން","Save")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}

/* ======================= statistics for the Department of Judicial Administration ======================= */
function disposedOn(c){ if(c.status!=="closed") return null; return c.closedOn||(c.dates||{}).judgedAt||(c.dates||{}).orderAt||((c.timeline||[]).slice(-1)[0]||{}).at||c.updated; }
function viewStats(){
  const P=UI.statP||"m", now=new Date(); const y=now.getFullYear(), m=now.getMonth();
  const off=UI.statOff||0;
  const range=P==="m"? [new Date(y,m-off,1),new Date(y,m-off+1,1)]: P==="q"? [new Date(y,Math.floor(m/3)*3-3*off,1),new Date(y,Math.floor(m/3)*3-3*off+3,1)]: [new Date(y-off,0,1),new Date(y-off+1,0,1)];
  const [a,b]=range, inR=v=>{ const d=D(v); return d&&d>=a&&d<b; };
  const lab=P==="y"? String(a.getFullYear()): fD(a)+" – "+fD(addD(b,-1));
  const G=["crim","ord","civ","fam"], real=Store.cases.filter(c=>!c.sample||UI.statSamples);
  const row=g=>{ const L=real.filter(c=>c.group===g); const filed=L.filter(c=>inR(c.created)).length, disp=L.filter(c=>inR(disposedOn(c))), pend=L.filter(c=>D(c.created)<b&&!(c.status==="closed"&&D(disposedOn(c))<b));
    const avg=disp.length? Math.round(disp.reduce((n,c)=>n+Math.max(0,dayDiff(disposedOn(c),c.created)),0)/disp.length):0;
    const age=[0,0,0,0]; pend.forEach(c=>{ const d=dayDiff(b,c.created); age[d<=90?0:d<=180?1:d<=365?2:3]++; });
    return {g,filed,disp:disp.length,pend:pend.length,avg,age}; };
  const rows=G.map(row), tot=rows.reduce((o,r)=>({filed:o.filed+r.filed,disp:o.disp+r.disp,pend:o.pend+r.pend}),{filed:0,disp:0,pend:0});
  const adj={}; real.forEach(c=>(c.hearings||[]).filter(x=>x.status==="adj"&&inR(x.at)).forEach(x=>{ adj[x.adjBy||"other"]=(adj[x.adjBy||"other"]||0)+1; }));
  const heard=real.reduce((n,c)=>n+(c.hearings||[]).filter(x=>x.status==="held"&&inR(x.at)).length,0);
  const cust=detainees().length, regs=(regLoad(),(Store.registry||[]).filter(e=>inR(e.at)).length);
  const text=[Store.settings.court||"","ތަފްސީލީ ހިސާބު: "+lab,"",...rows.map(r=>groupName(r.g)+": ހުށަހެޅުނު "+r.filed+"، ނިމުނު "+r.disp+"، ބާކީ "+r.pend+"، ނިންމި މައްސަލައެއް ނިމުމަށް ދުވަސް (އެވްރެޖް) "+r.avg+"، ބާކީ މައްސަލަތަކުގެ އުމުރު: 90 ދުވަހާ ހަމައަށް "+r.age[0]+"، 91-180 "+r.age[1]+"، 181-365 "+r.age[2]+"، 365 އަށްވުރެ ގިނަ "+r.age[3]),"","ޖުމްލަ: ހުށަހެޅުނު "+tot.filed+"، ނިމުނު "+tot.disp+"، ބާކީ "+tot.pend,"ބޭއްވި އަޑުއެހުން: "+heard,"ފަސްކުރި އަޑުއެހުން: "+ADJ_BY.map(x=>x[1]+" "+(adj[x[0]]||0)).join("، "),"މިހާރު ބަންދުގައި: "+cust,"ރަޖިސްޓަރީކުރި ލިޔުން: "+regs].join("\n");
  const seg=h("div",{class:"tabs"},[["m",t("މަސް","Month")],["q",t("ތިންމަސް","Quarter")],["y",t("އަހަރު","Year")]].map(([k,tx])=>{ const bt=h("button",{type:"button",class:P===k?"on":""},tx); bt.onclick=()=>{ UI.statP=k; UI.statOff=0; viewStats(); }; return bt; }));
  R(V,page(t("ތަފްސީލީ ހިސާބު","Statistics"),lab,h("button",{class:"btn",type:"button",onclick:()=>{ UI.statOff=off+1; viewStats(); }},t("ކުރީގެ","Previous")),off?h("button",{class:"btn",type:"button",onclick:()=>{ UI.statOff=off-1; viewStats(); }},t("ފަހުގެ","Next")):null,h("button",{class:"btn dk",type:"button",onclick:()=>exportDocx("ތަފްސީލީ ހިސާބު "+lab,text)},I("down"),t("ވޯޑް","Word"))),
    h("div",{class:"card bar"},seg,h("label",{class:"bar sm",style:"gap:6px"},(()=>{ const cb=h("input",{type:"checkbox",checked:!!UI.statSamples}); cb.onchange=()=>{ UI.statSamples=cb.checked; viewStats(); }; return cb; })(),t("ނަމޫނާ މައްސަލަތައް ހިމަނާ","Include sample cases"))),
    P==="m"&&typeof reportsCard==="function"?reportsCard(a):null,
    h("section",{class:"panel"},tbl([t("ބާވަތް","Kind"),t("ހުށަހެޅުނު","Filed"),t("ނިމުނު","Disposed"),t("ބާކީ","Pending"),t("ނިމުމަށް ދުވަސް","Days to dispose"),"≤90","91–180","181–365",">365"],rows.map(r=>h("tr",null,h("td",null,groupName(r.g)),h("td",{class:"n"},r.filed),h("td",{class:"n"},r.disp),h("td",{class:"n"},r.pend),h("td",{class:"n"},r.avg),...r.age.map(v=>h("td",{class:"n"},v)))).concat([h("tr",null,h("td",null,h("b",null,t("ޖުމްލަ","Total"))),h("td",{class:"n"},h("b",null,tot.filed)),h("td",{class:"n"},h("b",null,tot.disp)),h("td",{class:"n"},h("b",null,tot.pend)),h("td",{colspan:5}))]),700)),
    h("div",{class:"kpis"},h("div",{class:"card kpi"},h("div",{class:"kl"},t("ބޭއްވި އަޑުއެހުން","Hearings held")),h("b",null,heard)),h("div",{class:"card kpi"},h("div",{class:"kl"},t("ފަސްކުރި","Adjourned")),h("b",null,Object.values(adj).reduce((n,v)=>n+v,0)),h("div",{class:"ks"},ADJ_BY.filter(x=>adj[x[0]]).map(x=>t(x[1],x[2])+" "+adj[x[0]]).join(" · "))),h("div",{class:"card kpi"},h("div",{class:"kl"},t("މިހާރު ބަންދުގައި","In custody now")),h("b",null,cust)),h("div",{class:"card kpi"},h("div",{class:"kl"},t("ރަޖިސްޓަރީކުރި ލިޔުން","Registrations")),h("b",null,regs))));
}

/* ======================= sentences in similar judgments, from the library ======================= */
function caseSentences(c,body){
  R(body,h("div",{class:"empty"},h("span",{class:"spin"})));
  loadLibIndex().then(ix=>{
    const terms=[]; (c.charges||[]).forEach(x=>{ if(x.law&&x.arts) terms.push(x.law+" ގެ "+String(x.arts).replace(/\(.*$/,"")); if(x.text) terms.push(...DVN(x.text).split(/\s+/).filter(w=>w.length>4).slice(0,3)); });
    const score=r=>{ const hay=DVN([r[8],r[9],r[11],r[12],r[13]].join(" ")); return terms.reduce((n,w)=>n+(hay.includes(DVN(w))?(/\d/.test(w)?3:1):0),0); };
    const L=ix.cases.filter(r=>/ޖިނާއީ|ޖިނާޢީ/.test(r[5]||"")).map(r=>({r,s:score(r)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s||String(b.r[4]).localeCompare(String(a.r[4]))).slice(0,15);
    const out=h("div");
    R(body,panel("book",t("މި ކުށަށް ދީފައިވާ އަދަބުގެ މިސާލުތައް","Sentences given for this offence elsewhere"),aiBtn(t("އަދަބުތައް ތާވަލުކުރުން","Tabulate the sentences"),async()=>{
        const S=await Promise.all(L.slice(0,8).map(x=>shard("d",x.r[15],DSH).then(s=>({no:x.r[2],sum:(s[x.r[0]]||{}).sum||{}})).catch(()=>null)));
        const r=await ask("From these judgment summaries from the Maldives courts, make a short table in Dhivehi (Dhivehi Academy spelling): case number, offence and article, sentence given, and any reason stated for going above or below the guideline. Use only what the summaries say; write 'ނުފެނޭ' where the sentence is not stated. Then one line on the range. Plain text.\n\nTHE CHARGES IN THIS CASE: "+(c.charges||[]).map(x=>x.text+" ("+x.law+" "+x.arts+")").join("; ")+"\n\n"+JSON.stringify(S.filter(Boolean)).slice(0,30000),{modelTier:"default"});
        if(r.text) R(out,h("div",{class:"card ai",style:"white-space:pre-wrap;padding:10px 14px"},r.text.trim()));
      },"sm"),
      h("p",{class:"sm mut",style:"margin:0 0 8px"},t("ގާނޫނާއި މާއްދާއާއި ކުށުގެ ނަމުން ލައިބްރަރީގެ ޖިނާއީ ހުކުމްތަކުން ހޯދާފައި. އަދަބު ކަނޑައަޅާ ގައިޑްލައިނާ ކަނޑައަޅާނީ ހުކުމުގެ ބައިގައި.","Found in the library's criminal judgments by law, article and offence. The guideline calculation is in the judgment steps.")),
      out,L.length? h("div",{class:"list"},L.map(x=>judgRow(x.r))): h("div",{class:"empty"},t("ލައިބްރަރީގައި ގުޅޭ ހުކުމެއް ނުފެނުނު. ދައުވާގައި ގާނޫނާއި މާއްދާ ލިޔުއްވާ.","Nothing found. Add the law and article to the charges."))));
  }).catch(()=>R(body,h("div",{class:"note"},t("ލައިބްރަރީ ލޯޑެއް ނުވި.","The library did not load."))));
}

/* ======================= Ctrl+K: go anywhere ======================= */
function palette(){
  const q=h("input",{class:"inp",placeholder:t("ގަޒިއްޔާ ނަންބަރު، ނަން، ނުވަތަ \"މިއަދު\"، \"އާ މައްސަލަ\"…","Case number, name, or a command…"),style:"font-size:18px"});
  const out=h("div",{class:"list",style:"max-height:55vh;overflow:auto"});
  const CMDS=[[t("މިއަދު","Today"),"#today"],[t("އާ މައްސަލަ","New case"),"#new"],[t("ކުއްލި އެދުމެއް","Urgent request"),urgentRequest],[t("ކޯޓުގެ ތާވަލު","Cause list"),()=>causeList()],[t("ދުވަހެއް ބަދަލުކުރުން","Move a day"),moveDay],[t("މިއަދުގެ ހުލާސާ","End of day"),endOfDay],[t("ބަންދުގައި","Custody board"),"#remand"],[t("މީހުން","People"),"#people"],[t("ރަޖިސްޓަރީ","Registrations"),"#reg"],[t("ހިސާބު","Statistics"),"#stats"],[t("މުއްދަތުތައް","Time limits"),"#deadlines"],[t("ގާނޫނު","Laws"),"#research"],[t("އަޕްލޯޑު","Upload"),"#intake"],[t("ސެޓިންގްސް","Settings"),"#settings"]];
  for(const [,group] of NAV) for(const [key,,dv,en] of group){
    const label=t(dv,en);
    if(!CMDS.some(([name,path])=>path==="#"+key&&name===label)) CMDS.push([label,"#"+key]);
  }
  const active=location.hash.startsWith("#c-")&&caseById(caseRoute()?.[1]);
  if(active) for(const section of caseMenu(active)) for(const [key,dv,en] of section[4]){
    CMDS.push([t(section[2],section[3])+" › "+t(dv,en),()=>{ UI.caseTab=key; viewCase(active.id); }]);
  }
  let items=[], sel0=0;
  const go=it=>{ closeModal(); if(typeof it.go==="function") it.go(); else location.hash=it.go; };
  const draw=()=>{ const w=DVN(q.value).toLowerCase().split(/\s+/).filter(Boolean);
    const cs=w.length? Store.cases.filter(c=>{ const hay=DVN([c.no,c.title,c.partyA,c.partyB,c.offence].concat((c.parties||[]).map(p=>p.name+" "+p.idNo)).join(" ")).toLowerCase(); return w.every(x=>hay.includes(x)); }).slice(0,8).map(c=>({label:[h("b",{class:"n"},c.no)," ",c.title||c.partyB||""," ",chip(c)],go:"#c-"+c.id})):[];
    const ps=w.length? peopleIndex().filter(e=>w.every(x=>DVN(e.name+" "+e.idNo).toLowerCase().includes(x))).slice(0,5).map(e=>({label:[I("users")," ",e.name," ",h("span",{class:"n sm mut"},e.idNo)],go:"#p-"+encodeURIComponent(e.key)})):[];
    const cm=CMDS.filter(([l])=>!w.length||w.every(x=>DVN(l).toLowerCase().includes(x))).map(([l,g])=>({label:["› ",l],go:g}));
    items=cs.concat(ps,cm); sel0=Math.min(sel0,Math.max(0,items.length-1));
    R(out,!items.length?h("div",{class:"empty"},t("ނަތީޖާއެއް ނުފެނުނު","No matches. Try a case number, person or page name.")):null,items.map((it,i)=>{ const b=h("button",{type:"button",class:"pal"+(i===sel0?" on":"")},it.label); b.onclick=()=>go(it); return b; })); };
  q.oninput=()=>{ sel0=0; draw(); };
  q.onkeydown=e=>{ if(e.key==="ArrowDown"){ sel0=Math.min(items.length-1,sel0+1); draw(); out.querySelector(".pal.on")?.scrollIntoView({block:"nearest"}); e.preventDefault(); } else if(e.key==="ArrowUp"){ sel0=Math.max(0,sel0-1); draw(); out.querySelector(".pal.on")?.scrollIntoView({block:"nearest"}); e.preventDefault(); } else if(e.key==="Enter"&&items[sel0]) go(items[sel0]); };
  openModal(mhead(t("ހޯދުން","Search workspace")),q,out); draw(); q.focus();
}
document.addEventListener("keydown",e=>{ if((e.ctrlKey||e.metaKey)&&(e.key==="k"||e.key==="K")){ e.preventDefault(); if(Store.ready&&!$("modal").classList.contains("on")) palette(); } });

/* ======================= settings: agencies and the recusal list ======================= */
function flowSettingsPanel(){
  const ag=area(agencies().join("\n"),async v=>{ Store.settings.agencies=v.split(/\n/).map(s=>s.trim()).filter(Boolean); await saveSettings(); },6);
  const cf=area(Store.settings.conflicts||"",async v=>{ Store.settings.conflicts=v; await saveSettings(); },5);
  const isl=inp(Store.settings.island||"ބ. އޭދަފުށި",async v=>{ Store.settings.island=v; await saveSettings(); });
  const jt=inp(Store.settings.judgeTitle||"މެޖިސްޓްރޭޓް",async v=>{ Store.settings.judgeTitle=v; await saveSettings(); });
  const dot=h("input",{type:"checkbox",checked:!!Store.settings.formsDotted}); dot.onchange=async()=>{ Store.settings.formsDotted=dot.checked; await saveSettings(); };
  return h("div",{style:"display:flex;flex-direction:column;gap:16px"},panel("doc",t("ގަވާއިދުގެ ފޯމުތައް","Official forms"),null,h("div",{class:"fgrid"},fld(t("ކޯޓު ހުންނަ ރަށް (ފޯމުތަކުގެ ބޮލުގައި)","Island (form header)"),isl),fld(t("ފަނޑިޔާރުގެ މަގާމު (ސޮއިކުރާ ތަނުގައި)","Judge's title (signature)"),jt)),h("label",{class:"bar sm",style:"gap:8px;margin-top:6px"},dot,t("ފޯމުތަކުގެ އަސްލު ލިޔުމުގެ ތިކިޖެހި އަކުރުތައް ބަދަލުނުކުރުން","Keep the forms' original dotted spelling"))),
  panel("users",t("އެދޭ މުއައްސަސާތަކާއި އުޒުރުވެރިވުން","Agencies and recusal"),null,h("div",{class:"fgrid"},fld(t("ބަންދަށް / އަމުރަށް އެދޭ މުއައްސަސާތައް (ކޮންމެ ސަތަރެއްގައި އެއް)","Agencies that apply (one per line)"),ag,true),fld(t("ފަނޑިޔާރު އުޒުރުވެރިވާންޖެހިދާނެ ފަރާތްތައް: ނަން ނުވަތަ އައިޑީ (ކޮންމެ ސަތަރެއްގައި އެއް). މި ލިސްޓު ހުންނަނީ ހަމައެކަނި މި ސިސްޓަމުގައި.","People you may need to recuse from: name or ID, one per line. Kept only here."),cf,true))));
}

function recordHandover(c){
  const field=h("input",{class:"inp",type:"date",required:true,min:(c.dates.judgedAt||"").slice(0,10),max:isoD(new Date())});
  const label=t("ރިޕޯޓު ހަވާލުކުރި ތާރީހު","Confirmed report handover date");
  openModal(mhead(label,c.no),fld(label,field),h("button",{class:"btn dk",type:"button",onclick:async()=>{
    if(!field.reportValidity()) return;
    c.dates.reportHandedAt=field.value;
    logEv(c,label+" · "+field.value);
    await saveCase(c);closeModal();route();
  }},t("ރެކޯޑުކުރުން","Record handover")));
}

function confirmIssue(c,party,title,version){
  const action=t("އަމުރު ނެރުން","Issue order");
  const dialog=h("dialog",{class:"issue-check","aria-label":action},
    h("h2",null,action),h("p",null,title),
    h("dl",null,h("dt",null,t("ގަޒިއްޔާ","Case")),h("dd",null,N(c.no||c.regNo||"—")),
      h("dt",null,t("ފަރާތް","Affected party")),h("dd",{dir:"auto"},party||"—"),
      h("dt",null,t("ވާޝަން","Version")),h("dd",null,N(version))),
    h("form",{method:"dialog",class:"bar"},h("button",{class:"btn",value:"cancel",autofocus:true},t("އަނބުރާ","Return to editing")),h("button",{class:"btn issue",value:"issue"},action)));
  document.body.append(dialog);
  return new Promise(resolve=>{dialog.onclose=()=>{const confirmed=dialog.returnValue==="issue";dialog.remove();resolve(confirmed);};dialog.showModal();});
}
