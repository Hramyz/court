/* Qaziyya: the criminal and civil judgment work and the inheritance calculator, drawn inside the case.
   Their own code, wording and rules (embed/*.js, built from src-pages/) run unchanged; this file
   gives them their place on the page, keeps one record per case, and links them to the AI inbox. */
"use strict";
const EMB={};
const embLang=()=>Store.settings.lang==="en"?"en":"dv";
const EMB_SKIN=`
:host{display:block;--bg:transparent;--surface:#fff;--ink:#20253a;--muted:#687187;--line:#d7e1dc;--accent:#175d4e;--accent-ink:#fff;--accent-soft:#e2f1e7;
  --f-display:Faruma,"MV Boli",sans-serif;--f-body:Faruma,"MV Boli",sans-serif;--f-thaana:Faruma,"MV Boli",sans-serif;--panel:#fff;--soft:#f5f7fc}
.page{background:transparent!important;padding:0!important;margin:0!important;font-family:Faruma,"MV Boli",system-ui,sans-serif;color:var(--ink)}
.app{display:block!important;min-height:0!important}
.side,header.top,#view-home,#view-lib,#view-act,#exBanner,#homeEx{display:none!important}
.main,.wrap{max-width:none!important;margin:0!important;padding:0!important}
.card{background:#ffffffef!important;border:1px solid #d7e1dc!important;border-radius:16px!important;box-shadow:0 3px 13px #283c7009!important}
.btn.primary,.btn.pri{background:#175d4e!important;border-color:#175d4e!important;color:#fff!important}
.bar{position:sticky!important;bottom:0!important;left:auto!important;right:auto!important;margin-top:16px;border-radius:14px;border:1px solid #d7e1dc;box-shadow:0 -4px 18px #283c7012;background:#fff!important}
.bar .in{max-width:none!important}
.n,.num{font-family:system-ui,sans-serif}
:host([data-view=set]) .bar{display:none!important}
`;
const EMB_SKIN_THARIKA=`
:host{display:block}
.page{background:transparent!important}
.wrap{max-width:none!important;padding-block:0 24px!important}
`;
const EMB_WORKSPACE=`
.page[lang=en]{font-family:system-ui,Faruma,sans-serif}
.card{border-radius:14px!important;border-color:#d7e1dc!important;background:#fff}
.btn.pri,.btn.primary{background:#175d4e!important;border-color:#175d4e!important;color:white!important}
input:not([type=checkbox]):not([type=radio]),select,textarea{max-width:100%;border-radius:8px}
:focus-visible{outline:3px solid #197662;outline-offset:2px}
@media(max-width:760px){.card{padding:12px!important}.bar .in{flex-wrap:wrap}.page{overflow-wrap:anywhere}}
`;
/* bench records saved before Qaziyya: link each to its case by number, or open a case for it */
async function benchMigrate(kind){
  const S=Store.settings; S.benchMigrated=S.benchMigrated||{};
  if(S.benchMigrated[kind]) return 0;
  const LK=kind==="crim"?"cjd-cases":"jd2-cases";
  let local={}; try{ local=JSON.parse(localStorage.getItem(LK)||"{}")||{}; }catch(e){}
  const recs=Object.assign({},local); let col=null;
  if(Store.mode==="db"){
    try{ col=Store.db.collection("data/users/"+Store.uid+"/bench/"+kind); const snap=await col.where("kind","==","case").get();
      snap.docs.forEach(d=>{ const r=d.data(); if(r&&r.id&&r.form&&(!recs[r.id]||(r.updated||0)>=(recs[r.id].updated||0))) recs[r.id]=clone(r); });
    }catch(e){ console.warn(e); return 0; }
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
  try{ localStorage.setItem(LK,JSON.stringify(local)); }catch(e){}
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
    let tmr=null;
    const HOST={
      register(api){ E.api=api; },
      lang:()=>lang,
      inCase:()=>!!E.caseId,
      changed(form){ clearTimeout(tmr); tmr=setTimeout(()=>embedSync(kind,form),700); },
      async save(text,state){ const c=caseById(E.caseId); if(!c) return; c.tharikaState=state; c.tharikaAt=isoDT(new Date()); c.fields=c.fields||{}; c.fields["ތަރިކަ ބެހުމުގެ ހިސާބު"]=String(text||"").slice(0,20000);
        await newDocFromText(c,"ތަރިކަ ބެހުމުގެ ހިސާބު، "+fD(new Date()),"note",text||"",false); toast(t("ތަރިކަ ބެހުމުގެ ހިސާބު މައްސަލައަށް ރައްކާކުރެވިއްޖެ.","The inheritance working is saved to the case.")); }
    };
    if(lang==="dv"&&kind!=="tharika"&&window.DVI18N) window.DVI18N.attach(page);
    def.run.call(W,D,W,HOST);
    return E;
  });
  return E.ready;
}
/* draw a part in a container; with a case, open that case's record in it */
async function embedShow(kind,box,c,view){
  R(box,h("div",{class:"empty"},h("span",{class:"spin"})));
  let E; try{ E=await embedMount(kind); }catch(e){ console.error(e); R(box,h("div",{class:"note"},t("މި ބައި ލޯޑެއް ނުވި.","This part could not be loaded."))); return null; }
  if(!box.isConnected) return E;
  R(box,E.host);
  if(!E.api){ R(box,h("div",{class:"note"},t("މި ބައި ފެށިއެއް ނުގަނެވުނު.","This part did not start."))); return E; }
  if(kind==="tharika"){ if(E.caseId!==(c?c.id:null)||!c){ E.caseId=c?c.id:null; E.api.open(c||null); } return E; }
  if(c&&E.caseId!==c.id){ E.caseId=c.id; await E.api.ready(); await E.api.open(benchPayload(c)); }
  if(!c) E.caseId=null;
  E.host.dataset.view=view||"";
  if(view) E.api.show(view);
  return E;
}
/* one record: what the case file says about numbers, parties and charge is the case's own */
async function embedSync(kind,f){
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
