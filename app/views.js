/* Qaziyya views: shell, home, cases, the case workspace with its procedure, hearings, documents, AI inbox, calendar */
"use strict";
const V=$("view");
function R(el,...k){ el.replaceChildren(...k.flat(9).filter(x=>x!=null&&x!==false)); }
let UI={caseTab:"over",caseP:"open",calView:"list",calAt:null,caseQ:"",caseG:"all",caseOver:false,precQ:"",lawKey:"crpc",lawQ:"",openStage:null};
const IP={grid:"M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",more:"M5 12h.01M12 12h.01M19 12h.01",play:"M7 4l13 8-13 8z",chev:"M9 6l6 6-6 6",home:"M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",folder:"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",cal:"M4 5h16v16H4zM4 10h16M9 3v4M15 3v4",clock:"M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",spark:"M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z",upload:"M12 16V4M7 9l5-5 5 5M4 20h16",scale:"M12 3v18M5 21h14M4 7h16M7 7l-3 7a3 3 0 0 0 6 0zM17 7l-3 7a3 3 0 0 0 6 0z",book:"M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zM8 7h8",doc:"M6 3h9l5 5v13H6zM14 3v6h6",gear:"M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12h2M3 12h2M12 3v2M12 19v2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4",pen:"M4 20h4L19 9l-4-4L4 16z",list:"M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1",check:"M5 12l5 5L20 7",search:"M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5",users:"M8 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 12 0v1M16 3a4 4 0 0 1 0 8M22 21v-1a6 6 0 0 0-4-5.6",alert:"M12 9v4M12 17h.01M10.3 3.9L2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",plus:"M12 5v14M5 12h14",inbox:"M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z",calc:"M6 3h12v18H6zM9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01",clip:"M21 12l-8.5 8.5a5 5 0 0 1-7-7L14 5a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L15 8",chat:"M4 5h16v11H8l-4 4z",down:"M12 4v12M7 11l5 5 5-5M4 20h16",info:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01",flag:"M5 21V4h11l-2 4 2 4H5"};
function I(n){ const s=document.createElementNS("http://www.w3.org/2000/svg","svg"); s.setAttribute("viewBox","0 0 24 24"); s.setAttribute("class","i"); s.setAttribute("aria-hidden","true"); const p=document.createElementNS("http://www.w3.org/2000/svg","path"); p.setAttribute("d",IP[n]||IP.info); s.appendChild(p); return s; }
const scriptsByKey=k=>(RULES&&RULES.SCRIPTS&&RULES.SCRIPTS[k])||CIV_SCRIPTS[k]||null;
const typeName=c=>t(DVU(kindOf(c).dv),TYPES_EN[c.type]);
const groupName=g=>t(GROUPS[g],GROUPS_EN[g]);
function allHearings(){ const L=[]; Store.cases.forEach(c=>(c.hearings||[]).forEach(x=>L.push({c,x}))); return L.sort((a,b)=>D(a.x.at)-D(b.x.at)); }
function allDeadlines(){ const L=[]; Store.cases.filter(c=>c.status!=="closed").forEach(c=>deadlines(c).forEach(d=>{ if(!d.done) L.push({c,d}); })); return L.sort((a,b)=>D(a.d.due)-D(b.d.due)); }
function chip(c){ return h("span",{class:"chip "+(c.group||"crim")},typeName(c)); }
const stageName=c=>stageLabel(c.group,c.stage);
function caseLink(c){ return h("a",{href:"#c-"+c.id,class:"n",style:"font-weight:700"},c.no||"—"); }
function page(title,sub,...right){ return h("header",{class:"page-heading"},h("div",null,h("h1",null,title),sub?h("div",{class:"mut"},sub):null),h("div",{class:"bar"},...right)); }
function noteBar(){ return Store.note? h("div",{class:"note"},Store.mode==="local"?t(Store.note,"Cases are saved in this browser. AI tools require the Claude workspace."):Store.note):null; }
function aiBtn(label,fn,cls){ const b=h("button",{class:"btn ai "+(cls||""),type:"button",disabled:!aiOn()?"":null,title:aiOn()?"":"އޭއައި ބޭނުންކުރެވޭނީ Claude ގެ ތެރެއިން"},I("spark"),label); b.onclick=async()=>{ if(!aiOn()) return; const old=[...b.childNodes]; b.disabled=true; R(b,h("span",{class:"spin"})," ",label); try{ await fn(b); }catch(e){ console.error(e); toast(aiErr(e)); } b.disabled=false; R(b,...old); }; return b; }
let modalTrigger=null;
function openModal(...kids){
  const modal=$("modal"), box=$("mbox");
  if(!modal.classList.contains("on")) modalTrigger=document.activeElement;
  modal.classList.remove("hearing","show-steps");
  R(box,...kids);
  modal.classList.add("on");
  for(const node of [$("side"),document.querySelector(".ws")]) node.inert=true;
  const heading=box.querySelector("h2,h3");
  modal.setAttribute("aria-label",heading?.textContent||t("މެނޫ","Dialog"));
  modal.onclick=e=>{ if(e.target===modal) (typeof askClose==="function"?askClose:closeModal)(); };
  const focusable=()=>[...box.querySelectorAll("button:not(:disabled),a[href],input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex='0']")].filter(el=>el.getClientRects().length);
  box.tabIndex=-1;
  (focusable()[0]||box).focus({preventScroll:true});
  modal.onkeydown=e=>{
    if(e.key==="Escape"){ e.preventDefault(); (typeof askClose==="function"?askClose:closeModal)(); return; }
    if(e.key!=="Tab") return;
    const nodes=focusable(), first=nodes[0], last=nodes.at(-1);
    if(!first){ e.preventDefault(); box.focus(); }
    else if(e.shiftKey&&[first,box].includes(document.activeElement)){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
  };
}
function closeModal(restoreRoute=true){
  const modal=$("modal");
  if(!modal.classList.contains("on")) return;
  modal.classList.remove("on","hearing","show-steps");
  for(const node of [$("side"),document.querySelector(".ws")]) node.inert=false;
  R($("mbox"));
  const target=modalTrigger?.isConnected?modalTrigger:modalTrigger?.matches?.(".qsearch")?document.querySelector(".qsearch"):null;
  target?.focus({preventScroll:true});
  modalTrigger=null;
  /* something was saved while the window was open: show it now */
  if(UI.staleView){ UI.staleView=false; const y=window.scrollY; setTimeout(()=>{ if(!$("modal").classList.contains("on")){ route(); window.scrollTo(0,y); } },0); }
  if(restoreRoute&&caseRoute()?.[3]){
    if(history.state?.docOverlay) history.back();
    else history.replaceState(null,"",location.hash.split("/doc/")[0]);
  }
}
function mhead(title,sub){ return h("div",{class:"bar",style:"justify-content:space-between;align-items:flex-start"},h("div",null,sub?h("div",{class:"mut sm"},h("bdi",null,sub)):null,h("h2",null,title)),h("button",{class:"btn ghost",type:"button",onclick:()=>(typeof askClose==="function"?askClose:closeModal)(),"aria-label":t("ނިންމާލުން","Close")},"✕")); }
function fld(label,input,full){
  const control=input?.matches?.("input,select,textarea")?input:input?.querySelector?.("input,select,textarea");
  if(control&&!control.id) control.id="field-"+uid();
  return h("div",{class:"fld"+(full?" full":"")},h("label",{for:control?.id},label),input); }
function inp(val,on,attrs){ const e=h("input",Object.assign({class:"inp",value:val||""},attrs||{})); if(on) e.onchange=()=>on(e.value); return e; }
function area(val,on,rows,attrs){ const e=h("textarea",Object.assign({class:"inp",rows:rows||4},attrs||{})); e.value=val||""; e.onchange=()=>on(e.value); return e; }
function sel(val,opts,on){ const e=h("select",{class:"inp"},opts.map(([v,tx])=>h("option",{value:v},tx))); e.value=val||""; e.onchange=()=>on(e.value); return e; }
/* one row of a plain list: a dot, the main line, a second line, and what goes at the end */
function qitem(o){ return h(o.href?"a":"div",{class:"qrow"+(o.hot?" hot":""),href:o.href||null},o.lead!=null?o.lead:h("span",{class:"dot "+(o.dot||"")}),
  h("div",{class:"bd"},h("b",null,o.title),o.sub?h("span",{class:"mut"},o.sub):null),h("div",{class:"ac"},o.right||null)); }
function qlist(rows,empty){ return h("div",{class:"qlist"},rows.length?rows:h("div",{class:"qempty"},empty)); }
function panel(icon,title,right,...body){ return h("section",{class:"panel"},h("div",{class:"ph"},h("h2",null,icon?I(icon):null,title),right||null),h("div",{class:"pb"},...body)); }

/* ---------- shell: the menu on the right and the bar on top ---------- */
/* ---------- the shell: one bar across the top, a tab bar at the foot on phones, everything else on More ---------- */
const NAV_MAIN=[["today","home","މިއަދު","Today"],["cases","folder","މައްސަލަތައް","Cases"],["cal","cal","ތާވަލު","Calendar"],["research","book","ލައިބްރަރީ","Library"],["prec","scale","ސާބިގާ","Precedents"],["procs","list","އިޖުރާއަތު","Procedures"],["scripts","chat","ސްކްރިޕްޓް","Scripts"]];
const NAV_MORE=[
  [["ކޮންމެ ދުވަހެއްގެ މަސައްކަތް","Daily work"],[["remand","users","ބަންދުގައި ތިބޭ މީހުން","Custody board","ބަންދުގެ މުއްދަތު ހަމަވާ ތާރީޚާއެކު","Who is held, and until when"],["deadlines","clock","މުއްދަތުތަކާއި މަސައްކަތްތައް","Time limits","ހަމަވާ ތާރީޚުގެ ތަރުތީބުން","Every time limit, soonest first"],["orders","pen","އަމުރުތަކާއި ހުށަހެޅުންތައް","Orders and applications","ނިންމަން ބާކީ ހުށަހެޅުންތައް","Applications waiting for a decision"],["inbox","spark","ކަށަވަރުކުރަން ހުށަހެޅުނު ލިޔުން","AI inbox","AI ލިޔުނު ލިޔުން، ކަށަވަރުކުރަން","What the AI drafted, to check"]]],
  [["ރެކޯޑު","Records"],[["people","users","މީހުން","People","ކޮންމެ މީހެއްގެ ފައިލު","Everyone in the court's cases"],["reg","doc","ރަޖިސްޓަރީކުރާ ލިޔުންތައް","Registrations","ކައިވެނި، ވަރި، އަދި އެހެނިހެން","Marriages, divorces and other records"],["docs","doc","ލިޔެކިޔުން","Documents","ހުރިހާ ލިޔުމެއް އެއްތަނެއްގައި","Every paper in one place"],["intake","upload","ލިޔުމެއް އަޕްލޯޑުކުރުން","Upload a file","PDF ނުވަތަ ފޮޓޯ، މައްސަލައަކަށް","A PDF or photo, into a case"]]],
  [["ރިޕޯޓު","Reports"],[["stats","list","ތަފްސީލީ ހިސާބު","Statistics","މަހުގެ ރިޕޯޓާއި ޖަދުވަލުތައް","Monthly report and tables"],["dash","home","ކޯޓުގެ ހާލަތު","Court overview","ހުރިހާ މައްސަލައެއްގެ ހާލަތު","Where every case stands"]]],
  [["އެހެނިހެން","Tools"],[["prec","scale","ސާބިގާ","Precedents","މައުޟޫއުން، މާނައާއެކު","By subject, with what each means"],["scripts","chat","އަޑުއެހުމުގެ ސްކްރިޕްޓް","Hearing scripts","ބުނާނެ ބަސްތަކާއި ޖަވާބު","What to say, and to each answer"],["tharika","calc","ތަރިކަ ބެހުން","Inheritance","ވާރިސުންނަށް ބެހޭ މިންވަރު","Shares of an estate"],["settings","gear","ސެޓިންގްސް","Settings","ކޯޓު، ފަނޑިޔާރު، ބެކަޕް","Court, magistrate, backups"]]]
];
const NAV=[[null,NAV_MAIN],[["އިތުރު","More"],NAV_MORE.flatMap(g=>g[1])]];
function navCounts(){
  const open=Store.cases.filter(c=>c.status!=="closed").length, over=allTasks().filter(a=>urg(a.d.due)==="over").length, inb=Store.inbox.length;
  const det=detainees().filter(x=>x.until&&dayDiff(x.until,new Date())<=3).length, apps=Store.cases.reduce((n,c)=>n+(c.apps||[]).filter(a=>a.status==="pend").length,0);
  return {cases:open?[open,""]:null,deadlines:over?[over,"red"]:null,inbox:inb?[inb,"ai"]:null,remand:det?[det,"red"]:null,orders:apps?[apps,""]:null};
}
function drawShell(r){
  const en=Store.settings.lang==="en"; document.documentElement.lang=en?"en":"dv"; document.documentElement.dir=en?"ltr":"rtl";
  const cnt=navCounts();
  const moreKeys=NAV_MORE.flatMap(g=>g[1].map(x=>x[0])).filter(k=>!NAV_MAIN.some(m=>m[0]===k)), onMore=r==="more"||moreKeys.includes(r);
  const moreRed=["deadlines","remand"].reduce((n,k)=>n+(cnt[k]?cnt[k][0]:0),0);
  const link=([k,ic,dv,en2],cls)=>h("a",{href:"#"+k,class:cls+(r===k?" on":""),"aria-current":r===k?"page":null},I(ic),h("span",null,t(dv,en2)),cnt[k]&&k!=="cases"?h("span",{class:"ct "+cnt[k][1]},cnt[k][0]):null);
  const moreLink=cls=>h("a",{href:"#more",class:cls+(onMore?" on":""),"aria-current":onMore?"page":null},I("grid"),h("span",null,t("އިތުރު","More")),moreRed?h("span",{class:"ct red"},moreRed):null);
  const search=h("button",{type:"button",class:"qsearch",onclick:()=>palette(),title:t("ހޯދުން","Search")},I("search"),h("span",null,t("މައްސަލަ، މީހަކު، ނުވަތަ ގާނޫނެއް ހޯދާ","Find a case, a person or a law")),h("kbd",null,/Mac/.test(navigator.platform)?"⌘K":"Ctrl K"));
  const lang=h("button",{class:"qlang",type:"button",title:t("English ސްކްރީން","ދިވެހި ސްކްރީން")},en?"ދިވެހި":"EN");
  lang.onclick=async()=>{ Store.settings.lang=en?"dv":"en"; await saveSettings(); };
  R($("top"),
    h("a",{class:"qbrand",href:"#today",title:DVU(Store.settings.court||"")},h("span",{class:"mk"},I("scale")),h("span",{class:"nm"},h("b",null,t("ގަޒިއްޔާ","Qaziyya")),h("small",null,DVU(Store.settings.court||"")))),
    h("nav",{class:"qnav","aria-label":t("މެނޫ","Menu")},NAV_MAIN.map(x=>link(x,"qn")),moreLink("qn")),
    search,
    h("div",{class:"qacts"},lang,h("a",{class:"btn dk qnew",href:"#new"},I("plus"),h("span",null,t("އައު މައްސަލަ","New case")))));
  R($("side"),h("nav",{class:"qtabs","aria-label":t("މެނޫ","Menu")},NAV_MAIN.filter(x=>!["procs","prec","scripts"].includes(x[0])).map(x=>link(x,"qt")),moreLink("qt")));
}
/* More: the pages that are not every day, as a page of their own */
function viewMore(){
  const cnt=navCounts();
  R(V,h("section",{class:"qhero slim"},h("h1",null,t("އިތުރު","More")),h("p",null,t("ކޮންމެ ދުވަހަކު ބޭނުން ނުވާ ސަފްހާތައް.","The pages you need now and then."))),
    NAV_MORE.map(([g,items])=>h("section",{class:"qgroup"},h("h2",null,t(g[0],g[1])),
      h("div",{class:"qtiles"},items.map(([k,ic,dv,en,ddv,den])=>h("a",{class:"qtile",href:"#"+k},h("span",{class:"ic"},I(ic)),h("span",{class:"tx"},h("b",null,t(dv,en)),h("small",null,t(ddv,den))),cnt[k]?h("span",{class:"ct "+cnt[k][1]},cnt[k][0]):null))))));
}
function crumbText(r){ const m=r.match(/^c-(.+)$/); if(m){ const c=caseById(m[1]); return [h("a",{href:"#cases"},t("މައްސަލަތައް","Cases"))," › ",h("span",{class:"n"},c?c.no:"")]; }
  for(const [,items] of NAV) for(const [k,,dv,en] of items) if(k===r) return t(dv,en); return t("ގަޒިއްޔާ","Qaziyya"); }

/* ---------- router ---------- */
const caseRoute=()=>/^#c-([a-z0-9]+)(?:\/([a-z]+))?(?:\/doc\/([a-z0-9]+))?$/.exec(location.hash);
let registerScroll=0;
window.addEventListener("scroll",()=>{ if(location.hash==="#cases") registerScroll=window.scrollY; },{passive:true});
function route(){
  const r=(location.hash||"#today").slice(1)||"today";
  if(!Store.ready){ R(V,h("div",{class:"empty"},h("span",{class:"spin"})," ",t("ޑޭޓާ ލިބެނީ…","Loading…"))); return; }
  drawShell(r.startsWith("c-")?"cases":r.startsWith("p-")?"people":r);
  const m=caseRoute();
  try{
    if(m){
      if(m[2]) UI.caseTab=m[2];
      viewCase(m[1]);
      if(m[3]&&caseById(m[1])&&!$("modal").classList.contains("on")) openDoc(m[1],m[3]);
      return;
    }
    if(r==="tharika") return viewTharika();
    if(r.startsWith("p-")) return viewPerson(decodeURIComponent(r.slice(2)));
    ({more:viewMore,today:viewToday,people:viewPeople,reg:viewReg,stats:viewStats,dash:viewDash,cases:viewCases,cal:viewCal,deadlines:viewLimits,remand:viewRemand,orders:viewOrders,inbox:viewInbox,docs:viewDocs,research:viewResearch,prec:viewPrec,procs:viewProcs,scripts:()=>viewScripts(),intake:viewIntake,settings:viewSettings,new:viewNew}[r]||viewToday)();
  }catch(e){ console.error(e); R(V,h("div",{class:"card"},t("ސަފްހާ ދައްކާއިރު މައްސަލައެއް ދިމާވެއްޖެ.","Something went wrong showing this page."))); }
  window.scrollTo(0,r==="cases"?registerScroll:0);
}
/* the back button follows every page drawn, and every section opened inside a case */
const _route=route; route=function(){ const v=_route.apply(this,arguments); try{ drawBack(); }catch(e){} return v; };
/* ---------- back: to where you came from, else one level up ---------- */
/* places visited inside Qaziyya; every section of one case counts as one place */
const placeKey=hsh=>{ const m=/^#c-([a-z0-9]+)/.exec(hsh||""); return m?"#c-"+m[1]:(hsh||"#today"); };
const HIST=[location.hash||"#today"]; let backing=false;
window.addEventListener("hashchange",()=>{ if(typeof guardHolds==="function"&&guardHolds()) return; const hsh=location.hash||"#today", k=placeKey(hsh);
  if(backing){ backing=false; HIST[HIST.length-1]=hsh; return; }
  if(placeKey(HIST[HIST.length-1])===k){ HIST[HIST.length-1]=hsh; return; }
  if(HIST.length>1&&placeKey(HIST[HIST.length-2])===k){ HIST.pop(); HIST[HIST.length-1]=hsh; return; }
  HIST.push(hsh); if(HIST.length>60) HIST.shift(); });
function routeName(hsh){ const r=(hsh||"#today").slice(1).split("/")[0]||"today";
  if(r.startsWith("c-")){ const c=caseById(r.slice(2)); return c?(c.no||c.title||t("މައްސަލަ","Case")):t("މައްސަލަ","Case"); }
  if(r.startsWith("p-")) return decodeURIComponent(r.slice(2));
  const extra={today:["މިއަދު","Today"],more:["އިތުރު","More"],new:["އައު މައްސަލަ","New case"],intake:["އައު ލިޔުން","New papers"],tharika:["ތަރިކަ ބެހުން","Inheritance"]};
  if(extra[r]) return t(...extra[r]);
  for(const [,items] of NAV) for(const [k,,dv,en] of items) if(k===r) return t(dv,en);
  return t("ކުރީގެ ސަފްހާ","Previous page"); }
function routeParent(r){
  if(r.startsWith("c-")) return "#cases";
  if(r.startsWith("p-")) return "#people";
  if(NAV_MORE.some(g=>g[1].some(x=>x[0]===r))) return "#more";
  return "#today"; }
function drawBack(){
  const el=$("back"); if(!el) return;
  const hsh=location.hash||"#today", r=hsh.slice(1).split("/")[0]||"today", m=caseRoute();
  let label, go;
  if(m&&UI.caseTab&&UI.caseTab!=="over"){ label=t("މައްސަލައިގެ ހުލާސާ","Case overview"); go=()=>{ UI.caseTab="over"; if(location.hash!=="#c-"+m[1]) location.hash="#c-"+m[1]; else { viewCase(m[1]); window.scrollTo(0,0); } }; }
  else if(r==="research"&&typeof RS!=="undefined"&&RS.law){ label=t("ގާނޫނުތަކުގެ ލިސްޓު","List of laws"); go=()=>{ RS.law=null; viewResearch(); window.scrollTo(0,0); }; }
  else if(r==="today"){ R(el); return; }
  else if(HIST.length>1){ const to=HIST[HIST.length-2]; label=routeName(to); go=()=>{ HIST.pop(); backing=true; location.hash=to; }; }
  else { const to=routeParent(r); label=routeName(to); go=()=>{ location.hash=to; }; }
  const b=h("button",{type:"button",class:"qbackbtn"},I("chev"),h("span",null,t("ފަހަތަށް","Back")),h("span",{class:"to"},label));
  b.onclick=go; R(el,b);
}
window.addEventListener("hashchange",()=>{
  if(typeof guardHolds==="function"&&guardHolds()) return; /* unsaved changes: guard.js asks first */
  if($("modal").classList.contains("on")) closeModal(false);
  route();
});
onStore(()=>{ const r=(location.hash||"#today").slice(1)||"today";
  const busy=document.querySelector("#view .embed")||$("modal").classList.contains("on")||(()=>{ const ae=document.activeElement; return ae&&ae.closest&&ae.closest("#view")&&/INPUT|TEXTAREA|SELECT/.test(ae.tagName); })()||UI.hold;
  if(busy){ if($("modal").classList.contains("on")&&!document.querySelector("#view .embed")) UI.staleView=true; if(Store.ready&&!$("modal").classList.contains("on")) drawShell(r.startsWith("c-")?"cases":r.startsWith("p-")?"people":r); return; } UI.staleView=false; route(); });

/* ---------- home ---------- */
function hearingRow(c,x){
  const k=HK[x.kind]||[x.kind,"",c.group];
  return h("div",{class:"hrow"},h("div",{class:"tp"},fT(x.at)),
    h("div",{class:"main"},h("a",{href:"#c-"+c.id,style:"font-weight:700;color:inherit"},c.title||c.partyB||c.no),h("div",{class:"bar sm mut",style:"gap:6px"},h("span",{class:"chip "+c.group},DVU(k[0])),N(c.no||""),c.offence?" · "+c.offence:"")),
    h("button",{class:"btn sm "+(x.status==="held"?"":"dk"),type:"button",onclick:()=>runHearing(c.id,x.id)},x.status==="held"?t("ބެލުން","View"):t("ފެށުން","Start")));
}
function dlRow(c,d){
  const u=urg(d.due);
  return h("div",{class:"dl "+u},h("div",{class:"w"},whenTxt(d.due)),h("div",null,h("a",{href:"#c-"+c.id},N(c.no||""))," · ",d.title,h("div",{class:"cite"},fDT(d.due)+(d.cite?" · "+d.cite:""))));
}
function stat(href,icon,cls,v,label){ return h("a",{class:"card stat",href},h("div",{class:"si "+cls},I(icon)),h("div",null,h("b",null,v),h("span",null,label))); }
function viewDash(){
  const now=new Date(), t0=today0(), en=Store.settings.lang==="en";
  const filedOf=c=>(c.dates&&(c.dates.acceptedAt||c.dates.filedOn||c.dates.appliedAt))||c.created;
  const closedOf=c=>c.closedOn||(c.dates||{}).judgedAt||(c.dates||{}).orderAt;
  const open=Store.cases.filter(c=>c.status!=="closed");
  const m0=new Date(now.getFullYear(),now.getMonth(),1);
  const inMonth=v=>{ const d=D(v); return d&&d>=m0&&d<=now; };
  const filedM=Store.cases.filter(c=>inMonth(filedOf(c))).length, closedM=Store.cases.filter(c=>c.status==="closed"&&inMonth(closedOf(c))).length;
  const tasks=allTasks(), over=tasks.filter(a=>urg(a.d.due)==="over");
  const apps=[]; Store.cases.forEach(c=>(c.apps||[]).filter(a=>a.status==="pend").forEach(a=>apps.push({c,a})));
  const orders=[]; Store.cases.forEach(c=>(c.orders||[]).forEach(o=>orders.push({c,o}))); orders.sort((a,b)=>D(b.o.issuedAt)-D(a.o.issuedAt));
  const month=en?now.toLocaleDateString("en-GB",{month:"long"}):DV_M[now.getMonth()];
  /* 1. where every case stands: one bar per kind of case, split by phase */
  const G=["crim","ord","civ","fam"];
  const bar=L=>h("div",{class:"qbar"},PHASES.map(p=>{ const n=L.filter(c=>phaseOf(c)===p[0]).length; return n?h("span",{class:"ph-"+p[0],style:"flex:"+n,title:t(p[1],p[2])+" "+n},n):null; }));
  const stand=h("div",{class:"qlist"},G.map(g=>{ const L=Store.cases.filter(c=>c.group===g); if(!L.length) return null;
      return h("a",{class:"qrow qstand",href:"#cases",onclick:()=>{ UI.caseG=g; UI.caseP="all"; }},h("div",{class:"bd"},h("b",null,groupName(g)),h("span",{class:"mut"},t(L.filter(c=>c.status!=="closed").length+" ބަލަމުންދާ",L.filter(c=>c.status!=="closed").length+" open")+" · "+t(L.length+" ޖުމްލަ",L.length+" in all"))),bar(L)); }),
    h("div",{class:"qkey"},PHASES.map(p=>h("span",null,h("i",{class:"ph-"+p[0]}),t(p[1],p[2])))));
  /* 2. how old the open cases are, from the day they were filed */
  const B=[[0,90,t("90 ދުވަހާއި ދެމެދު","Up to 90 days")],[91,180,t("91 އިން 180 ދުވަހާއި ދެމެދު","91 to 180 days")],[181,365,t("181 އިން 365 ދުވަހާއި ދެމެދު","181 to 365 days")],[366,1e9,t("އެއް އަހަރަށްވުރެ ގިނަ","Over a year")]];
  const ages=open.map(c=>daysSince(filedOf(c))||0), max=Math.max(1,...B.map(([a,b])=>ages.filter(x=>x>=a&&x<=b).length));
  const age=h("div",{class:"qlist"},B.map(([a,b,lab],i)=>{ const n=ages.filter(x=>x>=a&&x<=b).length;
    return h("div",{class:"qrow qage"},h("div",{class:"bd"},h("b",null,lab)),h("div",{class:"qmeter"},h("span",{class:i>=2?"old":"",style:"width:"+Math.round(n/max*100)+"%"})),h("div",{class:"tm"},String(n))); }));
  /* 3. what is waiting on the magistrate's decision */
  const waitRows=[
    apps.length?qitem({href:"#orders",dot:"due",title:t(apps.length+" ހުށަހެޅުމެއް ނިންމަން ބާކީ",apps.length+" application"+(apps.length>1?"s":"")+" to decide"),sub:apps.slice(0,3).map(({c,a})=>c.no+" "+kName(AKIND,a.kind)).join(" · ")}):null,
    Store.inbox.length?qitem({href:"#inbox",dot:"due",title:t(Store.inbox.length+" ލިޔުން އޭއައި އިން ކަށަވަރުކުރަން",Store.inbox.length+" AI draft"+(Store.inbox.length>1?"s":"")+" to check")}):null,
    typeof jDueList==="function"&&jDueList().length?qitem({href:"#cases",dot:"over",title:t(jDueList().length+" ހުކުމް / އަމުރު ލިޔަން ބާކީ",jDueList().length+" judgment"+(jDueList().length>1?"s or orders":" or order")+" to write"),sub:jDueList().slice(0,3).map(x=>x.c.no).join(" · ")}):null,
    over.length?qitem({href:"#deadlines",dot:"over",title:t(over.length+" މުއްދަތު ފަހަނައަޅާފައި",over.length+" time limit"+(over.length>1?"s":"")+" overdue")}):null].filter(Boolean);
  R(V,noteBar(),
    h("header",{class:"page-heading qhero"},h("div",null,h("div",{class:"dt"},t("ކޯޓުގެ މައްސަލަތައް، "+fD(now)+" ގެ ނިޔަލަށް","All the court's cases, as at "+now.toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"}))),h("h1",null,t("ކޯޓުގެ ހުލާސާ","Court overview"))),
      h("div",{class:"bar"},h("a",{class:"btn",href:"#stats"},I("list"),t("ތަފްސީލީ ތަފާސްހިސާބު","Detailed statistics")))),
    h("div",{class:"qstats four"},[["#cases",open.length,t("ބަލަމުންދާ މައްސަލަ","open cases"),""],["#cases",filedM,t(month+" ގައި ހުށަހެޅުނު","filed in "+month),""],["#cases",closedM,t(month+" ގައި ނިމުނު","closed in "+month),""],["#deadlines",over.length,t("މުއްދަތު ފަހަނައަޅާފައި","time limits overdue"),over.length?"red":""]]
      .map(([href,n,l,tone])=>h("a",{class:"qstat "+tone,href},h("b",null,String(n)),h("span",null,l)))),
    h("div",{class:"qday"},
      h("div",{class:"qsec"},h("h2",null,t("މައްސަލަތައް ހުރި މަރުހަލާ","Where the cases stand")),stand,
        h("h2",{style:"margin-top:10px"},t("ބަލަމުންދާ މައްސަލަތަކުގެ އުމުރު","How old the open cases are")),age,
        h("h2",{style:"margin-top:10px"},t("މަރުހަލާގެ އިޖުރާއަތު ފުރިހަމަނުވާ","Cases waiting on a step")),h("div",{class:"qlist"},h("div",{class:"pb"},blockedList()))),
      h("div",{class:"qsec"},h("h2",null,t("ފަނޑިޔާރު ނިންމަން ބާކީ","Waiting on your decision")),qlist(waitRows,t("ނިންމަން ބާކީ އެއްޗެއް ނެތް.","Nothing waiting.")),
        h("h2",{style:"margin-top:10px"},t("ފަހުން ނެރުނު އަމުރުތައް","Latest orders"),orders.length?h("span",{class:"n"},String(orders.length)):null),
        qlist(orders.slice(0,5).map(({c,o})=>qitem({href:"#c-"+c.id,lead:h("span",{class:"qav"},I("pen")),title:t(ORDER_TPL[o.tpl].dv,ORDER_TPL[o.tpl].en),sub:[h("span",{class:"n"},c.no)," · ",fDT(o.issuedAt)]})),t("އަދި އަމުރެއް ނެރެފައެއް ނުވޭ.","No orders yet.")),
        orders.length>5?h("a",{class:"btn ghost",href:"#orders"},t("ހުރިހާ އަމުރެއް ›","All orders ›")):null)));
}
function docketRow(c,x){
  const k=HK[x.kind]||[x.kind,"",c.group];
  return h("div",{class:"dk-row"},h("div",{class:"dk-t"},h("b",null,fT(x.at)),x.room?h("small",null,x.room):null),
    h("div",{class:"dk-m"},h("div",{class:"sm"},DVU(k[0])),h("a",{href:"#c-"+c.id,class:"n",style:"font-weight:700"},c.no||"—"),h("div",{class:"sm mut"},c.title||c.partyB||"")),
    h("button",{class:"btn sm "+(x.status==="held"?"":"dk"),type:"button",onclick:()=>runHearing(c.id,x.id)},x.status==="held"?t("ބެލުން","View"):t("ފެށުން","Start")));
}
function blockedList(){
  if(!PROC){ loadProc().then(()=>{ if((location.hash||"#dash")==="#dash") route(); }); return h("div",{class:"empty"},h("span",{class:"spin"})); }
  const L=Store.cases.filter(c=>c.status!=="closed").map(c=>({c,m:openChecks(c,stageIdx(c,c.stage))})).filter(x=>x.m.length).slice(0,8);
  return L.length? h("div",{class:"list"},L.map(({c,m})=>h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("a",{href:"#c-"+c.id},N(c.no||""))," · ",c.title||c.partyB||"",h("div",{class:"sm mut"},stageName(c)+" · "+checkText(m[0]))),h("span",{class:"pill due"},m.length+" "+t("ބާކީ","open")))))
    : h("div",{class:"mut"},t("ހުރިހާ މައްސަލައެއްގެ މިހާރުގެ މަރުހަލާގެ އިޖުރާއަތު ފުރިހަމަވެފައިވެއެވެ.","Every case's current stage is complete."));
}

/* ---------- case list ---------- */
function viewCases(){
  const q=h("input",{class:"inp",value:UI.caseQ,placeholder:t("ނަމާއި، ގަޒިއްޔާ ނަންބަރާއި، އައިޑީ ކާޑު ނަންބަރުން ހޯދުން…","Search by name, number, ID…"),style:"flex:1 1 260px","aria-label":t("ހޯދުން","Search")});
  const tally=h("span",{class:"sm mut",role:"status"});
  const tbody=h("div",{class:"case-register qsec"});
  const P=UI.caseP||"open";
  const draw=()=>{
    const w=DVN(UI.caseQ).split(/\s+/).filter(Boolean);
    let L=Store.cases.slice();
    if(P==="open") L=L.filter(c=>c.status!=="closed"); else if(P!=="all") L=L.filter(c=>phaseOf(c)===P);
    if(UI.caseG!=="all") L=L.filter(c=>c.group===UI.caseG);
    if(UI.caseCust) L=L.filter(c=>c.inCustody||(c.parties||[]).some(p=>p.custody));
    if(UI.caseToday) L=L.filter(c=>(c.hearings||[]).some(x=>x.status==="sched"&&dayDiff(x.at,new Date())===0));
    if(w.length) L=L.filter(c=>{ const hay=DVN([c.no,c.regNo,c.title,c.partyA,c.partyB,c.offence,c.laws,c.summary].concat((c.parties||[]).map(p=>p.name+" "+p.idNo)).concat((c.charges||[]).map(x=>x.no)).join(" ")); return w.every(x=>hay.includes(x)); });
    const info=c=>{ const tk=tasksOf(c).filter(d=>!d.done); return {dl:tk[0],nx:nextSched(c),ls:lastHeld(c)}; };
    if(UI.caseOver) L=L.filter(c=>{ const i=info(c); return i.dl&&urg(i.dl.due)==="over"; });
    L.sort((a,b)=>{ const x=info(a).dl, y=info(b).dl; return (x?D(x.due):9e15)-(y?D(y.due):9e15)||String(b.no).localeCompare(String(a.no)); });
    const when=(v,sign)=>{ if(!v) return null; const n=sign>0?dayDiff(v,new Date()):dayDiff(new Date(),v); return sign>0?(n===0?t("މިއަދު","today"):n>0?t(n+" ދުވަހުން","in "+n+" d"):null):t(n+" ދުވަސް ކުރިން",n+" d ago"); };
    /* one line per case: who, what, where it stands, and the next thing to do */
    const row=c=>{ const i=info(c), u=c.status==="closed"?"done":(i.dl?urg(i.dl.due):"ok");
      return h("a",{class:"qrow rg "+u+(u==="over"?" hot":""),href:"#c-"+c.id},
        h("div",{class:"tm cn"},h("span",{class:"n"},c.no||"—")),
        h("div",{class:"bd"},h("b",null,c.partyB||c.title||"—",c.partyA?h("span",{class:"mut vsx"}," · "+c.partyA):null),
          h("span",{class:"mut"},chip(c)," ",phasePill(c)," ",stageName(c),c.inCustody?[" ",h("span",{class:"pill due"},t("ބަންދުގައި","Custody"))]:null,c.offence?" · "+c.offence.slice(0,70):"")),
        h("div",{class:"nx"},i.nx?h("div",{class:"sm"},I("cal")," ",fD(i.nx.at)," · ",when(i.nx.at,1)):i.ls?h("div",{class:"sm mut"},t("ފަހު އަޑުއެހުން ","Last heard ")+when(i.ls.at,-1)):null,
          i.dl?h("div",{class:"sm od "+u},i.dl.title.slice(0,48)," · ",whenTxt(i.dl.due)):null)); };
    /* grouped by what each case needs next: a hearing today, the judgment, an overdue step, waiting, closed */
    const G=[["today",t("މިއަދު އަޑުއެހުން","Hearing today"),c=>c.status!=="closed"&&(c.hearings||[]).some(x=>x.status==="sched"&&dayDiff(x.at,new Date())===0)],
      ["judg",t("ހުކުމް / ނިންމުން ލިޔަން","Judgment or decision due"),c=>c.status!=="closed"&&(c.stage==="judg"||!!(c.dates||{}).closedAt&&!(c.dates||{}).judgedAt)],
      ["over",t("މުއްދަތު ފަހަނައަޅާފައި","Overdue step"),c=>c.status!=="closed"&&(()=>{ const i=info(c); return i.dl&&urg(i.dl.due)==="over"; })()],
      ["wait",t("ފަރާތަކަށް ނުވަތަ މުއްދަތަކަށް މަޑުކުރަނީ","Waiting on a party or a date"),c=>c.status!=="closed"],
      ["closed",t("ނިމިފައި","Closed"),()=>true]];
    const empty=[h("div",{class:"qempty"},Store.cases.length?t("ހޯދި ގޮތަށް މައްސަލައެއް ނުފެނެއެވެ.","No case matches."):t("އަދި މައްސަލައެއް ރަޖިސްޓަރީކޮށްފައެއް ނުވެއެވެ.","No cases yet."))];
    if(!L.length) R(tbody,...empty);
    else if(UI.caseFlat) R(tbody,h("div",{class:"qlist"},L.map(row)));
    else { const left=L.slice(), out=[];
      G.forEach(([k,label,fn])=>{ const M=left.filter(fn); if(!M.length) return; M.forEach(c=>left.splice(left.indexOf(c),1));
        out.push(h("h2",{class:"grp grp-"+k},label,h("span",{class:"n"},String(M.length))),h("div",{class:"qlist"},M.map(row))); });
      R(tbody,...out); }
    tally.textContent=t("ނަތީޖާ","Results")+" · "+L.length;
  };
  q.oninput=()=>{ UI.caseQ=q.value; draw(); };
  const cntP=k=>k==="open"?Store.cases.filter(c=>c.status!=="closed").length:k==="all"?Store.cases.length:Store.cases.filter(c=>phaseOf(c)===k).length;
  const seg=h("div",{class:"tabs",role:"group"},[["open",t("ބަލަމުންދާ","Open")]].concat(PHASES.map(p=>[p[0],t(p[1],p[2])])).concat([["all",t("ހުރިހާ","All")]]).map(([k,tx])=>{ const b=h("button",{type:"button",class:P===k?"on":""},tx+" ",h("span",{class:"n mut"},cntP(k))); b.onclick=()=>{ UI.caseP=k; viewCases(); }; return b; }));
  const gs=sel(UI.caseG,[["all",t("ހުރިހާ ބާވަތެއް","Every kind")],["crim",groupName("crim")],["civ",groupName("civ")],["ord",groupName("ord")],["fam",groupName("fam")]],v=>{ UI.caseG=v; viewCases(); }); gs.style.width="auto";
  const ov=h("button",{type:"button","aria-pressed":String(!!UI.caseOver),class:"btn sm"+(UI.caseOver?" red":"")},I("alert"),t("މުއްދަތު ފަހަނައަޅާފައިވާ","Overdue only")); ov.onclick=()=>{ UI.caseOver=!UI.caseOver; viewCases(); };
  const cu=h("button",{type:"button","aria-pressed":String(!!UI.caseCust),class:"btn sm"+(UI.caseCust?" red":"")},I("users"),t("ބަންދުގައި","In custody")); cu.onclick=()=>{ UI.caseCust=!UI.caseCust; viewCases(); };
  const today=h("button",{class:"btn sm",type:"button","aria-pressed":String(!!UI.caseToday),onclick:()=>{UI.caseToday=!UI.caseToday;viewCases();}},I("cal"),t("މިއަދުގެ އަޑުއެހުން","Hearings today"));
  const clear=h("button",{class:"btn ghost sm",type:"button",onclick:()=>{Object.assign(UI,{caseP:"open",caseQ:"",caseG:"all",caseOver:false,caseCust:false,caseToday:false});viewCases();}},t("ފިލްޓަރު ފޮހެލާ","Clear filters"));
  const flat=h("button",{class:"btn sm",type:"button","aria-pressed":String(!UI.caseFlat),title:t("ދެން ކުރަންވީ ކަމަށް ބަލައި ބައިބައިކުރުން","Group by what each case needs next"),onclick:()=>{UI.caseFlat=!UI.caseFlat;viewCases();}},I("list"),UI.caseFlat?t("ލިސްޓު","List"):t("ބައިބައިކޮށް","Grouped"));
  const open=Store.cases.filter(c=>c.status!=="closed");
  R(V,page(t("މައްސަލަތައް","Cases"),open.length+" "+t("ބަލަމުންދާ","open")+" · "+PHASES.map(p=>cntP(p[0])+" "+t(p[1],p[2])).join(" · "),h("a",{class:"btn ai",href:"#intake"},I("upload"),t("ލިޔުމަކުން","From a file"))),
    noteBar(), h("div",{class:"card",style:"display:flex;flex-direction:column;gap:10px"},seg,h("div",{class:"bar"},q,gs,cu,ov,today,flat,clear,tally)),
    tbody);
  draw();
}

/* ---------- new matter by hand ---------- */
function viewNew(){
  const searchLabel=t("މައްސަލައިގެ ބާވަތް ހޯދާ","Find a case type");
  const search=h("input",{type:"search",class:"inp",placeholder:searchLabel,"aria-label":searchLabel});
  const empty=h("p",{class:"empty",hidden:true,role:"status"},t("ބާވަތެއް ނުފެނުނު","No matching case types."));
  search.oninput=()=>{
    const words=DVN(search.value).trim().split(/\s+/);
    let count=0;
    for(const group of V.querySelectorAll(".filing-group")){
      const buttons=[...group.querySelectorAll("[data-type]")];
      for(const button of buttons){
        const key=button.dataset.type;
        const names=DVN([key,TYPES_EN[key],TYPES[key].dv,group.querySelector("h2").textContent].join(" "));
        button.hidden=!words.every(word=>names.includes(word));
        if(!button.hidden) count++;
      }
      group.hidden=buttons.every(button=>button.hidden);
    }
    empty.hidden=count>0;
  };
  R(V,page(t("މައްސަލަ ރަޖިސްޓަރީކުރުން","New case"),t("މައްސަލައިގެ ބާވަތް ހޮވުން. ICMS ގެ ގަޒިއްޔާ ނަންބަރު ލިބެންދެން ދެވޭނީ "+nextNo("civ")+" ފަދަ ނަންބަރެކެވެ.","Pick the kind. It will be numbered like "+nextNo("civ")+"."),h("a",{class:"btn ai",href:"#intake"},I("upload"),t("ލިޔުމެއް އަޕްލޯޑުކުރުން","Upload a file"))),
    search,empty,["crim","ord","civ","fam"].map(g=>h("section",{class:"panel filing-group"},h("div",{class:"ph"},h("h2",null,h("span",{class:"chip "+g},groupName(g)))),
      h("div",{class:"pb stats"},Object.entries(TYPES).filter(([k,x])=>x.g===g&&!x.old).map(([k])=>{ const b=h("button",{type:"button",class:"filing-choice","data-type":k},h("h3",null,t(DVU(TYPES[k].dv),TYPES_EN[k])),I("plus")); b.onclick=async()=>{ const c=newCase(k); await saveCase(c); await claimNo(c); UI.caseTab="parties"; location.hash="#c-"+c.id; }; return b; })))));
}

/* ---------- case workspace ---------- */
/* five tabs; the parts of each show only where they apply to the case */
function caseMenu(c){
  const ord=c.group==="ord", heirs=c.type==="inherit"||c.group==="fam", crim=c.group==="crim"||ord;
  return [
    ["over","home","ހުލާސާ","Overview",[["over","ދެން ކުރަންވީ ކަމާއި ހުލާސާ","Next step and summary"],["parties","ފަރާތްތައް","Parties"],["charges",crim?"ދައުވާތައް":"ދައުވާއާއި އެދޭ ގޮތް",crim?"Charges":"Claims"],heirs?["heirs","ވާރިސުންނާއި ތަރިކަ","Heirs and estate"]:null,["tasks","މުއްދަތުތަކާއި ތާރީހުތައް","Time limits and dates"],["life","އިޖުރާއަތު","Procedure"],["events","ހިނގި ކަންތައްތައް","Events"],["recus","ފަނޑިޔާރު އުޒުރުވެރިވުން","Recusals"]]],
    ["hear","cal","އަޑުއެހުންތައް","Hearings",[["hear","އަޑުއެހުންތައް","Hearings"],["apps","ހުށަހެޅުންތައް","Applications and motions"],["prog","ކުރިއަށް ދިޔަ ގޮތް","Progress table"]]],
    ["docs","doc","ލިޔެކިޔުމާއި އަމުރުތައް","Documents and orders",[["recs","ލިޔެކިޔުން","Documents"]].concat(c.group==="crim"||c.group==="ord"?[["forms","ފޯމުތައް (ޖަދުވަލުތައް)","Official forms"]]:c.group==="civ"?[["forms","ފޯމުތައް","Forms"]]:[]).concat([["orders","ކޯޓު އަމުރުތައް","Court orders"],["file","ގަޒިއްޔާގެ ފައިލު","Case file"],["ask","ސުވާލުކުރުން","Ask"]])],
    ["evid","search","ހެކި","Evidence",[["evid","ހެކީގެ ލިސްޓު","Evidence list"]]],
    ["dec","scale",ord?"އަމުރު":"ނިންމުން",ord?"The order":"Decision",[["cl","ސާބިގާ","Precedents"],ord?null:["ol","ނިންމުމުގެ ސަބަބު","Reasoning"],["dv",ord?"އަމުރު":"ހުކުމް",ord?"The order":"The judgment"],["pt","މުރާޖައާ","Review"],c.group==="crim"?["sent","އަދަބުގެ މިސާލުތައް","Sentences elsewhere"]:null]]
  ].map(m=>{ m[4]=m[4].filter(Boolean); return m; });
}
function viewCase(id){
  const c=caseById(id); if(!c){ R(V,h("div",{class:"card"},t("މި މައްސަލައެއް ނުފެނެއެވެ. ","Case not found. "),h("a",{href:"#cases"},t("މައްސަލަތަކުގެ ލިސްޓަށް","Back to cases")))); return; }
  if(!PROC){ R(V,h("div",{class:"empty"},h("span",{class:"spin"}))); Promise.all([loadProc(),loadRules()]).then(()=>{ if(caseRoute()?.[1]===id) route(); }); return; }
  if(typeof migrateCourt==="function"&&!Array.isArray(c.parties)) migrateCourt(c);
  const st=STAGES[c.group], si=Math.max(0,stageIdx(c,c.stage));
  const stages=h("ol",{class:"stages","aria-label":t("މަރުހަލާ","Stages")},st.map((s,i)=>{ const p=stageProgress(c,s[0]);
    const b=h("button",{type:"button",title:stageLabel(c.group,s[0])+(p.n?" · "+t("ޗެކްލިސްޓު ","checklist ")+p.done+"/"+p.n:"")+" · "+t("މި މަރުހަލާއަށް ބަދަލުކުރުން","move to this stage")},h("div",{class:"b"}),h("span",{class:"sl"},stageLabel(c.group,s[0])));
    b.onclick=()=>moveStage(c,s[0]); return h("li",{class:i<si?"done":(i===si?"cur":"")},b); }));
  const inb=Store.inbox.filter(x=>x.caseId===c.id).length;
  const tk=tasksOf(c).filter(d=>!d.done), tkOver=tk.filter(d=>urg(d.due)==="over").length;
  const counts={hear:(c.hearings||[]).length,recs:(c.docs||[]).length+(c.files||[]).length,parties:(c.parties||[]).length,charges:(c.charges||[]).length,evid:(c.evidence||[]).length,apps:(c.apps||[]).filter(a=>a.status==="pend").length,orders:(c.orders||[]).length,tasks:tk.length,recus:(c.recusals||[]).length};
  const old={edit:"file",bench:"dv",prec:"cl",proc:"life",docs:"recs",files:"recs",dates:"tasks"}; if(old[UI.caseTab]) UI.caseTab=old[UI.caseTab];
  const M=caseMenu(c); let main=M.find(m=>m[4].some(x=>x[0]===UI.caseTab)); if(!main){ main=M[0]; UI.caseTab="over"; }
  const path=caseRoute();
  if(path?.[1]===id&&!path[3]&&path[2]!==UI.caseTab){
    const href="#c-"+id+"/"+UI.caseTab;
    if(path[2]) history.pushState(null,"",href);
    else history.replaceState(null,"",href);
  }
  const switchSection=key=>{
    UI.caseTab=key;
    viewCase(id);
    const selected=V.querySelector(matchMedia("(max-width:760px)").matches?".section-picker":".stabs .on, .mtabs .on:only-child");
    (selected||V.querySelector(".mtabs .on"))?.focus({preventScroll:true});
  };
  const picker=h("select",{class:"inp section-picker","aria-label":t("މައްސަލައިގެ ބައިތައް","Case sections")},M.map(m=>h("optgroup",{label:t(m[2],m[3])},m[4].map(([key,dv,en])=>h("option",{value:key},t(dv,en))))));
  picker.value=UI.caseTab;
  picker.onchange=()=>switchSection(picker.value);
  const sum=m=>m[4].reduce((n,x)=>n+(counts[x[0]]||0),0);
  const sub=h("div",{class:"card ctabs"},picker,h("nav",{class:"mtabs","aria-label":t("މައްސަލައިގެ ބައިތައް","Case sections")},M.map(m=>{ const n=m[0]==="over"?(counts.tasks||0):sum(m); const b=h("button",{type:"button",class:main===m?"on":"","aria-current":main===m?"true":null},I(m[1]),h("span",null,t(m[2],m[3])),n?h("span",{class:"ct"+(m[0]==="over"&&tkOver?" red":"")},n):null); b.onclick=()=>{ switchSection(m[4][0][0]); }; return b; })),
    null);
  const subBar=main[0]==="over"? (UI.caseTab==="over"?null:h("div",{class:"bar"},h("button",{class:"btn sm ghost",type:"button",onclick:()=>switchSection("over")},"‹ ",t("ހުލާސާ","Overview")))):
    main[4].length>1? h("div",{class:"stabs seg"},main[4].map(([k,dv,en])=>{ const b=h("button",{type:"button",class:UI.caseTab===k?"on":"","aria-current":UI.caseTab===k?"page":null},t(dv,en),counts[k]?h("span",{class:"ct"+(k==="tasks"&&tkOver?" red":"")},counts[k]):null); b.onclick=()=>{ switchSection(k); }; return b; })):null;
  const body=h("div",{style:"display:flex;flex-direction:column;gap:16px"});
  R(V,noteBar(),
    h("header",{class:"card chead"},
      h("div",{class:"bar",style:"justify-content:space-between;align-items:flex-start"},
        h("div",null,h("div",{class:"bar",style:"gap:8px"},h("b",{class:"cno"},c.no||"—"),chip(c),phasePill(c),c.inCustody?h("span",{class:"pill due"},t("ބަންދުގައި","In custody")):null,tkOver?h("span",{class:"pill over"},tkOver+" "+t("ފަހަނައަޅާފައި","overdue")):null),
          vsLine(c),
          h("div",{class:"mut sm"},[c.offence,c.laws].filter(Boolean).join(" · ").slice(0,200)),
          h("div",{class:"sm"},h("span",{class:"lb"},t("ފަނޑިޔާރު","PRIMARY JUDGE")+" "),c.judge||Store.settings.judge||"—")),
        h("div",{class:"bar"},inb?h("a",{class:"btn ai",href:"#inbox"},I("spark"),inb+" "+t("ކަށަވަރުކުރަން ބާކީ","in inbox")):null,
          h("button",{class:"btn",type:"button",onclick:()=>{ UI.intakeCase=c.id; location.hash="#intake"; }},I("upload"),t("ލިޔުމެއް އިތުރުކުރުން","Add a paper")),
          h("button",{class:"btn",type:"button",onclick:()=>addHearing(c)},I("cal"),t("އަޑުއެހުމެއް ތާވަލުކުރުން","Hearing")),
          h("button",{class:"btn",type:"button",onclick:()=>{ if(c.group==="crim"||c.group==="ord"){ UI.caseTab="forms"; viewCase(c.id); } else orderForm(c,null); }},I("pen"),c.group==="crim"||c.group==="ord"?t("ފޯމު / އަމުރު","Forms and orders"):t("ކޯޓު އަމުރެއް ނެރުން","Court order")),
          h("button",{class:"btn ai",type:"button",onclick:()=>{ UI.caseTab="dv"; viewCase(c.id); }},I("scale"),c.group==="ord"?t("އަމުރު","Order"):t("ހުކުމް","Judgment")))),
      stages),
    sub,subBar,body);
  ({over:caseOverview,life:caseProc,events:caseEvents,recus:caseRecusals,parties:caseParties,charges:caseCharges,hear:caseHearings,prog:caseProgress,apps:caseApps,tasks:caseTasks,orders:caseOrders,forms:caseForms,recs:caseRecords,evid:caseEvidence,ask:caseAsk,file:caseFile,heirs:caseHeirs,cl:caseDecision,ol:caseDecision,dv:caseDecision,pt:caseDecision,sent:caseSentences}[UI.caseTab]||caseOverview)(c,body);
  if(UI.caseTab==="over") caseOverviewMore(c,body,M[0][4],counts);
}
/* the overview's other sections, as one row of links at the foot: no second row of tabs */
function caseOverviewMore(c,body,subs,counts){
  const go=k=>{ UI.caseTab=k; viewCase(c.id); };
  const rest=subs.filter(([k])=>k!=="over");
  if(rest.length) body.appendChild(h("div",{class:"card bar osec-more"},h("span",{class:"sm mut"},t("މި މައްސަލައިގެ އިތުރު ބައިތައް:","More of this case:")),rest.map(([k,dv,en])=>h("button",{class:"btn sm",type:"button",onclick:()=>go(k)},t(dv,en),counts[k]?h("span",{class:"ct"}," "+counts[k]):null))));
}
/* stage changes go through the checklist */
async function moveStage(c,target){
  const r=canMoveTo(c,target);
  if(!r.ok){
    openModal(mhead(t("ދެން މަރުހަލާއަށް ބަދަލުކުރެވޭނީ މި އިޖުރާއަތުތައް ފުރިހަމަވުމުންނެވެ","These steps come first"),N(c.no||"")),
      h("p",{class:"mut",style:"margin:0"},t("ކޮންމެ އިޖުރާއަތެއް ފުރިހަމަވިކަން ފާހަގަކުރުން، ނުވަތަ ނުކުރެވުނު ސަބަބާއި އެކަމަށް ބާރުދޭ މާއްދާ ލިޔުން.","Mark each step done, or record why it was not done and the authority for that.")),
      h("div",{class:"card list"},r.missing.map(x=>h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("b",null,stageLabel(c.group,x.stage)+": "),checkText(x),x.cite?h("div",{class:"cite"},checkCite(x)):null),
        h("div",{class:"bar"},h("button",{class:"btn sm",type:"button",onclick:async()=>{ markCheck(c,x,{at:isoDT(new Date())}); await saveCase(c); moveStage(c,target); }},I("check"),t("ފުރިހަމަވި","Done")),h("button",{class:"btn sm",type:"button",onclick:()=>excuseCheck(c,x,()=>moveStage(c,target))},t("ނުކުރެވުނު","Excuse")))))),
      h("div",{class:"bar"},h("button",{class:"btn",type:"button",onclick:()=>{ closeModal(); UI.caseTab="life"; viewCase(c.id); }},t("އިޖުރާއަތު ބެލުން","Open the procedure"))));
    return;
  }
  closeModal();
  c.stage=target; c.status=target==="closed"?"closed":"open";
  c.timeline.push({at:isoDT(new Date()),text:"މަރުހަލާ: "+stageLabel(c.group,target)});
  await saveCase(c); toast(t("މަރުހަލާ ބަދަލުކުރެވިއްޖެ.","Stage changed."));
}
function markCheck(c,x,rec){ c.proc.recs=c.proc.recs||{}; if(rec) c.proc.recs[x.id]=Object.assign({},c.proc.recs[x.id]||{},rec); else delete c.proc.recs[x.id]; }
function excuseCheck(c,x,after){
  const why=h("textarea",{class:"inp",rows:3,placeholder:t("ނުކުރެވުނު ނުވަތަ ނުކުރަން ޖެހުނު ސަބަބު","Why it was not done")});
  const auth=h("input",{class:"inp",placeholder:t("ބާރުދޭ މާއްދާ، އަމުރު ނުވަތަ ސާބިގާ (މިސާލު: ގާނޫނު 58(ނ))","Authority: article, order or precedent")});
  openModal(mhead(t("ނުކުރެވުނު ސަބަބު ރެކޯޑުކުރުން","Record an exception"),checkText(x)),
    fld(t("ސަބަބު","Reason"),why,true),fld(t("ބާރުދޭ ގޮތް","Authority"),auth,true),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ if(!why.value.trim()||!auth.value.trim()){ toast(t("ސަބަބާއި ބާރުދޭ މާއްދާ ދެބައިވެސް ލިޔުން ލާޒިމުވެއެވެ.","Both the reason and the authority are needed.")); return; }
      markCheck(c,x,{at:isoDT(new Date()),exc:{reason:why.value.trim(),auth:auth.value.trim()}}); c.timeline.push({at:isoDT(new Date()),text:"އިޖުރާއަތު ނުކުރެވުނު: "+DVU(x.dv).slice(0,80)+" · "+why.value.trim()}); await saveCase(c); if(after) after(); else closeModal(); }},t("ރައްކާކުރުން","Save")),h("button",{class:"btn",type:"button",onclick:()=>after?after():closeModal()},t("ބާތިލުކުރުން","Cancel"))));
}
/* the procedure: the checklist of the case's track, stage by stage */
function articleBox(x){
  if(!(x.refs||[]).length) return x.cite?h("div",{class:"cite"},checkCite(x)):null;
  const d=h("details",{class:"art"},h("summary",null,I("book")," ",checkCite(x)));
  let done=false;
  d.ontoggle=async()=>{ if(!d.open||done) return; done=true; const box=h("div",null,h("span",{class:"spin"})); d.appendChild(box);
    const parts=[]; for(const [l,n] of x.refs.slice(0,6)){ let a=null; try{ a=await lawArticle(l,n); }catch(e){} if(a) parts.push(h("div",{style:"margin-top:6px"},h("b",null,a.law+"، "+n+" ވަނަ މާއްދާ: "+a.head),a.paras.map(p=>h("p",{style:p[2]>1?"padding-inline-start:"+((p[2]-1)*18)+"px":""},p[0]?h("b",null,p[0]+" "):null,p[1])),a.gaz?gazNote(a.gaz):null)); }
    R(box,parts.length?parts:h("div",{class:"mut"},t("މާއްދާގެ ލަފުޒު ނުފެނެއެވެ.","Text not found."))); };
  return d;
}
function caseProc(c,body){
  const T=trackOf(c), key=trackKey(c), L=tracksOf(c);
  if(!T){ R(body,h("div",{class:"card"},t("މި ބާވަތުގެ މައްސަލަތަކަށް އިޖުރާއަތުގެ ލިސްޓެއް ނެތެވެ.","No checklist for this kind."))); return; }
  const rev=trackReviewed(key);
  const tsel=L.length>1? sel(key,L.map(k=>[k,t(DVU(PROC.tracks[k].dv),PROC.tracks[k].en)]),async v=>{ c.proc.track=v; c.timeline.push({at:isoDT(new Date()),text:"އިޖުރާއަތުގެ ޓްރެކް: "+DVU(PROC.tracks[v].dv)}); await saveCase(c); }):h("b",null,t(DVU(T.dv),T.en));
  if(tsel.tagName==="SELECT") tsel.style.maxWidth="440px";
  const st=STAGES[c.group], si=stageIdx(c,c.stage);
  const blocks=st.map((s,i)=>{ const L2=checksFor(c,s[0]); if(!L2.length) return null; const p=stageProgress(c,s[0]); const gated=gatedStage(c,s[0]);
    const d=h("details",{class:"stg"+(i===si?" cur":""),open:(UI.openStage?UI.openStage===s[0]:i===si)?"":null},
      h("summary",null,h("span",null,stageLabel(c.group,s[0]),!gated?h("span",{class:"chip gr",style:"margin-inline-start:8px"},t("ކުރިން ފުރިހަމަވެފައި","Passed before")):null),h("span",{class:"pill "+(p.done===p.n?"done":i<=si?"due":"ok"),dir:"ltr"},p.done+" / "+p.n)),
      L2.map(x=>{ const s2=checkState(c,x), r=c.proc.recs[x.id]||{};
        const cb=h("input",{type:"checkbox",checked:s2!=="open","aria-label":t("ފުރިހަމަވި","Done")});
        cb.onchange=async()=>{ UI.openStage=s[0]; markCheck(c,x,cb.checked?{at:isoDT(new Date())}:null); await saveCase(c); };
        const note=h("input",{class:"inp",value:r.note||"",placeholder:t("ނޯޓު (ލިޔުން، ތާރީހު، މަހުޒަރު)","Note (paper, date, minutes)"),style:"min-height:34px;font-size:14px;margin-top:4px"});
        note.onchange=async()=>{ UI.openStage=s[0]; if(s2==="open") markCheck(c,x,{at:isoDT(new Date()),note:note.value}); else c.proc.recs[x.id].note=note.value; await saveCase(c); };
        return h("div",{class:"chk "+s2},cb,h("div",{class:"tx"},h("div",null,checkText(x)),articleBox(x),s2!=="open"?note:null,
            s2==="exc"?h("div",{class:"note",style:"margin-top:4px"},t("ނުކުރެވުނު: ","Excused: ")+r.exc.reason+" · "+r.exc.auth):null,
            r.at&&s2==="done"?h("div",{class:"cite"},fDT(r.at)):null),
          h("div",{class:"bar"},s2==="open"?h("button",{class:"btn sm ghost",type:"button",onclick:()=>{ UI.openStage=s[0]; excuseCheck(c,x); }},t("ނުކުރެވުނު","Excuse")):s2==="exc"?h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ markCheck(c,x,null); await saveCase(c); }},t("އަނބުރާ ގެނައުން","Undo")):null)); }));
    return d; });
  const nextK=st[si+1]&&st[si+1][0];
  const can=nextK? canMoveTo(c,nextK):null;
  R(body,
    h("section",{class:"card bar",style:"justify-content:space-between"},h("div",{class:"bar"},h("span",{class:"mut"},t("ޓްރެކް:","Track:")),tsel),
      nextK? h("button",{class:"btn "+(can.ok?"dk":""),type:"button",onclick:()=>moveStage(c,nextK)},t("ދެން މަރުހަލާ: ","Next stage: ")+stageLabel(c.group,nextK),can.ok?null:h("span",{class:"pill due"},can.missing.length)):null),
    !rev? h("div",{class:"note ai bar",style:"justify-content:space-between"},h("span",null,I("info")," ",t("މި ލިސްޓަކީ ގާނޫނާއި ގަވާއިދުން ތައްޔާރުކުރި ޑްރާފްޓެކެވެ. ފަނޑިޔާރު ބައްލަވައި ކަށަވަރުކުރައްވަންދެން، މަރުހަލާ ބަދަލުކުރުމަށް ހުރަހެއް ނާޅާނެއެވެ.","This checklist is a draft made from the Act. Until you approve it, it informs but does not block.")),
      h("button",{class:"btn sm",type:"button",onclick:async()=>{ Store.settings.reviewedTracks[key]=isoD(new Date()); await saveSettings(); toast(t("ކަށަވަރުކުރެވިއްޖެ.","Approved.")); }},I("check"),t("ބަލައި ކަށަވަރުކުރީމެވެ","I have reviewed it"))):null,
    c.proc.from!==st[0][0]? h("div",{class:"note blue"},t("މި މައްސަލަ ކޯޓު ޑެސްކުން އައިސްފައިވާތީ، «"+stageLabel(c.group,c.proc.from)+"» ގެ ކުރީގެ މަރުހަލާތައް ހުއްޓުވާކަށް ނުބެލޭ.","This case came from Court Desk: stages before «"+stageLabel(c.group,c.proc.from)+"» are not gated.")):null,
    typeof leadBox==="function"?leadBox(key):null,
    h("section",{class:"panel"},blocks));
  UI.openStage=null;
}
function caseOverview(c,body){
  const tk=tasksOf(c).filter(d=>!d.done);
  const nx=(c.hearings||[]).filter(x=>x.status==="sched").sort((a,b)=>D(a.at)-D(b.at));
  const open=openChecks(c,stageIdx(c,c.stage));
  const docs=(c.docs||[]).map(d=>({n:d.title,at:d.updated,o:()=>openDoc(c.id,d.id)})).concat((c.files||[]).map(f=>({n:f.name,at:(f.versions[f.versions.length-1]||{}).at,o:()=>{ UI.caseTab="recs"; viewCase(c.id); }}))).sort((a,b)=>D(b.at)-D(a.at)).slice(0,5);
  const go=k=>()=>{ UI.caseTab=k; viewCase(c.id); };
  const more=k=>h("button",{class:"btn sm ghost",type:"button",onclick:go(k)},t("ހުރިހާ ›","All ›"));
  R(body,
    tk.length? h("div",{class:"card due-strip"},h("b",null,I("clock")," ",t("މުއްދަތު ހަމަވާން ކައިރި މަސައްކަތް","Upcoming due tasks")+" · "+tk.length),h("div",{class:"bar"},tk.slice(0,4).map(d=>h("span",{class:"pill "+urg(d.due)},d.title+" · "+whenTxt(d.due))))):null,
    h("div",{class:"row"},
    h("div",{class:"col3",style:"display:flex;flex-direction:column;gap:16px"},
      panel("users",t("ފަރާތްތައް","Parties"),more("parties"),
        h("div",{class:"pgrid"},["a","b"].map(r=>h("div",null,h("div",{class:"lb"},roleName(c,r).toUpperCase()),partiesOf(c,r).length? partiesOf(c,r).map(p=>h("div",null,h("b",null,p.name),h("div",{class:"n mut"},p.idNo||""))):h("div",{class:"mut"},"—"))),
          h("div",null,h("div",{class:"lb"},t("ފަނޑިޔާރު","PRIMARY JUDGE")),h("b",null,c.judge||Store.settings.judge||"—")))),
      c.summary? panel("info",t("ހުލާސާ","Summary"),null,h("p",{style:"margin:0;white-space:pre-wrap"},c.summary)):null,
      panel("doc",t("ފަހުން އިތުރުކުރި ލިޔެކިޔުން","Recent documents"),more("recs"),docs.length? h("div",{class:"list"},docs.map(d=>h("button",{class:"docln",type:"button",onclick:d.o},I("doc"),h("span",null,h("b",null,d.n),h("div",{class:"sm mut"},fDT(d.at)))))): h("div",{class:"mut sm"},t("ނެތް.","None."))),
      panel("list",t("މިހާރުގެ މަރުހަލާ","This stage"),more("life"),
        open.length? h("div",{class:"list"},open.slice(0,6).map(x=>h("div",null,checkText(x),h("div",{class:"cite"},checkCite(x))))): h("div",{class:"mut"},t("މި މަރުހަލާގެ އިޖުރާއަތު ފުރިހަމަވެފައިވެއެވެ.","This stage is complete."))),
      panel("clock",t("ފަހުން ހިނގި ކަންތައްތައް","Recent events"),more("events"),
        h("div",{class:"tl"},(c.timeline||[]).slice().sort((a,b)=>D(b.at)-D(a.at)).slice(0,6).map(x=>h("div",{class:"tli"},h("div",{class:"n mut sm"},fDT(x.at)),h("div",null,x.text)))))),
    h("aside",{class:"col2",style:"display:flex;flex-direction:column;gap:16px"},
      h("section",{class:"card ai"},h("h3",null,t("އޭއައި","AI")),h("p",{style:"margin:6px 0 10px"},nextHint(c)),h("div",{class:"bar"},h("button",{class:"btn ai",type:"button",onclick:()=>{ UI.caseTab=c.group==="ord"?"dv":"cl"; viewCase(c.id); }},I("spark"),c.group==="ord"?t("އަމުރު ލިޔުން","Write the order"):t("ސާބިގާއާއި ހުކުމް","Precedents and judgment"))),h("p",{class:"sm mut",style:"margin:8px 0 0"},t("އޭއައި ލިޔާ ކޮންމެ އެއްޗެއް މައްސަލައަށް ވަންނަނީ ފަނޑިޔާރު ކަށަވަރުކުރުމުންނެވެ.","Whatever the AI writes enters the case only after you approve it in the inbox."))),
      panel("cal",t("ދެން ބާއްވާ އަޑުއެހުން","Next hearings"),null,nx.length? h("div",{class:"list"},nx.slice(0,3).map(x=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",null,fDT(x.at)+" · "+DVU((HK[x.kind]||[x.kind])[0])+(x.room?" · "+x.room:"")),h("button",{class:"btn sm dk",type:"button",onclick:()=>runHearing(c.id,x.id)},t("ފެށުން","Start"))))): h("div",{class:"mut"},t("ތާވަލުކުރެވިފައިވާ އަޑުއެހުމެއް ނެތް.","None scheduled."))),
      panel("search",t("ހެކި","Evidence"),more("evid"),(c.evidence||[]).length? h("div",{class:"bar"},ESTAT.map(s=>{ const n=c.evidence.filter(e=>e.status===s[0]).length; return n?h("span",{class:"pill ev-"+s[0]},t(s[1],s[2])+" "+n):null; })): h("div",{class:"mut sm"},t("ހެކީގެ ލިސްޓުގައި އަދި ހެއްކެއް ނެތެވެ.","No evidence listed."))),
      (c.recusals||[]).length? panel("flag",t("ފަނޑިޔާރު އުޒުރުވެރިވުން","Recusals"),more("recus"),h("div",{class:"list"},c.recusals.map(r=>h("div",null,r.judge+" → "+r.to,h("div",{class:"sm mut"},fD(r.at)+(r.reason?" · "+r.reason:"")))))):null,
      benchCard(c))));
}
function nextHint(c){
  const dl=deadlines(c).filter(d=>!d.done)[0];
  if(!c.hearings.length&&c.status!=="closed") return t("މި މައްސަލައަށް އަދި އަޑުއެހުމެއް ތާވަލުކޮށްފައެއް ނުވޭ.","No hearing scheduled yet.");
  if(dl&&urg(dl.due)!=="ok") return t("ކައިރިން ހަމަވާ މުއްދަތު: "+dl.title+" ("+whenTxt(dl.due)+").","Next deadline: "+dl.title+".");
  return t("ރެކޯޑާއި މަހުޒަރުތަކުން އަމުރު، ނިންމުން ނުވަތަ ހުކުމުގެ ޑްރާފްޓު ހަދައިދެވޭނެއެވެ.","The AI can draft an order, decision or judgment from the record.");
}
/* hearings */
function caseHearings(c,body){
  const L=(c.hearings||[]).slice().sort((a,b)=>D(b.at)-D(a.at));
  R(body,typeof lookBox==="function"?lookBox(c,"hearing"):null,panel("cal",t("އަޑުއެހުންތައް","Hearings"),h("button",{class:"btn dk sm",type:"button",onclick:()=>addHearing(c)},I("plus"),t("ތާވަލުކުރުން","Schedule")),
    L.length? h("div",{class:"list"},L.map(x=>h("div",{class:"hrow"},h("div",{class:"tp"},fT(x.at)),h("div",{class:"main"},h("b",null,DVU((HK[x.kind]||[x.kind])[0]))," ",h("span",{class:"pill "+(x.status==="held"?"done":x.status==="adj"?"due":"ok")},{sched:t("ތާވަލުކޮށްފައި","Scheduled"),held:t("ބޭއްވި","Held"),adj:t("ފަސްކޮށްފައި","Adjourned")}[x.status]),h("div",{class:"sm mut"},fD(x.at)),x.minutes?h("div",{class:"sm mut",style:"white-space:pre-wrap"},x.minutes.slice(0,240)+(x.minutes.length>240?"…":"")):null),h("div",{class:"bar"},typeof inkBtn==="function"?inkBtn(c,x):null,h("button",{class:"btn sm dk",type:"button",onclick:()=>runHearing(c.id,x.id)},x.status==="held"?t("ބެލުން","View"):t("ފެށުން","Start"))))))
      : h("div",{class:"empty"},t("އަޑުއެހުމެއް ނެތް.","No hearings."))));
}
function hkOpts(c){ return Object.entries(HK).filter(([k,v])=>c.group==="civ"? v[2]==="civ": c.group==="fam"? v[2]==="fam": v[2]!=="civ"&&v[2]!=="fam").map(([k,v])=>[k,DVU(v[0])]); }
function defaultHK(c){ return c.type==="remand"?"remand":c.type==="enforce"?"enf":c.group==="ord"?(c.type==="review"?"review":"ordh"):c.group==="civ"?"civfirst":c.group==="fam"?(c.stage==="recon"?"famrecon":c.stage==="judg"?"famjudg":"famfirst"):({filed:"prelim",prelim:"prelim",disc:"s115",ptm:"ptm",trial:"trial",judg:"judg"}[c.stage]||"trial"); }
function addHearing(c,preset){
  const x={id:uid(),at:preset&&preset.at||isoD(addWD(new Date(),1))+"T10:00",kind:preset&&preset.kind||defaultHK(c),status:"sched",minutes:"",outcome:"",checks:{}};
  if(preset?.reviewParty){x.reviewParty=preset.reviewParty;x.reviewDue=preset.reviewDue;}
  const at=h("input",{class:"inp",type:"datetime-local",value:x.at}); const k=sel(x.kind,hkOpts(c),v=>{ x.kind=v; chk(); });
  const rooms=Store.settings.rooms||[]; const rm=rooms.length? sel(rooms[0],rooms.map(r=>[r,r]),v=>x.room=v): inp("",v=>x.room=v,{placeholder:t("ކޯޓު ރޫމު","Court room")}); x.room=rooms[0]||"";
  const warn=h("div",{class:"note",style:"display:none"});
  const chk=()=>{ const d=D(at.value); const timing=d && trialTimingWarning(c,x.kind,d); if(timing){ warn.style.display="block"; warn.textContent=timing; } else if(d&&isOff(d)){ warn.style.display="block"; warn.textContent=t("މި ދުވަހަކީ ބަންދު ދުވަހެކެވެ","This is a day off")+(offName(d)?": "+offName(d):" ("+DV_D[d.getDay()]+")"); } else warn.style.display="none"; };
  at.oninput=chk; chk();
  openModal(mhead(t("އަޑުއެހުމެއް ތާވަލުކުރުން","Schedule a hearing"),c.no),smartDates(c,at,chk,preset),h("div",{class:"fgrid"},fld(t("ތާރީހާއި ގަޑި","Date and time"),at),fld(t("އަޑުއެހުމުގެ ބާވަތް","Kind"),k),fld(t("ކޯޓު ރޫމު","Court room"),rm)),warn,
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ x.at=at.value; if(!D(x.at)){ toast(t("ތާރީހު ލިޔުން ލާޒިމުވެއެވެ.","Enter the date.")); return; } c.hearings.push(x); c.timeline.push({at:isoDT(new Date()),text:"އަޑުއެހުން ތާވަލުކުރީ: "+DVU((HK[x.kind]||[x.kind])[0])+"، "+fDT(x.at)}); closeModal(); await saveCase(c); toast(t("ތާވަލުކުރެވިއްޖެ.","Scheduled.")); noticeModal(c,x); }},t("ތާވަލުކުރުން","Schedule")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
async function runHearing(caseId,hid){
  await loadRules();
  const c=caseById(caseId); const x=(c.hearings||[]).find(y=>y.id===hid); if(!x) return;
  const k=HK[x.kind]||[x.kind,"trial"]; const sc=scriptsByKey(k[1]);
  x.checks=x.checks||{};
  const notes=area(x.minutes,v=>x.minutes=v,10,{"aria-label":t("މަހުޒަރު","Minutes")});
  const outcome=area(x.outcome,v=>x.outcome=v,2,{"aria-label":t("ނަތީޖާ","Outcome")});
  const aiOut=h("div");
  x.att=x.att||{};
  const attB=(k,l)=>{ const cb=h("input",{type:"checkbox",checked:!!x.att[k]}); cb.onchange=()=>x.att[k]=cb.checked; return h("label",{class:"bar",style:"gap:5px"},cb,l); };
  const attRow=h("div",{class:"bar"},h("span",{class:"sm mut"},t("ހާޒިރުވި:","Attended:")),attB("a",roleName(c,"a")),attB("b",roleName(c,"b")),attB("law",t("ވަކީލު","Counsel")),attB("cust",t("ބަންދުގައި ބަހައްޓައިގެން ހާޒިރުކުރި","Produced from custody")));
  const adjWhy=inp(x.adjWhy,v=>x.adjWhy=v,{placeholder:t("ފަސްކުރިނަމަ، ފަސްކުރި ސަބަބު","If adjourned, why")});
  const adjBy=sel(x.adjBy||"",[["",t("ފަސްކުރިނަމަ، ފަސްކުރެވުނީ ކާކު ސަބަބުން","If adjourned, caused by")]].concat(ADJ_BY.map(a=>[a[0],t(a[1],a[2])])),v=>x.adjBy=v);
  const recBox=h("div",{style:"display:flex;flex-direction:column;gap:6px"},h("div",{class:"bar"},hearingRecordBtn(c,x)),typeof hearingForms==="function"&&(c.group==="crim"||c.group==="ord")?hearingForms(c,x):null,c.group==="civ"&&typeof witnessBox==="function"&&/civev|civfirst/.test(x.kind)?witnessBox(c,x):null);
  const steps=sc? h("ol",{class:"steps"},(sc.steps||[]).map((s,i)=>{ const cb=h("input",{type:"checkbox",checked:!!x.checks[i]}); cb.onchange=()=>x.checks[i]=cb.checked; return h("li",null,h("label",null,cb,h("span",null,h("b",null,s[0]+". "),s[1],s[2]?h("span",{class:"cite"}," ("+s[2]+")"):null)),typeof sayFor==="function"?sayFor(c,x,k[1],s):null); })):h("div",{class:"mut"},t("މި އަޑުއެހުމަށް ތައްޔާރުކުރެވިފައިވާ ތަރުތީބެއް ނެތެވެ.","No script for this hearing."));
  const qa=sc&&sc.qa? h("details",{class:"art"},h("summary",null,h("b",null,sc.qa.q)),h("p",null,sc.qa.a),h("ul",null,sc.qa.items.map(([tx,ci])=>h("li",null,tx,h("span",{class:"cite"}," ("+ci+")"))))):null;
  const quick=[]; let nextStage=null; /* what was recorded moves the case on once the hearing is saved, through the usual checks */
  const Q=(label,fn,to)=>quick.push(h("button",{class:"btn sm",type:"button",onclick:async()=>{ await fn(); if(to) nextStage=to; await saveCase(c); toast(t("ރެކޯޑުކުރެވިއްޖެ.","Recorded.")); }},label));
  let after=null; /* a step that opens the next hearing once this one is saved */
  const toAdm=()=>{ c.proc=c.proc||{}; c.proc.track="crim-adm"; };
  if(c.type==="trial"&&x.kind==="prelim"){
    Q(t("ކުށަށް އިއުތިރާފުވި · އަވަސްނިޔާ މި މަޖިލީހުގައި","Admitted · expedited hearing now"),()=>{ c.dates.prelimAt=x.at; c.dates.prelimConfessed=1; toAdm(); c.timeline.push({at:x.at,text:"އިބްތިދާއީ އަޑުއެހުމުގައި ކުށަށް އިއުތިރާފުވި (ގަވާއިދު 111)"}); after=()=>startNow(c,"exp"); },"trial");
    Q(t("ކުށަށް އިއުތިރާފުވި · އަވަސްނިޔާ އެހެން ދުވަހަކު","Admitted · expedited hearing later"),()=>{ c.dates.prelimAt=x.at; c.dates.prelimConfessed=1; toAdm(); c.timeline.push({at:x.at,text:"އިބްތިދާއީ އަޑުއެހުމުގައި ކުށަށް އިއުތިރާފުވި (ގަވާއިދު 111)"}); after=()=>addHearing(c,{kind:"exp",mustBy:addWD(D(x.at),5),why:t("ގަވާއިދު 111(ނ): 5 މަސައްކަތު ދުވަސް","Reg 111(ނ): 5 working days")}); },"trial");
    Q(t("އިއުތިރާފުގެ އެއްބަސްވުން ގަބޫލުކުރި","Plea agreement accepted"),()=>{ c.dates.prelimAt=x.at; c.dates.prelimConfessed=1; c.dates.pleaDealAt=isoD(D(x.at)); toAdm(); c.timeline.push({at:x.at,text:"އިއުތިރާފުގެ އެއްބަސްވުން ޝަރީއަތަށް ގަބޫލުކުރި (ގަވާއިދު 112)"}); after=()=>addHearing(c,{kind:"exp",mustBy:addWD(D(x.at),5),why:t("ގަވާއިދު 112: 5 މަސައްކަތު ދުވަސް","Reg 112: 5 working days")}); },"trial");
    Q(t("ދައުވާއަށް އިންކާރުކުރި","Denied"),()=>{ c.dates.prelimAt=x.at; c.dates.prelimConfessed=""; if(!c.dates.ptmBy) c.dates.ptmBy=isoD(addD(D(x.at),15)); c.timeline.push({at:x.at,text:"އިބްތިދާއީ އަޑުއެހުމުގައި ދައުވާއަށް އިންކާރުކުރި. ކުރިން ހުށަހަޅާ ހުށަހެޅުމުގެ މުއްދަތު: "+fD(c.dates.ptmBy)+" (ގަވާއިދު 113)"}); after=()=>addHearing(c,{kind:"s115",why:t("ހެކި ހާމަކުރުމަށްފަހު، ދައުވާ ކުރިއަށް ގެންދެވޭތޯ ބެލުން (115)","After disclosure: case to answer (s.115)")}); },"disc");
  }
  if(c.type==="trial"&&x.kind==="s115"){
    Q(t("ކުރިއަށް ގެންދާނެ ތަނެއް އޮތް","Case to answer"),()=>{ c.dates.s115At=isoD(D(x.at)); c.timeline.push({at:x.at,text:"ދައުވާ ކުރިއަށް ގެންދާނެ ތަނެއް އޮތްކަމަށް ނިންމި (ގާނޫނު 116)"}); },"ptm");
    Q(t("ކުރިއަށް ގެންދާނެ ތަނެއް ނެތް · ބާތިލު","No case · dismiss"),()=>{ c.dates.s115At=isoD(D(x.at)); c.dismissed=1; c.closedReason="115"; c.timeline.push({at:x.at,text:"ދައުވާ ކުރިއަށް ގެންދާނެ ތަނެއް ނެތުމުން ބާތިލުކުރި (ގާނޫނު 115(ށ))"+(c.inCustody?". ބަންދުން ދޫކުރުމަށް އަމުރުކުރަންޖެހޭ":"")}); after=()=>closeCase(c,t("ދައުވާ ބާތިލުކުރި (115)","Dismissed (s.115)")); });
  }
  if(c.type==="trial"&&x.kind==="ptm") Q(t("ހުށަހެޅުންތަކާމެދު ނިންމިއްޖެ","Motions decided"),()=>{ c.timeline.push({at:x.at,text:"ކުރިން ހުށަހެޅި ހުށަހެޅުންތަކާމެދު ނިންމި (ގަވާއިދު 119)"}); },"trial");
  if(c.type==="trial"&&["trial","closing","status","ptm","s115"].includes(x.kind)) Q(t("ކުށަށް އިއުތިރާފުވި / އެއްބަސްވުމެއް · އަވަސްނިޔާ މިހާރު","Plea changed · expedited now"),()=>{ c.dates.pleaChangedAt=isoD(D(x.at)); toAdm(); c.timeline.push({at:x.at,text:"ޝަރީއަތުގެ ތެރޭގައި ކުށަށް އިއުތިރާފުވި؛ މައްސަލަ އަވަސްނިޔާއަށް (ގާނޫނު 162)"}); after=()=>startNow(c,"exp"); },"trial");
  if(c.type==="trial"&&(x.kind==="closing"||x.kind==="trial")) Q(t("ޝަރީއަތުގެ އަޑުއެހުން ނިމުނީ","Hearings closed"),()=>{ c.dates.closedAt=isoD(D(x.at)); c.timeline.push({at:x.at,text:"ޝަރީއަތުގެ އަޑުއެހުން ނިމުނީ (151 ވަނަ މާއްދާ)"}); },"judg");
  if(c.type==="trial"&&x.kind==="exp"){ Q(t("ކުށް ސާބިތު · އަދަބު އެހެން މަޖިލީހެއްގައި","Guilty · sentence at another sitting"),()=>{ c.dates.guiltAt=isoD(D(x.at)); c.timeline.push({at:x.at,text:"ކުށް ސާބިތުވާކަމަށް ކަނޑައަޅައި، އަދަބު ކަނޑައަޅަން އެހެން މަޖިލީހަކަށް (ގަވާއިދު 123(ކ))"}); after=()=>addHearing(c,{kind:"sent",mustBy:addWD(D(x.at),10),why:t("ގަވާއިދު 123(ކ): 10 މަސައްކަތު ދުވަސް","Reg 123(ކ): 10 working days")}); },"judg"); }
  if(c.type==="trial"&&["judg","sent","exp"].includes(x.kind)) Q(t("ހުކުމް އިއްވީ","Judgment pronounced"),()=>{ c.dates.judgedAt=isoD(D(x.at)); c.timeline.push({at:x.at,text:"ހުކުމް އިއްވީ"}); },"appeal");
  if(c.group==="ord") Q("އަމުރު ނެރުނީ",()=>{ c.dates.orderAt=x.at; c.timeline.push({at:x.at,text:"އަމުރު ނެރުނީ"}); },"decided");
  if(c.group==="fam"&&x.kind==="famfirst") Q("ސުލްހައަށް ފޮނުވީ",()=>{ c.dates.reconFrom=isoD(D(x.at)); c.timeline.push({at:x.at,text:"ސުލްހައަށް ފޮނުވީ"}); },"recon");
  if(c.group==="fam"&&x.kind==="famrecon") Q("ސުލްހައިގެ ނަތީޖާ ލިބުނީ",()=>{ c.dates.reconAt=isoD(D(x.at)); c.timeline.push({at:x.at,text:"ސުލްހައިގެ ނަތީޖާ ލިބުނީ"}); });
  if(c.group==="civ"&&typeof civilHearingQuick==="function") civilHearingQuick(c,x,Q,f=>after=f);
  if((c.group==="fam"||c.group==="civ")&&/judg/.test(x.kind)) Q("ނިންމީ",()=>{ c.dates.judgedAt=isoD(D(x.at)); c.timeline.push({at:x.at,text:"ހުކުމް / ނިންމުން އިއްވީ"}); },"appeal");
  const autoNote=h("span",{class:"sm mut hsave"});
  const save=async(status)=>{ x.minutes=notes.value; x.outcome=outcome.value; x.adjWhy=adjWhy.value; x.adjBy=adjBy.value; if(status) x.status=status; const i=c.hearings.findIndex(y=>y.id===x.id); c.hearings[i]=x; if(status==="held") c.timeline.push({at:x.at,text:DVU((HK[x.kind]||[x.kind])[0])+" ބޭއްވީ"+(x.outcome?": "+x.outcome:"")}); if(status==="held"&&typeof onHearingHeld==="function") onHearingHeld(c,x); if(status==="adj") c.timeline.push({at:x.at,text:DVU((HK[x.kind]||[x.kind])[0])+" ފަސްކުރީ"+(x.adjWhy?": "+x.adjWhy:"")}); await saveCase(c); };
  openModal(mhead(DVU(k[0])+": "+(c.title||c.partyB||""),c.no+" · "+fDT(x.at)),
    h("div",{class:"row"},
      h("section",{class:"card col2"},briefBox(c),h("h3",{style:"margin-bottom:6px"},sc?(sc.t||"ތަރުތީބު"):"ތަރުތީބު"),sc&&sc.lead?h("p",{class:"sm mut",style:"margin:0 0 6px"},sc.lead):null,sc&&typeof sayBar==="function"?sayBar(k[1],steps):null,steps,qa,typeof scrBoxes==="function"?scrBoxes(c,x):null,typeof lookBox==="function"?lookBox(c,"hearing",x.kind):null),
      h("section",{class:"card col3",style:"display:flex;flex-direction:column;gap:10px"},
        h("h3",null,t("ނޯޓު","Notes")),
        typeof inkPad==="function"? [inkPad(c,x), x.minutes?h("details",{class:"art"},h("summary",null,t("ކުރިން ޓައިޕްކުރި ނޯޓު","Earlier typed notes")),h("div",{style:"white-space:pre-wrap"},x.minutes)):null]
          : [notes,h("div",{class:"bar"},aiBtn(t("ނޯޓުން މަހުޒަރު ލިޔުން","Write minutes from my notes"),async()=>{ if(!notes.value.trim()){ toast(t("ފުރަތަމަ ނޯޓު ލިޔުން ލާޒިމުވެއެވެ.","Write notes first.")); return; } const m=await aiMinutes(c,x,notes.value); aiPreview(aiOut,m,v=>{ notes.value=v; x.minutes=v; }); },"sm")),aiOut],
        h("h3",null,t("ނަތީޖާ","Outcome")),outcome,attRow,h("div",{class:"fgrid"},adjWhy,adjBy),recBox)),
    h("div",{class:"hfoot"},quick.length?h("div",{class:"bar hquick"},h("span",{class:"sm mut"},t("ރެކޯޑުކުރުން:","Record:")),...quick):null,
    h("div",{class:"bar"},h("button",{class:"btn dk big",type:"button",onclick:async()=>{ await save("held"); closeModal(); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); if(nextStage&&stageIdx(c,nextStage)>stageIdx(c,c.stage)) await moveStage(c,nextStage); if(after&&!$("modal").classList.contains("on")) after(); }},t("އަޑުއެހުން ބޭއްވި · ރައްކާކުރުން","Held · save")),
      h("button",{class:"btn",type:"button",onclick:async()=>{ await save(); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); }},t("ރައްކާކުރުން","Save")),
      h("button",{class:"btn",type:"button",onclick:async()=>{ await save("adj"); closeModal(); addHearing(c,{kind:x.kind}); }},t("ފަސްކޮށް އާ ތާރީހެއް ކަނޑައެޅުން","Adjourn to a new date")),
      h("span",{class:"hsplit"}),
      typeof inkPad==="function"&&!x.minutes?null:h("button",{class:"btn",type:"button",onclick:async()=>{ await save(); await newDocFromText(c,"މަހުޒަރު، "+fD(x.at),"minutes",x.minutes,false); toast(t("މަހުޒަރު ލިޔެކިޔުމަށް ލެވިއްޖެ.","Minutes saved as a document.")); }},t("މަހުޒަރު ލިޔުމެއްގެ ގޮތުގައި ރައްކާކުރުން","Save minutes as a document")),
      h("button",{class:"btn ghost red",type:"button",onclick:async()=>{ if(!confirm(t("މި އަޑުއެހުން ފުހެލަންތޯ؟","Delete this hearing?"))) return; c.hearings=c.hearings.filter(y=>y.id!==x.id); closeModal(); await saveCase(c); }},t("ފުހެލުން","Delete")),
      autoNote)));
  hearingMode(c,x,notes,outcome,autoNote);
}
/* hearing mode fills the screen: a clock in the header, notes kept as they are typed, the actions fixed at the foot */
function hearingMode(c,x,notes,outcome,autoNote){
  const modal=$("modal"); modal.classList.add("hearing");
  const opened=new Date(), clock=h("div",{class:"hclock",role:"timer","aria-live":"off"});
  const head=$("mbox").querySelector("div:first-child");
  const steps=h("button",{class:"btn sm hsteps-btn",type:"button","aria-expanded":"false"},I("list"),t("ތަރުތީބު","Order of proceedings"));
  steps.onclick=()=>{ const on=modal.classList.toggle("show-steps"); steps.setAttribute("aria-expanded",String(on)); };
  modal.addEventListener("click",e=>{ if(modal.classList.contains("show-steps")&&!e.target.closest(".col2")&&!e.target.closest(".hsteps-btn")){ modal.classList.remove("show-steps"); steps.setAttribute("aria-expanded","false"); } });
  if(head) head.append(steps,clock);
  const tick=()=>{ if(!modal.classList.contains("hearing")){ clearInterval(iv); return; }
    const now=new Date(), run=Math.floor((now-opened)/60000), late=Math.floor((now-D(x.at))/60000);
    R(clock,h("span",{class:"pill"},I("clock")," ",t("ފެށީ ","Open since ")+fT(opened)+" · "+t(run+" މިނެޓު",run+" min")),
      late>0&&late<240&&x.status!=="held"?h("span",{class:"pill "+(late>=15?"due":"ok"),title:t("15 މިނެޓު ވަންދެން ހާޒިރުނުވެއްޖެނަމަ: ކެންސަލްކުރުން ނުވަތަ ގައިރު ހާޒިރުގައި (ގަވާއިދު 47)","After 15 minutes of absence: cancel or proceed in absence (r.47)")},t("ތާވަލުކުރި ވަގުތުން "+late+" މިނެޓު",late+" min past the set time")+(late>=15?" · r.47":"")):null); };
  const iv=setInterval(tick,30000); tick();
  /* the notes are kept while they are typed, so nothing is lost if the window closes */
  let tm=null;
  const keep=()=>{ clearTimeout(tm); R(autoNote,t("ލިޔަމުން…","Typing…")); tm=setTimeout(async()=>{ x.minutes=notes.value; x.outcome=outcome.value; const i=c.hearings.findIndex(y=>y.id===x.id); if(i>=0){ c.hearings[i]=x; await saveCase(c); R(autoNote,t("ނޯޓު ރައްކާވެއްޖެ ","Notes kept ")+fT(new Date())); } },1500); };
  notes.addEventListener("input",keep); outcome.addEventListener("input",keep);
  /* Esc closes the window but keeps what was typed */
  const flush=()=>{ clearTimeout(tm); $("mbox").querySelector(".inkpad")?.flush?.(); x.minutes=notes.value; x.outcome=outcome.value; saveCase(c); };
  head?.querySelector("button.ghost")?.addEventListener("pointerdown",flush);
  const kd=modal.onkeydown; modal.onkeydown=e=>{ if(e.key==="Escape"&&modal.classList.contains("hearing")) flush(); kd&&kd(e); };
  if(notes.isConnected) notes.focus({preventScroll:true});
}
/* AI text offered in place: nothing changes until the magistrate takes it */
function aiPreview(box,text,use){
  R(box,h("div",{class:"card ai",style:"padding:10px 14px"},h("div",{class:"bar",style:"justify-content:space-between"},h("b",{style:"color:var(--aik)"},t("އޭއައި ހުށަހެޅުން","AI suggestion")),h("div",{class:"bar"},h("button",{class:"btn sm ai",type:"button",onclick:()=>{ use(text); R(box,); toast(t("ބޭނުންކުރެވިއްޖެ. ރައްކާކުރުމުން ރެކޯޑަށް ވަންނާނެއެވެ.","Taken. It is saved when you save.")); }},I("check"),t("ބޭނުންކުރުން","Use it")),h("button",{class:"btn sm",type:"button",onclick:()=>R(box,)},t("ދޫކޮށްލުން","Discard")))),h("div",{style:"white-space:pre-wrap;max-height:320px;overflow:auto;margin-top:6px"},text)));
}
/* documents */
function docChip(d){ return d.ai? h("span",{class:"chip ai"},d.aiApproved?t("އޭއައި · ކަށަވަރުކުރި","AI · approved"):t("އޭއައި ޑްރާފްޓު","AI draft")):d.status==="final"?h("span",{class:"pill done"},t("ނިހާއީ","Final")):null; }
function docRow(c,d){
  return h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("b",null,d.title)," ",docChip(d),d.status==="final"&&d.ai?h("span",{class:"pill done"},t("ނިހާއީ","Final")):null,h("div",{class:"sm mut"},DVU((DOCK[d.kind]||{dv:d.kind==="source"?"އަޕްލޯޑުކުރި ލިޔުން":"ލިޔުން"}).dv)+" · "+fDT(d.updated)+(d.ver>1?" · "+d.ver+" ވަނަ ވާޝަން":""))),h("button",{class:"btn sm",type:"button",onclick:()=>openDoc(c.id,d.id)},t("ހުޅުވުން","Open")));
}
function caseDocs(c,body){
  R(body,panel("doc",t("ލިޔެކިޔުން","Documents"),h("div",{class:"bar"},h("button",{class:"btn sm",type:"button",onclick:async()=>{ const d=await newDocFromText(c,"ލިޔުމެއް","note","",false); openDoc(c.id,d.id); }},I("plus"),t("ހުސް ލިޔުމެއް","Blank"))),
    (c.docs||[]).length? h("div",{class:"list"},c.docs.slice().reverse().map(d=>docRow(c,d))): h("div",{class:"empty"},t("ލިޔުމެއް ނެތެވެ.","No documents."))));
}
async function newDocFromText(c,title,kind,text,ai){
  const d={id:uid(),title,kind,ai:!!ai,status:"",ver:1,updated:isoDT(new Date())};
  await putDocText(d.id,c.id,text,[]);
  c.docs=c.docs||[]; c.docs.push(d); c.timeline.push({at:isoDT(new Date()),text:"ލިޔުން: "+title});
  await saveCase(c); return d;
}
async function openDoc(caseId,docId){
  const c=caseById(caseId); const d=(c.docs||[]).find(x=>x.id===docId); if(!d) return;
  const path=caseRoute();
  if(path?.[1]===caseId&&!path[3]) history.pushState({docOverlay:true},"","#c-"+caseId+"/"+UI.caseTab+"/doc/"+docId);
  openModal(h("div",{class:"empty"},h("span",{class:"spin"})));
  const loader=$("mbox").firstChild;
  const rec=await getDocText(d.id)||{text:"",versions:[]};
  if(!loader.isConnected) return;
  const ta=h("textarea",{class:"doctext"+(d.ai?" ai":""),"aria-label":d.title,rows:24}); ta.value=rec.text||"";
  const title=inp(d.title,null);
  const vers=(rec.versions||[]).slice().reverse();
  const aiOut=h("div");
  const save=async(final)=>{
    const changed=ta.value!==rec.text||title.value!==d.title;
    if(d.status==="final"){
      if(!changed) return;
      const draft=await newDocFromText(c,title.value,d.kind,ta.value,d.ai);
      draft.sec=d.sec; draft.src=d.src; await saveCase(c);
      if(caseRoute()?.[3]) history.replaceState(history.state,"",location.hash.split("/doc/")[0]+"/doc/"+draft.id);
      await openDoc(c.id,draft.id);
      return;
    }
    d.title=title.value; const prev=(rec.versions||[]).concat(rec.text?[{at:rec.updated||d.updated,text:rec.text}]:[]); const r2=await putDocText(d.id,c.id,ta.value,changed?prev:rec.versions); Object.assign(rec,r2); if(changed) d.ver=(d.ver||1)+1; d.updated=isoDT(new Date()); if(final){ d.status="final"; c.timeline.push({at:isoDT(new Date()),text:d.title+" ނިހާއީކުރީ"}); } await saveCase(c); toast(final?t("ނިހާއީ ކުރެވިއްޖެ.","Finalised."):t("ރައްކާކުރެވިއްޖެ.","Saved.")); };
  openModal(
    h("div",{class:"bar",style:"justify-content:space-between"},h("div",{style:"flex:1 1 300px"},h("div",{class:"mut sm"},N(c.no||"")," · ",DVU((DOCK[d.kind]||{dv:"ލިޔުން"}).dv)," ",docChip(d)),title),h("button",{class:"btn ghost",type:"button",onclick:()=>(typeof askClose==="function"?askClose:closeModal)(),"aria-label":t("ނިންމާލުން","Close")},"✕")),
    d.ai? h("div",{class:"note ai"},t("މި ލިޔުމުގެ އަސްލު ލިޔުނީ އޭއައި އިންނެވެ"+(d.aiApproved?" ("+fD(d.aiApproved)+" ގައި ކަށަވަރުކުރި)":"")+". [ ] ތެރޭގައިވާ ތަންތަނާއި ޔަގީންކުރަން ބުނާ ތަންތަން ބައްލަވާ.","The AI wrote the first version of this document"+(d.aiApproved?" (approved "+d.aiApproved.slice(0,10)+")":"")+". Check every [ ] and every point marked to verify.")):null,
    draftSourceDesk(c,ta), aiOut,
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:()=>save(false)},d.status==="final"?t("އާ ޑްރާފްޓެއް","Save as new draft"):t("ޑްރާފްޓު ރައްކާކުރުން","Save draft")),d.status!=="final"?h("button",{class:"btn",type:"button",onclick:async()=>{ if(typeof isJudgDoc==="function"&&isJudgDoc(d)&&!(await judgmentCheck(c,ta.value))) return; save(true); }},I("check"),t("ނިހާއީކުރުން","Finalise")):null,
      h("button",{class:"btn",type:"button",onclick:()=>exportDocx(d.title,ta.value,c)},I("down"),t("ވޯޑް (docx)","Word (.docx)")),
      h("button",{class:"btn",type:"button",onclick:async()=>{ try{ await navigator.clipboard.writeText(ta.value); toast(t("ކޮޕީކުރެވިއްޖެ.","Copied.")); }catch(e){ toast(t("ކޮޕީ ނުކުރެވުނު.","Could not copy.")); } }},t("ކޮޕީކުރުން","Copy")),
      aiBtn(t("ބަސް ރަނގަޅުކުރުން","Correct the Dhivehi"),async()=>{ const r=await ask("Correct the Dhivehi of this court document to formal court register and the Dhivehi Academy 2024 rules (court words undotted, ވަނަ with a space after numbers, joining suffixes attached). Change nothing of substance: no fact, number, name, finding or order. Return the whole corrected text only.\n\n"+ta.value,{modelTier:"complex"}); if(r.text&&r.text.trim()) aiPreview(aiOut,r.text.trim(),v=>{ ta.value=v; d.ai=true; }); },"sm"),
      h("button",{class:"btn ghost red",type:"button",onclick:async()=>{ c.docs=c.docs.filter(x=>x.id!==d.id); closeModal(); await saveCase(c); await dropDocText(d.id); }},t("ފުހެލުން","Delete"))),
    vers.length? h("details",{class:"art"},h("summary",null,t("ކުރީގެ ވާޝަންތައް ("+vers.length+")","Earlier versions ("+vers.length+")")),h("div",{class:"list"},vers.map(v=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",null,fDT(v.at)),h("button",{class:"btn sm",type:"button",onclick:()=>{ ta.value=v.text; toast(t("ކުރީގެ ވާޝަން ލެވިއްޖެ. ރައްކާކުރުމުން އެ ވާޝަން ދެމިހުންނާނެއެވެ.","Earlier version loaded; save to keep it.")); }},t("އަނބުރާ ގެނައުން","Restore")))))):null);
}
/* original files, kept with the case through the artifact's asset store */
const ASSET_OK=f=>/^(image\/|application\/pdf|text\/|application\/json)/.test(f.type||"")||/\.(pdf|png|jpe?g|webp|gif|txt|csv|md|json)$/i.test(f.name||"");
async function storeOriginal(c,file,onStep){
  const A=window.claude&&window.claude.use? await cdUse("assets"):null;
  if(!A){ toast(t("އަސްލު ފައިލު ރައްކާކުރެވޭނީ Claude ގެ ތެރެއިން.","Originals can be kept only inside Claude.")); return null; }
  if(file.size>14*1024*1024&&!ASSET_OK(file)||file.size>20*1024*1024){ toast(t("ފައިލު ބޮޑުވެއްޖެ (20 MB އަށްވުރެ).","The file is over 20 MB.")); return null; }
  onStep&&onStep(t("އަސްލު ފައިލު ރައްކާކުރަނީ…","Storing the original…"));
  let blob=file, wrapped=false;
  if(!ASSET_OK(file)){ /* Word and other files the store does not take are kept inside a small JSON package */
    const b=new Uint8Array(await file.arrayBuffer()); let s=""; for(let i=0;i<b.length;i+=32768) s+=String.fromCharCode.apply(null,b.subarray(i,i+32768));
    blob=new Blob([JSON.stringify({qaziyya:"original",name:file.name,type:file.type||"application/octet-stream",b64:btoa(s)})],{type:"application/json"}); wrapped=true; }
  const r=await A.upload(blob);
  c.files=c.files||[];
  let f=c.files.find(x=>x.name===file.name);
  if(!f){ f={id:uid(),name:file.name,type:file.type||"",versions:[]}; c.files.push(f); }
  f.versions.push({asset:r.id,at:isoDT(new Date()),size:file.size,wrapped});
  c.timeline.push({at:isoDT(new Date()),text:"އަސްލު ފައިލު: "+file.name+(f.versions.length>1?" ("+f.versions.length+" ވަނަ ވާޝަން)":"")});
  return f;
}
async function downloadOriginal(f,v){
  try{
    let blob=await fetch("/_blob/"+v.asset).then(r=>{ if(!r.ok) throw new Error(r.status); return r.blob(); });
    if(v.wrapped){ const j=JSON.parse(await blob.text()); const s=atob(j.b64); const b=new Uint8Array(s.length); for(let i=0;i<s.length;i++) b[i]=s.charCodeAt(i); blob=new Blob([b],{type:j.type}); }
    const dl=window.claude&&window.claude.use? await cdUse("downloads"):null;
    if(dl) await dl.save({filename:f.name,data:blob}); else { const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=f.name; a.click(); }
  }catch(e){ toast(e&&e.code==="declined"?t("ބާތިލުކުރެވިއްޖެ.","Cancelled."):t("ޑައުންލޯޑު ނުކުރެވުނު.","Download failed.")); }
}
function caseFiles(c,body){
  const fi=h("input",{type:"file",style:"display:none"});
  fi.onchange=async()=>{ const f=fi.files[0]; if(!f) return; try{ if(await storeOriginal(c,f)){ await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Stored.")); } }catch(e){ console.error(e); toast(t("ރައްކާ ނުކުރެވުނު.","Could not store it.")); } };
  R(body,panel("clip",t("އަސްލު ފައިލުތައް","Original files"),h("label",{class:"btn sm"},I("upload"),t("ފައިލެއް ރައްކާކުރުން","Store a file"),fi),
    h("p",{class:"sm mut",style:"margin:0 0 8px"},t("ހުށަހެޅި ލިޔުމުގެ އަސްލު، ބަދަލެއް ނުގެނެސް. އެއް ނަމެއްގައި އަނެއްކާވެސް ރައްކާކުރުމުން، އާ ވާޝަނެއްގެ ގޮތުގައި ރައްކާވާނެއެވެ.","The papers as filed, unchanged. Storing a file of the same name adds a version.")),
    (c.files||[]).length? h("div",{class:"list"},c.files.map(f=>h("div",null,h("div",{class:"bar",style:"justify-content:space-between"},h("b",null,f.name),h("span",{class:"sm mut"},f.versions.length+" "+t("ވާޝަން","version(s)"))),
      h("div",{class:"list"},f.versions.slice().reverse().map((v,i)=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",{class:"sm"},fDT(v.at)+" · "+Math.max(1,Math.round(v.size/1024))+" KB"+(i===0?" · "+t("އެންމެ ފަހު","latest"):"")),h("button",{class:"btn sm",type:"button",onclick:()=>downloadOriginal(f,v)},I("down"),t("ޑައުންލޯޑު","Download")))))))): h("div",{class:"empty"},t("ރައްކާކުރެވިފައިވާ ފައިލެއް ނެތެވެ.","No files stored."))));
}
/* drafting wizard: the draft goes to the inbox */
async function draftWizard(c,kindPre){
  if(!aiOn()){ toast(t("އޭއައި ބޭނުންކުރެވޭނީ Claude ގެ ތެރެއިން މި ސަފްހާ ހުޅުވީމައެވެ.","The AI works only inside Claude.")); return; }
  await loadRules(); await loadProc();
  const kinds=Object.entries(DOCK).filter(([k,v])=>v.for.includes(c.type));
  let kind=kindPre||kinds[0][0];
  c.findings=c.findings||{};
  const box=h("div",{style:"display:flex;flex-direction:column;gap:12px"});
  const draw=()=>{
    const dec=c.findings[kind]=c.findings[kind]||{};
    const out=h("div",{class:"doctext ai",style:"display:none"});
    const prog=h("div",{class:"sm mut"});
    const F=[["outcome","ނިންމުން (ފަނޑިޔާރުގެ ނިންމުން)",3],["reasons","ސަބަބުތައް",5],["sentence",kind==="judg"?"އަދަބު (ބަންދުގައި ހުރި މުއްދަތާއެކު)":"މުއްދަތު / ޝަރުތުތައް / އަދަދު",2],["orders","އިތުރު އަމުރުތައް",2]];
    if(/judg/.test(kind)) F.push(["questions","ނިންމި ސުވާލުތައް (ކޮންމެ ސުވާލެއް ވަކި ސަތަރެއްގައި)",3]);
    F.push(["notes","އިތުރު ނޯޓު",2]);
    const fields=h("div",{class:"fgrid"},F.map(([k,l,r])=>fld(l,area(dec[k],v=>dec[k]=v,r,/^\[އޭއައި/.test(dec[k]||"")?{style:"border-color:var(--aib);background:#fdfcff"}:null),true)));
    if(kind==="minutes") R(fields,fld("ނޯޓު (ކޮން އަޑުއެހުމެއް، ކާކު ހާޒިރުވި، ކީކޭ ބުނި)",area(dec.notes,v=>dec.notes=v,6),true));
    const gen=aiBtn(t("ޑްރާފްޓު ލިޔުން","Write the draft"),async()=>{
      if(kind!=="minutes"&&!(dec.outcome||"").trim()){ toast(t("ފުރަތަމަ ފަނޑިޔާރުގެ ނިންމުން ލިޔުން ލާޒިމުވެއެވެ.","Write your decision first.")); return; }
      await saveCase(c); UI.hold=true;
      out.style.display="block";
      try{
        const text=await aiDraft(c,kind,dec,p=>{ prog.textContent=(p.i+1)+" / "+p.n+": "+(p.head||""); out.textContent=p.text; });
        prog.textContent=t("ނިމިއްޖެ.","Done.");
        const it=await inboxDoc(c,DVU(DOCK[kind].dv)+"، "+fD(new Date()),kind,text);
        UI.hold=false; closeModal(); inboxOpen(it.id);
      } finally { UI.hold=false; }
    });
    const fmts=/judg/.test(kind)? (kind==="judg"?[["t12","12 ބައިގެ ފޯމެޓު (ފަނޑިޔާރުގެ)"],["crc","ކްރިމިނަލް ކޯޓުގެ ފޯމެޓު"]]:[["hs","ސުޕްރީމް ކޯޓުގެ ސުރުޚީތަކާއި ސިވިލް ކޯޓުގެ ހެޑަރު (ފަނޑިޔާރުގެ)"],["sc","ސުޕްރީމް ކޯޓުގެ ފޯމެޓު"],["cc","ސިވިލް ކޯޓުގެ ފޯމެޓު"]]):null;
    R(box,
      h("div",{class:"fgrid"},fld(t("ލިޔުމުގެ ބާވަތް","Document"),sel(kind,kinds.map(([k,v])=>[k,DVU(v.dv)]),v=>{ kind=v; draw(); })),
        fmts? fld(t("ފޯމެޓު (މި މައްސަލައަށް)","Format (this case)"),sel(fmtOf(c),fmts,async v=>{ c.format=v; await saveCase(c); })):null),
      kind!=="minutes"? h("div",{class:"card ai",style:"padding:12px 16px"},h("div",{class:"bar",style:"justify-content:space-between"},h("span",null,t("ނިންމާނީ ފަނޑިޔާރެވެ. އެދިވަޑައިގަންނަވާނަމަ، އޭއައި އިން ހުށަހެޅުމެއް ލިޔެ، ކަށަވަރުކުރުމަށް ހުށަހަޅާނެއެވެ.","You decide. If you ask, the AI writes a proposal and puts it in the inbox.")),aiBtn(t("ނިންމުމުގެ ހުށަހެޅުމެއް ލިޔުން","Propose a decision"),async()=>{ const s=await aiSuggestDecision(c,kind); await inboxPut({caseId:c.id,kind:"decision",title:t("ނިންމުމުގެ ހުށަހެޅުން: ","Proposed decision: ")+DVU(DOCK[kind].dv),payload:{kind,s}}); toast(t("ހުށަހެޅުން ކަށަވަރުކުރުމަށް ހުށަހަޅައިފި.","The proposal is in the inbox.")); },"sm"))):null,
      fields, h("div",{class:"bar"},gen,h("button",{class:"btn",type:"button",onclick:async()=>{ await saveCase(c); closeModal(); }},t("ރައްކާކޮށް ނިންމާލުން","Save and close"))), prog, out);
  };
  openModal(mhead(t("ޑްރާފްޓެއް","Draft"),c.no),
    h("p",{class:"sm mut",style:"margin:0"},t("އޭއައި ލިޔާނީ މައްސަލައިގެ ރެކޯޑާއި، މަހުޒަރުތަކާއި، ފަނޑިޔާރުގެ ނިންމުމާއި، ގާނޫނުގެ ލަފުޒުގެ މައްޗަށެވެ. ޑްރާފްޓު ކަށަވަރުކުރުމަށް ހުށަހަޅާނެއެވެ. ކަށަވަރުކުރުމުން މައްސަލައިގެ ލިޔެކިޔުމަށް ވަންނާނެއެވެ.","The AI writes from the record, the minutes, your decision and the text of the law. The draft goes to the inbox; approving it adds it to the case.")),box);
  draw();
}
/* dates and deadlines */
function caseDates(c,body){
  const dd=datesFor(c); c.dates=c.dates||{};
  const grid=h("div",{class:"fgrid"},dd.map(([k,l,ty])=>dateField(c.dates,k,l,ty,async v=>{ c.dates[k]=v; await saveCase(c); })));
  if(c.type==="trial") grid.appendChild(fld("އިބްތިދާއީ އަޑުއެހުމުގައި އިއުތިރާފުވި",sel(c.dates.prelimConfessed?"1":"",[["","ނޫން / ނޭނގޭ"],["1","އާނ"]],async v=>{ c.dates.prelimConfessed=!!v; await saveCase(c); })));
  const dls=deadlines(c);
  const mt=h("input",{class:"inp",placeholder:t("މުއްދަތު","Deadline")}), md=h("input",{class:"inp",type:"datetime-local"}), mc=h("input",{class:"inp",placeholder:t("މާއްދާ","Article")});
  R(body,h("div",{class:"row"},
    h("div",{class:"col3"},panel("clock",t("މުއްދަތުތައް","Deadlines"),null,h("p",{class:"sm mut",style:"margin:0 0 8px"},t("ގާނޫނާއި ގަވާއިދުގައިވާ މުއްދަތުތައް ހިސާބުކުރެވެނީ މައްސަލައިގެ ތާރީހުތަކުންނެވެ. މަސައްކަތު ދުވަސް ގުނާއިރު ހުކުރު، ހޮނިހިރު، ސަރުކާރު ބަންދު ދުވަސްތަކާއި ކޯޓު ބަންދު ދުވަސްތައް ނުގުނޭނެއެވެ.","Deadlines are worked out from the dates. Working days skip Friday, Saturday, public holidays and your closure days.")),
      dls.length? h("div",{class:"list"},dls.map(d=>{ const cb=h("input",{type:"checkbox",checked:d.done,"aria-label":t("ފުރިހަމަވި","Done")}); cb.onchange=async()=>{ if(d.manual){ const m=c.manualDl.find(x=>"m_"+x.id===d.key); m.done=cb.checked; } else { c.doneDl=c.doneDl||{}; c.doneDl[d.key]=cb.checked; } await saveCase(c); };
        return h("div",{class:"bar",style:"justify-content:space-between;opacity:"+(d.done?.55:1)},h("label",{class:"bar",style:"gap:10px"},cb,h("span",null,h("b",null,d.title),h("div",{class:"cite"},fDT(d.due)+(d.cite?" · "+d.cite:"")))),h("span",{class:"pill "+(d.done?"done":urg(d.due))},d.done?t("ފުރިހަމަވި","Done"):whenTxt(d.due))); })): h("div",{class:"empty"},t("ތާރީހުތައް ލިޔުމުން މުއްދަތުތައް ފެންނާނެއެވެ.","Enter dates to see deadlines.")),
      h("h3",{style:"margin:14px 0 6px"},t("މުއްދަތެއް އިތުރުކުރުން","Add a deadline")),h("div",{class:"fgrid"},mt,md,mc),h("button",{class:"btn sm",style:"margin-top:8px",type:"button",onclick:async()=>{ if(!mt.value||!md.value){ toast(t("މުއްދަތާއި ތާރީހު ލިޔުން ލާޒިމުވެއެވެ.","Enter both.")); return; } c.manualDl=c.manualDl||[]; c.manualDl.push({id:uid(),title:mt.value,due:md.value,cite:mc.value,done:false}); await saveCase(c); }},I("plus"),t("އިތުރުކުރުން","Add")))),
    h("div",{class:"col2"},panel("cal",t("ތާރީހުތައް","Dates"),null,grid))));
}
/* precedents: the AI's picks wait in the inbox */
async function findPrec(c,onStep){
  const picked=await aiPrecedents(c,onStep);
  if(!picked.length){ toast(t("މި ސުވާލުތަކާ ގުޅޭ ސާބިގާއެއް ނުފެނެއެވެ.","No precedent on point found.")); return; }
  await inboxPut({caseId:c.id,kind:"prec",title:picked.length+" "+t("ސާބިގާ","precedents"),payload:{picked}});
  toast(t(picked.length+" ސާބިގާ ކަށަވަރުކުރުމަށް ހުށަހަޅައިފި.",picked.length+" precedents are in the inbox."));
}
function relatedJudgments(c){
  const box=h("div");
  const words=terms([c.offence,c.laws,...(c.charges||[]).map(q=>[q.law,q.text].join(" "))].filter(Boolean).join(" ")).filter(w=>w.length>2);
  if(!words.length) return box;
  loadLibIndex().then(ix=>{
    const matches=libSearch(words,5,ix.cases.map(r=>({_hay:r._h,court:r[3],row:r})));
    if(matches.length) R(box,h("details",{class:"art"},h("summary",null,t("މައުޟޫޢާ ގުޅޭ ހުކުމްތައް","Judgments matching case terms")+" · "+matches.length),matches.map(x=>judgRow(x.row))));
  }).catch(()=>R(box,t("ހުކުމްތައް ލޯޑެއް ނުވި","Could not load related judgments.")));
  return box;
}
function casePrec(c,body){
  const st=h("div",{class:"sm mut"});
  R(body,panel("book",t("ސާބިގާތައް","Precedents"),aiBtn((c.prec||[]).length?t("އަލުން ހޯދުން","Search again"):t("ސާބިގާ ހޯދުން","Find precedents"),async()=>{ await findPrec(c,m=>st.textContent=m); },"sm"),st,h("button",{class:"btn",type:"button",onclick:async()=>{
      let doc=(c.docs||[]).find(d=>d.kind==="researchNote");
      if(!doc) doc=await newDocFromText(c,t("ދިރާސާ ނޯޓު","Research note"),"researchNote","",false);
      openDoc(c.id,doc.id);
    }},I("pen"),t("ދިރާސާ ނޯޓު","Research note")),relatedJudgments(c),
    h("p",{class:"sm mut",style:"margin:0 0 8px"},t("ސުޕްރީމް ކޯޓާއި ހައިކޯޓުގެ ހުކުމްތަކުން (saeedlex.com). ބަރޯސާވުމުގެ ކުރިން ހުކުމުގެ ލަފުޒު ބައްލަވާ: «ގާނޫނާއި ހުކުމްތައް» ގައި ހުރިހާ ހުކުމެއްގެ ލަފުޒު ހުރި.","From Supreme Court and High Court judgments (saeedlex.com). Read the judgment before relying on it: full texts are under Laws and judgments.")),
    (c.prec||[]).length? h("div",{class:"list"},c.prec.map(p=>h("div",null,h("div",{class:"bar",style:"gap:8px"},h("b",{class:"n"},p.label),h("span",{class:"sm mut"},(p.court==="SC"?"ސުޕްރީމް ކޯޓު":"ހައިކޯޓު")+" · "+p.date+(p.para?" · ޕެރ. "+p.para:"")),p.ai?h("span",{class:"chip ai"},t("އޭއައި · ކަށަވަރުކުރި","AI · approved")):null,p.later?h("span",{class:"pill due"},p.later):null,typeof precPill==="function"&&p.id?precPill({id:p.id,status:((LIBS[libFor(c)]||[]).find(x=>x.id===p.id)||{}).status}):null),h("div",null,p.prop),h("div",{class:"sm mut"},p.fit),h("div",{class:"bar sm"},p.url&&/^https:\/\//.test(p.url)?h("a",{href:p.url,target:"_blank",rel:"noopener"},"Saeed Lex"):null,h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ c.prec=c.prec.filter(q=>q!==p); await saveCase(c); }},t("ނަގާލުން","Remove")),typeof precCheckBtn==="function"&&p.id?precCheckBtn({id:p.id},()=>viewCase(c.id)):null))))
      : h("div",{class:"empty"},t("އަދި ސާބިގާއެއް ހޮވާފައެއް ނުވެއެވެ.","None chosen yet."))));
}
/* ask */
function caseAsk(c,body){
  c.chat=c.chat||[];
  const bub=(m)=>h("div",{style:"padding:10px 14px;border-radius:12px;white-space:pre-wrap;"+(m.r==="u"?"background:#fff;border:1px solid var(--line)":"background:var(--ais);border:1px solid var(--aib)")},m.t);
  const log=h("div",{style:"display:flex;flex-direction:column;gap:10px"},c.chat.map(bub));
  const q=h("input",{class:"inp",placeholder:t("މިސާލު: ލެބް ރިޕޯޓާ ހިލާފަށް ހެކިބަސް ދިން ހެކިވެރިއެއް އުޅޭތަ؟","e.g. Did any witness contradict the lab report?"),"aria-label":t("ސުވާލު","Question"),style:"flex:1"});
  const go=aiBtn(t("ސުވާލުކުރުން","Ask"),async()=>{ const tx=q.value.trim(); if(!tx) return; const live=bub({r:"a",t:"…"}); log.append(bub({r:"u",t:tx}),live); q.value="";
    const a=await aiAsk(c,tx,({text})=>live.textContent=text); live.textContent=a; c.chat.push({r:"u",t:tx},{r:"a",t:a}); c.chat=c.chat.slice(-20); await saveCase(c); });
  q.onkeydown=e=>{ if(e.key==="Enter") go.click(); };
  R(body,panel("chat",t("މި މައްސަލައާ ބެހޭ ސުވާލު","Questions about this case"),null,h("p",{class:"sm mut",style:"margin:0 0 10px"},t("ޖަވާބު ދެނީ މި މައްސަލައިގެ ރެކޯޑާއި މަހުޒަރުތަކުން އެކަންޏެވެ. ޖަވާބުތައް ރެކޯޑަށް ނުވަދެއެވެ.","Answers come from this case's record only, and are not added to the record.")),log,h("div",{class:"bar",style:"margin-top:10px"},q,go)));
}
/* edit record */
function caseEdit(c,body){
  const S=(k)=>async v=>{ c[k]=v; if(k==="no") delete c.noTemp; await saveCase(c); if(k==="no") await claimNo(c); };
  const fields=h("div",{class:"fgrid"},Object.keys(c.fields||{}).map(k=>fld(k,inp(c.fields[k],async v=>{ c.fields[k]=v; await saveCase(c); }))));
  const nk=h("input",{class:"inp",placeholder:t("ނަން","Label")}), nv=h("input",{class:"inp",placeholder:t("އަގު","Value")});
  const fam=c.group==="fam";
  R(body,h("div",{class:"row"},
    h("div",{class:"col3"},panel("users",t("މައްސަލައިގެ މައުލޫމާތު","Case details"),null,
      h("div",{class:"fgrid"},fld(t("ގަޒިއްޔާ ނަންބަރު","Case no."),inp(c.no,S("no"))),fld(t("ރަޖިސްޓަރީ ނަންބަރު","Register no."),inp(c.regNo,S("regNo"))),fld(t("ބާވަތް","Kind"),sel(c.type,Object.keys(TYPES).map(k=>[k,t(DVU(TYPES[k].dv),TYPES_EN[k])]),async v=>{ c.type=v; c.group=TYPES[v].g; c.stage=STAGES[c.group][0][0]; c.proc={track:null,from:c.stage,recs:c.proc&&c.proc.recs||{}}; await saveCase(c); })),
        fld(t("މައްސަލަ (A ވ. B)","Title (A v. B)"),inp(c.title,S("title")),true),fld(fam?t("މައްސަލަ ހުށަހެޅި ފަރާތް","Applicant"):t("ދައުވާކުރާ / އެދޭ ފަރާތް","Claimant / applicant"),area(c.partyA,S("partyA"),2),true),fld(fam?t("އަނެއް ފަރާތް","Other party"):t("ދައުވާ ލިބޭ / ތުހުމަތުކުރެވޭ ފަރާތް","Defendant / accused"),area(c.partyB,S("partyB"),2),true),
        fam? fld(t("ކުދިން (ނަމާއި އުފަން ތާރީހު)","Children (names, dates of birth)"),area(c.fields["ކުދިން"],async v=>{ c.fields["ކުދިން"]=v; await saveCase(c); },2),true):null,
        fld(fam?t("އެދޭ ގޮތް","What is asked"):t("ކުށް / ދައުވާ","Offence / claim"),inp(c.offence,S("offence"))),fld(t("ގާނޫނާއި މާއްދާ","Law and articles"),inp(c.laws,S("laws"))),
        c.type==="trial"? fld(t("ބަންދުގައި","In custody"),sel(c.inCustody?"1":"",[["",t("ނޫން","No")],["1",t("އާނ","Yes")]],async v=>{ c.inCustody=!!v; await saveCase(c); })):null,
        fld(t("ހުލާސާ","Summary"),area(c.summary,S("summary"),5),true)))),
    h("div",{class:"col2"},panel("list",t("އިތުރު މައުލޫމާތު","More details"),null,fields,h("div",{class:"fgrid",style:"margin-top:8px"},nk,nv),h("button",{class:"btn sm",style:"margin-top:8px",type:"button",onclick:async()=>{ if(!nk.value) return; c.fields=c.fields||{}; c.fields[nk.value]=nv.value; await saveCase(c); }},I("plus"),t("އިތުރުކުރުން","Add")),
      h("hr",{style:"border:0;border-top:1px solid var(--line2);margin:16px 0"}),
      h("button",{class:"btn ghost red",type:"button",onclick:async()=>{ if(c._confirmDel){ await deleteCase(c.id); location.hash="#cases"; } else { c._confirmDel=true; toast(t("ފުހެލަން އަނެއްކާވެސް ފިއްތަވާ.","Press again to delete.")); setTimeout(()=>c._confirmDel=false,5000); } }},t("މި މައްސަލަ ފުހެލުން","Delete this case"))))));
}

/* ---------- the AI inbox ---------- */
const INK={doc:["doc","ޑްރާފްޓު","Draft"],decision:["scale","ނިންމުމުގެ ހުށަހެޅުން","Proposed decision"],prec:["book","ސާބިގާ","Precedents"]};
function inboxRow(it){ const c=caseById(it.caseId); const k=INK[it.kind]||INK.doc;
  return h("div",{class:"bar",style:"justify-content:space-between"},h("div",{class:"bar",style:"gap:10px"},h("div",{class:"si purple",style:"width:34px;height:34px"},I(k[0])),h("div",null,h("b",null,it.title),h("div",{class:"sm mut"},t(k[1],k[2])+" · ",c?h("a",{href:"#c-"+c.id},N(c.no||"")):"—"," · "+fDT(it.created)))),h("button",{class:"btn sm ai",type:"button",onclick:()=>inboxOpen(it.id)},t("ބެލުން","Review"))); }
function viewInbox(){
  const L=Store.inbox.slice().sort((a,b)=>D(b.created)-D(a.created));
  R(V,page(t("ކަށަވަރުކުރަން ހުށަހެޅުނު ލިޔުން","AI inbox"),t("އޭއައި ލިޔާ ކޮންމެ ލިޔުމަކާއި ހުށަހެޅުމެއް މައްސަލައަކަށް ވަންނަނީ ފަނޑިޔާރު ކަށަވަރުކުރުމުންނެވެ. ކަށަވަރުކުރި ލިޔުން ވެސް «އޭއައި» ކަމަށް ފާހަގަކުރެވިފައި ހުންނާނެ.","Nothing the AI writes enters a case until you approve it. Approved text stays marked as AI.")),noteBar(),
    h("section",{class:"panel"},h("div",{class:"pb"},L.length? h("div",{class:"list"},L.map(inboxRow)): h("div",{class:"empty"},I("check")," ",t("ކަށަވަރުކުރަން ބާކީ ލިޔުމެއް ނެތެވެ.","Nothing waiting.")))));
}
async function inboxOpen(id){
  const it=Store.inbox.find(x=>x.id===id); if(!it) return; const c=caseById(it.caseId);
  if(!c){ await inboxDrop(id); return; }
  const k=INK[it.kind]||INK.doc;
  const reject=h("button",{class:"btn red",type:"button",onclick:async()=>{ if(it.docId) await dropDocText(it.docId); await inboxDrop(it.id); closeModal(); toast(t("ބާތިލުކުރެވިއްޖެ.","Rejected.")); }},t("ދޫކޮށްލުން","Reject"));
  if(it.kind==="doc"){
    openModal(h("div",{class:"empty"},h("span",{class:"spin"})));
    const rec=await getDocText(it.docId)||{text:""};
    const ta=h("textarea",{class:"doctext ai",rows:22}); ta.value=rec.text||"";
    openModal(mhead(it.title,c.no+" · "+t(k[1],k[2])),h("div",{class:"note ai"},t("ބައްލަވައި، ބޭނުންނަމަ ބަދަލުކުރެއްވުން. ކަށަވަރުކުރުމުން، «އޭއައި» ކަމަށް ފާހަގަކުރެވިގެން މައްސަލައިގެ ލިޔެކިޔުމަށް ވަންނާނެއެވެ.","Read and edit as needed. Approving adds it to the case's documents, marked as AI.")),
      (it.review||[]).length? h("details",{class:"art",open:""},h("summary",null,I("check")," ",t("މުރާޖައާގެ ނަތީޖާ ("+it.review.length+")","Review results ("+it.review.length+")")),h("ul",{style:"padding-inline-start:20px;margin:6px 0"},it.review.map(x=>h("li",null,x)))): (it.docKind&&/judg|order|remand|bail|review|habeas|property|nocase|ptm|contempt/.test(it.docKind)? h("div",{class:"note"},t("މި ޑްރާފްޓު މުރާޖައާކޮށްފައެއް ނުވެއެވެ. މައްސަލައިގެ «މުރާޖައާ» އިން މުރާޖައާކުރެވޭނެއެވެ.","No review was run on this draft. Run it from the case's Review step.")):null),ta,
      h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ await putDocText(it.docId,c.id,ta.value,[]); c.docs.push({id:it.docId,title:it.title,kind:it.docKind||"note",ai:true,aiApproved:isoDT(new Date()),status:"",ver:1,updated:isoDT(new Date())}); c.timeline.push({at:isoDT(new Date()),text:"އޭއައި ޑްރާފްޓު ކަށަވަރުކުރީ: "+it.title}); await saveCase(c); await inboxDrop(it.id); closeModal(); toast(t("މައްސަލައަށް ލެވިއްޖެ.","Added to the case.")); }},I("check"),t("ކަށަވަރުކޮށް މައްސަލައަށް އިތުރުކުރުން","Approve")),reject,h("a",{class:"btn",href:"#c-"+c.id,onclick:closeModal},t("މައްސަލަ","Case"))));
  } else if(it.kind==="decision"){
    const s=(it.payload||{}).s||{}, kind=(it.payload||{}).kind;
    const lab={outcome:"ނިންމުން",reasons:"ސަބަބުތައް",sentence:"އަދަބު / މުއްދަތު / ޝަރުތު",orders:"އިތުރު އަމުރު",questions:"ސުވާލުތައް",gaps:"ރެކޯޑުގައި ނެތް"};
    openModal(mhead(it.title,c.no),h("div",{class:"card ai list"},Object.keys(lab).filter(x=>s[x]).map(x=>h("div",null,h("b",null,lab[x]),h("div",{style:"white-space:pre-wrap"},s[x])))),
      h("p",{class:"sm mut",style:"margin:0"},t("ކަށަވަރުކުރުމުން މި ހުށަހެޅުން ޑްރާފްޓުގެ ނިންމުމުގެ ބައިތަކަށް ލެވޭނީ «[އޭއައި ހުށަހެޅުން]» ކަމަށް ފާހަގަކުރެވިގެން. ނިންމާނީ ފަނޑިޔާރުއެވެ.","Approving puts it into the decision fields marked «[AI proposal]». The decision stays yours.")),
      h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ c.findings=c.findings||{}; const dec=c.findings[kind]=c.findings[kind]||{}; ["outcome","reasons","sentence","orders","questions"].forEach(x=>{ if(s[x]) dec[x]="[އޭއައި ހުށަހެޅުން] "+s[x]; }); if(s.gaps) dec.notes=(dec.notes?dec.notes+"\n":"")+"ރެކޯޑުގައި ނެތް: "+s.gaps; c.timeline.push({at:isoDT(new Date()),text:"އޭއައި ނިންމުމުގެ ހުށަހެޅުން ބަލައިގަތީ"}); await saveCase(c); await inboxDrop(it.id); closeModal(); UI.caseTab=c.group==="ord"?"dv":"ol"; location.hash="#c-"+c.id; viewCase(c.id); }},I("check"),t("ކަށަވަރުކޮށް ޑްރާފްޓަށް ލުން","Approve into the draft")),reject));
  } else if(it.kind==="prec"){
    const P=((it.payload||{}).picked||[]).map(p=>Object.assign({},p,{on:true}));
    openModal(mhead(it.title,c.no),h("div",{class:"card list"},P.map(p=>{ const cb=h("input",{type:"checkbox",checked:true}); cb.onchange=()=>p.on=cb.checked; return h("label",{class:"bar",style:"align-items:flex-start;gap:10px"},cb,h("div",null,h("b",{class:"n"},p.label)," · "+(p.court==="SC"?"ސުޕްރީމް ކޯޓު":"ހައިކޯޓު")+" · "+p.date,h("div",null,p.prop),h("div",{class:"sm mut"},p.fit))); })),
      h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ const keep=P.filter(p=>p.on).map(p=>{ delete p.on; p.ai=true; return p; }); c.prec=(c.prec||[]).filter(q=>!keep.some(k2=>k2.id===q.id)).concat(keep); c.timeline.push({at:isoDT(new Date()),text:keep.length+" ސާބިގާ ބަލައިގަތީ"}); await saveCase(c); await inboxDrop(it.id); closeModal(); toast(t("ލެވިއްޖެ.","Added.")); }},I("check"),t("ހޮވި ސާބިގާ ކަށަވަރުކުރުން","Approve the ticked ones")),reject));
  }
}

/* ---------- calendar: month, week (Sunday to Thursday), day ---------- */
function calItems(day){
  const k=isoD(day), out=[];
  allHearings().forEach(a=>{ if(isoD(D(a.x.at))===k) out.push(h("button",{class:"ci "+a.c.group,type:"button",title:(a.c.title||"")+" · "+DVU((HK[a.x.kind]||[a.x.kind])[0]),onclick:()=>runHearing(a.c.id,a.x.id)},fT(a.x.at)+" "+(a.c.no||"")+" · "+DVU((HK[a.x.kind]||[a.x.kind])[0]))); });
  allDeadlines().forEach(a=>{ if(isoD(D(a.d.due))===k) out.push(h("button",{class:"ci dl "+urg(a.d.due),type:"button",title:a.d.title+(a.d.cite?" · "+a.d.cite:""),onclick:()=>{ UI.caseTab="dates"; location.hash="#c-"+a.c.id; }},"⏱ "+(a.c.no||"")+" · "+a.d.title)); });
  return out;
}
function viewCal(){
  const at=UI.calAt||today0(); const v=UI.calView;
  const dayCell=(d,cls)=>{ const off=isOff(d)&&d.getDay()<5? offName(d):""; return h("div",{class:"mday "+(cls||"")+(dayDiff(d,new Date())===0?" today":"")+(d.getDay()>=5?" wk":"")+(off?" off":"")},
    h("div",{class:"bar",style:"justify-content:space-between;gap:4px"},h("button",{class:"btn ghost sm dn",style:"padding:0 6px;min-height:24px",type:"button",onclick:()=>{ UI.calView="day"; UI.calAt=d; viewCal(); }},d.getDate()),off?h("span",{class:"hol"},off):null),calItems(d)); };
  let grid, title;
  if(v==="list"){
    /* the next four weeks as one list, a heading per sitting day */
    const s0=new Date(at.getFullYear(),at.getMonth(),at.getDate()), e0=addD(s0,28);
    title=t(fD(s0)+" – "+fD(addD(e0,-1)),s0.toLocaleDateString("en-GB",{day:"numeric",month:"short"})+" – "+addD(e0,-1).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}));
    const H=allHearings().filter(a=>D(a.x.at)>=s0&&D(a.x.at)<e0).sort((a,b)=>D(a.x.at)-D(b.x.at)), byDay=new Map();
    H.forEach(a=>{ const k=isoD(D(a.x.at)); if(!byDay.has(k)) byDay.set(k,[]); byDay.get(k).push(a); });
    const HST={sched:"",held:t("ބޭއްވި","Held"),adj:t("ފަސްކުރި","Adjourned")};
    grid=h("div",{class:"qsec qagenda"},byDay.size?[...byDay].map(([k,L])=>{ const d=D(k), n=dayDiff(d,today0());
      return [h("h2",{class:n===0?"today":""},Store.settings.lang==="en"?d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"}):DV_D[d.getDay()]+"، "+fD(d),
          n===0?h("span",{class:"pill over"},t("މިއަދު","Today")):n===1?h("span",{class:"pill ok"},t("މާދަމާ","Tomorrow")):null,offName(d)?h("span",{class:"pill due"},offName(d)):null),
        h("div",{class:"qlist"},L.map(({c,x})=>h("div",{class:"qrow"},h("div",{class:"tm"},fT(x.at),x.room?h("small",null,x.room):null),
          h("div",{class:"bd"},h("b",null,c.title||c.partyB||c.no),h("span",{class:"mut"},DVU((HK[x.kind]||[x.kind])[0])," · ",h("a",{href:"#c-"+c.id,class:"n"},c.no),HST[x.status]?" · "+HST[x.status]:"")),
          h("div",{class:"ac"},h("button",{class:"btn sm"+(x.status==="sched"&&n===0?" dk":""),type:"button",onclick:()=>runHearing(c.id,x.id)},x.status==="sched"?(n===0?[I("play"),t("ފެށުން","Start")]:t("ހުޅުވުން","Open")):t("ބެލުން","View"))))))]; })
      : h("div",{class:"qlist"},h("div",{class:"qempty"},t("މި 4 ހަފްތާގައި ތާވަލުކުރެވިފައިވާ އަޑުއެހުމެއް ނެތް.","No hearings in these four weeks."))));
  } else if(v==="month"){
    const first=new Date(at.getFullYear(),at.getMonth(),1), start=addD(first,-first.getDay());
    const days=[...Array(42)].map((_,i)=>addD(start,i)); title=t(DV_M[at.getMonth()]+" "+at.getFullYear(),at.toLocaleDateString("en-GB",{month:"long",year:"numeric"}));
    grid=h("div",{class:"cal7"},DV_D.map((n,i)=>h("div",{class:"cwd"},t(n,["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][i]))),days.map(d=>dayCell(d,d.getMonth()!==at.getMonth()?"out":"")));
  } else if(v==="week"){
    const s=addD(at,-at.getDay()); const days=[0,1,2,3,4].map(i=>addD(s,i)); title=t(fD(days[0])+" – "+fD(days[4]),days[0].toLocaleDateString("en-GB")+" – "+days[4].toLocaleDateString("en-GB"));
    grid=h("div",{class:"scroll"},h("div",{class:"cal5 week"},days.map(d=>h("div",{class:"cwd"},t(DV_D[d.getDay()],d.toLocaleDateString("en-GB",{weekday:"short"})))),days.map(d=>dayCell(d))));
  } else { title=t(DV_D[at.getDay()]+"، "+fD(at),at.toLocaleDateString("en-GB",{dateStyle:"full"})); const it=calItems(at); grid=h("div",{class:"pb"},offName(at)?h("div",{class:"note"},offName(at)):null,it.length?it.map(x=>{ x.style.whiteSpace="normal"; x.style.padding="8px 10px"; return x; }):h("div",{class:"empty"},t("މި ދުވަހު އެއްވެސް ކަމެއް ނެތެވެ.","Nothing on this day."))); }
  const step=n=>{ const d=new Date(at); if(v==="month"){ d.setDate(1); d.setMonth(d.getMonth()+n); } else d.setDate(d.getDate()+(v==="list"?28:v==="week"?7:1)*n); UI.calAt=d; viewCal(); };
  const seg=h("div",{class:"tabs"},[["list",t("ލިސްޓު","List")],["month",t("މަސް","Month")],["week",t("ހަފްތާ","Week")],["day",t("ދުވަސް","Day")]].map(([k,tx])=>{ const b=h("button",{type:"button",class:v===k?"on":""},tx); b.onclick=()=>{ UI.calView=k; viewCal(); }; return b; }));
  const upcoming=allHearings().filter(a=>D(a.x.at)>=today0()&&a.x.status==="sched").slice(0,8);
  R(V,page(t("ކެލެންޑަރު","Calendar"),title,seg,h("button",{class:"btn",type:"button","aria-label":t("ކުރީގެ","Previous"),onclick:()=>step(-1)},t("›","‹")),h("button",{class:"btn",type:"button",onclick:()=>{ UI.calAt=today0(); viewCal(); }},t("މިއަދު","Today")),h("button",{class:"btn",type:"button","aria-label":t("ދެން","Next"),onclick:()=>step(1)},t("‹","›"))),
    v==="list"? grid : h("div",{class:"row"},h("section",{class:"panel col3"},grid),
      h("div",{class:"col1"},panel("cal",t("ކުރިއަށް ބާއްވާ","Coming up"),null,upcoming.length? h("div",{class:"list"},upcoming.map(a=>h("div",null,h("div",{class:"sm mut"},fDT(a.x.at)),h("button",{class:"btn ghost sm",style:"padding:0",type:"button",onclick:()=>runHearing(a.c.id,a.x.id)},DVU((HK[a.x.kind]||[a.x.kind])[0])+" · "),N(a.c.no||""),h("div",{class:"sm"},a.c.title||"")))):h("div",{class:"mut"},t("ތާވަލުކުރެވިފައިވާ އަޑުއެހުމެއް ނެތް.","Nothing scheduled.")),
        h("p",{class:"sm mut"},t("އަޑުއެހުމެއް ތާވަލުކުރެވޭނީ މައްސަލައިގެ ސަފުހާއިންނެވެ. ބަންދު ދުވަސްތައް ކަނޑައަޅަނީ ސެޓިންގްސްއިންނެވެ.","Hearings are scheduled from a case. Days off are in Settings."))))));
}
/* ---------- deadlines across cases ---------- */
function viewDeadlines(){
  const L=allDeadlines();
  const grp=[["over",t("މުއްދަތު ފަހަނައަޅާފައި","Overdue")],["due",t("2 ދުވަހުގެ ތެރޭގައި މުއްދަތު ހަމަވާ","Due within 2 days")],["ok",t("ކުރިއަށް ބާއްވާ","Later")]];
  R(V,page(t("މުއްދަތުތައް","Deadlines"),L.length+" "+t("ހަމަނުވާ މުއްދަތު","open")),noteBar(),
    ...grp.map(([k,tx])=>{ const g=L.filter(a=>urg(a.d.due)===k); return g.length? panel(k==="over"?"alert":"clock",tx+" · "+g.length,null,h("div",{style:"display:flex;flex-direction:column;gap:8px"},g.map(a=>dlRow(a.c,a.d)))):null; }),
    !L.length? h("div",{class:"card empty"},t("ހަމަނުވާ މުއްދަތެއް ނެތެވެ.","No open deadlines.")):null);
}
/* ---------- all documents ---------- */
function viewDocs(){
  const L=[]; Store.cases.forEach(c=>(c.docs||[]).forEach(d=>L.push({c,d}))); L.sort((a,b)=>D(b.d.updated)-D(a.d.updated));
  R(V,page(t("ލިޔެކިޔުން","Documents"),L.length+" "+t("ލިޔުން","documents")),h("section",{class:"panel"},h("div",{class:"pb"},L.length? h("div",{class:"list"},L.map(a=>h("div",{class:"bar",style:"justify-content:space-between"},h("div",null,h("b",null,a.d.title)," ",docChip(a.d),h("div",{class:"sm mut"},h("a",{href:"#c-"+a.c.id},N(a.c.no||""))," · "+(a.c.title||"")+" · "+fDT(a.d.updated))),h("button",{class:"btn sm",type:"button",onclick:()=>openDoc(a.c.id,a.d.id)},t("ހުޅުވުން","Open"))))): h("div",{class:"empty"},t("ލިޔުމެއް ނެތެވެ.","No documents.")))));
}

/* ---------- intake: read a paper, the magistrate approves what was read ---------- */
function viewIntake(){
  const target=UI.intakeCase? caseById(UI.intakeCase):null;
  const drop=h("label",{class:"drop",for:"fileIn"},I("upload"),h("div",{style:"font-size:19px;font-weight:700"},t("ފައިލު މިތަނަށް ދަމައިގެން ގެންނަވާ، ނުވަތަ މިތަނަށް ފިއްތަވާ","Drop a file here, or click")),h("div",{class:"mut"},t("ޕީޑީއެފް، ވޯޑް (docx)، ފޮޓޯ ނުވަތަ ޓެކްސްޓް · ސްކޭންކުރި ލިޔުން ވެސް · އަސްލު ފައިލު މައްސަލާއެކު ރައްކާވާނެ","PDF, Word, image or text · scans too · the original is kept with the case")),h("input",{id:"fileIn",type:"file",accept:".pdf,.docx,.txt,image/*",style:"display:none"}));
  const status=h("div");
  const res=h("div",{style:"display:flex;flex-direction:column;gap:16px"});
  const tsel=sel(target?target.id:"",[["",t("މައްސަލަ ރަޖިސްޓަރީކުރުން","A new case")]].concat(Store.cases.filter(c=>c.status!=="closed").map(c=>[c.id,(c.no||"")+" · "+(c.title||c.partyB||"")])),v=>{ UI.intakeCase=v||null; });
  tsel.style.maxWidth="460px";
  const go=async(file)=>{
    if(!aiOn()){ toast(t("އޭއައި ބޭނުންކުރެވޭނީ Claude ގެ ތެރެއިން މި ސަފްހާ ހުޅުވީމައެވެ.","The AI works only inside Claude.")); return; }
    R(res,); R(status,h("div",{class:"card"},h("span",{class:"spin"})," ",h("span",{id:"stp"},t("ފައިލު ކިޔަނީ…","Reading the file…"))));
    const stp=m=>{ const e=$("stp"); if(e) e.textContent=m; };
    UI.hold=true;
    try{
      const fd=await readFile(file,stp);
      if(!fd.text.trim()&&!fd.images.length){ R(status,h("div",{class:"note"},t("މި ފައިލުން އެއްވެސް ލަފުޒެއް ނުކިޔެވުނެވެ.","Nothing could be read from this file."))); return; }
      stp(t("އޭއައި އިން ލިޔުން ކިޔަނީ…","The AI is reading it…"));
      const ex=UI.intakeCase? caseById(UI.intakeCase):null;
      const r=await aiIntake(fd,ex,()=>stp(t("އޭއައި އިން ބައިތައް ފުރަނީ…","Filling in…")));
      R(status,); showIntake(r,fd,ex,res,file);
    }catch(e){ console.error(e); R(status,h("div",{class:"note"},e&&e.message==="img"?"ފޮޓޯ ކިޔެވޭނީ އޭއައި އަށް ފޮޓޯ ފޮނުވޭ ހާލަތުގައެވެ.":e&&e.message==="pdf"?"ޕީޑީއެފް ކިޔާ ލައިބްރަރީ ލޯޑެއް ނުވި.":aiErr(e))); }
    finally{ UI.hold=false; }
  };
  drop.querySelector("input").onchange=e=>{ const f=e.target.files[0]; if(f) go(f); };
  drop.ondragover=e=>{ e.preventDefault(); drop.classList.add("on"); }; drop.ondragleave=()=>drop.classList.remove("on");
  drop.ondrop=e=>{ e.preventDefault(); drop.classList.remove("on"); const f=e.dataTransfer.files[0]; if(f) go(f); };
  R(V,page(target?t("މައްސަލައަކަށް ލިޔުމެއް އިތުރުކުރުން","Add a paper to a case"):t("ލިޔުމަކުން މައްސަލަ ރަޖިސްޓަރީކުރުން","A case from a file"),t("އޭއައި އިން ލިޔުމުގެ ބާވަތް ދެނެގަނެ ބައިތައް ފުރާނެއެވެ. ފަނޑިޔާރު ބައްލަވައި ކަށަވަރުކުރުމުން މައްސަލައަށް ވަންނާނެއެވެ.","The AI recognises the paper and fills in the fields; nothing is saved until you approve.")),
    noteBar(), h("div",{class:"card bar"},h("span",null,t("މި ލިޔުން އިތުރުކުރާނީ:","Add it to:")),tsel), drop, status, res);
}
function showIntake(r,fd,ex,res,file){
  r=r||{}; const type=ex?ex.type:(TYPES[r.type]?r.type:"trial");
  const st={type,title:r.title||"",partyA:r.partyA||"",partyB:r.partyB||"",offence:r.offence||"",laws:r.laws||"",no:"",regNo:r.no||r.regNo||"",summary:r.summary||"",inCustody:!!r.inCustody,dates:Object.assign({},r.dates||{}),fields:(r.fields||[]).map(f=>Object.assign({},f)),hearing:r.hearing||{},minutes:r.minutes||""};
  const tsel=ex?h("b",null,typeName(ex)):sel(st.type,Object.keys(TYPES).map(k=>[k,t(DVU(TYPES[k].dv),TYPES_EN[k])]),v=>{ st.type=v; });
  const keep=h("input",{type:"checkbox",checked:true});
  st.charges=(r.charges||[]).filter(x=>x&&x.text); const splitBox=h("input",{type:"checkbox",checked:true});
  const tbl=h("div",{class:"list"},st.fields.map(f=>{ const i=h("input",{class:"inp",value:f.value||""}); i.onchange=()=>f.value=i.value; return h("div",{style:"display:grid;grid-template-columns:minmax(0,170px) minmax(0,1fr) 60px;gap:12px;align-items:center"},h("div",{class:"mut"},f.label),h("div",null,i,f.source?h("div",{class:"src"},f.source):null),h("span",{class:"conf "+(f.conf==="lo"?"lo":f.conf==="none"?"no":"hi")},f.conf==="lo"?"ބަލަންޖެހޭ":f.conf==="none"?"ލިޔަންޖެހޭ":"✓")); }));
  const dd=DATES[st.type]||[];
  const dates=h("div",{class:"fgrid"},dd.map(([k,l,ty])=>dateField(st.dates,k,l,ty,v=>st.dates[k]=v)));
  const doH=h("input",{type:"checkbox",checked:!!(st.hearing&&st.hearing.kind)}); const hAt=h("input",{class:"inp",type:"datetime-local",value:(st.hearing&&st.hearing.at)||isoD(new Date())+"T13:30"}); const hK=sel((st.hearing&&st.hearing.kind)||"",Object.entries(HK).map(([k,v])=>[k,DVU(v[0])]),v=>st.hearing.kind=v);
  const approve=h("button",{class:"btn dk",type:"button"},I("check"),ex?t("ކަށަވަރުކޮށް މައްސަލައަށް އިތުރުކުރުން","Approve and add to the case"):t("ކަށަވަރުކޮށް މައްސަލަ ރަޖިސްޓަރީކުރުން","Approve and open the case"));
  approve.onclick=async()=>{
    approve.disabled=true;
    const c=ex||newCase(st.type);
    if(!ex){ Object.assign(c,{title:st.title,partyA:st.partyA,partyB:st.partyB,offence:st.offence,laws:st.laws,summary:st.summary,inCustody:st.inCustody}); c.regNo=st.regNo; }
    else { ["title","partyA","partyB","offence","laws"].forEach(k=>{ if(!c[k]&&st[k]) c[k]=st[k]; }); if(st.summary) c.summary=(c.summary?c.summary+"\n\n":"")+st.summary; }
    c.dates=Object.assign(c.dates||{},Object.fromEntries(Object.entries(st.dates).filter(([k,v])=>v!==""&&v!=null)));
    c.fields=c.fields||{}; st.fields.forEach(f=>{ if(f.label&&f.value) c.fields[f.label]=f.value; });
    c.timeline.push({at:isoDT(new Date()),text:"ލިޔުން ލެވުނީ: "+(r.paper||fd.name)+" (އޭއައި ކިޔައި، ފަނޑިޔާރު ކަށަވަރުކުރި)"});
    if(doH.checked&&hAt.value){ c.hearings.push({id:uid(),at:hAt.value,kind:st.hearing.kind||defaultHK(c),status:"sched",minutes:st.minutes||"",outcome:"",checks:{}}); }
    else if(st.minutes){ c.hearings.push({id:uid(),at:isoDT(new Date()),kind:defaultHK(c),status:"held",minutes:st.minutes,outcome:"",checks:{}}); }
    const d={id:uid(),title:(r.paper||fd.name),kind:"source",ai:false,status:"",ver:1,updated:isoDT(new Date())};
    await putDocText(d.id,c.id,(r.summary?"[އޭއައި ހުލާސާ]\n"+r.summary+"\n\n":"")+"[ފައިލު: "+fd.name+"]\n\n"+(fd.text||"(ސްކޭން ކުރި ލިޔުމެއް: ޓެކްސްޓް ނުނެގުނު)").slice(0,200000),[]);
    c.docs.push(d);
    if(keep.checked&&file){ try{ await storeOriginal(c,file); }catch(e){ console.error(e); toast(t("އަސްލު ފައިލު ރައްކާ ނުކުރެވުނު.","The original could not be stored.")); } }
    if(st.charges.length&&!(c.charges||[]).length) c.charges=st.charges.map(x=>Object.assign({id:uid()},x));
    if(file&&/\.pdf$/i.test(file.name)&&splitBox.checked&&(r.sections||[]).length>1){ try{ await splitPdf(c,file,r.sections); }catch(e){ console.error(e); toast(t("ޕީޑީއެފް ބައިބަޔަށް ނުބެހުނު.","The PDF could not be split.")); } }
    await saveCase(c); if(!ex) await claimNo(c); UI.intakeCase=null; UI.caseTab="over"; toast(ex?t("މައްސަލައަށް ލެވިއްޖެ.","Added."):t("މައްސަލަ ރަޖިސްޓަރީކުރެވިއްޖެ: ","Case opened: ")+c.no); location.hash="#c-"+c.id;
  };
  R(res,
    h("div",{class:"bar",style:"gap:8px"},h("span",{class:"chip ai"},"✓ "+t("އޭއައި ކިޔައިފި","Read by the AI")),h("span",{class:"pill done"},"✓ "+(r.paper||"ލިޔުން")),h("span",{class:"pill done"},"✓ "+st.fields.length+" ބައި"),st.fields.filter(f=>f.conf&&f.conf!=="hi").length?h("span",{class:"pill due"},st.fields.filter(f=>f.conf&&f.conf!=="hi").length+" ބަލަން ޖެހޭ"):null),
    (r.conflicts||[]).length? h("div",{class:"note"},h("b",null,"ތަފާތުތައް: "),r.conflicts.join(" · ")):null,
    h("div",{class:"row"},
      h("section",{class:"card ai col3"},h("div",{class:"bar",style:"justify-content:space-between;margin-bottom:8px"},h("h2",null,t("އޭއައި އިން ފުރި ބައިތައް","Filled in by the AI")),tsel),
        h("div",{class:"fgrid",style:"margin-bottom:10px"},fld(t("ގަޒިއްޔާ ނަންބަރު","Case no."),h("div",{class:"n",style:"padding:8px 0"},ex?ex.no:nextNo(TYPES[st.type]&&TYPES[st.type].g))),fld(t("ފޯމު / ރަޖިސްޓަރީ ނަންބަރު","Form / register no."),inp(st.regNo,v=>st.regNo=v)),fld(t("މައްސަލަ","Title"),inp(st.title,v=>st.title=v),true),fld(t("ދައުވާކުރާ / އެދޭ ފަރާތް","Claimant / applicant"),area(st.partyA,v=>st.partyA=v,2),true),fld(t("ދައުވާ ލިބޭ / ތުހުމަތުކުރެވޭ ފަރާތް","Defendant / accused"),area(st.partyB,v=>st.partyB=v,2),true),fld(t("ކުށް / ދައުވާ","Offence / claim"),inp(st.offence,v=>st.offence=v)),fld(t("ގާނޫނާއި މާއްދާ","Law and articles"),inp(st.laws,v=>st.laws=v)),fld(t("ހުލާސާ","Summary"),area(st.summary,v=>st.summary=v,4),true)),
        tbl),
      h("div",{class:"col2",style:"display:flex;flex-direction:column;gap:16px"},
        h("section",{class:"card"},h("h3",{style:"margin-bottom:6px"},t("ތާރީހުތައް (މުއްދަތުތައް ހިސާބުކުރަނީ މީގެ ބޭނުމުން)","Dates (deadlines are worked out from these)")),dates),
        (r.checklist||[]).length? h("section",{class:"card"},h("h3",{style:"margin-bottom:6px"},t("އިޖުރާއަތުގެ ލިސްޓު","Checklist")),h("div",{class:"list"},r.checklist.map(x=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",null,x.item,x.cite?h("span",{class:"cite"}," ("+x.cite+")"):null),h("span",{class:"conf "+(x.ok===true?"hi":x.ok===false?"no":"lo")},x.ok===true?"✓":x.ok===false?"ނެތް":"?"))))):null,
        (r.sections||[]).length>1? h("section",{class:"card"},h("h3",{style:"margin-bottom:6px"},t("ޕީޑީއެފްގައިވާ ލިޔުންތައް","Papers in this PDF")),h("div",{class:"list"},r.sections.map(x=>h("div",{class:"bar",style:"justify-content:space-between"},h("span",null,x.title||""),h("span",{class:"sm mut"},secName(x.sec)+" · "+t("ސަފްހާ ","pp. ")+x.from+(x.to&&x.to!==x.from?"–"+x.to:""))))),h("label",{class:"bar",style:"gap:8px;margin-top:6px"},splitBox,t("ކޮންމެ ލިޔުމެއް ވަކިން އޭގެ ބަޔަށް ފައިލުކުރުން","File each paper in its own section"))):null,
        (r.elements||[]).length? h("section",{class:"card"},h("h3",{style:"margin-bottom:6px"},t("ކުށުގެ ރުކުންތަކާއި ހުށަހަޅާފައިވާ ހެކި","Elements of the offence and the evidence named")),h("div",{class:"list"},r.elements.map(x=>h("div",{class:"trow"},h("div",null,h("div",null,x.element||""),h("div",{class:"sm mut"},(x.charge?x.charge+" · ":"")+(x.evidence||t("ހެއްކެއް ބަޔާންކޮށްފައެއް ނެތް","No evidence named")))),h("span",{class:"conf "+(x.ok===true?"hi":x.ok===false?"no":"lo")},x.ok===true?"✓":x.ok===false?t("ނެތް","None"):"?"))))):null,
        (r.missing||[]).length? h("section",{class:"card"},h("h3",{style:"margin-bottom:6px"},t("ލިޔުމުގައި ނެތް","Missing from the paper")),h("ul",{style:"margin:0;padding-inline-start:20px"},r.missing.map(m=>h("li",null,m)))):null,
        h("section",{class:"card"},h("h3",{style:"margin-bottom:6px"},t("ކަށަވަރުކުރެއްވުމުން","On approval")),h("label",{class:"bar",style:"gap:8px"},keep,t("އަސްލު ފައިލު މައްސަލާއެކު ރައްކާކުރުން","Keep the original file with the case")),h("label",{class:"bar",style:"gap:8px"},doH,t("އަޑުއެހުމެއް ތާވަލުކުރުން","Schedule a hearing")),h("div",{class:"fgrid",style:"margin-top:6px"},hAt,hK),st.hearing&&st.hearing.why?h("div",{class:"sm",style:"margin-top:6px"},st.hearing.why):null,
          (r.nextSteps||[]).length? h("ul",{style:"margin:8px 0 0;padding-inline-start:20px"},r.nextSteps.map(s=>h("li",null,s))):null))),
    h("div",{class:"bar",style:"justify-content:flex-end"},approve));
}

/* one PDF from the PG holding several papers: each paper filed in its own section */
async function splitPdf(c,file,sections){
  if(!window.PDFLib) await loadScript("lib/pdf-lib.min.js");
  const src=await PDFLib.PDFDocument.load(await file.arrayBuffer(),{ignoreEncryption:true}); const n=src.getPageCount();
  for(const [i,x] of sections.entries()){ const a=Math.max(1,+x.from||1), b=Math.min(n,+x.to||a); if(a>b) continue;
    const out=await PDFLib.PDFDocument.create(); const pg=await out.copyPages(src,Array.from({length:b-a+1},(_,k)=>a-1+k)); pg.forEach(p=>out.addPage(p));
    const name=String(i+1).padStart(2,"0")+" "+(x.title||"ލިޔުން").replace(/[\\/:*?"<>|]/g," ").slice(0,60)+".pdf";
    const f=new File([await out.save()],name,{type:"application/pdf"});
    const r=await storeOriginal(c,f); if(r){ r.sec=DSEC.some(s=>s[0]===x.sec)?x.sec:"case"; r.src="init"; r.ref=t("ސަފްހާ ","pp. ")+a+(b>a?"–"+b:""); } }
  logEv(c,"ޕީޖީގެ ޕީޑީއެފް "+sections.length+" ލިޔުމަކަށް ބަހައި ފައިލުކުރީ");
}

/* ---------- export to Word, in Faruma ---------- */
async function exportDocx(title,text,c){
  try{
    if(!window.JSZip) await loadScript("lib/jszip.min.js");
    const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
    const heads=new Set(["ދައުވާގެ ހުލާސާ","ދައުވާއަށް ޖަވާބުދީފައިވާ ގޮތް","ހެކިބަހުން ފާހަގަކުރެވޭ ކަންކަން","ދިފާއުގެ ކަންކަމަށް ޝަރީއަތުން ޖަވާބުދީފައިވުން","ހެކި އަދި ގަރީނާ ވަޒަންކުރި ގޮތް","ނިންމުމަށް ވާސިލްވި ސަބަބު","ހުކުމް","ކަނޑައެޅި އަދަބު","ފިޔަވަޅު އެޅުން","ހިންގާ ފިޔަވަޅުތަކާއި ޕްރޮގްރާމްތައް","ފިޔަވަޅުތަކުގެ މުރާޖައާ","ފަހު ނިންމުން","ތައާރަފު","ތަޢާރުފު","ނިންމުން","ޙުކުމް","މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް","ދެފަރާތުން ހުށަހެޅި ހެކި","ޚަރަދު","މައްސަލަ ނިންމަން ފެންނަ ގޮތް","ދައުވާގެ ގާނޫނީ އަސާސް","ޝަރީއަތް ހިނގައިދިޔަ ގޮތް","ދައުވާއާމެދު ނިންމާ ގޮތް","އަދަބު ކަނޑައެޅުން"]);
    /* every document carries this court's header: other courts' names in the heading lines become this court's, and a missing header is added */
    const court=Store.settings.court||"", isl=(typeof COURT_ISLAND==="function"?COURT_ISLAND():"");
    let L0=text.split(/\n/);
    if(court){ L0=L0.map((ln,i)=>i<10? ln.replace(/^(\s*)(ކްރިމިނަލް ކޯޓު|ސިވިލް ކޯޓު|ފެމިލީ ކޯޓު|ޖުވެނައިލް ކޯޓު|\(ކޯޓުގެ ނަން\))(\s*)$/,"$1"+court+"$3").replace(/^(\s*)(މާލެ|\(ރަށް\))([،.]?\s*)$/,"$1"+(isl||"$2")+"$3"): ln);
      if(!L0.slice(0,10).some(ln=>DVU(ln).includes(DVU(court)))){ const bi=L0.findIndex((ln,i)=>i<4&&/^\s*(بسم الله|بِسْمِ)/.test(ln)); L0.splice(bi>=0?bi+1:0,0,court,...(isl?[isl]:[]),"ދިވެހިރާއްޖެ",""); } }
    const lines=L0; let top=0;
    const paras=lines.map((line,i)=>{ const tx=line.trim(); if(tx==="=====") return '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
      const bold=heads.has(tx)||heads.has(tx.replace(/[:：]$/,""));
      const center=/^بسم الله|^بِسْمِ/.test(tx)||(i<8&&tx&&tx.length<70&&top++<6&&!/[.،؛]$/.test(tx));
      return '<w:p><w:pPr><w:bidi/><w:jc w:val="'+(center?"center":"both")+'"/><w:spacing w:after="120" w:line="360" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Faruma" w:hAnsi="Faruma" w:cs="Faruma"/>'+(bold||center?"<w:b/><w:bCs/>":"")+'<w:rtl/><w:sz w:val="'+(bold?28:26)+'"/><w:szCs w:val="'+(bold?28:26)+'"/></w:rPr><w:t xml:space="preserve">'+esc(line)+'</w:t></w:r></w:p>'; }).join("");
    const foot='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:p><w:pPr><w:bidi/><w:jc w:val="center"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Faruma" w:hAnsi="Faruma" w:cs="Faruma"/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">'+esc((c&&c.no?c.no+" · ":"")+(Store.settings.court||""))+' · </w:t></w:r><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText>PAGE</w:instrText></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>';
    const z=new JSZip();
    z.file("[Content_Types].xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>');
    z.file("_rels/.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>');
    z.file("word/_rels/document.xml.rels",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdF" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/><Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
    z.file("word/styles.xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Faruma" w:hAnsi="Faruma" w:cs="Faruma"/><w:rtl/><w:lang w:bidi="dv-MV"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:bidi/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>');
    z.file("word/footer1.xml",foot);
    z.file("word/document.xml",'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>'+paras+'<w:sectPr><w:footerReference w:type="default" r:id="rIdF"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/><w:bidi/></w:sectPr></w:body></w:document>');
    const blob=await z.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
    const dl=window.claude&&window.claude.use? await cdUse("downloads"):null;
    const name=(title||"document").replace(/[\\/:*?"<>|]/g," ").slice(0,80)+".docx";
    if(dl){ await dl.save({filename:name,data:blob}); toast(t("ޑައުންލޯޑުކުރެވިއްޖެ.","Downloaded.")); }
    else { const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; a.click(); }
  }catch(e){ console.error(e); toast(e&&e.code==="declined"?t("ޑައުންލޯޑު ބާތިލުކުރެވިއްޖެ.","Cancelled."):t("ޑައުންލޯޑު ނުކުރެވުނު.","Download failed.")); }
}

/* ---------- the judgment work and the inheritance calculator, drawn inside the case (embed.js) ---------- */
const benchKindOf=c=>(c.group==="civ"||c.group==="fam")?"civ":"crim";
function benchPayload(c){
  const T=TYPES[c.type]||{};
  return {id:c.id,no:c.no||"",regNo:c.regNo||"",type:c.type,group:c.group==="fam"?"civ":c.group,proc:T.proc||(c.type==="trial"?"trial":null),title:c.title||"",partyA:c.partyA||"",partyB:c.partyB||"",offence:c.offence||"",laws:c.laws||"",summary:c.summary||"",inCustody:!!c.inCustody,filedOn:(c.dates&&(c.dates.filedOn||c.dates.appliedAt))||"",tharikaState:c.tharikaState||""};
}
/* the case file: one record, the judgment page's numbered boxes plus what only Qaziyya keeps */
function caseFile(c,body){
  const box=h("div");
  const S=(k)=>async v=>{ c[k]=v; await saveCase(c); };
  const fam=c.group==="fam";
  const more=h("div",{class:"fgrid"},Object.keys(c.fields||{}).filter(k=>k!=="ތަރިކަ ބެހުމުގެ ހިސާބު").map(k=>fld(k,inp(c.fields[k],async v=>{ c.fields[k]=v; await saveCase(c); }))));
  const nk=h("input",{class:"inp",placeholder:t("ނަން","Label")}), nv=h("input",{class:"inp",placeholder:t("އަގު","Value")});
  R(body,box,
    panel("users",t("އިތުރު މައުލޫމާތު","Also kept by Qaziyya"),null,
      h("div",{class:"fgrid"},
        fld(t("ބާވަތް","Kind"),sel(c.type,Object.keys(TYPES).map(k=>[k,t(DVU(TYPES[k].dv),TYPES_EN[k])]),async v=>{ c.type=v; c.group=TYPES[v].g; c.stage=STAGES[c.group][0][0]; c.proc={track:null,from:c.stage,recs:c.proc&&c.proc.recs||{}}; await saveCase(c); viewCase(c.id); })),
        fld(t("މައްސަލަ (ސުރުހީ)","Title"),inp(c.title,S("title"))),
        c.type==="trial"? fld(t("ބަންދުގައި","In custody"),sel(c.inCustody?"1":"",[["",t("ނޫން","No")],["1",t("އާނ","Yes")]],async v=>{ c.inCustody=!!v; await saveCase(c); })):null,
        fld(t("ގާނޫނާއި މާއްދާ","Law and articles"),inp(c.laws,S("laws"))),
        fam? fld(t("ކުދިން (ނަމާއި އުފަން ތާރީހު)","Children (names, dates of birth)"),area(c.fields["ކުދިން"],async v=>{ c.fields["ކުދިން"]=v; await saveCase(c); },2),true):null,
        fld(t("ހުލާސާ","Summary"),area(c.summary,S("summary"),4),true)),
      more,h("div",{class:"fgrid",style:"margin-top:8px"},nk,nv),
      h("div",{class:"bar",style:"margin-top:8px;justify-content:space-between"},h("button",{class:"btn sm",type:"button",onclick:async()=>{ if(!nk.value) return; c.fields=c.fields||{}; c.fields[nk.value]=nv.value; await saveCase(c); caseFile(c,body); }},I("plus"),t("އިތުރުކުރުން","Add")),
        h("button",{class:"btn ghost red sm",type:"button",onclick:async()=>{ if(c._confirmDel){ await deleteCase(c.id); location.hash="#cases"; } else { c._confirmDel=true; toast(t("ފުހެލަން އަނެއްކާވެސް ފިއްތަވާ.","Press again to delete.")); setTimeout(()=>c._confirmDel=false,5000); } }},t("މި މައްސަލަ ފުހެލުން","Delete this case")))));
  embedShow(benchKindOf(c),box,c,"in");
}
/* precedents, reasoning, the judgment or order, and the review */
function caseDecision(c,body){
  const box=h("div");
  const top=h("div");
  R(body,top,box);
  if(UI.caseTab==="cl"){ casePrec(c,top); if(c.group==="ord") return; }
  embedShow(benchKindOf(c),box,c,UI.caseTab).then(E=>{
    if(!E||!E.api||UI.caseTab!=="dv") return;
    const send=h("button",{class:"btn ai",type:"button"},I("inbox"),t("ކަށަވަރުކުރުމަށް ހުށަހެޅުން","Send for review"));
    send.onclick=async()=>{
      if(!E.api.hasDraft()){ toast(c.group==="ord"?t("ފުރަތަމަ އަމުރު ލިޔުން ލާޒިމުވެއެވެ.","Write the order first."):t("ފުރަތަމަ ހުކުމް ލިޔުން ލާޒިމުވެއެވެ.","Write the judgment first.")); return; }
      await E.api.flush();
      const review=E.api.review();
      const kind=c.group==="civ"?"civjudg":c.group==="fam"?"famjudg":c.group==="ord"?((TYPES[c.type]||{}).proc||"order"):"judg";
      const it=await inboxDoc(c,E.api.title(),kind,E.api.text());
      it.review=review; it.reviewed=review.length>0; await inboxPut(it);
      c.bench={kind:benchKindOf(c),stage:E.api.stage()}; await saveCase(c);
      toast(t("ކަށަވަރުކުރުމަށް ހުށަހަޅައިފި. ކަށަވަރުކުރުމުން މައްސަލައިގެ ލިޔެކިޔުމަށް ވަންނާނެއެވެ.","Sent to the inbox. It joins the case's documents when you approve it."));
    };
    R(top,h("div",{class:"card bar",style:"justify-content:space-between"},h("span",{class:"sm mut"},t("ލިޔެވުނު ޑްރާފްޓު މައްސަލައަށް ވަންނަނީ ފަނޑިޔާރު ކަށަވަރުކުރުމުންނެވެ. ހުށަހެޅުމުގެ ކުރިން «މުރާޖައާ» ހިންގުން ރަނގަޅެވެ.","The draft joins the case when you approve it in the inbox. Run the Review first.")),
      h("div",{class:"bar"},h("button",{class:"btn sm",type:"button",onclick:()=>{ UI.caseTab="pt"; viewCase(c.id); }},I("check"),t("މުރާޖައާ","Review")),send)));
  });
}
function caseHeirs(c,body){
  const box=h("div");
  R(body,h("div",{class:"note blue"},t("ވާރިސުންނާއި ތަރިކަ މި މައްސަލައާއެކު ރައްކާވާނެ. «މައްސަލައަށް ރައްކާކުރޭ» އިން ހިސާބު ލިޔުމެއްގެ ގޮތުގައި ރައްކާވެ، ހުކުމް ލިޔުމުގައި ބޭނުންކުރެވޭނެ.","The heirs and estate stay with this case. «Save to the case» keeps the working as a document for the judgment.")),box);
  embedShow("tharika",box,c);
}
function viewTharika(){
  const box=h("div");
  R(V,page(t("ތަރިކަ ބަހާ ހިސާބު","Inheritance calculator"),t("އެއްވެސް މައްސަލައަކާ ނުގުޅޭ ހިސާބެއް. މައްސަލައެއްގެ ހިސާބު ރައްކާވަނީ އެ މައްސަލައިގެ «ވާރިސުންނާއި ތަރިކަ» ގައި.","A quick working, not linked to a case. A case's working is kept under its «Heirs and estate».")),box);
  embedShow("tharika",box,null);
}
function benchCard(c){
  const st=(c.bench&&c.bench.stage)||t("އަދި ފަށާފައެއް ނުވޭ","Not started");
  return panel("scale",c.group==="ord"?t("އަމުރު","The order"):t("ހުކުމް","The judgment"),h("button",{class:"btn sm dk",type:"button",onclick:()=>{ UI.caseTab="dv"; viewCase(c.id); }},t("ހުޅުވުން","Open")),
    h("div",{class:"sm mut"},st),c.tharikaAt?h("div",{class:"sm mut"},t("ތަރިކަ ހިސާބު ރައްކާކުރެވިފައި · ","Inheritance working saved · ")+fD(c.tharikaAt)):null);
}
