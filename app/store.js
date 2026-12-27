/* Qaziyya: everything that is kept. Cases, document texts, the AI inbox, the register and the settings are saved and read
   here and nowhere else (the judgment pages keep their own drafts; protect.js backs them up).
   - Two places: the artifact's database ("db"), or this browser ("local") when the page is opened outside Claude.
   - Every write goes through keep(): writes to one record go one after another, and one that fails is held, shown in a bar
     and tried again, so a failure is never silent and never loses what was typed.
   - Every read says when it failed; "could not be read" is never treated as "empty". */
"use strict";
const Store={mode:"none",uid:null,db:null,cases:[],inbox:[],settings:{judge:"",court:"ބ. އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު",format:"t12",formatCiv:"hs",lang:"dv",counters:{},holidays:null,closures:[],reviewedTracks:{}},ready:false,got:{cases:false,settings:false,failed:false},registry:null,listeners:[]};
function onStore(f){ Store.listeners.push(f); }
function emit(){ Store.listeners.forEach(f=>{ try{f();}catch(e){console.error(e);} }); }
/* this browser's own store; set() fails loudly when the browser refuses, so keep() can hold the change */
const LS={get(k){ try{return JSON.parse(localStorage.getItem("cd_"+k));}catch(e){return null;} },set(k,v){ localStorage.setItem("cd_"+k,JSON.stringify(v)); },drop(k){ localStorage.removeItem("cd_"+k); }};
function root(){ return Store.db.doc("data/users/"+Store.uid+"/court"); }
const recDoc=(col,id)=>root().collection(col).doc(id);
/* each capability is asked for once and shared with the judgment pages */
const CAPS={};
function cdUse(n){ if(!(n in CAPS)) CAPS[n]=Promise.resolve(window.claude.use(n)); return CAPS[n]; }
window.__cdUse=cdUse;

/* ---------- writing ---------- */
const pending={};          /* record -> its last write, still under way */
const UNSAVED=new Map();   /* record -> {run, why, doc}: writes that failed and wait to be tried again */
const SLOW=15000;           /* a write with no answer for this long is told on the bar; it may still arrive */
const slowWrites=()=>Object.keys(pending).filter(k=>!UNSAVED.has(k)&&Date.now()-pending[k].at>=SLOW).length;
const held=key=>key in pending||UNSAVED.has(key);
/* resolves true when stored, false when it failed and is held; it never throws. In this browser the write is done at once */
function keep(key,run,doc){
  const good=()=>{ UNSAVED.delete(key); return true; };
  const failed=e=>{ console.warn("not saved: "+key,e); UNSAVED.set(key,{run,why:e?(typeof e.code==="string"?e.code:e.name)||"":"",doc}); return false; };
  if(Store.mode!=="db"){ let ok; try{ run(); ok=good(); }catch(e){ ok=failed(e); } drawUnsaved(); return Promise.resolve(ok); }
  const before=pending[key]?pending[key].p:Promise.resolve(), me={doc,at:Date.now()};
  me.p=before.then(run).then(()=>pending[key]===me?good():true,e=>pending[key]===me?failed(e):false)   /* a later write of the same record decides */
    .then(ok=>{ if(pending[key]===me) delete pending[key]; drawUnsaved(); return ok; });
  pending[key]=me; setTimeout(()=>{ if(pending[key]===me) drawUnsaved(); },SLOW+50); return me.p;
}
async function retryUnsaved(){ const L=[...UNSAVED]; const r=await Promise.all(L.filter(([k])=>!(k in pending)).map(([k,u])=>keep(k,u.run,u.doc))); return r.every(Boolean)&&!UNSAVED.size; }
function whyUnsaved(){
  const W=[...UNSAVED.values()].map(u=>u.why);
  if(W.includes("invalid_argument")||W.includes("too_large")) return t("ލިޔުމެއް މާ ބޮޑުކަމުން އެކައުންޓުން ބަލައެއް ނުގަނެއެވެ. ބެކަޕެއް ނަންގަވައިފައި އެ ލިޔުން ކުޑަކުރައްވާ.","One record is too large for your account to take. Make a backup, then shorten it.");
  if(W.includes("quota_exceeded")||W.includes("QuotaExceededError")) return t("ރައްކާކުރާ ޖާގަ ފުރިއްޖެއެވެ. ބެކަޕެއް ނަންގަވައިފައި، ބޭނުންނުވާ މައްސަލަތައް ފުހެލައްވާ.","The storage space is full. Make a backup, then delete cases you no longer need.");
  return t("އެކައުންޓާ ގުޅެން ނުވިއެވެ. އަމިއްލައަށް އަލުން މަސައްކަތްކުރާނެއެވެ.","Your account could not be reached. It will keep trying by itself.");
}
/* the bar stays on the screen until everything is stored */
let unsavedTimer=null;
function drawUnsaved(){
  let bar=$("unsaved"); const failed=UNSAVED.size, n=failed+slowWrites();
  if(!n){ clearInterval(unsavedTimer); unsavedTimer=null; if(bar){ bar.remove(); toast(t("ހުރިހާ ބަދަލެއް މިހާރު ރައްކާވެއްޖެއެވެ.","Everything is stored now.")); } return; }
  if(!bar){ bar=h("div",{id:"unsaved",role:"alert"}); document.body.appendChild(bar); }
  bar.replaceChildren(h("div",null,h("b",null,t(n+" ބަދަލެއް ރައްކާނުވޭ. މި ސަފްހާ ނުލައްޕަވާ.",n===1?"1 change is not saved. Keep this page open.":n+" changes are not saved. Keep this page open."))," ",failed?whyUnsaved():t("އެކައުންޓުން އަދި ޖަވާބެއް ނުލިބޭ. ގުޅުން (އިންޓަރނެޓު) ބައްލަވާ.","Your account has not answered yet. Check the connection.")),
    failed?h("button",{class:"btn sm",type:"button",onclick:async ev=>{ ev.currentTarget.disabled=true; await retryUnsaved(); drawUnsaved(); }},t("އަލުން ރައްކާކުރުން","Try again")):"");
  if(!unsavedTimer) unsavedTimer=setInterval(retryUnsaved,30000);
}
window.addEventListener("online",()=>{ if(UNSAVED.size) retryUnsaved(); });
window.addEventListener("beforeunload",e=>{ if(UNSAVED.size||Object.keys(pending).length){ e.preventDefault(); e.returnValue=""; } });

/* ---------- starting: read everything, then follow changes made on another device ---------- */
function fixSettings(){ const s=Store.settings; if(!Array.isArray(s.holidays)) s.holidays=clone(HOLIDAYS_SEED); s.closures=s.closures||[]; s.reviewedTracks=s.reviewedTracks||{}; s.lang=s.lang||"dv"; s.formatCiv=s.formatCiv||"hs"; s.counters=s.counters||{}; }
/* a record's rev changes with every save, so a page can tell its own saves coming back from a change made elsewhere */
const OWN=new Set();
function stamp(o){ o.rev=uid(); OWN.add(o.rev); return o; }
/* cases as the database has them: one that did not change elsewhere, or is still being written, stays the very object the
   open screens hold; one changed elsewhere is updated in place */
function takeCases(list){
  const mine=new Map(Store.cases.map(c=>[c.id,c])), out=[];
  for(const n of list){
    const c=mine.get(n.id), busy=held("case_"+n.id); mine.delete(n.id);
    if(!c){ if(!busy) out.push(migrate(n)); continue; }                   /* busy and not here: being deleted */
    if(!busy&&!(n.rev&&OWN.has(n.rev))&&(n.rev!==c.rev||n.updated!==c.updated)){ for(const k of Object.keys(c)) delete c[k]; migrate(Object.assign(c,n)); }
    out.push(c);
  }
  for(const c of mine.values()) if(held("case_"+c.id)) out.push(c);        /* new here, not stored yet */
  Store.cases=out;
}
/* the same for lists whose records are not held open by a screen */
function takeList(remote,local,pre){ return remote.filter(x=>!held(pre+x.id)).concat((local||[]).filter(x=>held(pre+x.id))); }
const firm=s=>!(s.metadata&&s.metadata.fromCache);   /* the database's own answer, not a copy from an earlier visit */
let SETTINGS0="{}";                                   /* the settings before the stored ones arrived */
async function initStore(){
  let db=null,user=null,id=null;
  try{ if(window.claude&&window.claude.use) [db,user]=await Promise.all([cdUse("db"),cdUse("user")]); id=user? await user.id():null; }catch(e){ console.warn(e); }
  if(!db||!id){
    Store.mode="local"; fixSettings(); SETTINGS0=JSON.stringify(Store.settings); Store.cases=(LS.get("cases")||[]).map(migrate); Store.inbox=LS.get("inbox")||[]; Store.settings=Object.assign(Store.settings,LS.get("settings")||{}); fixSettings(); Store.got.cases=Store.got.settings=Store.ready=true;
    Store.note=window.claude&&window.claude.use? ["އެކައުންޓުގެ ޑޭޓާއާ ގުޅެން ނުވިއެވެ. މި ސަފްހާ އަލުން ހުޅުއްވާ. މިހާރު ލިޔުއްވާ ކަންތައް ރައްކާވާނީ މި ބްރައުޒަރުގައި އެކަންޏެވެ.","Your account's data could not be reached. Reload this page. What you enter now stays in this browser only."]
      : ["މި ސަފްހާ Claude ގެ ތެރެއިން ހުޅުވާފައި ނުވާތީ، ޑޭޓާ ރައްކާވަނީ މި ބްރައުޒަރުގައި އެކަނި. އޭއައި ބައިތައް ވެސް ނުހިނގާނެ.","Cases are saved in this browser. AI tools require the Claude workspace."];
    emit(); return;
  }
  Store.mode="db"; Store.db=db; Store.uid=id; fixSettings(); SETTINGS0=JSON.stringify(Store.settings);
  const got=Store.got, slow=setTimeout(()=>{ if(!Store.ready||!got.cases||!got.settings){ Store.ready=true; Store.note=["ޑޭޓާ ލިބެން ލަސްވެއްޖެ. ދެން ވެސް އަމިއްލައަށް ލިބިދާނެ.","Your data is slow to arrive. It may still come by itself."]; emit(); } },10000);
  const arrived=()=>{ if(got.cases&&got.settings){ clearTimeout(slow); Store.ready=true; if(!got.failed) Store.note=null; } emit(); };
  const lost=what=>e=>{ console.warn(what,e); got.failed=true; clearTimeout(slow); Store.ready=true; Store.note=["ޑޭޓާ ލިބެން ނެތް ("+(e&&e.code||"")+"). މި ސަފްހާ އަލުން ހުޅުއްވާ.","The data could not be read ("+(e&&e.code||"")+"). Reload this page."]; emit(); };
  root().onSnapshot(s=>{ const d=s.exists?clone(s.data()):null;
    if(d&&!held("settings")&&!(d.rev&&OWN.has(d.rev))) Object.assign(Store.settings,d);
    if(firm(s)) got.settings=true; fixSettings(); arrived(); },lost("settings"));
  root().collection("inbox").onSnapshot(s=>{ Store.inbox=takeList(s.docs.map(d=>clone(d.data())),Store.inbox,"inbox_"); emit(); },lost("inbox"));
  root().collection("cases").onSnapshot(s=>{ takeCases(s.docs.map(d=>clone(d.data()))); if(firm(s)) got.cases=true; arrived(); },lost("cases"));
}
/* cases saved by Court Desk get what Qaziyya needs; nothing already there changes */
/* divorce was one type until December 2026; the law has two applications: the husband's (s.23) and the wife's (s.24, s.28) */
function divType(c){
  const tr=(c.proc||{}).track, a=(c.parties||[]).find(p=>p.role==="a")||{};
  if(tr==="fam-wife"||tr==="fam-fasakh") return "divw";
  if(tr==="fam-talaq") return "divh";
  return a.sex==="f"?"divw":"divh";
}
/* until December 2026 these were kept inside another kind; each is a matter of its own in the law. Null: it stays as it is */
function splitType(c){
  const x=c.dates||{}, tr=(c.proc||{}).track;
  if(c.type==="divproof") return tr==="fam-ruju"||x.dpKind==="ruju"?"ruju":x.dpKind==="doubt"?"divdoubt":"divproof";
  if(c.type==="domviol") return (x.orderKind&&x.orderKind!=="refused"?x.orderKind:x.askedKind)==="ordinary"?"dvperm":x.askedKind||x.orderKind||!x.servedOn?"domviol":"dvperm";
  if(c.type==="custody"&&tr==="fam-guardian") return "guardian";
  if(c.type==="civorder") return +x.notInterim?"civorder":"civtemp";   /* the old kind counted an order as interim unless it was marked otherwise */
  if(c.type==="order"&&!c.kindSet&&!+x.travelBan){ const f=(c.formsLog||[]).map(d=>String(d.key||"")), a=f.some(k=>/^j1[01]-01$/.test(k)), s=f.some(k=>/^j1[01](-0[23])?$/.test(k)); if(a!==s) return a?"arrest":"search"; }
  return null;
}
function migrate(c){
  if(!c||!c.id) return c;
  if(c.type==="divorce") c.type=divType(c);
  if(!TYPES[c.type]) c.type="trial";
  { const ty=splitType(c), k=ty&&KIND_OF_TYPE[ty]; if(ty&&(ty!==c.type||(k&&(c.dates||{})[k[0]]!==k[1]))) setType(c,ty); }
  c.group=TYPES[c.type].g;
  ["hearings","docs","timeline","manualDl","prec","chat","files"].forEach(k=>{ if(!Array.isArray(c[k])) c[k]=[]; });
  ["dates","fields","findings","doneDl"].forEach(k=>{ if(!c[k]||typeof c[k]!=="object") c[k]={}; });
  const st=stagesOf(c); if(!st.some(s=>s[0]===c.stage)) c.stage=st[0][0];
  if(!c.proc){ /* a case from before the checklists: stages already passed are not gated */
    c.proc={track:null,from:c.stage,recs:{}}; c._migrated=true; }
  c.proc.recs=c.proc.recs||{};
  migrateCourt(c);
  return c;
}

/* ---------- cases and settings ---------- */
const storeCases=()=>LS.set("cases",Store.cases);
async function saveCase(c){ return guarded(()=>storeCase(c)); }
async function storeCase(c){
  c.updated=isoDT(new Date()); delete c._migrated; stamp(c);
  abToParties(c); syncAB(c);
  const i=Store.cases.findIndex(x=>x.id===c.id); if(i<0) Store.cases.push(c); else Store.cases[i]=c;
  if(Store.mode==="db"){ const copy=clone(c); await keep("case_"+c.id,()=>recDoc("cases",c.id).set(copy)); }
  else await keep("cases",storeCases);
  emit();
}
/* a case goes with the texts of its documents and its handwritten pages */
async function deleteCase(id){
  Store.cases=Store.cases.filter(c=>c.id!==id);
  if(Store.mode==="db"){
    await keep("case_"+id,()=>recDoc("cases",id).delete());
    await keep("texts_"+id,async()=>{ const ds=await root().collection("docs").where("caseId","==",id).get(); for(const d of ds.docs) await recDoc("docs",d.id).delete(); });
  } else {
    await keep("cases",storeCases);
    for(const k of Object.keys(localStorage)) if(k.startsWith("cd_doc_")){ const r=LS.get(k.slice(3)); if(r&&r.caseId===id) LS.drop(k.slice(3)); }
  }
  emit();
}
async function saveSettings(){ return guarded(storeSettings); }
async function storeSettings(){
  stamp(Store.settings);
  if(Store.mode==="db"){
    const copy=clone(Store.settings);
    /* before the stored settings have arrived, only what was changed here is added to them */
    const base=Store.got.settings?null:JSON.parse(SETTINGS0);
    await keep("settings",async()=>{ if(!base) return root().set(copy);
      const s=await root().get(); if(!firm(s)) throw Object.assign(new Error("settings not read yet"),{code:"unavailable"});
      const all=s.exists?clone(s.data()):{}; for(const k of Object.keys(copy)) if(!(k in all)||JSON.stringify(copy[k])!==JSON.stringify(base[k])) all[k]=copy[k];
      await root().set(all); Object.assign(Store.settings,clone(all)); });
  } else await keep("settings",()=>LS.set("settings",Store.settings));
  emit();
}

/* ---------- document texts: each in its own record, since a judgment can be long ---------- */
/* the database takes at most 256 KiB a record, counted in bytes (a Dhivehi letter is two). Older versions are let go first;
   a text still too long is stored in parts, and the main record, written last, names them */
const REC_MAX=245000, PART_CHARS=60000;
const bytes=o=>new Blob([JSON.stringify(o)]).size;
const PARTS={};
async function getDocText(id){
  const w=UNSAVED.get("doc_"+id)||pending["doc_"+id]; if(w&&w.doc) return clone(w.doc);   /* not stored yet: what this page holds is the latest */
  if(Store.mode!=="db") return LS.get("doc_"+id);
  const s=await recDoc("docs",id).get();
  if(!s.exists){ if(!firm(s)) throw Object.assign(new Error("not read"),{code:"unavailable"}); return null; }
  const rec=clone(s.data());
  if(rec.parts){
    PARTS[id]=rec.parts; let text="";
    for(const p of rec.parts){ const q=await recDoc("docs",p).get(); if(!q.exists) throw Object.assign(new Error("a part of the text is missing"),{code:"incomplete"}); text+=q.data().text; }
    rec.text=text; delete rec.parts;
  }
  return rec;
}
async function putDocText(id,caseId,text,prevVersions,at){
  const rec={caseId,text:String(text==null?"":text),versions:(prevVersions||[]).slice(-4),updated:at||isoDT(new Date())};
  while(rec.versions.length&&bytes(rec)>REC_MAX) rec.versions.shift();
  const copy=clone(rec);
  if(Store.mode!=="db"){ await keep("doc_"+id,()=>LS.set("doc_"+id,copy),copy); return rec; }
  await keep("doc_"+id,async()=>{
    const old=PARTS[id]||[]; let main=copy, parts=[];
    if(bytes(copy)>REC_MAX){
      const mark=uid(); for(let i=0;i*PART_CHARS<copy.text.length;i++) parts.push(id+"~"+mark+"~"+i);
      for(let i=0;i<parts.length;i++) await recDoc("docs",parts[i]).set({caseId,part:id,text:copy.text.slice(i*PART_CHARS,(i+1)*PART_CHARS)});
      main=Object.assign({},copy,{text:"",parts});
    }
    await recDoc("docs",id).set(main); PARTS[id]=parts;
    for(const p of old) await recDoc("docs",p).delete().catch(()=>{});
  },copy);
  return rec;
}
async function dropDocText(id){
  if(Store.mode!=="db"){ UNSAVED.delete("doc_"+id); LS.drop("doc_"+id); return; }
  await keep("doc_"+id,async()=>{ const s=await recDoc("docs",id).get(); for(const p of (s.exists&&s.data().parts)||[]) await recDoc("docs",p).delete(); await recDoc("docs",id).delete(); delete PARTS[id]; });
}

/* ---------- the AI inbox: nothing the AI writes enters a case until the magistrate approves it ---------- */
/* item: {id, caseId, kind: doc|decision|prec, title, created, docId?, payload?} */
async function inboxPut(it){
  it.id=it.id||uid(); it.created=it.created||isoDT(new Date());
  const i=Store.inbox.findIndex(x=>x.id===it.id); if(i<0) Store.inbox.push(it); else Store.inbox[i]=it;
  if(Store.mode==="db"){ const copy=clone(it); await keep("inbox_"+it.id,()=>recDoc("inbox",it.id).set(copy)); } else await keep("inbox",()=>LS.set("inbox",Store.inbox));
  emit(); return it;
}
async function inboxDrop(id){
  Store.inbox=Store.inbox.filter(x=>x.id!==id);
  if(Store.mode==="db") await keep("inbox_"+id,()=>recDoc("inbox",id).delete()); else await keep("inbox",()=>LS.set("inbox",Store.inbox));
  emit();
}
