/* Qaziyya core: helpers, dates, holidays, kinds of case and their rules. Saving and loading are in store.js */
"use strict";
const $=id=>document.getElementById(id);
function h(tag,attrs,...kids){
  const e=document.createElement(tag);
  if(attrs) for(const k in attrs){ const v=attrs[k]; if(v==null||v===false) continue;
    if(k==="class") e.className=v; else if(k==="style") e.style.cssText=v;
    else if(k.startsWith("on")&&typeof v==="function") e.addEventListener(k.slice(2),v);
    else if(k==="value") e.value=v; else if(k==="checked") e.checked=!!v; else if(k==="html") {} else e.setAttribute(k,v===true?"":v); }
  const iso=tag!=="textarea"&&tag!=="option";
  for(const c of kids.flat(9)){ if(c==null||c===false) continue; e.appendChild(c instanceof Node?c:document.createTextNode(iso?bidiFix(String(c)):String(c))); }
  return e;
}
/* law numbers, case numbers and times inside Dhivehi text (2026/R-60, 32/2021, 2026-F10C-CIV-1, 10:00) are set apart
   so the line reads in the right order; text with no Thaana is left as it is */
const BIDI_TOK=/[0-9A-Za-z]+(?:[\/\-.:][0-9A-Za-z]+)+/g;
function bidiFix(s){ return /[\u0780-\u07BF]/.test(s)&&/[0-9A-Za-z][\/\-.:][0-9A-Za-z]/.test(s)? s.replace(BIDI_TOK,m=>"\u2068"+m+"\u2069"): s; }
const N=(t)=>h("span",{class:"n"},t);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const SAID_SAVED=/ރައްކާކުރެވިއްޖެ|\bsaved\b/i;
function toast(m,ms){ if(UNSAVED.size&&SAID_SAVED.test(m)) return;   /* the bar at the foot says what is not saved; nothing may say the opposite */
  const t=$("toast"); t.textContent=m; t.style.display="block"; clearTimeout(toast._t); toast._t=setTimeout(()=>t.style.display="none",ms||3200); }
const clone=o=>JSON.parse(JSON.stringify(o));
/* libraries are fetched when first needed */
function loadScript(src){ return new Promise((ok,no)=>{ const s=document.createElement("script"); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); }); }
/* hand a file to the magistrate: through Claude where there is one, else an ordinary download */
async function saveBlobAs(name,blob){
  const dl=window.claude&&window.claude.use? await cdUse("downloads").catch(()=>null):null;
  if(dl){ await dl.save({filename:name,data:blob}); toast(t("ޑައުންލޯޑުކުރެވިއްޖެ.","Downloaded.")); return; }
  const a=document.createElement("a"), url=URL.createObjectURL(blob); a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),60000);
}
/* true when it was copied; says so when it was not */
async function copyText(tx){ try{ await navigator.clipboard.writeText(tx); return true; }catch(e){ toast(t("ކޮޕީ ނުކުރެވުނު.","Could not copy.")); return false; } }
/* a Word file shown on the page before it is downloaded */
async function docPreview(place,make){
  try{ if(!window.mammoth) await loadScript("lib/mammoth.browser.min.js");
    const b=await make(), r=await mammoth.convertToHtml({arrayBuffer:await b.arrayBuffer()}), box=h("div",{class:"fprev",dir:"rtl"});
    box.innerHTML=r.value; place.replaceChildren(box); box.scrollIntoView({behavior:"smooth"}); }
  catch(e){ console.error(e); toast(t("ބެލުމަށް ނުދައްކާލެވުނު.","No preview.")); }
}
/* Dhivehi normalisation for search: dotted to undotted, and ޚ ޣ read as ހ ގ, so either spelling finds the other */
const DVN=s=>String(s||"").replace(/ޢ/g,"އ").replace(/[ޙޚ]/g,"ހ").replace(/[ޤޣ]/g,"ގ").replace(/ޠ/g,"ތ").replace(/[ޞޘ]/g,"ސ").replace(/[ޟޛޡޜ]/g,"ޒ").replace(/ޥ/g,"ވ").replace(/ށަރީއަތ|ށާރީއަތ/g,"ޝަރީއަތ").toLowerCase();
/* the Dhivehi Academy's undotted spelling, for law texts and labels shown on screen (ޚ ޣ ޝ stay) */
const DVU=s=>String(s==null?"":s).replace(/ޢ/g,"އ").replace(/ޙ/g,"ހ").replace(/ޤ/g,"ގ").replace(/ޠ/g,"ތ").replace(/[ޞޘ]/g,"ސ").replace(/[ޟޛޡޜ]/g,"ޒ").replace(/ޥ/g,"ވ");
/* screen language: Dhivehi, with English where the magistrate turns it on */
const t=(dv,en)=>(typeof Store!=="undefined"&&Store.settings&&Store.settings.lang==="en"&&en)?en:dv;
const fixLaw=s=>String(s||"").replace(/ށަރީއަތ/g,"ޝަރީއަތ").replace(/ށާރީއަތ/g,"ޝަރީއަތ").replace(/ކޮރަޕްށަން/g,"ކޮރަޕްޝަން");

/* ---------- dates ---------- */
const DV_M=["ޖަނަވަރީ","ފެބުރުއަރީ","މާރިޗު","އޭޕްރިލް","މެއި","ޖޫން","ޖުލައި","އޮގަސްޓު","ސެޕްޓެމްބަރު","އޮކްޓޫބަރު","ނޮވެމްބަރު","ޑިސެމްބަރު"];
const DV_D=["އާދިއްތަ","ހޯމަ","އަންގާރަ","ބުދަ","ބުރާސްފަތި","ހުކުރު","ހޮނިހިރު"];
const pad=n=>String(n).padStart(2,"0");
/* text for a Word or Excel file without the hidden characters (they come with pasted text) that make the file unopenable */
const xmlText=s=>String(s==null?"":s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]|[\ud800-\udbff][\udc00-\udfff]|[\ud800-\udfff]/g,m=>m.length===2?m:"");
/* the same day n months on; a month without that day gives its last day (30 November and 3 months: 28 February).
   Always a new date: the one passed in is left as it is */
function addMonths(v,n){ const d0=D(v); if(!d0) return null; const d=new Date(d0), day=d.getDate(); d.setDate(1); d.setMonth(d.getMonth()+n); d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate())); return d; }
function D(v){ if(!v) return null; if(v instanceof Date) return v; const m=String(v).match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/); if(!m) return null; return new Date(+m[1],+m[2]-1,+m[3],+(m[4]||0),+(m[5]||0)); }
const isoD=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const isoDT=d=>isoD(d)+"T"+pad(d.getHours())+":"+pad(d.getMinutes());
const fD=v=>{ const d=D(v); return d? d.getDate()+" "+DV_M[d.getMonth()]+" "+d.getFullYear():""; };
const fT=v=>{ const d=D(v); return d? pad(d.getHours())+":"+pad(d.getMinutes()):""; };
const fDT=v=>{ const d=D(v); if(!d) return ""; return (d.getHours()||d.getMinutes())? fD(d)+"، "+fT(d): fD(d); };
const addH=(d,n)=>new Date(d.getTime()+n*3600e3);
const addD=(d,n)=>{ const x=new Date(d); x.setDate(x.getDate()+n); return x; };
/* a working day: not Friday or Saturday, not a public holiday, not one of the court's own closure days */
function isOff(x){ const w=x.getDay(); if(w===5||w===6) return true; const k=isoD(x); const S=(typeof Store!=="undefined"&&Store.settings)||{};
  if((S.holidays||[]).some(h=>h.d===k)) return true; return (S.closures||[]).some(c=>c.from<=k&&k<=(c.to||c.from)); }
function offName(x){ const k=isoD(x), S=Store.settings||{}; const h=(S.holidays||[]).find(h=>h.d===k); if(h) return h.n; const c=(S.closures||[]).find(c=>c.from<=k&&k<=(c.to||c.from)); return c?c.n||"ކޯޓު ބަންދު":""; }
function addWD(d,n){ let x=new Date(d),k=0; while(k<n){ x=addD(x,1); if(!isOff(x)) k++; } return x; }
const today0=()=>{ const t=new Date(); t.setHours(0,0,0,0); return t; };
const dayDiff=(a,b)=>Math.round((new Date(D(a)).setHours(0,0,0,0)-new Date(D(b)).setHours(0,0,0,0))/864e5); /* copies: the dates passed in stay as they are */
function whenTxt(due){ const now=new Date(), d=D(due); const dd=dayDiff(d,now);
  if(d<now){ const od=dayDiff(now,d); return od>=1? od+" ދުވަސް ފަހަނައަޅާފައި":"މުއްދަތު ފަހަނައަޅާފައި"; }
  if(dd===0) return "މިއަދު "+fT(d); if(dd===1) return "މާދަމާ"; return dd+" ދުވަހުން"; }
function urg(due){ const d=D(due), now=new Date(); if(d<now) return "over"; const dd=dayDiff(d,now); return dd<=2?"due":"ok"; }

/* ---------- domain ---------- */
const GROUPS={crim:"ޖިނާއީ",civ:"މަދަނީ",ord:"ކޯޓު އަމުރާއި ބަންދު",fam:"އާއިލީ"};
const GROUPS_EN={crim:"Criminal",civ:"Civil",ord:"Orders · detention",fam:"Family"};
const TYPES={
  trial:{g:"crim",dv:"ޖިނާއީ ދައުވާ",pre:"C"},
  remand:{g:"ord",dv:"ބަންދާމެދު ގޮތެއް ނިންމުން",pre:"R",proc:"remand"},
  bail:{g:"ord",dv:"ކަފާލަތުގެ ދަށުން ދޫކުރުން",pre:"O",proc:"bail"},
  review:{g:"ord",dv:"ބަންދު އަމުރު މުރާޖައާކުރުން",pre:"O",proc:"review"},
  arrest:{g:"ord",dv:"ހައްޔަރުކުރުމުގެ އަމުރަށް އެދުން",pre:"O",proc:"order"},   /* CrPC ss.40, 41 */
  search:{g:"ord",dv:"ބަލައި ފާސްކުރުމުގެ އަމުރަށް އެދުން",pre:"O",proc:"order"},   /* CrPC ss.31-33 */
  order:{g:"ord",dv:"އެހެން ކޯޓު އަމުރަކަށް އެދުން",pre:"O",proc:"order"},   /* every other order: travel ban, accounts, samples, evidence */
  habeas:{g:"ord",dv:"ހޭބިއަސް ކޯޕަސް އަމުރަށް އެދުން",pre:"O",proc:"habeas"},
  property:{g:"ord",dv:"ހިފަހައްޓާފައިވާ މުދާ ހޯދުމަށް އެދުން",pre:"O",proc:"property"},
  nocase:{g:"ord",dv:"ދައުވާ ކުރިއަށް ގެންދާނެ ތަނެއް އޮތްތޯ ބެލުން",pre:"O",proc:"nocase",old:1},
  ptm:{g:"ord",dv:"ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުން",pre:"O",proc:"ptm",old:1},
  contempt:{g:"ord",dv:"ކޯޓުގެ ހުރުމަތް ކެނޑުން",pre:"O",proc:"contempt"},
  civorder:{g:"ord",dv:"މަދަނީ ކޯޓު އަމުރު",pre:"O"},   /* Civil Procedure Act ss.235-241 */
  civtemp:{g:"ord",dv:"މަދަނީ ވަގުތީ އަމުރު",pre:"O"},   /* ss.242-250 */
  enforce:{g:"ord",dv:"އަދަބު ތަންފީޒުކުރުން (އަދަބު މުރާޖައާކުރުން)",pre:"O"},
  civil:{g:"civ",dv:"މަދަނީ ދައުވާ",pre:"CV"},
  inherit:{g:"civ",dv:"ތަރިކަ ބެހުން",pre:"CV"},
  sale:{g:"civ",dv:"ބިމާއި އިމާރާތް ވިއްކުން",pre:"CV"},
  gift:{g:"civ",dv:"ހިބައިން ދިނުން",pre:"CV"},
  will:{g:"civ",dv:"ވަސިއްޔަތް",pre:"CV"},
  swap:{g:"civ",dv:"ލާޖެއްސުން (ދެ ތަން ބަދަލުކުރުން)",pre:"CV"},
  divide:{g:"civ",dv:"ގޯތި ބައިކުރުން",pre:"CV"},
  divh:{g:"fam",dv:"ވަރިކުރުމަށް އެދި ފިރިމީހާ ހުށަހަޅާ މައްސަލަ",pre:"F"},   /* Family Act s.23 */
  divw:{g:"fam",dv:"ވަރިވުމަށް އެދި އަނބިމީހާ ހުށަހަޅާ މައްސަލަ",pre:"F"},   /* Family Act s.24; and fasakh, s.28 */
  custody:{g:"fam",dv:"ހަޒާނަތާއި ބައްދަލުކުރުން",pre:"F"},
  childchoice:{g:"fam",dv:"ކުއްޖާ އިހްތިޔާރުކުރާ ފަރާތެއް ކަނޑައެޅުން",pre:"F"},   /* 2022/R-99 art.64 */
  guardian:{g:"fam",dv:"ގާނޫނީ ބަލަދުވެރިކަން",pre:"F"},   /* Family Act ss.47-51 */
  famtemp:{g:"fam",dv:"އާއިލީ ވަގުތީ އަމުރު",pre:"F"},   /* 2022/G-26 arts.71-74 */
  maint:{g:"fam",dv:"ނަފަގާ",pre:"F"},
  marriage:{g:"fam",dv:"ކާވެނި (ހާކިމުގެ ވަލީ)",pre:"F"},
  paternity:{g:"fam",dv:"ނަސަބު",pre:"F"},
  divproof:{g:"fam",dv:"ވަރި ސާބިތުކުރުމަށް އެދި ހުށަހަޅާ މައްސަލަ",pre:"F"},   /* proof, doubt and ruju are three applications: 2026/R-60 arts.84, 89 */
  divdoubt:{g:"fam",dv:"ވަރިއާމެދު ޝައްކުވެގެން ހުށަހަޅާ މައްސަލަ",pre:"F"},
  ruju:{g:"fam",dv:"ކާވެނި ރުޖޫއަކުރުމަށް އެދި ހުށަހަޅާ މައްސަލަ",pre:"F"},
  childprot:{g:"fam",dv:"ކުޑަކުދިން ރައްކާތެރިކުރުމުގެ އަމުރު",pre:"F"},
  domviol:{g:"fam",dv:"ގެވެށި އަނިޔާއިން ރައްކާތެރިކުރުމުގެ އަވަސް އަމުރު",pre:"F"},   /* Act 3/2012 ss.37-42 */
  dvperm:{g:"fam",dv:"ގެވެށި އަނިޔާއިން ރައްކާތެރިކުރުމުގެ ދާއިމީ އަމުރު",pre:"F"}   /* ss.18-34: made after hearing both sides */
};
const TYPES_EN={trial:"Criminal charge (trial)",remand:"Remand: deciding on detention",bail:"Bail",review:"Review of detention during trial",arrest:"Arrest order",search:"Search order",order:"Other court order",habeas:"Habeas corpus",property:"Return of property held by law enforcement",nocase:"No case to answer: civil standard",ptm:"Pre-trial submission",contempt:"Contempt of court",civorder:"Civil court order",civtemp:"Civil interim order",enforce:"Sentence enforcement (review of sentence)",civil:"Civil claim",inherit:"Inheritance (tharika)",sale:"Sale of land or a building",gift:"Gift of land or a building (hiba)",will:"Will (wasiyya)",swap:"Swap of two places (lajessun)",divide:"Division of a plot among its owners",divh:"Divorce asked by the husband (s.23)",divw:"Divorce asked by the wife (s.24)",custody:"Custody and access",childchoice:"The child's choice of parent",guardian:"Legal guardianship",famtemp:"Family temporary order",maint:"Maintenance (nafaqa)",marriage:"Marriage · hakim's wali",paternity:"Paternity",divproof:"Proof of a divorce",divdoubt:"Doubt about a divorce",ruju:"Going back to the marriage (ruju)",childprot:"Child protection order",domviol:"Domestic violence: urgent order",dvperm:"Domestic violence: permanent order"};
const STAGES={
  crim:[["filed","މައްސަލަ ބަލައިގަތުން"],["prelim","އިބްތިދާއީ އަޑުއެހުން"],["disc","ހެކި ހާމަކުރުން"],["ptm","ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުން"],["trial","ޝަރީއަތް ހިންގުން"],["judg","ހުކުމްކުރުން"],["appeal","އިސްތިއުނާފުކުރުމުގެ މުއްދަތު"],["closed","މައްސަލަ ނިމިފައި"]],
  civ:[["filed","ދައުވާ ބަލައިގަތުން"],["served","ދައުވާލިބޭ ފަރާތަށް ރައްދުކުރުން"],["reply","ދައުވާއަށް ރައްދުދިނުން"],["hear","އިބްތިދާއީ އަޑުއެހުން"],["evid","ހެކި ހުށަހެޅުމާއި ޝަރީއަތް ހިންގުން"],["judg","ހުކުމްކުރުން"],["appeal","އިސްތިއުނާފުކުރުމުގެ މުއްދަތު"],["closed","މައްސަލަ ނިމިފައި"]],
  ord:[["app","އެދި ހުށަހެޅުން"],["hear","މައްސަލަ ބެލުން"],["decided","ގޮތެއް ނިންމިފައި"],["appeal","އިސްތިއުނާފުކުރުމުގެ މުއްދަތު"],["closed","މައްސަލަ ނިމިފައި"]],
  fam:[["filed","މައްސަލަ ބަލައިގަތުން"],["served","ކޯޓަށް ހާޒިރުކުރުން"],["recon","ސުލްހަކުރުވުން"],["hear","ޝަރީއަތުގެ އަޑުއެހުން"],["judg","ހުކުމްކުރުން"],["appeal","އިސްތިއުނާފުކުރުމުގެ މުއްދަތު"],["closed","މައްސަލަ ނިމިފައި"]]
};
const STAGES_EN={filed:"Filed",prelim:"Preliminary hearing",disc:"Disclosure · s.115",ptm:"Pre-trial submissions",trial:"Trial",judg:"Judgment",appeal:"Appeal period",closed:"Closed",served:"Served",reply:"Reply",hear:"Hearing",evid:"Evidence",app:"Application",decided:"Decided",recon:"Reconciliation"};
/* the stages a case goes through: some family cases are never sent to reconciliation (noRecon) */
const FAM_CP=STAGES.fam.filter(s=>s[0]!=="recon");
const dvCase=c=>c.type==="domviol"||c.type==="dvperm", dpCase=c=>["divproof","divdoubt","ruju"].includes(c.type), isOrder=c=>["arrest","search","order"].includes(c.type);
/* kinds that share one mechanism: the date field their steps read, and the value it has for this kind */
const KIND_OF_TYPE={divproof:["dpKind","prove"],divdoubt:["dpKind","doubt"],ruju:["dpKind","ruju"],domviol:["askedKind","urgent"],dvperm:["askedKind","ordinary"],civorder:["notInterim","1"],civtemp:["notInterim",""]};
/* makes a case another kind: what was recorded and ticked stays; steps the two checklists share stay ticked */
function setType(c,ty){
  const was=defaultHK(c);
  c.type=ty; c.group=TYPES[ty].g; c.dates=c.dates||{}; c.kindSet=1;   /* chosen: store.js does not sort it again */
  const k=KIND_OF_TYPE[ty]; if(k) c.dates[k[0]]=k[1];
  if(c.proc) c.proc.track=null;
  const st=stagesOf(c); if(!st.some(s=>s[0]===c.stage)) c.stage=st[0][0];
  (c.hearings||[]).forEach(y=>{ if(y.status!=="held"&&y.kind===was) y.kind=defaultHK(c); });   /* a hearing still to come opens with the right words */
  return c;
}
const protCase=c=>c.type==="childprot"||dvCase(c);   /* family cases that end in a protection order: no reconciliation, no heirs, no costs, no names on public lists */
const noRecon=c=>protCase(c)||dpCase(c)||["childchoice","guardian","famtemp"].includes(c.type);   /* family cases that are never sent to reconciliation */
const stagesOf=c=>noRecon(c)?FAM_CP:STAGES[c.group];
/* hearing kinds: script key from the procedure map */
const HK={
  enf:["އަދަބު މުރާޖައާކުރުމުގެ އަޑުއެހުން","enf","ord"],
  remand:["ބަންދާމެދު ގޮތެއް ނިންމުން","remand","ord"], ordh:["ކަފާލަތު، ހޭބިއަސް ކޯޕަސް، މުދާ","side","ord"], orarrest:["ހައްޔަރުކުރުމުގެ އަމުރު","arrest","ord"], orsearch:["ބަލައި ފާސްކުރުމުގެ އަމުރު","search","ord"], orother:["އެހެން ކޯޓު އަމުރު","order","ord"], orcontempt:["ކޯޓުގެ ހުރުމަތް ކެނޑުން","contempt","ord"], orciv:["މަދަނީ ކޯޓު އަމުރު","civorder","ord"], orcivtemp:["މަދަނީ ވަގުތީ އަމުރު","civtemp","ord"], review:["ބަންދު އަމުރު މުރާޖައާކުރުން","review","crim"],
  prelim:["އިބްތިދާއީ އަޑުއެހުން","prelim","crim"], exp:["އަވަސްނިޔާގެ ޝަރީއަތް","exp","crim"], s115:["ދައުވާ ކުރިއަށް ގެންދާނެ ތަނެއް އޮތްތޯ ބެލުމުގެ އަޑުއެހުން (115)","s115","crim"], status:["މައްސަލައިގެ ހާލަތު ބެލުމުގެ ބައްދަލުވުން","status","crim"], sent:["އަދަބު ކަނޑައަޅާ މަޖިލިސް","judg","crim"],
  ptm:["ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުން","ptm","crim"], trial:["ޝަރީއަތުގެ މަޖިލިސް (ހެކިބަސް ނެގުން)","trial","crim"], closing:["ހުލާސާ ބަޔާން ހުށަހެޅުން","trial","crim"],
  judg:["ހުކުމް އިއްވުން","judg","crim"], civfirst:["މަދަނީ · އިބްތިދާއީ އަޑުއެހުން","civ","civ"], civev:["މަދަނީ · ހެކި ހުށަހެޅުން","civ","civ"], civjudg:["މަދަނީ · ހުކުމް އިއްވުން","civj","civ"], trsale:["މަދަނީ · ބިމާއި އިމާރާތް ވިއްކުމުގެ އަޑުއެހުން","sale","civ"], trgift:["މަދަނީ · ހިބައިން ދިނުމުގެ އަޑުއެހުން","gift","civ"], trwill:["މަދަނީ · ވަސިއްޔަތުގެ އަޑުއެހުން","will","civ"], trswap:["މަދަނީ · ލާޖެއްސުމުގެ އަޑުއެހުން","swap","civ"], trdivide:["މަދަނީ · ގޯތި ބައިކުރުމުގެ އަޑުއެހުން","divide","civ"],
  famfirst:["އާއިލީ · ފުރަތަމަ އަޑުއެހުން","fam","fam"], famrecon:["އާއިލީ · ސުލްހަކުރުވުން","famr","fam"], famjudg:["އާއިލީ · ހުކުމް އިއްވުން","civj","fam"], famprot:["އާއިލީ · ކުޑަކުދިން ރައްކާތެރިކުރުމުގެ އަޑުއެހުން","childprot","fam"], famdv:["އާއިލީ · ގެވެށި އަނިޔާ: އަވަސް އަމުރުގެ އަޑުއެހުން","domviol","fam"], famdvperm:["އާއިލީ · ގެވެށި އަނިޔާ: ދާއިމީ އަމުރުގެ އަޑުއެހުން","dvperm","fam"],
  famproof:["އާއިލީ · ވަރި ސާބިތުކުރުމުގެ އަޑުއެހުން","proofdiv","fam"], famdoubt:["އާއިލީ · ވަރިއާމެދު ޝައްކުވުމުގެ އަޑުއެހުން","doubtdiv","fam"], famruju:["އާއިލީ · ކާވެނި ރުޖޫއަކުރުމުގެ އަޑުއެހުން","ruju","fam"], famchoice:["އާއިލީ · ކުއްޖާ އިހްތިޔާރުކުރާ ފަރާތުގެ އަޑުއެހުން","childchoice","fam"], famguard:["އާއިލީ · ގާނޫނީ ބަލަދުވެރިކަމުގެ އަޑުއެހުން","guardian","fam"], famtmp:["އާއިލީ · ވަގުތީ އަމުރުގެ އަޑުއެހުން","famtemp","fam"]
};
const CIV_SCRIPTS={
  enf:{t:"އަދަބު މުރާޖައާކުރުމުގެ އަޑުއެހުން",steps:[["ހާޒިރުވުން","ކުށްވެރިޔާ ހާޒިރުވެފައިވޭތޯ ބެލުން. ހާޒިރުނުވާނަމަ، އެންގުން ރައްދުވެފައިވޭތޯ ބަލައި، އަޑުއެހުން ފަސްކޮށް، އަލުން އެންގުން.",""],["ކުރިން ކަނޑައެޅުނު އަދަބު","ހުކުމްގައިވާ އަދަބާއި ތަންފީޒުކުރެވުނު މިންވަރު ސާފުކުރުން.",""],["ދައުލަތުގެ ވާހަކަ","އަދަބު ތަންފީޒުކުރަން އެދޭ ސަބަބާއި، އެގޮތަށް ނިންމުމުގެ ގާނޫނީ ބިންގާ ޕްރޮސިކިއުޝަނުން ބަޔާންކުރުން.","ގާނޫނު 188(ނ)، 189"],["ކުށްވެރިޔާގެ ޖަވާބު","ކުށްވެރިޔާއާއި ވަކީލުގެ ވާހަކަ. އެފިޑެވިޓެއް ހުށަހަޅާނަމަ އަޑުއެހުމުގެ 1 ގަޑިއިރު ކުރިން.",""],["ނިންމުން","އަދަބު މުރާޖައާކޮށް ނިންމި ގޮތް އިއްވައި، އިސްތިއުނާފުގެ ހައްގު އެންގުން.",""]]},
  civ:{t:"މަދަނީ އަޑުއެހުން",steps:[["ޝަރީއަތުގެ މަޖިލިސް ފެށުން","ބިސްމީގެ ބަރަކާތުން ފަށައި، މަޖިލިސް ފެށުނުކަން އިއުލާންކޮށް، ދެފަރާތާއި ވަކީލުން ހާޒިރުވެފައިވޭތޯ ކަށަވަރުކުރުން.","މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 47، 50، 97"],["ދައުވާ ބަޔާންކުރުން","ދައުވާކުރާ ފަރާތުން ދައުވާއާއި އެދޭ ގޮތް ބަޔާންކުރުން.","މަދަނީ 200"],["ދައުވާއަށް ރައްދުދިނުން","ދައުވާލިބޭ ފަރާތުން ދައުވާއަށް ރައްދުދިނުން: އެއްބަސްވާ ކަންކަމާއި ދިފާއުކުރާ ކަންކަން ވަކިކޮށް ރެކޯޑުކުރުން.","މަދަނީ 125، 139، 154"],["ސާބިތުކުރަންޖެހޭ ކަންކަން","ދެފަރާތާ ޚިލާފުވާ ނުކުތާތައް ކަނޑައަޅައި، ސާބިތުކޮށްދިނުމުގެ ޒިންމާ އޮތީ ކޮން ފަރާތެއްގެ މައްޗަށްކަން ބަޔާންކުރުން. މިންގަނޑަކީ މަދަނީ މިންގަނޑު.","މަދަނީ 139، 265؛ ހެއްކާބެހޭ ގާނޫނު 137"],["ހެކި ހުށަހެޅުން","ލިޔުމުން ހުށަހަޅާ ހެކި ބަލައިގަނެ، ހެކިވެރިންގެ ހެކިބަސް ނެގުން. ހެކި އެއްކޮށް ހުށަހަޅަންވާނީ ދައުވާއާއި ދިފާއާއެކު.","މަދަނީ 201، 202"],["ދެން ކުރާނެ ކަންތައް","ދެން އަޑުއެހުމުގެ ތާރީހާއި ދެފަރާތުން ތައްޔާރުވާންވީ ކަންތައް އިއުލާނުކުރުން. ނުވަތަ، ފަހު ބަޔާންތަކަށްފަހު އަޑުއެހުންތައް ނިންމާލައި، ހުކުމްކުރާނެ ތާރީހު އެންގުން. އެއީ 30 ދުވަހުގެ ތެރޭގައެވެ.","މަދަނީ 199، 203، 259"]]},
  fam:{t:"އާއިލީ މައްސަލައިގެ އަޑުއެހުން",steps:[["ޝަރީއަތުގެ މަޖިލިސް ފެށުން","ބިސްމީގެ ބަރަކާތުން ފަށައި، މަޖިލިސް ފެށުނުކަން އިއުލާންކޮށް، ދެފަރާތް ހާޒިރުވެފައިވޭތޯއާއި، ރައްދުވާ ފަރާތަށް ފޯމާއި ލިޔުންތައް ލިބިފައިވޭތޯ ކަށަވަރުކުރުން.","މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު 47، 97؛ އާއިލީ އުސޫލު 42"],["އެދޭ ގޮތް","ހުށަހެޅި ފަރާތުން އެދޭ ގޮތާއި ސަބަބު ބަޔާންކުރުން.","އާއިލާ 23، 24، 27، 28"],["ދައުވާއަށް ރައްދުދިނުން","ދައުވާލިބޭ ފަރާތުގެ ޖަވާބު: އެއްބަސްވާ ކަންކަމާއި އެއްބަސްނުވާ ކަންކަން ވަކިކޮށް ރެކޯޑުކުރުން.","އާއިލީ އުސޫލު 42، 44"],["ކުދިން","ކުދިން ހުރިނަމަ، ހަޒާނަތާއި ޚަރަދާއި ބައްދަލުކުރުމާ ބެހޭ ގޮތް ސާފުކުރުން.","އާއިލާ 35، 40؛ އާއިލީ އުސޫލު 52، 53"],["ހެކި ހުށަހެޅުން","އެއްބަސްނުވާ ކަންކަމުގެ ހެކި ބެލުން. ފުރަތަމަ މައްސަލަ ހުށަހެޅި ފަރާތުގެ ހެކިން، ހުވާކުރުމަށްފަހު. ނިމުމުން، ހެއްކާމެދު ދެފަރާތުގެ ވާހަކަ އެހުން.","އާއިލީ އުސޫލު 46، 60، 61، 62"],["ދެން ކުރާނެ ކަންތައް","ވަރީގެ މައްސަލައެއްގައި އެއްބަސްނުވާނަމަ، އަޑުއެހުން ހުއްޓާލައި ސުލްހައަށް މަސައްކަތްކުރުން. ފަސްހު (28) ސުލްހައަށް ނުފޮނުވޭ. ނުވަތަ ދެން އަޑުއެހުމުގެ ތާރީހު އެންގުން. ނުވަތަ ފަހު ބަޔާންތަކަށްފަހު އަޑުއެހުންތައް ނިންމާލައި، ހުކުމްކުރާނެ ތާރީހު އެންގުން. އެއީ 30 ދުވަހުގެ ތެރޭގައެވެ.","އާއިލާ 23، 24، 25، 28؛ އާއިލީ އުސޫލު 46، 47، 76"]]},
  famr:{t:"ސުލްހަކުރުވުން",steps:[["ހާޒިރުވުން","ދެމަފިރިންނާއި، ދެފަރާތުގެ ތިމާގެ މީހުންގެ ތެރެއިން މައްސަލައިގެ މައުލޫމާތު ލިބިފައިވާ ބައެއް ހާޒިރުވުން. ދެފަރާތުގެ ހައްގުތަކާއި، އެދެވޭނެ ގޮތްތައް ކިޔައިދިނުން.","އާއިލާ 25؛ އާއިލީ އުސޫލު 48، 49"],["ސުލްހަ ކުރުމުގެ މަސައްކަތް","ތަފާތުވާ ކަންކަން ސާފުކޮށް، ކާވެނީގައި ދެމިހުރެވޭނެ ގޮތެއް ހޯދުން. ގިނަވެގެން 3 މަސްދުވަހު.","އާއިލާ 25؛ އާއިލީ އުސޫލު 57"],["ނަތީޖާ","ސުލްހަވެއްޖެނަމަ، އެއްބަސްވި ގޮތް ލިޔެ ދެފަރާތުން ސޮއިކުރުން. ސުލްހަނުކުރެވުނުނަމަ، އެކަން ރެކޯޑުކޮށް، ދަރިން ތިބިނަމަ އެކުދިންގެ ކަންކަމަށް އެއްބަސްވެވޭނެ ގޮތެއް ފުރަތަމަ ހޯދުން.","އާއިލާ 23، 24؛ އާއިލީ އުސޫލު 50، 56"]]},
  civj:{t:"މަދަނީ ހުކުމް",steps:[["ހުކުމް އިއްވުން","ކޮންމެ ނުކުތާއަކާމެދު ނިންމި ގޮތާއި ސަބަބު އިއްވައި، މުޅި ހުކުމުގެ އަސްލާއި ރިޕޯޓުގެ ހުލާސާ ވަގުތުން ދެފަރާތަށް ދިނުން.","މަދަނީ 260، 261، 262، 265، 269"],["އިސްތިއުނާފުގެ ހައްގު","އިސްތިއުނާފުކުރުމުގެ ހައްގާއި، އެކަން ކުރެވޭނެ ކޯޓާއި، މުއްދަތު އެންގުން. އަންގިކަން ރިޕޯޓުގައި ޖެހުން.","މަދަނީ 268، 283"]]}
};
/* what the AI can draft, per case type */
const DOCK={
  judg:{dv:"ހުކުމް (ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު)",for:["trial"]},
  nocase:{dv:"ދައުވާއާއިގެން ކުރިއަށްދާނެ ތަނެއް އޮތްތޯ ނިންމި ގޮތް",for:["trial","nocase"],proc:"nocase"},
  ptm:{dv:"ޝަރީއަތުގެ ކުރިން ހުށަހެޅި ހުށަހެޅުމާމެދު ނިންމި ގޮތް",for:["trial","ptm"],proc:"ptm"},
  contempt:{dv:"ކޯޓުގެ ހުރުމަތް ކެނޑުމުގެ ހުކުމް",for:["trial","civil","contempt","inherit","sale","gift","will","swap","divide","divh","divw","custody","childchoice","guardian","famtemp","maint","marriage","paternity","divproof","divdoubt","ruju","childprot","domviol","dvperm"],proc:"contempt"},
  review:{dv:"ބަންދު މުރާޖައާކުރުމުގެ ނިންމުން",for:["trial","review"],proc:"review"},
  remand:{dv:"ބަންދާމެދު ގޮތެއް ނިންމާ އަމުރު",for:["remand"],proc:"remand"},
  bail:{dv:"ކަފާލަތުގެ ދަށުން ދޫކުރުމާމެދު ނިންމި ގޮތް",for:["bail","trial"],proc:"bail"},
  order:{dv:"ކޯޓު އަމުރު",for:["arrest","search","order"],proc:"order"},
  habeas:{dv:"ހޭބިއަސް ކޯޕަސް އަމުރަށް އެދުމާމެދު ނިންމި ގޮތް",for:["habeas"],proc:"habeas"},
  property:{dv:"މުދާ ހޯދުމަށް އެދުމާމެދު ނިންމި ގޮތް",for:["property"],proc:"property"},
  civjudg:{dv:"މަދަނީ ހުކުމް",for:["civil","inherit","sale","gift","will","swap","divide"]},
  civord:{dv:"މަދަނީ ކޯޓު އަމުރު",for:["civorder","civtemp"]},
  enforce:{dv:"އަދަބު މުރާޖައާކޮށް ނިންމި ގޮތް",for:["enforce"]},
  famjudg:{dv:"އާއިލީ މައްސަލައިގެ ހުކުމް / ނިންމުން",for:["divh","divw","custody","childchoice","guardian","famtemp","maint","marriage","paternity","divproof","divdoubt","ruju","childprot","domviol","dvperm"]},
  minutes:{dv:"މަހުޒަރު",for:Object.keys(TYPES)}
};

/* the dates shown for a case: the enforcement ones only once there is a judgment to carry out */
function datesFor(c){ if(c.type==="civenf") return DATES.civenf;   /* shown from the start */
  const L=DATES[c.type]||[], x=c.dates||{}; const ek=ENF_DATES.map(e=>e[0]).filter(k=>k!=="#");
  return x.judgedAt||ek.some(k=>x[k])? L: L.filter(e=>!ek.includes(e[0])&&!(e[0]==="#"&&DVU(e[1])===DVU(ENF_DATES[0][1]))); }
/* one field of the key dates: date, date and time, number, or yes/no */
function dateField(obj,k,l,ty,on){ if(k==="#") return h("h3",{style:"grid-column:1/-1;margin:10px 0 0;font-size:14px;color:var(--muted,#687187)"},l); if(Array.isArray(ty)) return fld(l,sel(obj[k]||"",[["","—"]].concat(ty.map(o=>[o[0],t(o[1],o[2]||o[1])])),v=>on(v))); if(ty==="yn") return fld(l,sel(+obj[k]?"1":"",[["",t("ނޫން","No")],["1",t("އާނ","Yes")]],v=>on(v?1:""))); return fld(l,inp(obj[k],on,{type:ty==="d"?"date":ty==="dt"?"datetime-local":"number"})); }
/* key dates a case may carry, with labels */
/* CrPC s.60: the basis of a detention order decides how long it may run */
const REMAND_BASIS=[["jj59","18/2019 · 59: ކުޑަކުއްޖެއްގެ ބަންދު","Juvenile detention under section 59 of Act 18/2019"],["60b","60(ބ): ހެކި ފުރިހަމަނުވޭ، ސަބަބު އޮތް · 15 ދުވަސް","60(b): ground, not yet enough evidence · 15 days"],["60l","60(ޅ): ބޮޑު ކުށް، މުއްދަތު އިތުރުކުރުން · 15 ދުވަސް","60(l): serious offence, extension · 15 days"],["60k","60(ކ): ހެކި ލިބިއްޖެ · 15 ދުވަހަށްވުރެ ދިގު","60(k): evidence obtained · over 15 days"],["60sh","60(ށ): ޝަރީއަތް ނިމެންދެން","60(sh): until the trial ends"],["r14","ގަވާއިދު 14: ވަކީލަކު ހޯދަން · 5 ދުވަސް","Reg 14: time to find a lawyer · 5 days"]];
function remandLimit(x){ return x.basis==="60b"?{days:15,cite:"ގާނޫނު 60(ބ)"}:x.basis==="60l"?{days:15,cite:"ގާނޫނު 60(ޅ)"}:x.basis==="r14"?{days:5,cite:"ގަވާއިދު 14"}:null; }
const DATES={
  trial:[["acceptedAt","މައްސަލަ ބަލައިގަތް ދުވަސް","d"],["papersServed","ދައުވާގެ ލިޔެކިޔުން ލިބުނު ދުވަސް","d"],["prelimAt","އިބްތިދާއީ އަޑުއެހުން","dt"],["pleaDealAt","އިއުތިރާފުގެ އެއްބަސްވުން ގަބޫލުކުރި ދުވަސް","d"],["ptmBy","ކުރިން ހުށަހަޅާ ހުށަހެޅުމުގެ މުއްދަތު","d"],["s115At","ދައުވާ ކުރިއަށް ގެންދެވޭތޯ ނިންމި ދުވަސް (115)","d"],["pleaChangedAt","ޝަރީއަތުގެ ތެރޭގައި ކުށަށް އިއުތިރާފުވި ދުވަސް","d"],["detainOrderAt","ޝަރީއަތް ނިމެންދެން ބަންދުކުރުމުގެ ފަހު އަމުރު","d"],["closedAt","ޝަރީއަތުގެ އަޑުއެހުން ނިމުނު ދުވަސް","d"],["guiltAt","ކުށް ސާބިތުވާކަމަށް ކަނޑައެޅި ދުވަސް (އަދަބު ފަސްކުރެވިއްޖެނަމަ)","d"],["judgedAt","ހުކުމްކުރި ދުވަސް","d"],["appealFiledAt","އިސްތިއުނާފު ހުށަހެޅި ދުވަސް","d"]],
  remand:[["arrestedAt","ހައްޔަރުކުރި ވަގުތު","dt"],["arrestForCourt","ހައްޔަރުކުރީ ކޯޓަށް ހާޒިރުކުރުމުގެ އަމުރެއް ތަންފީޒުކުރުމަށް (40(ނ)(5))","yn"],["courtAt","ކޯޓު ބިނާއަށް ވަދެވުނު ވަގުތު","dt"],["orderAt","އަމުރު ނެރުނު ވަގުތު","dt"],["basis","ބަންދުކުރީ ކޮން މާއްދާއެއްގެ ދަށުން",REMAND_BASIS],["detainFrom","ބަންދު ފެށޭ ވަގުތު","dt"],["detainDays","ބަންދުގެ މުއްދަތު (ދުވަސް)","n"]],
  review:[["lastOrderAt","ފަހުން ނެރުނު ބަންދު އަމުރު","d"],["orderAt","ނިންމި ދުވަސް","d"]],
  bail:[["appliedAt","އެދުނު ދުވަސް","d"],["orderAt","ނިންމި ދުވަސް","d"]],
  arrest:[["appliedAt","އެދުނު ވަގުތު","dt","Applied at"],["orderAt","ނިންމި ވަގުތު","dt","Decided at"],["untilAt","އަމުރު ހަމަވާ ދުވަސް (ނުލިޔެފިނަމަ: ހައްޔަރުކުރެވެންދެން ނުވަތަ ބާތިލުކުރެވެންދެން: 41(ނ))","d","Order ends on (blank: until the arrest is made or the order is cancelled: s.41(ނ))"],["doneAt","ހައްޔަރުކުރެވުނު ދުވަސް","d","Arrest made on"]],
  search:[["appliedAt","އެދުނު ވަގުތު","dt","Applied at"],["orderAt","ނިންމި ވަގުތު","dt","Decided at"],["untilAt","އަމުރުގެ މުއްދަތު ހަމަވާ ދުވަސް (32(ޅ))","d","Order ends on (s.32(ޅ))"],["anyHour","06:00 އާއި 21:00 އާ ދެމެދު ނޫން ގަޑިއެއްގައިވެސް ފާސްކުރުމުގެ ހުއްދަ ދިން (32)","yn","Search allowed outside 06:00 to 21:00 (s.32)"],["doneAt","ފާސްކުރި ދުވަސް","d","Search carried out on"]],
  order:[["appliedAt","އެދުނު ވަގުތު","dt"],["orderAt","އަމުރު ނެރުނު ވަގުތު","dt"],["travelBan","ފުރުން މަނާކުރަން އެދުމެއް","yn"],["banDays","ފުރުން މަނާކުރި މުއްދަތު (ދުވަސް)","n"],["banCopyAt","އަމުރުގެ ކޮޕީ އެ މީހަކަށް ފޮނުވި ވަގުތު","dt"]],
  habeas:[["appliedAt","އެދުނު ދުވަސް","d"],["orderAt","ނިންމި ދުވަސް","d"]],
  property:[["appliedAt","އެދުނު ދުވަސް","d"],["orderAt","ނިންމި ދުވަސް","d"]],
  nocase:[["appliedAt","ހުށަހެޅި ދުވަސް","d"],["orderAt","ނިންމި ދުވަސް","d"]],
  ptm:[["appliedAt","ހުށަހެޅި ދުވަސް","d"],["orderAt","ނިންމި ދުވަސް","d"]],
  contempt:[["appliedAt","ހާދިސާ ހިނގި ދުވަސް","d"],["orderAt","ނިންމި ދުވަސް","d"]],
  civil:null, inherit:null, sale:null, gift:null, will:null, swap:null, divide:null,
  civorder:[["appliedAt","އެދުނު ދުވަސް","d","Applied on"],["servedOn","އަނެއް ފަރާތަށް ފޯމާއި ލިޔެކިޔުން ރައްދުކުރި ދުވަސް (237)","d","Form and papers served on the other side (s.237)"],["orderAt","ނިންމި ދުވަސް","d","Decided on"]],
  civtemp:[["appliedAt","އެދުނު ދުވަސް","d","Applied on"],["beforeClaim","ދައުވާ ހުށަހެޅުމުގެ ކުރިން އެދުނު (243)","yn","Asked for before the claim was filed (s.243)"],["servedOn","އަނެއް ފަރާތަށް ފޯމާއި ލިޔެކިޔުން ރައްދުކުރި ދުވަސް (237)","d","Form and papers served on the other side (s.237)"],["orderAt","ނިންމި ދުވަސް","d","Decided on"],["untilAt","އަމުރު ހަމަވާ ދުވަސް","d","Order ends on"],["hearFrom","މައި މައްސަލައިގެ އަޑުއެހުން ފެށުނު ދުވަސް (243(ރ))","d","Hearings of the claim began on (s.243(ރ))"]],
  enforce:[["appliedAt","ހުށަހެޅި ދުވަސް","d"],["noticeAt","ކުށްވެރިޔާއަށް އެންގުން ފޮނުވި ދުވަސް","d"],["orderAt","ނިންމި ދުވަސް","d"]],
};
/* civil: the dates the Civil Procedure Act (32/2021) counts its time limits from, in the order they come */
const ENF_DATES=[["#","ހުކުމް ތަންފީޒުކުރުން"],["exemptDecAt","ހިފެހެއްޓުމުން އިސްތިސްނާވާ މުދަލާމެދު ކޯޓުން ނިންމި ދުވަސް","d"],["seizeDecAt","މުދާ ހިފަހައްޓަން / ވިއްކަން ކޯޓުން ނިންމި ދުވަސް","d"],["seizedAt","މުދާ ހިފެހެއްޓި ދުވަސް (ނޯޓިސް ދިން)","d"],
  ["privSaleNoticeAt","ދަރަނިވެރިޔާ ވިއްކާ އަގުގެ ނޯޓިސް ފޮނުވި ދުވަސް","d"],["privateSaleAt","ދަރަނިވެރިޔާ މުދާ ވިއްކި ދުވަސް","d"],["saleMoneyAt","ވިއްކި އަގު ކޯޓާ ހަވާލުކުރި ދުވަސް","d"],["evictAt","ތަން ހުސްކުރަން ހަމަޖެހިފައިވާ ދުވަސް","d"],
  ["garnNoticeAt","ގާނިޝީއަށް ނޯޓިސް ލިބުނު ދުވަސް","d"],["garnStatementAt","ގާނިޝީގެ ބަޔާން ލިބުނު ދުވަސް","d"],["stopAppAt","ހިފެހެއްޓުން / ވިއްކުން ހުއްޓުވަން އެދުނު ދުވަސް","d"],["stopDecAt","އެ އެދުމާމެދު ނިންމި ދުވަސް","d"],
  ["saleAt","ކޯޓުން މުދާ ވިއްކާ ދުވަސް","d"],["agentDecAt","ވިއްކާ ފަރާތުން ޝަކުވާއާމެދު ނިންމި ދުވަސް","d"],["saleFailedAt","މުދާ ވިއްކާނުލެވުނު ދުވަސް","d"],["soldAt","މުދާ ވިއްކި ދުވަސް","d"],["annulAppAt","ގަނެވިއްކުން ބާތިލުކުރަން އެދުނު ދުވަސް","d"],["annulDecAt","އެ އެދުމާމެދު ނިންމި ދުވަސް","d"],
  ["paidNoticeAt","ދަރަނި ދައްކައި ހަލާސްވިކަމުގެ ނޯޓިސް ދިން ދުވަސް","d"],["paidComplAt","އެ ނޯޓިހަށް ޝަކުވާ ލިބުނު ދުވަސް","d"],["paidComplDecAt","ޝަކުވާއާމެދު ނިންމި ދުވަސް","d"]];
DATES.civil=[["#","ދައުވާއާއި ރައްދު"],["uncontested","އިޚްތިލާފެއްނުވާ ބާވަތުގެ މައްސަލައެއް (15 ވަނަ ބާބު)","yn"],["filedOn","ދައުވާ ހުށަހެޅި ދުވަސް","d"],["servedOn","ދައުވާ ފޯމު ދައުވާލިބޭ ފަރާތަށް ރައްދުކުރި ދުވަސް","d"],["servedAbroad","ދައުވާ ފޯމު ފޮނުވީ ރާއްޖެއިން ބޭރަށް","yn"],
  ["ackAt","ދައުވާ ފޯމާ ހަވާލުވިކަން އަންގައިދޭ ލިޔުން ހުށަހެޅި ދުވަސް","d"],["defenceAt","ދައުވާއަށް ރައްދު / ދިފާއު ހުށަހެޅި ދުވަސް","d"],["defenceCopyAt","ދިފާއުގެ ކޮޕީ ދައުވާކުރާ ފަރާތަށް ލިބުނު ދުވަސް","d"],["defReplyAt","ދިފާއުގެ ރައްދުގައި ޖަވާބު ހުށަހެޅި ދުވަސް","d"],
  ["counterAt","ރައްދު ދައުވާ / އިތުރު ދައުވާ ހުށަހެޅި ދުވަސް","d"],["counterServedAt","ރައްދު ދައުވާ / އިތުރު ދައުވާ ފޮނުވި ދުވަސް","d"],
  ["#","ޓްރެކާއި ހައްލުކުރުމާއި އަޑުއެހުން"],["trackAt","ޓްރެކް ކަނޑައެޅިކަން އަންގައި އިރުޝާދު ދިން ދުވަސް","d"],["adrFrom","ކޯޓުން ބޭރުގައި ހައްލުކުރުމަށް މުއްދަތު ދިން ދުވަސް","d"],["adrEnd","ކޯޓުން ބޭރުގައި ހައްލުކުރުމުގެ ނަތީޖާ ލިބުނު ދުވަސް","d"],
  ["mediateFrom","ކޯޓު މަރުހަލާގައި ހައްލުކުރަން ފޮނުވި ދުވަސް","d"],["mediateFirstAt","ހައްލުކުރުމުގެ ފުރަތަމަ ބައްދަލުވުން","d"],["summaryAt","ޝަރީއަތް ހިންގުމަކާ ނުލައި ނިންމުމުގެ އަޑުއެހުން","d"],["finalAt","ޝަރީއަތުގެ ފަހު އަޑުއެހުން","d"],
  ["#","ހުކުމް"],["closedAt","ޝަރީއަތުގެ އަޑުއެހުން ނިމުނު ދުވަސް","d"],["judgDateSetAt","ހުކުމްކުރާނެ ތާރީހު ޚަސްމުންނަށް އެންގި ދުވަސް","d"],["judgedAt","ހުކުމްކުރި ދުވަސް","d"],["reportAt","ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ފޮނުވި ދުވަސް","d"],
  ["absentJudg","ހުކުމަކީ ޣައިރު ހާޒިރުގައި ކުރި ހުކުމެއް","yn"],["moneyJudg","ހުކުމަކީ ފައިސާ ދެއްކުމަށް ކުރި ހުކުމެއް","yn"],["enforcedAt","ހުކުމް ތަންފީޒުކޮށް ނިމުނު ދުވަސް","d"]].concat(ENF_DATES).map(x=>[x[0],DVU(x[1]),x[2]]);
DATES.inherit=DATES.civil;
/* a sale, a gift, a will, a swap or a division of land (transfer.js, land.js): filed as an uncontested matter (Ch.15), announced, heard, and sent to the council */
const UNC_TYPES=["inherit","sale","gift","will","swap","divide"], isTransfer=ty=>ty!=="inherit"&&UNC_TYPES.includes(ty), isTrKind=k=>/^tr/.test(k||"")&&isTransfer(k.slice(2));
DATES.sale=DATES.gift=[["#","ހުށަހެޅުން","","The application"],["filedOn","ކޯޓަށް ހުށަހެޅި ދުވަސް","d","Filed in court"],["servedOn","އަނެއް ފަރާތަށް އެންގި ދުވަސް","d","Other side told"],["ackAt","އަނެއް ފަރާތުގެ ޖަވާބު ލިބުނު ދުވަސް (170)","d","Other side answered (s.170)"],["annAt","އާންމުކޮށް އިއުލާންކުރި ދުވަސް","d","Public announcement made"],
  ["#","ނިންމުން","","The decision"],["closedAt","ޝަރީއަތުގެ އަޑުއެހުން ނިމުނު ދުވަސް","d","Hearings ended"],["judgedAt","ނިންމި ދުވަސް","d","Decided"],["trResult","ނިންމި ގޮތް",[["given","މިލްކުވެރިކަން ބަދަލުކުރަން ނިންމި","Ownership transferred"],["refused","މިލްކުވެރިކަން ބަދަލުނުކުރަން ނިންމި","Transfer refused"]],"Decision"],["reportAt","ދެފަރާތަށް ރިޕޯޓު ދިން ދުވަސް","d","Report given to both sides"],["regAt","ރަޖިސްޓަރީ ބަދަލުކުރަން ކައުންސިލަށް އެންގި ދުވަސް","d","Council told, to change the registry"]];
/* the same dates; what is decided is named for each */
{ const like=(yesDv,yesEn,noDv,noEn,extra)=>DATES.sale.flatMap(r=>r[0]==="filedOn"&&extra?[r,extra]:[r[0]==="trResult"?[r[0],r[1],[["given",yesDv,yesEn],["refused",noDv,noEn]],r[3]]:r]);
  DATES.will=like("އެދުން ގަބޫލުކުރަން ނިންމި","Granted","އެދުން ގަބޫލުނުކުރަން ނިންމި","Refused",["deathAt","ވަސިއްޔަތްކުރި މީހާ މަރުވި ދުވަސް (ތަންފީޒުކުރާނަމަ)","d","The maker of the will died on (when carrying it out)"]);
  DATES.swap=like("ލާޖެއްސަން ނިންމި","Swap allowed","ލާނުޖެއްސަން ނިންމި","Swap refused");
  DATES.divide=like("ބައިކުރަން ނިންމި","Divided","ބައިނުކުރަން ނިންމި","Division refused").filter(r=>r[0]!=="annAt"); }
/* proving a divorce, a doubt about one, and ruju (divproof.js) */
const DP_KINDS=[["prove","ވަރިއެއް ސާބިތުކުރުން","Proving a divorce"],["doubt","ވަރިއާމެދު އުފެދިފައިވާ ޝައްކެއް ނުވަތަ އޮޅުމެއް","A doubt or confusion about a divorce"],["ruju","ކާވެނި ރުޖޫއަކުރުން","Going back to the marriage (ruju)"]];
const DP_HOW=[["revocable","ރަޖުއީ ވަރިއެއް (ފިރިމީހާ ވަރިކުރި)","It can be taken back (the husband divorced)"],["final","ބާއިނު ވަރިއެއް: ކޯޓުން ކޮށްދިން ވަރި، ހުލްއު ނުވަތަ ފަސްހު","It is final: granted by the court, khul' or fasakh"]];
const DP_RESULTS=[["proved","ވަރި ސާބިތުވި: ރަޖުއީ ވަރިއެއް","Divorce proved; it can be taken back"],["provedfinal","ވަރި ސާބިތުވި: ބާއިނު ވަރިއެއް","Divorce proved; it is final"],["notproved","ވަރި ސާބިތުނުވި: ކާވެނި ދެމިއޮތް","Not proved; the marriage stands"],["rujuyes","ކާވެނި ރުޖޫއަކުރެވިއްޖެ","Ruju done"],["rujuno","ރުޖޫއަކުރުމަކީ އޮތްކަމެއް ނޫން","Ruju refused"]];
const dpProved=x=>/^proved/.test(x.dpResult||"");
DATES.divproof=[["#","ހުށަހެޅުން","","The application"],["filedOn","ކޯޓަށް ހުށަހެޅި ދުވަސް","d","Filed in court"],["saidAt","ވަރިކުރި، ނުވަތަ އެ އިބާރާތް ބުނެވުނު ދުވަސް","d","Divorced, or the words were said, on"],["knownAt","އަންހެންމީހާއަށް އެކަން އެނގުނު ދުވަސް","d","The wife learned of it on"],["dpHow","ވަރީގެ ބާވަތް (ރުޖޫއައަށް އެދޭނަމަ)",DP_HOW,"Kind of divorce (if ruju is asked)"],["iddahEnd","އިއްދަ ނިމޭނެ ދުވަސް","d","The waiting period ends on"],["servedOn","އަނެއް ފަރާތަށް އެންގި ދުވަސް","d","Other side told"],
  ["#","ނިންމުން","","The decision"],["closedAt","ޝަރީއަތުގެ އަޑުއެހުން ނިމުނު ދުވަސް","d","Hearings ended"],["judgDateSetAt","ނިންމާނެ ތާރީހު އެންގި ދުވަސް","d","Date of the decision told"],["judgedAt","ނިންމި ދުވަސް","d","Decided"],["dpResult","ނިންމި ގޮތް",DP_RESULTS,"Decision"],["reportAt","ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ދިން ދުވަސް","d","Report given to both sides"],["certAskedAt","ވަރީގެ ސެޓުފިކެޓަށް އެދުނު ދުވަސް","d","Divorce certificate asked for"],["certAt","ވަރީގެ ސެޓުފިކެޓު ދޫކުރި ދުވަސް","d","Divorce certificate issued"],["registrarAt","ދަފްތަރުގައި ޖެހި، ނުވަތަ ރެޖިސްޓްރާރަށް އެންގި ދުވަސް","d","Entered in the register, or the registrar told"]];
/* each of the three keeps only its own dates and its own decisions */
{ const rows=DATES.divproof, pick=(out,res)=>rows.filter(r=>!out.includes(r[0])).map(r=>r[0]==="dpResult"?[r[0],r[1],DP_RESULTS.filter(o=>res.test(o[0])),r[3]]:r);
  DATES.divdoubt=pick(["dpHow"],/proved/); DATES.ruju=pick(["knownAt","certAskedAt","certAt"],/^ruju/).map(r=>r[0]==="saidAt"?["saidAt","ވަރިވި ދުވަސް","d","Divorced on"]:r[0]==="dpHow"?["dpHow","ވަރީގެ ބާވަތް",DP_HOW,"Kind of divorce"]:r); DATES.divproof=pick(["dpHow"],/proved/); }
["divh","divw","custody","maint","marriage","paternity"].forEach(t=>DATES[t]=[["filedOn","ހުށަހެޅި ދުވަސް","d"],["servedOn","ހާޒިރުކުރި / އެންގި ދުވަސް","d"],["reconFrom","ސުލްހައަށް ފޮނުވި ދުވަސް","d"],["reconAt","ސުލްހައިގެ ނަތީޖާ ލިބުނު ދުވަސް","d"],["closedAt","ޝަރީއަތުގެ އަޑުއެހުން ނިމުނު ދުވަސް","d"],["judgDateSetAt","ހުކުމްކުރާނެ ތާރީހު އެންގި ދުވަސް","d"],["judgedAt","ނިންމި ދުވަސް","d"],["reportAt","ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ފޮނުވި ދުވަސް","d"]].concat(ENF_DATES));
/* the child's choice and guardianship are not sent to reconciliation */
DATES.childchoice=DATES.guardian=DATES.custody.filter(r=>!/^recon/.test(r[0]));
/* a temporary order in a family case (2022/G-26 arts.71-74): it can be made on one side's word, and the other side may ask for a review */
const FT_RESULTS=[["given","ވަގުތީ އަމުރު ނެރުނު","Temporary order made"],["refused","އަމުރު ނުނެރެން ނިންމި","Order refused"]];
DATES.famtemp=[["#","ހުށަހެޅުން","","The application"],["filedOn","ކޯޓަށް ހުށަހެޅި ދުވަސް","d","Filed in court"],["exParte","އަނެއް ފަރާތަށް ނާންގައި ބެލުން (73)","yn","Heard without telling the other side (art.73)"],["servedOn","އަނެއް ފަރާތަށް އެންގި ދުވަސް","d","Other side told"],
  ["#","ނިންމުން","","The decision"],["judgedAt","ނިންމި ދުވަސް","d","Decided"],["ftResult","ނިންމި ގޮތް",FT_RESULTS,"Decision"],["untilAt","އަމުރު ހަމަވާ ދުވަސް (ނުލިޔެފިނަމަ: މައި މައްސަލަ ނިންމެންދެން: 74)","d","Order ends on (blank: until the main case is decided: art.74)"],["toldAt","އަމުރު އަނެއް ފަރާތާ ހަވާލުކުރި ދުވަސް","d","Order handed to the other side"],["askedAt","މުރާޖައާކުރަން އެދުނު ދުވަސް (73(ރ))","d","Review asked for (art.73(ރ))"],["reviewAt","މުރާޖައާކޮށް ނިންމި ދުވަސް","d","Review decided"]];

/* child protection (Act 19/2019): the order, the time limits it runs on, and what has to be done after it */
const CP_ORDERS=[["assess","ވަގުތީ އެސެސްމަންޓު އަމުރު (79–84)","Temporary assessment order (ss.79–84)"],["protect","ރައްކާތެރިކުރުމުގެ އަމުރު (90)","Protection order (s.90)"],["super","ސުޕަވިޒަން އަމުރު (93)","Supervision order (s.93)"]];
const CP_RESULTS=CP_ORDERS.concat([["refused","އަމުރެއް ނުނެރުން","No order made"]]);
DATES.childprot=[["#","ހުށަހެޅުން","","The application"],["askedKind","އެދޭ އަމުރު",CP_ORDERS,"Order asked for"],["filedOn","ކޯޓަށް ހުށަހެޅި ދުވަސް","d","Filed in court"],["takenAt","ކުއްޖާ ދައުލަތުގެ ބެލުމުގެ ދަށަށް ގެނައި ދުވަސް (88)","d","Child taken into State care (s.88)"],["servedOn","މައިންބަފައިންނަށް އެންގި ދުވަސް","d","Parents told"],["untold","މައިންބަފައިންނަށް ނާންގައި ބެލުން (އެސެސްމަންޓު އަމުރުގައި އެކަނި: 81(ނ))","yn","Heard without telling the parents (assessment order only: s.81(ނ))"],["reportAskedAt","ވެލްފެއަރ ރިޕޯޓަށް އެންގި ދުވަސް (127)","d","Welfare report asked for (s.127)"],["reportInAt","ވެލްފެއަރ ރިޕޯޓު ލިބުނު ދުވަސް","d","Welfare report received"],
  ["#","ނިންމުން","","The decision"],["judgedAt","ނިންމި ދުވަސް","d","Decided"],["orderKind","ނެރުނު އަމުރު",CP_RESULTS,"Order made"],["assessDays","އެސެސްމަންޓު އަމުރުގެ މުއްދަތު (ދުވަސް، އެންމެ ގިނަވެގެން 5)","n","Length of the assessment order (days, 5 at most)"],["extDays","އިތުރުކުރި މުއްދަތު (ދުވަސް، އެންމެ ގިނަވެގެން 5)","n","Extended by (days, 5 at most)"],["nextReportAt","މޮނިޓަރކުރުމުގެ ދެން އޮތް ރިޕޯޓު (93)","d","Next monitoring report due (s.93)"],["copyAt","އަމުރުގެ ކޮޕީ މައިންބަފައިންނަށް ދިން ދުވަސް","d","Copy given to the parents"]];
/* the day a temporary assessment order ends, with its extension */
const cpBy=(v,n)=>{ const d=addD(D(v),n); d.setHours(23,59,0,0); return d; };   /* the end of the day n days on */
const cpEnds=x=>x.orderKind==="assess"&&D(x.judgedAt)&&+x.assessDays>0?cpBy(x.judgedAt,+x.assessDays+(+x.extDays||0)):null;

/* domestic violence protection orders (Act 3/2012): the urgent order, the ordinary order, and what comes after */
const DV_ORDERS=[["urgent","އަވަސް އަމުރު: އެދޭ ފަރާތުގެ ވާހަކައަށް އެކަނި ބަލައިގެން (37–42)","Urgent order: on the applicant's word alone (ss.37–42)"],["ordinary","އާންމު އަމުރު: ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހު (18–34)","Ordinary order: after hearing both sides (ss.18–34)"]];
const DV_RESULTS=[["urgent","ރައްކާތެރިކުރުމުގެ އަވަސް އަމުރު","Urgent protection order"],["ordinary","ރައްކާތެރިކުރުމުގެ އަމުރު","Protection order"],["refused","އަމުރެއް ނުނެރުން","No order made"]];
const DV_VIA=[["self","އަނިޔާލިބޭ މީހާ އަމިއްލައަށް (19)","The victim (s.19)"],["child","ކުއްޖަކަށްޓަކައި މައިންބަފައިން، ބެލެނިވެރިޔާ ނުވަތަ އެހެން ފަރާތެއް (19)","For a child: a parent, guardian or other person (s.19)"],["third","ތިންވަނަ ފަރާތެއް މެދުވެރިކޮށް (23)","Through a third party (s.23)"]];
const DV_ASKS=[["object","އަމުރަށް އިއުތިރާޒްކޮށް، އަޑުއެހުން (41)","Object and be heard (s.41)"],["change","އަމުރަށް ބަދަލުގެނައުން (33، 41)","Change the order (ss.33, 41)"],["end","އަމުރު ބާތިލުކުރުން ނުވަތަ ނިންމުން (34، 41)","Cancel or end the order (ss.34, 41)"],["extend","މުއްދަތު އިތުރުކުރުން (32(ށ))","Extend it (s.32(ށ))"]];
const DV_REVIEW=[["kept","އަމުރު ހުރި ގޮތުގައި ދެމެހެއްޓުން","Order kept as it is"],["changed","އަމުރަށް ބަދަލުގެނައުން","Order changed"],["ended","އަމުރު ބާތިލުކުރުން","Order cancelled"],["extended","މުއްދަތު އިތުރުކުރުން","Order extended"]];
DATES.domviol=[["#","ހުށަހެޅުން","","The application"],["via","ހުށަހެޅި ފަރާތް",DV_VIA,"Who is applying"],["thirdOk","ތިންވަނަ ފަރާތާ ގުޅޭ 5 ކަންތައް ކަށަވަރުކުރެވިއްޖެ (23(ރ))","yn","Five points on the third party confirmed (s.23(ރ))"],["filedOn","ކޯޓަށް ހުށަހެޅި ދުވަސް","d","Filed in court"],["servedOn","އަނެއް ފަރާތަށް އެންގި ދުވަސް (އަވަސް އަމުރެއްގެ ކުރިން ނާންގާނެ)","d","Other side told (not before an urgent order)"],
  ["#","ނިންމުން","","The decision"],["judgedAt","ނިންމި ދުވަސް","d","Decided"],["orderKind","ނެރުނު އަމުރު",DV_RESULTS,"Order made"],["untilAt","އަމުރު ހަމަވާ ދުވަސް (އަވަސް: 3 މަސް، އާންމު: 1 އަހަރު، އެންމެ ގިނަވެގެން)","d","The order ends (at most: urgent 3 months, ordinary 1 year)"],["copyAt","ކޮޕީ ފުލުހުންނަށާއި އޮތޯރިޓީއަށް ފޮނުވި ދުވަސް (44)","d","Copy sent to the police and the Authority (s.44)"],["toldAt","އަމުރު ނިސްބަތްވާ ފަރާތަށް ދީ، ކިޔައިދިން ދުވަސް (41، 43)","d","Handed and explained to the person bound (ss.41, 43)"],
  ["#","އަމުރަށްފަހު","","After the order"],["askedAt","އެދުމެއް ހުށަހެޅި ދުވަސް","d","Request filed"],["askedWhat","އެދެނީ",DV_ASKS,"Asks to"],["reviewAt","އެދުމާމެދު ނިންމި ދުވަސް","d","Request decided"],["reviewKind","ނިންމި ގޮތް",DV_REVIEW,"Decision on the request"]];
/* the two kinds of order, each with its own length and its own decisions */
{ const own=(kind,served,until)=>DATES.domviol.map(r=>r[0]==="orderKind"?[r[0],r[1],DV_RESULTS.filter(o=>o[0]===kind||o[0]==="refused"),r[3]]:r[0]==="servedOn"?["servedOn",served[0],"d",served[1]]:r[0]==="untilAt"?["untilAt",until[0],"d",until[1]]:r);
  DATES.dvperm=own("ordinary",["އަނެއް ފަރާތަށް އެންގި ދުވަސް","Other side told"],["އަމުރު ހަމަވާ ދުވަސް (އެންމެ ގިނަވެގެން 1 އަހަރު: 32)","The order ends (1 year at most: s.32)"]);
  DATES.domviol=own("urgent",["އަނެއް ފަރާތަށް އެންގި ދުވަސް (އަމުރު ނެރުމުގެ ކުރިން ނާންގާނެ)","Other side told (not before the order is made)"],["އަމުރު ހަމަވާ ދުވަސް (އެންމެ ގިނަވެގެން 3 މަސް: 38)","The order ends (3 months at most: s.38)"]); }
/* n months on, at the end of that day; a month without that day ends on its last day */
const monthsOn=(v,n)=>{ const d=addMonths(v,n); if(d) d.setHours(23,59,0,0); return d; };
const dvCap=(kind,on)=>kind==="urgent"?monthsOn(on,3):kind==="ordinary"?monthsOn(on,12):null;                       /* the longest the Act allows: ss.38(ހ), 32(ހ) */
const dvEnds=x=>["urgent","ordinary"].includes(x.orderKind)&&D(x.untilAt)&&x.reviewKind!=="ended"?cpBy(x.untilAt,0):null;
const dvAtCap=x=>{ const e=dvEnds(x), m=x.orderKind==="urgent"&&dvCap("urgent",x.judgedAt); return !!(e&&m&&dayDiff(e,m)>=0); };   /* an urgent order that runs its 3 months becomes permanent: s.38(ށ) */
const dvExtBy=x=>{ const e=x.orderKind==="ordinary"&&dvEnds(x); return e?cpBy(e,-7):null; };                         /* an extension is asked for 7 days before the end: s.32(ށ) */
const dvShort=x=>{ x=x||{}; return x.orderKind==="urgent"||((!x.orderKind||x.orderKind==="refused")&&x.askedKind==="urgent"); };   /* a temporary order: 7 days to appeal, s.283(ބ) of the Civil Procedure Act */

// Service of a copy and confirmed handover to the appellant are separate events.
for(const type of ["trial","civil","sale","gift","will","swap","divide","divh","divw","custody","childchoice","guardian","maint","marriage","paternity","divproof","divdoubt","ruju","childprot","domviol","dvperm"]){
  DATES[type].push(["reportHandedAt","އިސްތިއުނާފުކުރާ ފަރާތާ ރިޕޯޓު ހަވާލުކުރި ދުވަސް","d","Report handed to the person appealing"]);
}
DATES.trial.push(
  ["appealNoticeAt","ހައިކޯޓަށް ލިޔުމުން އެންގި ދުވަސް (198-3)","d"],
  ["trialBasis","ގާނޫނު 140 · ބަންދުގެ ހާލަތު",[["detained","60(ށ) ގެ ދަށުން ބަންދު","Detained under section 60(ށ)"],["released","ފުރަތަމަ ހާޒިރީގެ ފަހުން ދޫކޮށްލި","Released after first appearance"]]],
  ["motionDays","ހުށަހެޅުން ނިންމުމަށް ހޭދަވި ދުވަސް (141)","n"],
  ["extendedTrialBy","ކޯޓުން އިތުރުކުރި މުއްދަތު ހަމަވާ ތާރީހު (141)","d"],
  ["trialWaitFrom","ގާނޫނު 140(ނ) · 30 ދުވަސް ގުނަން ފަށާ ތާރީހު",[["prelimAt","އިބްތިދާއީ އަޑުއެހުން","Preliminary hearing"],["papersServed","ލިޔެކިޔުން ލިބުނު ދުވަސް","Receipt of papers"]]],
  ["earlyTrialRequest","އަވަހަށް ފެށުމަށް ދައުވާ ލިބޭ މީހާ އެދި ތާރީހު","d"]
);

function ageAtArrest(c,p){
  const arrest=D(c.dates.arrestedAt), birth=D(p.dob);
  if(!arrest||!birth||birth>arrest) return "unknown";
  const adult=new Date(birth);
  adult.setFullYear(adult.getFullYear()+18);
  return arrest<adult?"child":"adult";
}
function juvenileReviews(c){
  if(c.type!=="remand"||!D(c.dates.orderAt)) return [];
  return (c.parties||[]).filter(p=>p.role==="b"&&p.custody&&ageAtArrest(c,p)==="child").map(p=>{
    const order=D(c.dates.orderAt), reviewed=D(p.reviewedAt);
    const anchor=reviewed&&reviewed>=order&&reviewed<=new Date()?reviewed:order;
    return {key:"juvenileReview_"+p.id,partyId:p.id,title:t("ބަންދު މުރާޖައާކުރުން","Review continued juvenile detention")+" · "+p.name,
      due:isoDT(addD(anchor,15)),cite:"18/2019 § 59(ބ)",done:false};
  });
}
function remandAgeGroup(c){
  const ages=(c.parties||[]).filter(p=>p.role==="b").map(p=>ageAtArrest(c,p));
  if(ages.includes("child")) return "child";
  return ages.length && ages.every(age=>age==="adult")?"adult":"unknown";
}

const civOrdDays=x=>+(x||{}).notInterim?30:7;
function judgmentAppeal(c,A){
  const x=c.dates;
  if(!D(x.judgedAt)) return;
  const criminal=c.type==="trial";
  const cite=criminal?"198-3":"283";
  const dueFrom=date=>criminal?addD(D(date),60):cpaDue(date,30);
  const ordinary=dueFrom(x.judgedAt);
  const handover=D(x.reportHandedAt);
  if(!handover || dayDiff(handover,x.judgedAt)<0){
    A("appealReview",t("އިސްތިއުނާފު: ރިޕޯޓު ހަވާލުކުރި ތާރީހު ކަށަވަރުކުރޭ","Ordinary appeal limit · verify report handover"),ordinary,cite);
  } else {
    const late=dayDiff(handover,ordinary)>0;
    A("appeal",t("އިސްތިއުނާފުގެ މުއްދަތު","Appeal period"),late?dueFrom(handover):ordinary,cite+(late?"(ށ)":"(ހ)"));
  }
  if(criminal && (!handover || dayDiff(handover,ordinary)>0) && !x.appealNoticeAt && !x.appealFiledAt){
    A("appealNotice",t("ރިޕޯޓު ނުލިބޭނަމަ މުއްދަތު ހަމަވުމުގެ ކުރިން ހައިކޯޓަށް ލިޔުމުން އަންގާ","If report outstanding, notify High Court in writing before ordinary period expires"),ordinary,"198-3(ރ)");
  }
}

function trialTimingWarning(c,kind,at){
  const x=c.dates||{};
  if(c.type!=="trial" || kind!=="trial" || x.prelimConfessed || x.pleaChangedAt || x.pleaDealAt) return "";
  if(x.earlyTrialRequest && x.earlyTrialRequest<=isoD(at)) return "";
  const from=D(x[x.trialWaitFrom]);
  if(!from) return t("140(ނ): މުއްދަތު ފެށޭ ތާރީހު ބަލާ","Verify the applicable 30-day start date in Key dates (section 140).");
  const earliest=addD(from,30);
  return dayDiff(at,earliest)<0?t("140(ނ): އަވަހަށް ފެށުމަށް އެދިފައި ނުވޭ · ","No early hearing request recorded · earliest trial date ")+fD(earliest):"";
}

/* Civil Procedure Act s.424: neither the day a period starts nor the day it ends is counted, so n days
   after the 5th end on the (5+n+1)th; a period shorter than 7 days counts working days only; a period that
   ends on a holiday ends on the next working day */
function cpaDue(from,n){ const d0=D(from); if(!d0) return null; let d=n<7? addWD(d0,n+1): addD(d0,n+1); while(isOff(d)) d=addD(d,1); d.setHours(23,59,0,0); return d; }
/* "at least n days before": neither the day it is done nor the day of the hearing counts; moved back off a holiday */
function cpaBefore(at,n){ const d0=D(at); if(!d0) return null; let d=addD(d0,-(n+1)); while(isOff(d)) d=addD(d,-1); d.setHours(23,59,0,0); return d; }
/* months, as the calendar has them (s.424(ހ)(4)) */
function cpaMonths(from,m){ const d=addMonths(from,m); while(isOff(d)) d.setDate(d.getDate()+1); d.setHours(23,59,0,0); return d; }
/* judgment, its report and the appeal: the same for civil and family cases */
function cpaJudgment(c,x,A,M){
  if(x.closedAt&&!x.judgedAt){
    if(!x.judgDateSetAt) A("judgDate","ހުކުމްކުރާނެ ތާރީހު ޚަސްމުންނަށް އަންގަންވީ (3 ދުވަސް)",cpaDue(x.closedAt,3),M+"259(ށ)");
    A("judg","ހުކުމްކުރަންވީ އެންމެ ފަސްވެގެން (30 ދުވަސް)",cpaDue(x.closedAt,30),M+"259(ނ)"); }
  if(x.judgedAt&&!x.reportAt) A("report","ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ޚަސްމުންނަށް ފޮނުވަންވީ (15 ދުވަސް)",cpaDue(x.judgedAt,15),M+"269(ރ)");
  judgmentAppeal(c,A);
}
/* carrying out a judgment: the Act's chapter 32, each limit from the date it runs from, until its answer is recorded */
function cpaEnforce(x,A,M){
  const E=(k,from,n,title,ci,until)=>{ if(x[from]&&!(until&&x[until])) A(k,title,cpaDue(x[from],n),M+ci); };
  E("exempt","exemptDecAt",3,"ހިފެހެއްޓުމުން އިސްތިސްނާވާ މުދަލާމެދު ނިންމުން މުރާޖައާކުރަން އެދެވޭނީ (3 ދުވަސް)","371(ބ)");
  E("stop5","seizeDecAt",5,"މަސްލަހަތު އޮތް ފަރާތަކުން ހިފެހެއްޓުން / ވިއްކުން ހުއްޓުވަން އެދެވޭނީ (5 ދުވަސް)","383(ނ)");
  if(x.seizedAt&&!x.soldAt&&!x.privateSaleAt) A("own2m","ދަރަނިވެރިޔާ އަމިއްލައަށް މުދާ ވިއްކުމަށް ލިބޭ މުއްދަތު (2 މަސް)",cpaMonths(x.seizedAt,2),M+"375(ހ)");
  E("stop15","seizedAt",15,"ހިފެހެއްޓުމުގެ ނޯޓިސް ލިބުނު ފަރާތަކުން ވިއްކުން ހުއްޓުވަން އެދެވޭނީ (15 ދުވަސް)","383(ބ)","soldAt");
  E("privObj","privSaleNoticeAt",10,"ދަރަނިވެރިޔާ ވިއްކާ އަގަށް އިއުތިރާޒުކުރެވޭނީ (10 ދުވަސް)","375(ނ)","privateSaleAt");
  E("privPay","privateSaleAt",5,"ވިއްކި މުދަލުގެ އަގު ކޯޓާ ހަވާލުކުރަންވީ (5 ދުވަސް)","375(ރ)","saleMoneyAt");
  if(x.evictAt) A("evict","ތަން ހުސްކުރުމުގެ ނޯޓިސް ދަރަނިވެރިޔާއަށް ދޭންވީ (30 ދުވަސް ކުރިން)",cpaBefore(x.evictAt,30),M+"376(ހ)");
  E("garnSt","garnNoticeAt",10,"ގާނިޝީ ބަޔާން ހުށަހަޅަންވީ / އާމްދަނީގެ ފައިސާ ކޯޓަށް ދައްކަންވީ (10 ދުވަސް)","377(ށ)، (އ)","garnStatementAt");
  E("garnObj","garnStatementAt",15,"ގާނިޝީގެ ބަޔާނަށް އިއުތިރާޒުކުރެވޭނީ (15 ދުވަސް)","377(ރ)");
  E("stopDec","stopAppAt",15,"ހިފެހެއްޓުން / ވިއްކުން ހުއްޓުވަން އެދުމާމެދު ކޯޓުން ނިންމަންވީ (15 ދުވަސް)","384(އ)","stopDecAt");
  if(x.saleAt&&!x.soldAt) A("saleNotice","މުދާ ވިއްކާލުމުގެ ނޯޓިސް އާންމުކުރަންވީ (30 ދުވަސް ކުރިން)",cpaBefore(x.saleAt,30),M+"385(ވ)");
  E("agentCompl","agentDecAt",10,"ވިއްކާ ފަރާތުގެ ނިންމުމާމެދު ކޯޓަށް ޝަކުވާ ހުށަހެޅޭނީ (10 ދުވަސް)","385(މ)");
  E("buyer","soldAt",10,"ގަތް ފަރާތުގެ މައްޗަށް ގަނެވިއްކުން ތަންފީޒުކުރުމުގެ އަމުރަށް އެދެވޭނީ (10 ދުވަސް)","385(ޏ)");
  E("annul","soldAt",20,"ގަނެވިއްކުން ބާތިލުކުރަން އެދެވޭނީ (20 ދުވަސް)","385(ޑ)","annulAppAt");
  E("annulDec","annulAppAt",15,"ގަނެވިއްކުން ބާތިލުކުރަން އެދުމާމެދު ކޯޓުން ނިންމަންވީ (15 ދުވަސް)","385(ޒ)","annulDecAt");
  if(x.saleFailedAt&&!x.soldAt){ A("resale3","ވިއްކުމުގެ އިޖުރާއަތު ތަކުރާރުކުރެވޭނީ މި ތާރީހުން ފެށިގެން (3 މަސް)",cpaMonths(x.saleFailedAt,3),M+"385(ތ)"); A("resale6","ވިއްކުމުގެ އިޖުރާއަތު ތަކުރާރުކުރަންވީ މި ތާރީހުގެ ކުރިން (6 މަސް)",cpaMonths(x.saleFailedAt,6),M+"385(ތ)"); }
  E("paidCompl","paidNoticeAt",15,"ދަރަނި ދައްކައި ހަލާސްވިކަމުގެ ނޯޓިހަށް ޝަކުވާ ހުށަހެޅޭނީ (15 ދުވަސް)","386(ޅ)","paidComplAt");
  E("paidDec","paidComplAt",15,"ޝަކުވާއާމެދު ކޯޓުން ނިންމަންވީ (15 ދުވަސް)","386(ޅ)","paidComplDecAt");
}
/* statutory deadlines worked out from the case dates */
function deadlines(c){ const out=lawDeadlines(c); return c.group==="civ"?civDeadlines(c,out):out; }
function lawDeadlines(c){
  const x=c.dates||{}, out=[], A=(key,title,due,cite)=>{ if(due&&!isNaN(due)) out.push({key,title,due:isoDT(due),cite,done:!!(c.doneDl||{})[key]}); };
  const type=c.type;
  if(type==="trial"){
    if(x.papersServed && !x.prelimConfessed && !x.pleaChangedAt && !x.pleaDealAt && !x.closedAt){
      const period={detained:70,released:90}[x.trialBasis];
      const motionHistory=(c.apps||[]).some(a=>a.kind==="ptm");
      const excluded=motionHistory && (x.motionDays==null || x.motionDays==="")?NaN:Number(x.motionDays||0);
      if(period && Number.isSafeInteger(excluded) && excluded>=0 && Number.isFinite(addD(D(x.papersServed),period+excluded).getTime())){
        const due=addD(D(x.papersServed),period+excluded);
        const extended=D(x.extendedTrialBy);
        A("start",t("ޝަރީއަތް ފަށަންވީ މުއްދަތު","Latest trial start"),extended>due?extended:due,"140–141");
      } else {
        A("trialBasisReview",t("ގާނޫނު 140–141: ބަންދުގެ ހާލަތާއި ދުވަސް އަދަދު ބަލާ","Verify detention basis and excluded days"),D(x.papersServed),"140–141");
      }
    }
    if(x.prelimAt&&x.prelimConfessed&&!x.judgedAt) A("exp","އަވަސްނިޔާގެ ޝަރީއަތް",addWD(D(x.prelimAt),5),"ގާނޫނު 139(ށ)؛ ގަވާއިދު 122");
    if(x.pleaDealAt&&!x.judgedAt&&!x.guiltAt) A("deal5","އިއުތިރާފުގެ އެއްބަސްވުމާއެކު ޝަރީއަތުގެ އަޑުއެހުން (5 މަސައްކަތު ދުވަސް)",addWD(D(x.pleaDealAt),5),"ގަވާއިދު 112");
    if(x.pleaChangedAt&&!x.judgedAt&&!x.guiltAt) A("chg5","އިއުތިރާފުވުމުން އަވަސްނިޔާގެ ޝަރީއަތް (5 މަސައްކަތު ދުވަސް)",addWD(D(x.pleaChangedAt),5),"ގާނޫނު 162؛ ގަވާއިދު 122");
    if(x.guiltAt&&!x.judgedAt) A("sent10","އަދަބު ކަނޑައަޅައި ހުކުމްކުރަންވީ (10 މަސައްކަތު ދުވަސް)",addWD(D(x.guiltAt),10),"ގަވާއިދު 123(ކ)");
    if(x.appealFiledAt) A("hcfile","އިސްތިއުނާފުގެ ފައިލު ހައިކޯޓަށް ފޮނުވަންވީ (7 ދުވަސް)",addD(D(x.appealFiledAt),7),"ގަވާއިދު 168");
    if(x.ptmBy&&!x.closedAt) A("ptm","ކުރިން ހުށަހަޅާ ހުށަހެޅުމުގެ މުއްދަތު",D(x.ptmBy),"ގަވާއިދު 117");
    if(x.detainOrderAt&&!x.judgedAt){ const r=addD(D(x.detainOrderAt),30); A("review","ބަންދު މުރާޖައާކުރުން",r,"ގާނޫނު 60(ވ)؛ ގަވާއިދު 143"); A("reviewPG","ޕްރޮސިކިއުޓަރ ޖެނެރަލް މުރާޖައާއަށް ހުށަހަޅަންވީ (7 ދުވަސް ކުރިން)",addD(r,-7),"ގަވާއިދު 144"); }
    if(x.closedAt&&!x.judgedAt) A("judg","ހުކުމްކުރަންވީ (30 ދުވަސް)",addD(D(x.closedAt),30),"ގާނޫނު 151(ބ)؛ ގަވާއިދު 137");
    judgmentAppeal(c,A);
  } else if(type==="remand"){
    out.push(...juvenileReviews(c));
    if(x.arrestedAt&&!x.orderAt){
      const age=remandAgeGroup(c);
      const adultOrder=age==="adult" && +x.arrestForCourt;
      const hours=adultOrder?72:24;
      const title=t("ފަނޑިޔާރެއްގެ ކުރިމަތިގައި ހާޒިރުކުރުން","Produce before judge")+" · "+hours+" h";
      const verify=age==="unknown" && +x.arrestForCourt;
      A("produce",title+(verify?t(" · އުމުރު ބަލާ"," · verify age at arrest"):""),addH(D(x.arrestedAt),hours),adultOrder?"40(އ)":age==="child"?"18/2019 · 58-1":"58 / 18/2019 · 58-1");
    }
    { const lim=remandLimit(x); if(lim&&+x.detainDays>lim.days) A("over15","ބަންދުގެ މުއްދަތު "+lim.days+" ދުވަހަށްވުރެ ދިގު: ބަލަންޖެހޭ",new Date(),lim.cite); }
    if(x.basis==="60sh"&&x.orderAt){ const r=addD(D(x.orderAt),30); A("review30","ބަންދު މުރާޖައާކުރުން (30 ދުވަސް)",r,"ގާނޫނު 60(ވ)"); }
    if(x.courtAt&&!x.orderAt) A("court24","ކޯޓުގައި 24 ގަޑިއިރު ހަމަވުން",addH(D(x.courtAt),24),"ގަވާއިދު 9");
    if(x.detainFrom&&x.detainDays) A("end","ބަންދުގެ މުއްދަތު ހަމަވުން",new Date(addD(D(x.detainFrom),+x.detainDays).getTime()-60000),"ކޯޓު އަމުރު");
    if(x.orderAt) A("appeal","އަމުރާމެދު އިސްތިއުނާފު (10 ދުވަސް)",addD(D(x.orderAt),10),"ގާނޫނު 198-3");
  } else if(type==="review"){
    if(x.lastOrderAt&&!x.orderAt){ const r=addD(D(x.lastOrderAt),30); A("review","ބަންދު މުރާޖައާކުރުން",r,"ގާނޫނު 60(ވ)"); }
    if(x.orderAt) A("appeal","ނިންމުމާމެދު އިސްތިއުނާފު (10 ދުވަސް)",addD(D(x.orderAt),10),"ގާނޫނު 198-3");
  } else if(type==="civil"||UNC_TYPES.includes(type)){
    const M="މަދަނީ އިޖުރާއަތު ";
    const unc=+x.uncontested||UNC_TYPES.includes(type); /* tharika and the transfers of ownership are filed as uncontested matters (Ch.15) */
    if(isTransfer(type)&&x.annAt&&!x.judgedAt) A("trAnn","އިއުލާނުގެ މުއްދަތު ހަމަވުން (މަސައްކަތު 7 ދުވަސް)",addWD(D(x.annAt),7),"2022/R-105 · 107");
    if(type==="will"&&x.deathAt&&!x.filedOn&&!x.judgedAt) A("will60",t("ވަސިއްޔަތުގެ ދައުވާ ކޯޓަށް ހުށަހަޅަންވީ (މަރުވިތާ 60 ދުވަސް)","The claim on the will must reach the court (60 days from the death)"),cpBy(x.deathAt,60),M+"68");
    /* pleadings */
    if(unc){ if(x.servedOn&&!x.ackAt) A("ack170","ދައުވާ ފޯމާ ހަވާލުވިކަން އަންގާ ލިޔުން ހުށަހަޅަންވީ (14 ދުވަސް)",cpaDue(x.servedOn,14),M+"170"); }
    else if(x.servedOn&&!x.defenceAt&&!x.defaultReqAt&&!x.admitAt&&!x.judgedAt){ const n=(x.ackAt?28:14)+(+x.servedAbroad?14:0);
      A("defence","ދައުވާއަށް ރައްދު / ދިފާއު ހުށަހަޅަންވީ ("+n+" ދުވަސް)",cpaDue(x.servedOn,n),M+(x.ackAt?"142(ހ)(2)":"103، 142(ހ)(1)")+(+x.servedAbroad?"، 142(ށ)":""));
      const lapse=addMonths(cpaDue(x.servedOn,n),6);
      A("nodef","ދިފާއު ހުށަނާޅައި 6 މަސް: ދައުވާ ކުރިއަށް ނުގެންދެވޭނެ",lapse,M+"150(ހ)(1)"); }
    if(x.ackAt&&!x.defenceAt&&!unc) A("juris","ކޯޓުގެ އިޚްތިސާސާމެދު ސުވާލު އުފައްދަންވީ (14 ދުވަސް)",cpaDue(x.ackAt,14),M+"106(ނ)، 110(ރ)");
    if(x.defenceCopyAt&&!x.defReplyAt&&!x.trackAt&&!x.closedAt&&!x.judgedAt) A("defreply","ދިފާއުގެ ރައްދުގައި ޖަވާބު ހުށަހަޅާނަމަ (14 ދުވަސް)",cpaDue(x.defenceCopyAt,14),M+"146");
    if(x.counterAt&&!x.counterServedAt) A("counter","ރައްދު ދައުވާ / އިތުރު ދައުވާ ކޯޓުން ފޮނުވަންވީ (14 ދުވަސް)",cpaDue(x.counterAt,14),M+"158(ނ)");
    /* settling the dispute */
    if(x.adrFrom&&!x.adrEnd) A("adr","ކޯޓުން ބޭރުގައި ހައްލުކުރުމަށް ދިން މުއްދަތު (30 ދުވަސް)",cpaDue(x.adrFrom,30),M+"186(ށ)");
    if(x.mediateFrom&&!x.mediateFirstAt) A("mediate","ހައްލުކުރުމުގެ ފުރަތަމަ ބައްދަލުވުން ބާއްވަންވީ (7 ދުވަސް)",cpaDue(x.mediateFrom,7),M+"190(ށ)");
    /* the fast track's timetable, counted from the notice of the track */
    if(x.trackAt&&!x.closedAt&&trackKey(c)==="civ-fast"){ const by=cpaDue(x.trackAt,56);
      A("fast8","ޝަރީއަތުގެ އަޑުއެހުން ބާއްވަންވީ އެންމެ ފަސްވެގެން (އިރުޝާދު ދީގެން 8 ހަފްތާ)",by,M+"216(ނ)");
      if(x.finalAt&&D(x.finalAt)>by) A("fast8late","ތާވަލުކުރި ފަހު އަޑުއެހުން 8 ހަފްތާއަށްވުރެ ފަހުން: ތާރީހު ބަދަލުކުރަން ޖެހޭ",new Date(),M+"216(ނ)"); }
    /* notices before hearings */
    if(x.summaryAt) A("sumNotice","ޝަރީއަތް ހިންގުމަކާ ނުލައި ނިންމުމުގެ އަޑުއެހުމުގެ ނޯޓިސް ދޭންވީ (14 ދުވަސް ކުރިން)",cpaBefore(x.summaryAt,14),M+"165(ނ)");
    if(x.finalAt&&!x.closedAt){ A("finalNotice","ޝަރީއަތުގެ ފަހު އަޑުއެހުމުގެ ނޯޓިސް ދޭންވީ (21 ދުވަސް ކުރިން)",cpaBefore(x.finalAt,21),M+"208(އ)، 209(ނ)(1)");
      A("bundle","ޝަރީއަތަށް ބޭނުންވާ ލިޔެކިޔުން ޚަސްމުން ބަދަލުކުރަންވީ (14 ދުވަސް ކުރިން)",cpaBefore(x.finalAt,14),M+"208(ށ)"); }
    cpaJudgment(c,x,A,M);
    if(x.judgedAt&&+x.moneyJudg&&!x.enforcedAt) A("enforce","ފައިސާގެ ހުކުމް ތަންފީޒުކޮށް ނިންމަންވީ (14 ދުވަސް)",cpaDue(x.judgedAt,14),M+"264(ހ)");
    cpaEnforce(x,A,M);
    if(x.judgedAt&&+x.absentJudg) A("setaside","ޣައިރު ހާޒިރުގައި ކުރި ހުކުމް ބާތިލުކުރަން އެދެވޭނީ (14 ދުވަސް)",cpaDue(x.judgedAt,14),M+"213(ށ)");
  } else if(type==="childprot"){
    const M="ކުޑަކުދިންގެ ހައްގު ";
    if(!x.judgedAt){
      if(x.takenAt&&!x.filedOn) A("cpFile",t("ކުއްޖާގެ މައްސަލަ ދައުލަތުން ކޯޓަށް ހުށަހަޅަންވީ (5 ދުވަސް)","The State must apply to the court (5 days)"),cpBy(x.takenAt,5),M+"89(ހ)");
      if(x.filedOn&&(x.takenAt||["protect","super"].includes(x.askedKind))) A("cpDecide",t("ކޯޓުން ނިންމަންވީ އެންމެ ފަސްވެގެން (7 ދުވަސް)","The court must decide (7 days)"),cpBy(x.filedOn,7),M+"89(ނ)");
      if(x.filedOn&&!x.reportAskedAt&&!x.reportInAt) A("cpReport",t("ވެލްފެއަރ ރިޕޯޓަކަށް އެންގުން","Ask for the welfare report"),cpBy(x.filedOn,0),M+"127");
    } else {
      const made=x.orderKind&&x.orderKind!=="refused";
      if(made&&!x.copyAt) A("cpCopy",t("މައިންބަފައިންނަށް އަމުރުގެ ކޮޕީ ދީ، އިސްތިއުނާފުގެ ހައްގު ކިޔައިދިނުން (ލަސްނުކޮށް)","Give the parents a copy and explain the right of appeal (without delay)"),cpBy(x.judgedAt,0),M+(x.orderKind==="assess"?"86":"94"));
      const end=cpEnds(x); if(end) A("cpEnd",t("އެސެސްމަންޓު އަމުރު ހަމަވުން","The assessment order ends"),end,M+(+x.extDays?"84":"83"));
      if(made&&x.nextReportAt) A("cpWatch_"+x.nextReportAt,t("މޮނިޓަރކުރުމުގެ ރިޕޯޓު ކޯޓަށް ލިބެންވީ","Monitoring report due to the court"),cpBy(x.nextReportAt,0),M+"93(ށ)");
    }
    judgmentAppeal(c,A);
  } else if(dvCase(c)){
    const M="ގެވެށި އަނިޔާ ", made=x.orderKind&&x.orderKind!=="refused", from=x.reviewAt||x.judgedAt;
    if(!x.judgedAt){
      if(x.filedOn&&x.askedKind==="urgent") A("dvNow",t("އަވަސް އަމުރާމެދު ނިންމުން (ލަސްނުކޮށް)","Decide the urgent order (without delay)"),cpBy(x.filedOn,0),M+"37");
    } else {
      if(made&&!x.copyAt) A("dvCopy",t("އަމުރުގެ ކޮޕީ ފުލުހުންނަށާއި ފެމިލީ ޕްރޮޓެކްޝަން އޮތޯރިޓީއަށް ފޮނުވުން","Send a copy to the police and the Family Protection Authority"),cpBy(from,0),M+"44");
      if(made&&!x.toldAt) A("dvTell",t("އަމުރު ނިސްބަތްވާ ފަރާތާ އަމުރު ހަވާލުކޮށް، ނަތީޖާއާއި ހައްގުތައް ކިޔައިދިނުން","Hand the order to the person bound, and explain the consequences and their rights"),cpBy(from,0),M+"41، 43");
      const end=dvEnds(x), last=dvExtBy(x);
      if(end&&x.askedAt&&!x.reviewAt) A("dvReq",t("ހުށަހެޅި އެދުމާމެދު ނިންމުން (އަމުރު ހަމަވުމުގެ ކުރިން)","Decide the request (before the order ends)"),end,M+(x.orderKind==="urgent"?"41(ށ)":x.askedWhat==="extend"?"32(ށ)":"33، 34"));
      if(last&&!(x.askedWhat==="extend"&&x.askedAt&&!x.reviewAt)) A("dvExt",t("މުއްދަތު އިތުރުކުރުމަށް އެދެވޭ ފަހު ދުވަސް (ހަމަވުމުގެ 7 ދުވަސްކުރިން)","Last day to ask for an extension (7 days before the end)"),last,M+"32(ށ)");
      if(end) A("dvEnd",dvAtCap(x)?t("އަވަސް އަމުރުގެ 3 މަސް ހަމަވުން: ނިމުމަކަށް ނުގެންނަނަމަ ދާއިމީ އަމުރަކަށްވޭ","The urgent order's 3 months end: unless ended, it becomes permanent"):t("އަމުރުގެ މުއްދަތު ހަމަވުން","The order ends"),end,M+(dvAtCap(x)?"38(ށ)":x.orderKind==="urgent"?"38(ހ)":"32(ހ)"));
    }
    if(x.judgedAt&&dvShort(x)) A("appeal",t("އަވަސް އަމުރާމެދު އިސްތިއުނާފު (7 ދުވަސް)","Appeal on the urgent order (7 days)"),cpaDue(from,7),"މަދަނީ އިޖުރާއަތު 283(ބ)");
    else if(x.reviewAt) A("appeal",t("އެދުމާމެދު ނިންމި ގޮތުގެ އިސްތިއުނާފު (30 ދުވަސް)","Appeal of the decision on the request (30 days)"),cpaDue(x.reviewAt,30),"މަދަނީ އިޖުރާއަތު 283(ހ)");
    else judgmentAppeal(c,A);
  } else if(type==="famtemp"){
    const M="2022/G-26 ";
    if(x.filedOn&&!x.judgedAt) A("ftNow",t("ވަގުތީ އަމުރާމެދު ނިންމުން (ލަސްނުކޮށް)","Decide the temporary order (without delay)"),cpBy(x.filedOn,0),M+"72، 73");
    if(x.judgedAt&&x.ftResult==="given"&&!x.toldAt) A("ftTell",t("އަމުރު އަނެއް ފަރާތާ ހަވާލުކުރުން","Hand the order to the other side"),cpBy(x.judgedAt,0),M+"73(ރ)");
    if(x.askedAt&&!x.reviewAt) A("ftReview",t("މުރާޖައާކުރަން އެދުމާމެދު ނިންމުން","Decide the request for a review"),cpBy(x.askedAt,0),M+"73(ރ)، (ބ)");
    if(x.ftResult==="given"&&x.untilAt) A("ftEnd",t("ވަގުތީ އަމުރުގެ މުއްދަތު ހަމަވުން","The temporary order ends"),cpBy(x.untilAt,0),M+"71(އ)");
    /* rule 71(ވ) gives the right without a period; the Civil Procedure Act gives 7 days for an interim order */
    if(x.judgedAt) A("appeal",t("ވަގުތީ އަމުރާމެދު އިސްތިއުނާފު (7 ދުވަސް)","Appeal of the temporary order (7 days)"),cpaDue(x.reviewAt||x.judgedAt,7),M+"71(ވ)؛ މަދަނީ އިޖުރާއަތު 283(ބ)");
  } else if(dpCase(c)){
    const M="މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު ";
    if(x.saidAt&&!x.filedOn&&!x.judgedAt) A("dpTell",t("ވަރިކުރިކަން ކޯޓަށް އަންގަންވީ (3 ދުވަސް)","The court must be told of the divorce (3 days)"),cpBy(x.saidAt,3),M+"84(ރ)");
    if(x.dpKind==="ruju"&&x.iddahEnd&&!x.judgedAt) A("dpIddah",t("ރުޖޫއައާމެދު ނިންމަންވީ (އިއްދަ ނިމުމުގެ ކުރިން)","Decide on the ruju (before the waiting period ends)"),cpBy(x.iddahEnd,0),M+"89، 90");
    if(dpProved(x)&&!x.certAt) x.certAskedAt? A("dpCert",t("ވަރީގެ ސެޓުފިކެޓު ދޫކުރަންވީ (10 ދުވަސް)","Issue the divorce certificate (10 days)"),cpBy(x.certAskedAt,10),M+"87(ހ)"): x.judgedAt&&A("dpCertAsk",t("ވަރީގެ ސެޓުފިކެޓަށް އެދެންވީ (7 ދުވަސް)","They must ask for the divorce certificate (7 days)"),cpBy(x.judgedAt,7),M+"87(ހ)");
    cpaJudgment(c,x,A,"މަދަނީ އިޖުރާއަތު ");
  } else if(TYPES[type]&&TYPES[type].g==="fam"){
    if(x.reconFrom&&!x.reconAt) A("recon","ސުލްހަ ކުރުމުގެ މަސައްކަތް ނިންމަންވީ (3 މަސް)",addMonths(x.reconFrom,3),"އާއިލާ 25(ހ)");
    cpaJudgment(c,x,A,"މަދަނީ އިޖުރާއަތު ");
    cpaEnforce(x,A,"މަދަނީ އިޖުރާއަތު ");
  } else if(type==="civorder"||type==="civtemp"){
    if(type==="civtemp"&&x.orderAt&&+x.beforeClaim&&!x.hearFrom) A("ctHear",t("މައި މައްސަލައިގެ އަޑުއެހުން ފަށަންވީ (އެއް މަސް)","Hearings of the claim must begin (one month)"),addMonths(x.orderAt,1),"މަދަނީ އިޖުރާއަތު 243(ރ)");
    if(type==="civtemp"&&x.orderAt&&x.untilAt) A("ctEnd",t("ވަގުތީ އަމުރުގެ މުއްދަތު ހަމަވުން","The interim order ends"),cpBy(x.untilAt,0),"މަދަނީ އިޖުރާއަތު 240(ށ)");
    if(x.appliedAt&&!x.orderAt) A("decide","އަމުރާމެދު ގޮތެއް ނިންމަންވީ (14 ދުވަސް)",cpaDue(x.appliedAt,14),"މަދަނީ އިޖުރާއަތު 240(ހ)");
    /* an interim order: 7 days; any other civil order: 30 (s.280(ހ)(2), s.283(ބ)) */
    if(x.orderAt){ const n=civOrdDays(x); A("appeal",n===7?t("ވަގުތީ އަމުރާމެދު އިސްތިއުނާފު (7 ދުވަސް)","Appeal of an interim order (7 days)"):t("އަމުރާމެދު އިސްތިއުނާފު (30 ދުވަސް)","Appeal of the order (30 days)"),cpaDue(x.orderAt,n),"މަދަނީ އިޖުރާއަތު 283"+(n===7?"(ބ)":"(ހ)")); }
  } else {
    if(type==="order"&&+x.travelBan===1&&x.appliedAt&&!x.orderAt) A("ban24","ފުރުން މަނާކުރުމާމެދު ނިންމަންވީ (24 ގަޑިއިރު)",addH(D(x.appliedAt),24),"ގާނޫނު 75(ޅ)");
    if(type==="order"&&+x.travelBan===1&&x.orderAt&&!x.banCopyAt) A("banCopy","ފުރުން މަނާކުރި އަމުރުގެ ކޮޕީ އެ މީހަކަށް ފޮނުވަންވީ (24 ގަޑިއިރު)",addH(D(x.orderAt),24),"ގާނޫނު 75(އ)");
    if(type==="order"&&+x.travelBan===1&&x.orderAt&&+x.banDays) A("banEnd","ފުރުން މަނާކުރި މުއްދަތު ހަމަވުން",addD(D(x.orderAt),+x.banDays),"ގާނޫނު 75(ރ)(4)");
    if((type==="arrest"||type==="search")&&x.orderAt&&x.untilAt&&!x.doneAt) A("ordEnd",type==="arrest"?t("ހައްޔަރުކުރުމުގެ އަމުރުގެ މުއްދަތު ހަމަވުން","The arrest order ends"):t("ފާސްކުރުމުގެ އަމުރުގެ މުއްދަތު ހަމަވުން","The search order ends"),cpBy(x.untilAt,0),"ގާނޫނު "+(type==="arrest"?"41(ނ)":"32(ޅ)"));
    if(x.orderAt) A("appeal","އަމުރާމެދު އިސްތިއުނާފު (10 ދުވަސް)",addD(D(x.orderAt),10),(type==="contempt"?"ކޯޓުތަކުގެ ގާނޫނު 88 · ":"")+"ގާނޫނު 198-3");
  }
  (c.manualDl||[]).forEach(m=>out.push({key:"m_"+m.id,title:m.title,due:m.due,cite:m.cite||"",manual:true,done:!!m.done}));
  return out.sort((a,b)=>D(a.due)-D(b.due));
}

/* ---------- store: db (private to the magistrate) with a local fallback ---------- */
/* public holidays: provisional dates, to be checked against the government's announcement (Settings) */
const HOLIDAYS_SEED=[
 ["2026-01-01","އަހަރުގެ ފުރަތަމަ ދުވަސް"],["2026-02-18","ރަމަޒާން މަހުގެ ފުރަތަމަ ދުވަސް",1],["2026-03-20","ފިތުރު އީދު",1],["2026-03-21","ފިތުރު އީދު",1],["2026-03-22","ފިތުރު އީދު",1],
 ["2026-05-01","ބައިނަލްއަގްވާމީ ޒަވާނުންގެ ދުވަސް"],["2026-05-26","ހައްޖުވެރިންގެ ދުވަސް",1],["2026-05-27","އީދުލްއަޒްހާ",1],["2026-05-28","އީދުލްއަޒްހާ",1],["2026-05-29","އީދުލްއަޒްހާ",1],["2026-05-30","އީދުލްއަޒްހާ",1],
 ["2026-06-16","ހިޖުރީ އަހަރުގެ ފުރަތަމަ ދުވަސް",1],["2026-07-26","މިނިވަން ދުވަސް"],["2026-07-27","މިނިވަން ދުވަހުގެ ބަދަލު ބަންދު"],["2026-08-14","ގައުމީ ދުވަސް",1],["2026-08-25","މައުލޫދު",1],["2026-09-12","ދިވެހިން އިސްލާމްވި ދުވަސް",1],
 ["2026-11-03","ނަސްރުގެ ދުވަސް"],["2026-11-11","ޖުމްހޫރީ ދުވަސް"],
 ["2027-01-01","އަހަރުގެ ފުރަތަމަ ދުވަސް"],["2027-02-08","ރަމަޒާން މަހުގެ ފުރަތަމަ ދުވަސް",1],["2027-03-10","ފިތުރު އީދު",1],["2027-03-11","ފިތުރު އީދު",1],["2027-03-12","ފިތުރު އީދު",1],
 ["2027-05-01","ބައިނަލްއަގްވާމީ ޒަވާނުންގެ ދުވަސް"],["2027-05-16","ހައްޖުވެރިންގެ ދުވަސް",1],["2027-05-17","އީދުލްއަޒްހާ",1],["2027-05-18","އީދުލްއަޒްހާ",1],["2027-05-19","އީދުލްއަޒްހާ",1],["2027-05-20","އީދުލްއަޒްހާ",1],
 ["2027-06-06","ހިޖުރީ އަހަރުގެ ފުރަތަމަ ދުވަސް",1],["2027-07-26","މިނިވަން ދުވަސް"],["2027-07-27","މިނިވަން ދުވަހުގެ ބަދަލު ބަންދު"],["2027-08-04","ގައުމީ ދުވަސް",1],["2027-08-15","މައުލޫދު",1],["2027-09-03","ދިވެހިން އިސްލާމްވި ދުވަސް",1],
 ["2027-11-03","ނަސްރުގެ ދުވަސް"],["2027-11-11","ޖުމްހޫރީ ދުވަސް"]
].map(([d,n,v])=>({d,n:DVU(n),verify:!!v}));
/* an AI draft: its text is stored now, and joins the case's documents on approval */
async function inboxDoc(c,title,kind,text){
  const docId=uid(); await putDocText(docId,c.id,text,[]);
  const it=await inboxPut({caseId:c.id,kind:"doc",title,docKind:kind,docId});
  toast(t("އޭއައި ލިޔުނު ޑްރާފްޓު ކަށަވަރުކުރުމަށް ހުށަހަޅައިފި.","The AI draft is in the inbox for your approval."));
  return it;
}

/* ---------- case numbers: one running number for every kind, restarting each year, in the court's ICMS style (2026-F10C-CIV-65) ---------- */
const NO_CODES={crim:"CRI",ord:"ORD",civ:"CIV",fam:"FAM"};
const noCode=g=>((Store.settings.noCodes||{})[g]||NO_CODES[g]||"CIV").toUpperCase();
const courtCode=()=>(Store.settings.courtCode||"F10C").toUpperCase();
function noParts(no){ const s=String(no||"").trim();
  let m=s.match(/^(\d{4})-[A-Z0-9]+-[A-Z]+-(\d+)$/i); if(m) return {y:+m[1],n:+m[2]};
  m=s.match(/^(\d{4})\/(\d{4})$/); if(m) return {y:+m[2],n:+m[1]};
  return null; }
function nextNo(g){
  const y=new Date().getFullYear();
  const used=Store.cases.map(c=>{ const p=noParts(c.no); return p&&p.y===y?p.n:0; });
  const n=Math.max(Store.settings.counters&&Store.settings.counters["Q"+y]||0,...used,0)+1;
  return y+"-"+courtCode()+"-"+noCode(g||"crim")+"-"+n;
}
async function claimNo(c){ const p=noParts(c.no); if(p){ Store.settings.counters=Store.settings.counters||{}; const k="Q"+p.y; if((Store.settings.counters[k]||0)<p.n){ Store.settings.counters[k]=p.n; await saveSettings(); } } }
function newCase(type){
  const g=TYPES[type].g, st=STAGES[g][0][0];
  return {id:uid(),type,group:g,no:nextNo(g),noTemp:true,title:"",partyA:"",partyB:"",offence:"",laws:"",summary:"",inCustody:false,stage:st,status:"open",
    kindSet:1,dates:KIND_OF_TYPE[type]?{[KIND_OF_TYPE[type][0]]:KIND_OF_TYPE[type][1]}:{},fields:{},findings:{},hearings:[],docs:[],files:[],timeline:[{at:isoDT(new Date()),text:"މައްސަލަ ރަޖިސްޓަރީކުރީ"}],manualDl:[],doneDl:{},prec:[],chat:[],parties:[],charges:[],evidence:[],apps:[],orders:[],recusals:[],
    proc:{track:null,from:st,recs:{}},format:"",created:isoDT(new Date())};
}
const caseById=id=>Store.cases.find(c=>c.id===id);
const kindOf=c=>TYPES[c.type]||TYPES.trial;

/* ---------- reference data (loaded on demand) ---------- */
let RULES=null, CASELAW=null, ACTS=null;
/* one download per file: callers that ask while it is still coming share it; after a failure the next call tries again */
const LOADING={};
const once=(k,f)=>LOADING[k]||(LOADING[k]=f().catch(e=>{ delete LOADING[k]; throw e; }));
const getJSON=f=>once(f,()=>fetch(f).then(r=>{ if(!r.ok) throw new Error(f); return r.json(); }));
const loadRules=()=>RULES? Promise.resolve(RULES): getJSON("rules.json").then(j=>RULES=j);
const LIBS={};
const hayOf=c=>DVN([c.cite,c.no,c.parties,(c.t||[]).join(" "),c.outcome,c.question,c.facts,(c.hn||[]).map(x=>Array.isArray(x)?x[1]:(x&&x.t)||"").join(" ")].join(" "));
const normHn=c=>{ c.hn=(c.hn||[]).map(x=>Array.isArray(x)?x:[(x&&x.p)||"",(x&&x.t)||""]); return c; };
/* two libraries: criminal (caselaw.json) and civil (civ/caselaw.json), each with its generated Saeed Lex list behind it
   (caselaw-more.json, civ/caselaw-more.json). g: "civ" or anything else for criminal */
const caseKey=x=>String(x.no||x.cite||"").replace(/\s+/g,"").toUpperCase();
const loadCaselaw=g=>{ const k=g==="civ"?"civ":"crim"; return once("caselaw:"+k,()=>{
  const more=fetch(k==="civ"?"civ/caselaw-more.json":"caselaw-more.json").then(r=>r.ok?r.json():[]).catch(()=>[]);
  return Promise.all([fetch(k==="civ"?"civ/caselaw.json":"caselaw.json").then(r=>r.json()),more]).then(([j,extra])=>{
    /* the checked list first; generated judgments only where the checked list lacks them */
    const have=new Set(j.map(caseKey).filter(Boolean)); extra.forEach(x=>{ const q=caseKey(x); if(q&&!have.has(q)){ have.add(q); j.push(x); } }); j.forEach(c=>{ normHn(c); c._hay=hayOf(c); c._lib=k; }); LIBS[k]=j; if(k==="crim") CASELAW=j; return j; }); }); };
/* the small list of the same judgments, in the same order (case-index.json, made by tools/build_case_index.cjs), for the pages that
   list or look up judgments. fullCase(c) adds the headnotes and the rest to one of them (c.hn) when it is opened */
let CIDX=null; const CMAP={crim:new Map(),civ:new Map()};
const loadCaseIndex=()=>getJSON("case-index.json").then(j=>{ if(!CIDX){ ["crim","civ"].forEach(k=>j[k].forEach(c=>{ c._lib=k; CMAP[k].set(c.id,c); })); CIDX=j; } return CIDX; });
const caseList=k=>(CIDX||LIBS)[k]||[];
const precById=(lib,id)=>CIDX? CMAP[lib].get(id): caseList(lib).find(c=>c.id===id);
const fullCase=c=>c.hn? Promise.resolve(c): getJSON("case-data/"+String(c._s).padStart(2,"0")+".json").then(j=>{ if(!j[c.id]) throw new Error("case-data "+c.id); return Object.assign(c,j[c.id]); });
/* the words of every judgment, for a search inside them: _hay on the small list */
const loadCaseWords=()=>once("casewords",()=>Promise.all([loadCaseIndex(),loadCaselaw("crim"),loadCaselaw("civ")]).then(([,...L])=>L.forEach(l=>l.forEach(c=>{ const x=CMAP[c._lib].get(c.id); if(x) x._hay=c._hay; }))));
const libFor=c=>c&&(c.group==="civ"||c.group==="fam"||c.type==="civorder"||c.type==="civtemp")?"civ":"crim";
const loadActs=()=>ACTS? Promise.resolve(ACTS): Promise.all([fetch("act.json").then(r=>r.json()),fetch("civ/act.json").then(r=>r.json()).catch(()=>({laws:[]}))]).then(([a,b])=>{ const L=a.laws.slice(); (b.laws||[]).forEach(l=>{ const i=L.findIndex(x=>x.key===l.key); if(i<0) L.push(l); else if((l.sections||[]).length>(L[i].sections||[]).length) L[i]=l; }); return ACTS=L; });
function libSearch(terms,limit,lib){ return rankChecked(libMatch(terms,200,lib),limit); }
function libMatch(terms,limit,lib){
  const LIB=lib||CASELAW||[];
  terms=[...new Set((terms||[]).map(t=>DVN(String(t).trim())).filter(t=>t.length>2))];
  if(!terms.length) return [];
  const live=LIB.filter(c=>c.status!=="setaside");
  const df={}; terms.forEach(t=>{ let n=0; live.forEach(c=>{ if(c._hay.includes(t)) n++; }); df[t]=Math.log(1+(live.length+1)/(n+.5)); });
  return live.map(c=>{ let s=0,hits=0; terms.forEach(t=>{ if(c._hay.includes(t)){ s+=df[t]; hits++; } }); if(c.court==="SC") s*=1.15; return {c,s,hits}; })
    .filter(x=>x.hits>=Math.min(2,terms.length)).sort((a,b)=>b.s-a.s).slice(0,limit||30).map(x=>x.c);
}
/* plain-text record of a case, for the AI */
function caseRecord(c,opts){
  const L=[];
  L.push("ގަޒިއްޔާ ނަންބަރު: "+(c.no||"")+(c.regNo?"  ރަޖިސްޓަރީ: "+c.regNo:""));
  L.push("ބާވަތް: "+kindOf(c).dv+(c.offence?" · "+c.offence:""));
  if(c.title) L.push("މައްސަލަ: "+c.title);
  if(c.partyA) L.push("ދައުވާކުރާ / އެދޭ ފަރާތް: "+c.partyA);
  if(c.partyB) L.push("ދައުވާ ލިބޭ / ތުހުމަތުކުރެވޭ ފަރާތް: "+c.partyB);
  if(c.laws) L.push("ގާނޫނާއި މާއްދާ: "+c.laws);
  if(c.type==="trial") L.push("ބަންދުގައި: "+(c.inCustody?"އާނ":"ނޫން"));
  if(c.summary) L.push("ހުލާސާ: "+c.summary);
  const dd=DATES[c.type]||[]; dd.forEach(([k,l])=>{ if(c.dates&&c.dates[k]) L.push(l+": "+c.dates[k]); });
  if(c.dates&&c.dates.prelimConfessed) L.push("އިބްތިދާއީ އަޑުއެހުމުގައި އިއުތިރާފުވެފައި");
  const f=c.fields||{}; Object.keys(f).forEach(k=>{ if(f[k]&&String(f[k]).trim()) L.push(k+": "+f[k]); });
  if((c.parties||[]).length){ L.push("\nފަރާތްތައް:"); c.parties.forEach(p=>L.push("- "+(p.role==="a"?"ދައުވާކުރާ / އެދޭ ފަރާތް":p.role==="b"?"ދައުވާ ލިބޭ / ތުހުމަތުކުރެވޭ ފަރާތް":"އެހެން ފަރާތް")+": "+[p.name,p.idNo,p.address,p.dob&&("އުފަން "+p.dob),p.lawyer&&("ވަކީލު "+p.lawyer),p.custody&&("ބަންދުގައި"+(p.custodyUntil?" "+p.custodyUntil+" އަށް":""))].filter(Boolean).join("، "))); }
  if((c.charges||[]).length>1||((c.charges||[])[0]||{}).plea){ L.push("\nދައުވާތައް:"); c.charges.forEach((x,i)=>L.push((i+1)+". "+[x.no,x.text,[x.law,x.arts].filter(Boolean).join(" "),x.plea&&("ޖަވާބުދާރީވި ގޮތް: "+({admit:"ކުށަށް އިއުތިރާފުވި",deny:"ދައުވާއަށް އިންކާރުކުރި",silent:"ދައުވާއަށް ޖަވާބުދާރީނުވި"}[x.plea]||x.plea)),x.outcome&&("ހުކުމް: "+x.outcome),x.sentence].filter(Boolean).join(" · "))); }
  if((c.evidence||[]).length){ L.push("\nހެކީގެ ލިސްޓު:"); L.push(evidenceText(c)); }
  if((c.apps||[]).length){ L.push("\nހުށަހެޅުންތައް:"); c.apps.forEach(a=>L.push("- "+a.filedAt+" · "+a.kind+" · "+(a.text||"")+(a.response?" · ޖަވާބު: "+a.response:"")+" · "+a.status+(a.reasons?" · "+a.reasons:""))); }
  if(c.hearings.length){ L.push("\nއަޑުއެހުންތައް:"); c.hearings.slice().sort((a,b)=>D(a.at)-D(b.at)).forEach(x=>{ L.push("- "+fDT(x.at)+" · "+(HK[x.kind]||[x.kind])[0]+" · "+({sched:"ތާވަލުކޮށްފައި",held:"ބޭއްވި",adj:"ފަސްކޮށްފައި"}[x.status]||"")+(x.minutes?"\n  މަހުޒަރު: "+x.minutes.replace(/\n/g,"\n  "):"")+(x.outcome?"\n  ނަތީޖާ: "+x.outcome:"")); }); }
  if(c.timeline&&c.timeline.length&&!(opts&&opts.short)){ L.push("\nހިނގި ކަންތައް:"); c.timeline.forEach(t=>L.push("- "+fD(t.at)+": "+t.text)); }
  const T=trackOf(c);
  if(T){ L.push("\nމަރުހަލާ: "+stageLabel(c.group,c.stage)+" · "+DVU(T.dv));
    const done=T.checks.filter(x=>checkState(c,x)!=="open");
    if(done.length&&!(opts&&opts.short)){ L.push("ފުރިހަމަކުރެވުނު އިޖުރާއަތު:"); done.forEach(x=>{ const r=c.proc.recs[x.id]; L.push("- "+DVU(x.dv)+(x.cite?" ("+x.cite+")":"")+(r.exc?" · ނުކުރެވުނު، ސަބަބު: "+r.exc.reason+" ("+r.exc.auth+")":"")+(r.note?" · "+r.note:"")); }); } }
  if(c.prec&&c.prec.length){ L.push("\nމި މައްސަލައަށް ހޮވި ސާބިގާ:"); c.prec.forEach(p=>L.push("- "+p.label+": "+p.prop)); }
  return L.join("\n");
}

/* ---------- the procedure: checklists that gate each stage ---------- */
let PROC=null;
const loadProc=()=>PROC? Promise.resolve(PROC): getJSON("proc.json").then(j=>PROC=j);
const tracksOf=c=>(PROC&&PROC.types[c.type])||[];
function trackKey(c){ const L=tracksOf(c); if(c.proc&&c.proc.track&&L.includes(c.proc.track)) return c.proc.track; if(c.type==="trial"&&c.dates&&c.dates.prelimConfessed) return "crim-adm"; return L[0]||null; }
const trackOf=c=>PROC&&PROC.tracks[trackKey(c)];
/* on this day the magistrate approved every draft as a whole: checklists, hearing scripts, order forms and practice cases. A date in settings is a later
   approval of one of them; an empty one means that the approval was taken back */
const APPROVED="2026-12-28";
const apprOn=(box,k)=>{ const v=(Store.settings[box]||{})[k]; return v===undefined?APPROVED:v||""; };
const trackOn=k=>apprOn("reviewedTracks",k), sayOn=k=>apprOn("sayReviewed",k);
async function setAppr(box,k,on){ (Store.settings[box]=Store.settings[box]||{})[k]=on?isoD(new Date()):""; await saveSettings(); }
const trackReviewed=k=>!(PROC&&PROC.tracks[k]&&PROC.tracks[k].unrev)||!!trackOn(k);
const stageIdx=(c,k)=>stagesOf(c).findIndex(s=>s[0]===k);
const stageLabel=(g,k)=>{ const s=(STAGES[g]||[]).find(x=>x[0]===k); return t(s?s[1]:k,STAGES_EN[k]); };
function checksFor(c,stage){ const T=trackOf(c); return T? T.checks.filter(x=>x.stage===stage):[]; }
function checkState(c,x){ const r=(c.proc&&c.proc.recs||{})[x.id]; return !r?"open":r.exc?"exc":"done"; }
/* stages before proc.from were passed before the checklists existed; they are not gated */
const gatedStage=(c,k)=>stageIdx(c,k)>=Math.max(0,stageIdx(c,(c.proc&&c.proc.from)||STAGES[c.group][0][0]));
function openChecks(c,uptoIdx){
  const st=stagesOf(c), out=[];
  if(!trackReviewed(trackKey(c))) return out; /* a draft checklist the magistrate has not approved informs, it does not block */
  const from=trackOf(c)&&trackOf(c).unrev&&(((c.timeline||[])[0]||{}).at||"")<APPROVED?Math.min(uptoIdx,stageIdx(c,c.stage)):0; /* a case older than the approval: stages passed while its checklist was a draft do not hold it back */
  for(let i=Math.max(0,from);i<=uptoIdx;i++){ if(!gatedStage(c,st[i][0])) continue; checksFor(c,st[i][0]).forEach(x=>{ if(!x.soft&&checkState(c,x)==="open") out.push(x); }); } /* soft: a step that does not come up in every case; it informs only */
  return out;
}
/* moving back is always allowed; moving on needs every check of the stages passed done or excused */
function canMoveTo(c,target){ const ti=stageIdx(c,target), ci=stageIdx(c,c.stage); if(ti<=ci) return {ok:true,missing:[]}; const m=openChecks(c,ti-1); return {ok:!m.length,missing:m}; }
function stageProgress(c,stage){ const L=checksFor(c,stage); return {n:L.length,done:L.filter(x=>checkState(c,x)!=="open").length}; }
const checkText=x=>t(DVU(x.dv),x.en);
const checkCite=x=>t(x.cite,x.cite_en||x.cite);

/* ---------- law articles for a citation: Court Desk's acts, then the library ---------- */
const LIBLAW={};
let LIBLAWS=null;
const loadLibLaws=()=>LIBLAWS? Promise.resolve(LIBLAWS): getJSON("lib-data/laws.json").then(j=>LIBLAWS=j);
async function libLaw(file){
  if(LIBLAW[file]) return LIBLAW[file];
  const L=await loadLibLaws(); const row=L.find(r=>r[2]===file); if(!row||row[4]<0) return null;
  const sh=await getJSON("lib-data/l-"+String(row[4]).padStart(2,"0")+".json");
  Object.keys(sh).forEach(k=>LIBLAW[k]=sh[k]);
  return LIBLAW[file]||null;
}
/* library keys: Acts "4-2000"; gazette texts "2026-R-60", "2022-G-26", "2020-N-198-2" */
const isLibKey=k=>/^(\d+-\d{2,4}|\d{4}-[A-Z]+-[\w-]+)$/.test(k||"");
const isGazKey=k=>/^\d{4}-[A-Z]+-/.test(k||"");
const gazNote=url=>h("div",{class:"sm mut gaznote"},t("މި ލަފުޒު ނަގާފައިވަނީ ދިވެހި ސަރުކާރުގެ ގެޒެޓުގެ PDF އިން މެޝިނުން ކިޔައިގެން. ބަހުގެ ފިލި ނުވަތަ ބަސް ގޯސްވެދާނެ. ހަވާލާ ދިނުމުގެ ކުރިން ގެޒެޓާ އަޅާކިޔާ.","Text machine-read from the Government Gazette PDF: a fili or word may be wrong. Check against the gazette before quoting."),url?[" ",h("a",{href:url,target:"_blank",rel:"noopener",dir:"ltr"},t("ގެޒެޓު","Gazette"))]:null);
/* {law, n, head, paras:[[label,text,level]]} */
async function lawArticle(law,n){
  if(isLibKey(law)||law==="constitution"){
    const L=await libLaw(law); if(!L) return null;
    const S=L.s||[]; const i=S.findIndex(x=>x[0]===1&&String(x[1])===String(n)); if(i<0) return null;
    const paras=[]; if(S[i][3]) paras.push(["",S[i][3],0]);
    for(let j=i+1;j<S.length&&S[j][0]>1;j++) paras.push([S[j][1],S[j][3]||S[j][2]||"",S[j][0]-1]);
    return {law:DVU(L.t),n,head:DVU(S[i][2]||""),paras:paras.map(p=>[p[0],DVU(p[1]),p[2]]),gaz:L.src==="gazette"&&!L.typed?L.url:null};
  }
  const A=await loadActs(); const act=A.find(x=>x.key===law); if(!act) return null;
  const s=act.sections.find(x=>String(x.n)===String(n)); if(!s) return null;
  return {law:DVU(fixLaw(act.dv)),n,head:DVU(fixLaw(s.h||"")),paras:(s.p||[]).map(p=>[(p[0]?"("+p[0]+")":"")+(p[1]?" "+p[1]:""),DVU(fixLaw(p[3])),p[2]||0])};
}
