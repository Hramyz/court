/* Qaziyya: the criminal and civil judgment work and the inheritance calculator, drawn inside the case.
   Their own code, wording and rules (embed/*.js, built from src-pages/) run unchanged; this file
   gives them their place on the page, keeps one record per case, and links them to the AI inbox. */
"use strict";
const EMB={};
const embLang=()=>Store.settings.lang==="en"?"en":"dv";
const EMB_SKIN=`
:host{display:block;--bg:transparent;--surface:#fff;--ink:#101a33;--muted:#5a6479;--line:#dfe3ea;--accent:#0b1f4b;--accent-ink:#fff;--accent-soft:#e9edf7;--good:#2e9471;
  --glass:#fff;--glass-bg:#fff;--glass-in:#fff;--glass-brd:#dfe3ea;--glass-shadow:none;--glass-sh:none;--blob1:transparent;--blob2:transparent;--blob3:transparent;
  --f-display:Inter,system-ui,Faruma,sans-serif;--f-body:Faruma,"MV Boli",sans-serif;--f-thaana:Faruma,"MV Boli",sans-serif;--panel:#fff;--soft:#f5f6f8}
.page{background:transparent!important;padding:0!important;margin:0!important;font-family:Faruma,"MV Boli",system-ui,sans-serif;color:var(--ink)}
.page::before{display:none!important}
.app{display:block!important;min-height:0!important}
.side,header.top,#view-home,#view-lib,#view-act,#exBanner,#homeEx{display:none!important}
.main,.wrap{max-width:none!important;margin:0!important;padding:0!important}
*{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* plain white sections, the section title in the app's own face */
.card,.paper,.empty,.lw-sec,.part{background:#fff!important;border:1px solid #dfe3ea!important;border-radius:12px!important;box-shadow:none!important}
.card h2,h1,h2,h3{font-family:var(--f-display)!important;letter-spacing:0!important}
.card h2{font-size:20px!important;font-weight:700!important;color:#101a33}
/* the case file's sections: one row of steps that stays under the top bar while the form scrolls */
.steps{position:sticky!important;top:72px!important;z-index:6!important;background:#fff!important;border:1px solid #dfe3ea!important;border-radius:12px!important;box-shadow:0 6px 16px #0b1f4b10!important;padding:6px!important;margin:0 0 16px!important}
.steps .in{gap:4px!important}
.step{border-radius:8px!important;padding:7px 12px!important;font-size:14px!important;min-height:36px;color:#3b4560!important;background:none!important;border:0!important}
.step:hover{background:#f3f5f9!important}
.step b{color:#5a6479!important}
.step.cur{background:#0b1f4b!important;color:#fff!important}
.step.cur b{color:#c9d3ec!important}
.step.done .dot{background:#2e9471!important}
/* buttons: one filled colour for the main action */
.btn{border-radius:10px!important;box-shadow:none!important}
.btn.primary,.btn.pri{background:#0b1f4b!important;border-color:#0b1f4b!important;color:#fff!important;box-shadow:none!important}
.btn.primary:hover,.btn.pri:hover{background:#16306b!important}
/* the action bar at the foot: plain, full width */
.bar{position:sticky!important;bottom:0!important;left:auto!important;right:auto!important;margin-top:16px;padding:0!important;background:none!important;border:0!important;pointer-events:auto!important}
.bar .in{max-width:none!important;background:#fff!important;border:1px solid #dfe3ea!important;border-radius:12px!important;box-shadow:0 -6px 18px #0b1f4b14!important;padding:10px 14px!important}
.warn,.warnline{border-radius:10px!important}
.n,.num{font-family:system-ui,sans-serif}
:host([data-view=set]) .bar{display:none!important}
`;
const EMB_SKIN_THARIKA=`
:host{display:block;--accent:#0b1f4b;--accent-soft:#e9edf7;--line:#dfe3ea;--ink:#101a33;--muted:#5a6479;--soft:#f5f6f8;--panel:#fff;--r:12px;
  --f-display:Inter,system-ui,Faruma,sans-serif}
.page{background:transparent!important}
.wrap{max-width:none!important;padding-block:0 24px!important}
h1{font-family:var(--f-display)!important;font-weight:700!important}
/* the inputs stay in view beside the result, so a change to who survived shows at once */
.grid{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)!important}
@media(min-width:901px){.grid>.col:first-child{position:sticky;top:80px;max-height:calc(100vh - 96px);overflow:auto;scrollbar-width:thin}}
@media(max-width:900px){.grid{grid-template-columns:minmax(0,1fr)!important}}
`;
const EMB_WORKSPACE=`
.page[lang=en]{font-family:system-ui,Faruma,sans-serif}
input:not([type=checkbox]):not([type=radio]),select,textarea{max-width:100%;border-radius:8px}
input:not([type=checkbox]):not([type=radio]):focus,select:focus,textarea:focus{border-color:#1d3c8f!important;box-shadow:0 0 0 3px #1d3c8f22!important;outline:0}
:focus-visible{outline:3px solid #3d63d6;outline-offset:2px}
@media(max-width:760px){.card{padding:12px!important}.bar .in{flex-wrap:wrap}.page{overflow-wrap:anywhere}.steps{top:62px!important}.bar{bottom:66px!important}}
`;
/* bench records saved before Qaziyya: link each to its case by number, or open a case for it */
const benchCol=kind=>Store.db.collection("data/users/"+Store.uid+"/bench/"+kind);
async function benchMigrate(kind){
  const S=Store.settings; S.benchMigrated=S.benchMigrated||{};
  if(S.benchMigrated[kind]) return 0;
  const LK=kind==="crim"?"cjd-cases":"jd2-cases";
  let local={}; try{ local=JSON.parse(localStorage.getItem(LK)||"{}")||{}; }catch(e){}
  const recs=Object.assign({},local); let col=null;
  if(Store.mode==="db"){
    try{ col=benchCol(kind); const snap=await col.where("kind","==","case").get();
      snap.docs.forEach(d=>{ const r=d.data(); if(r&&r.id&&r.form&&(!recs[r.id]||(r.updated||0)>=(recs[r.id].updated||0))) recs[r.id]=clone(r); });
    }catch(e){ console.warn(e); return 0; }   /* tried again the next time the page is opened */
  }
  const nz=s=>String(s||"").replace(/\s+/g,"").toLowerCase();
  let n=0;
  for(const id in recs){
    const r=recs[id], f=r.form||{}; if(f.courtId&&caseById(f.courtId)) continue;
    let c=Store.cases.find(x=>(nz(f.caseNo)&&(nz(x.no)===nz(f.caseNo)||nz(x.regNo)===nz(f.caseNo)))||(nz(f.regNo)&&nz(x.regNo)===nz(f.regNo)));
    if(!c){
      const type=kind==="crim"? (TYPES[f.type]&&TYPES[f.type].g!=="civ"&&TYPES[f.type].g!=="fam"?f.type:"trial") : "civil";
      c=newCase(type);
      if(/^\d{4}\/\d{4}$|^\d{4}-[A-Z0-9]+-[A-Z]+-\d+$/i.test(String(f.caseNo||"").trim())) c.no=String(f.caseNo).trim(); else if(f.caseNo) c.regNo=String(f.caseNo).trim();
      if(f.regNo&&!c.regNo) c.regNo=f.regNo;
      const p=f.p||{};
      c.partyA=kind==="crim"?(f.prosecutor||p.applicant||""):(f.claimant||"");
      c.partyB=kind==="crim"?(f.accused||p.suspect||p.accused||p.detainee||p.subject||p.owner||""):(f.respondent||"");
      c.offence=kind==="crim"?(f.offenceKind||p.offence||""):(f.claimType||"");
      c.title=c.partyB||c.partyA||"";
      c.timeline.push({at:isoDT(new Date()),text:"ކުރީގެ ހުކުމް ލިޔާ ބައިން ގެނައި ޑްރާފްޓު"});
      await saveCase(c); await claimNo(c);
    }
    f.courtId=c.id; r.form=f; r.updated=Date.now(); local[id]=r; n++;
    if(col){ try{ await col.doc("case_"+id).set(clone(r)); }catch(e){ console.warn(e); } }
  }
  try{ localStorage.setItem(LK,JSON.stringify(local)); }catch(e){ console.warn(e); }
  S.benchMigrated[kind]=isoDT(new Date()); await saveSettings();
  if(n) toast(t(n+" ކުރީގެ ހުކުމް ޑްރާފްޓު މައްސަލަތަކާ ގުޅުވައިފި.",n+" earlier judgment drafts were linked to cases."));
  return n;
}
/* the part's own document and window: what it looks up is found inside its own place on the page */
function embedMount(kind){
  const lang=embLang();
  if(EMB[kind]&&EMB[kind].lang===lang) return EMB[kind].ready;
  if(EMB[kind]) EMB[kind].host.remove();
  const E=EMB[kind]={kind,lang,api:null,caseId:null};
  E.ready=Promise.resolve().then(async()=>{ /* started after E.ready is set: a redraw during the start finds it */
    if(kind!=="tharika") await benchMigrate(kind);
    if(!(window.EMBED&&window.EMBED[kind])) await loadScript("embed/"+kind+".js");
    if(lang==="dv"&&kind!=="tharika"&&!window.DVI18N) await loadScript("i18n.js");
    const def=window.EMBED&&window.EMBED[kind]; if(!def) throw new Error("embed "+kind);
    const host=E.host=document.createElement("div"); host.className="embed"; host.dataset.kind=kind;
    const sh=host.attachShadow({mode:"open"});
    const dir=kind==="tharika"||lang==="dv"?"rtl":"ltr";
    sh.innerHTML="<style>"+def.css+"</style><style>"+(kind==="tharika"?EMB_SKIN_THARIKA:EMB_SKIN)+EMB_WORKSPACE+"</style><div class=\"page\" dir=\""+dir+"\" lang=\""+lang+"\">"+def.html+"</div>";
    const page=sh.querySelector(".page");
    const onRoot=new Set(["click","input","change","keydown","keyup","focusin","focusout","submit"]);
    const D=new Proxy(document,{get(tg,k){
      switch(k){
        case "getElementById": return id=>sh.getElementById(id);
        case "querySelector": return s=>sh.querySelector(s);
        case "querySelectorAll": return s=>sh.querySelectorAll(s);
        case "body": case "documentElement": return page;
        case "activeElement": return sh.activeElement;
        case "addEventListener": return (ty,fn,o)=>(onRoot.has(ty)?sh:document).addEventListener(ty,fn,o);
        case "removeEventListener": return (ty,fn,o)=>(onRoot.has(ty)?sh:document).removeEventListener(ty,fn,o);
      }
      const v=Reflect.get(tg,k); return typeof v==="function"?v.bind(tg):v; }});
    const caps=window.claude&&window.claude.use? {use:n=>cdUse(n)}: null;
    const W=new Proxy(window,{get(tg,k){
      if(k==="__cdC") return caps;
      if(k==="document") return D;
      if(k==="parent"||k==="top"||k==="self"||k==="window") return W;
      if(k==="dvT") return lang==="dv"&&window.dvT? window.dvT: (s=>s);
      if(k==="scrollTo") return ()=>{};
      const v=Reflect.get(tg,k); return typeof v==="function"&&!/^[A-Z]/.test(String(k))?v.bind(tg):v; },
      set(tg,k,v){ tg[k]=v; return true; }});
    const tmrs={};   /* one per case: opening another case must not drop the first one's change */
    const HOST={
      register(api){ E.api=api; },
      lang:()=>lang,
      inCase:()=>!!E.caseId,
      changed(form){ const k=form&&form.courtId||""; clearTimeout(tmrs[k]); tmrs[k]=setTimeout(()=>{ delete tmrs[k]; embedSync(kind,form); },700); },
      async save(text,state){ const c=caseById(E.caseId); if(!c) return; c.tharikaState=state; c.tharikaAt=isoDT(new Date()); c.fields=c.fields||{}; c.fields["ތަރިކަ ބެހުމުގެ ހިސާބު"]=String(text||"").slice(0,20000);
        await newDocFromText(c,"ތަރިކަ ބެހުމުގެ ހިސާބު، "+fD(new Date()),"note",text||"",false); toast(t("ތަރިކަ ބެހުމުގެ ހިސާބު މައްސަލައަށް ރައްކާކުރެވިއްޖެ.","The inheritance working is saved to the case.")); }
    };
    if(lang==="dv"&&kind!=="tharika"&&window.DVI18N) window.DVI18N.attach(page);
    def.run.call(W,D,W,HOST);
    if(kind==="tharika"){ let k=null; ["click","input","change"].forEach(ty=>sh.addEventListener(ty,()=>{ clearTimeout(k); k=setTimeout(()=>embedHeirsKeep(E),500); })); }
    return E;
  });
  return E.ready;
}
/* a judgment opened for the first time starts in the format chosen in Settings; after that its own choice stands */
function embedFormat(kind,E){
  const want=Store.settings[kind==="crim"?"format":"formatCiv"]; if(!want||E.api.hasDraft()||E.api.isProc()) return;
  const s=E.host.shadowRoot.querySelector('select[data-k="format"]'); if(!s||s.value===want||![...s.options].some(o=>o.value===want)) return;
  s.value=want; s.dispatchEvent(new Event("input",{bubbles:true})); s.dispatchEvent(new Event("change",{bubbles:true}));
}
/* writing, matching, translating or checking a draft: until it ends, the part keeps the case it is working on */
const embedWorking=E=>{ const a=E.host.shadowRoot.getElementById("auditRun"); return E.api.busy()||!!(a&&a.disabled); };
async function embedOpen(kind,E,c){
  if(E.caseId===c.id) return;
  await E.api.ready();
  if(embedWorking(E)) return;
  const first=!c.bench;
  await E.api.open(benchPayload(c));
  const f=E.api.form(); E.caseId=f&&f.courtId||null;      /* the case that is really open, whatever was asked for */
  if(first&&E.caseId===c.id) embedFormat(kind,E);
}
/* never another case's judgment under this case's name */
function embedBusy(kind,E,box,c,view){
  const o=E.caseId&&caseById(E.caseId);
  if(!embedWorking(E)) return h("div",{class:"note"},t("އެކައުންޓުން ޖަވާބެއް ނުލިބޭތީ، މި މައްސަލައިގެ ހުކުމުގެ ފައިލު ނުހުޅުވުނު. ގުޅުން (އިންޓަރނެޓު) ބައްލަވައިފައި އަލުން މަސައްކަތްކުރައްވާ.","Your account did not answer, so this case's judgment file could not be opened. Check the connection and try again.")," ",
    h("button",{class:"btn sm",type:"button",onclick:()=>embedShow(kind,box,c,view)},t("އަލުން މަސައްކަތްކުރުން","Try again")));
  return h("div",{class:"note"},t("ހުކުމުގެ ބައިގައި އެހެން މައްސަލައެއްގެ މަސައްކަތެއް ކުރަމުންދެއެވެ. އެ ނިމުމުން އަލުން ހުޅުއްވާ. ނުނިމޭނަމަ އެޕު އަލުން ލޯޑުކުރައްވާ.","The judgment part is still working on another case. Open this one again when it has finished. If it does not finish, reload the app.")," ",
    o?h("a",{class:"btn sm",href:"#c-"+o.id+"/dv"},(o.no||"")+" ",t("ހުޅުވުން","Open")):null," ",
    h("button",{class:"btn sm",type:"button",onclick:()=>embedShow(kind,box,c,view)},t("އަލުން މަސައްކަތްކުރުން","Try again")));
}
/* the inheritance calculator: a case starts with nobody entered (not with a worked example or the last case's heirs), and
   what is entered stays with the case without pressing Save */
const HEIRS_BLANK=JSON.stringify({sex:"male",counts:{},estate:{gross:"",funeral:"",debts:"",bequest:""},land:"",takh:"",srule:"bm",gfView:"zayd",arham:[],assets:[],foreign:[]});
function embedHeirsKeep(E){
  const c=E.caseId&&E.api&&caseById(E.caseId); if(!c) return;
  const s=E.api.state(); if(s===E.heirs) return;
  E.heirs=s; c.tharikaState=s; return saveCase(c);
}
/* draw a part in a container; with a case, open that case's record in it */
async function embedShow(kind,box,c,view){
  R(box,h("div",{class:"empty"},h("span",{class:"spin"})));
  let E; try{ E=await embedMount(kind); }catch(e){ console.error(e); R(box,h("div",{class:"note"},t("މި ބައި ލޯޑެއް ނުވި.","This part could not be loaded."))); return null; }
  if(!box.isConnected) return E;
  R(box,E.host);
  if(!E.api){ R(box,h("div",{class:"note"},t("މި ބައި ފެށިއެއް ނުގަނެވުނު.","This part did not start."))); return E; }
  if(kind==="tharika"){ if(E.caseId!==(c?c.id:null)||!c){ embedHeirsKeep(E); E.caseId=c?c.id:null; E.api.open(c&&!c.tharikaState?{tharikaState:HEIRS_BLANK}:c||null); E.heirs=E.api.state(); } return E; }
  if(c){ /* one opening at a time: with two at once the slower could end up on the page of the other */
    await (E.opening=(E.opening||Promise.resolve()).catch(()=>{}).then(()=>embedOpen(kind,E,c)));
    if(!box.isConnected) return null;
    if(E.caseId!==c.id){ R(box,embedBusy(kind,E,box,c,view)); return null; }
  }
  if(!c) E.caseId=null;
  E.host.dataset.view=view||"";
  if(view) E.api.show(view);
  return E;
}
/* one record: what the case file says about numbers, parties and charge is the case's own */
async function embedSync(kind,f){ await detailSync(kind,f); await verdictSync(kind,f); }
async function detailSync(kind,f){
  const c=f&&f.courtId&&caseById(f.courtId); if(!c) return;
  const set=(k,v)=>{ v=String(v||"").trim(); if(v&&c[k]!==v){ c[k]=v; return true; } return false; };
  let ch=false;
  if(kind==="crim"){
    if(f.type&&TYPES[f.type]&&c.type!==f.type&&TYPES[f.type].g===c.group){ c.type=f.type; ch=true; }
    const p=f.p||{};
    if(f.type==="trial"||!f.type){ ch=set("partyA",f.prosecutor)||ch; ch=set("partyB",f.accused)||ch; ch=set("offence",f.offenceKind)||ch; }
    else { ch=set("partyA",p.applicant)||ch; ch=set("partyB",p.suspect||p.accused||p.detainee||p.subject||p.owner)||ch; ch=set("offence",p.offence)||ch; }
  } else {
    ch=set("partyA",f.claimant)||ch; ch=set("partyB",f.respondent)||ch; ch=set("offence",f.claimType)||ch;
  }
  ch=set("regNo",f.regNo)||ch;
  const no=String(f.caseNo||"").trim(); let claim=false; if(no&&no!==c.no){ c.no=no; delete c.noTemp; ch=true; claim=true; }
  if(!c.title&&(c.partyB||c.partyA)){ c.title=c.partyB||c.partyA; ch=true; }
  const E=EMB[kind]; if(E&&E.api&&E.caseId===c.id){ try{ const st=E.api.stage(); if(!c.bench||c.bench.stage!==st){ c.bench={kind,stage:st}; ch=true; } }catch(e){} }
  if(ch){ await saveCase(c); if(claim) await claimNo(c); }
}
