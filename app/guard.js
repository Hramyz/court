/* Unsaved changes: before leaving a page, a section or a window with something typed that is not saved,
   ask: save and go, go without saving, or stay. Fields that save themselves never ask. */
const GUARD={dirty:null,snap:null,pending:0,bypass:false,open:false};
const SAVE_EXACT=/^(ރައްކާކުރުން|Save|Save changes|ރައްކާކޮށް ނިންމާލުން|Save and close)$/;
const SAVE_ANY=/ރައްކާ|\bSave\b/;
const CANCEL_TX=/^(ބާތިލުކުރުން|Cancel)$/;
function guardScope(el){ if(!el||!el.closest) return null; if(el.closest("#mbox")) return "modal"; if(el.closest("#view")) return "view"; return null; }
const ADD_TX=/^(އިތުރުކުރުން|Add|ރެކޯޑުކުރުން|Record)$/;
const btnTx=b=>b.textContent.replace(/\s+/g," ").trim();
function findSave(root,withAdd){
  if(!root) return null;
  const bs=[...root.querySelectorAll("button")].filter(b=>!b.disabled&&b.getClientRects().length&&!b.closest(".embed,.qsecs,.jtools,.th-menu"));
  return bs.find(b=>SAVE_EXACT.test(btnTx(b)))||bs.find(b=>b.classList.contains("dk")&&SAVE_ANY.test(btnTx(b))&&!/·/.test(btnTx(b)))
    ||bs.find(b=>SAVE_ANY.test(btnTx(b))&&!/·|PDF|Word|docx|document|ލިޔުމެއްގެ/.test(btnTx(b)))||(withAdd?bs.find(b=>ADD_TX.test(btnTx(b))):null)
    ||(root.id==="mbox"?bs.find(b=>b.classList.contains("dk")&&!b.classList.contains("ai")&&!b.closest(".hquick")):null)||null;
}
/* the button that keeps what was typed: in a window, its Save; on a page, the Save or Add of the box the field is in */
function saveBtnIn(scope){ if(GUARD.btn&&GUARD.btn.isConnected&&GUARD.btn.getClientRects().length) return GUARD.btn; return scope==="modal"?findSave($("mbox"),true):null; }
const quiet=el=>!!el.closest(".qsearch,.qfilters,.qfilter,.qjump,.embed,.ink-bar,[data-nodirty]")||el.type==="search"||el.type==="file";
/* a picture of the cases and settings as they were before the first change, to put back if the change is dropped */
function guardTake(){ return {cases:new Map(Store.cases.map(c=>[c.id,JSON.stringify(c)])),settings:JSON.stringify(Store.settings)}; }
function guardRestore(){
  const s=GUARD.snap; if(!s) return;
  for(const c of Store.cases){ const was=s.cases.get(c.id); if(was&&JSON.stringify(c)!==was){ const o=JSON.parse(was); for(const k of Object.keys(c)) delete c[k]; Object.assign(c,o); } }
  if(JSON.stringify(Store.settings)!==s.settings){ const o=JSON.parse(s.settings); for(const k of Object.keys(Store.settings)) delete Store.settings[k]; Object.assign(Store.settings,o); }
}
function guardReset(){ GUARD.dirty=null; GUARD.snap=null; GUARD.btn=null; }
const formEl=el=>el&&el.matches&&el.matches("input,select,textarea");
for(const ev of ["focusin","pointerdown"]) document.addEventListener(ev,e=>{ const el=e.target; if(!formEl(el)||quiet(el)) return; if(guardScope(el)&&!GUARD.snap) GUARD.snap=guardTake(); },true);
document.addEventListener("change",e=>{ const el=e.target; if(!formEl(el)||quiet(el)) return; const sc=guardScope(el); if(!sc) return;
  if(GUARD.pending) return;                        /* this field saved itself */
  if(GUARD.dirty&&GUARD.dirty!==sc) return;
  const btn=sc==="modal"?findSave($("mbox"),true):findSave(el.closest(".panel,.card,section,form,details"),true);
  if(btn){ GUARD.dirty=sc; GUARD.btn=btn; } });
/* once something is stored, what is in memory is saved: nothing left to ask about */
for(const name of ["saveCase","saveSettings","regSave"]){
  const f=window[name]; if(typeof f!=="function") continue;
  window[name]=async function(){ GUARD.pending++; try{ return await f.apply(this,arguments); } finally{ GUARD.pending--; if(!GUARD.pending){ guardReset(); } } };
}
/* top-level function declarations are reached by name, so point those names at the wrapped ones */
try{ saveCase=window.saveCase; saveSettings=window.saveSettings; if(typeof regSave==="function") regSave=window.regSave; }catch(e){}
const settle=async()=>{ for(let i=0;i<40&&GUARD.pending;i++) await new Promise(r=>setTimeout(r,50)); };

/* the question itself, above everything else on the screen */
function guardAsk(scope){
  return new Promise(res=>{
    const sb=saveBtnIn(scope);
    const done=v=>{ wrap.remove(); GUARD.open=false; document.removeEventListener("keydown",key,true); res(v); };
    const key=e=>{ if(e.key==="Escape"){ e.preventDefault(); e.stopPropagation(); done("stay"); } };
    const b=(cls,tx,v)=>{ const x=h("button",{class:"btn "+cls,type:"button"},tx); x.onclick=()=>done(v); return x; };
    const wrap=h("div",{class:"qguard",role:"alertdialog","aria-modal":"true","aria-labelledby":"qguard-h"},
      h("div",{class:"box"},
        h("h2",{id:"qguard-h"},t("ބަދަލުތައް ރައްކާކޮށްފައެއް ނުވޭ","Your changes are not saved")),
        h("p",null,t("ލިޔުނު ބައެއް ކަންތައް އަދި ރައްކާކޮށްފައެއް ނުވޭ. ދާން ބޭނުންވަނީ ކިހިނެއް؟","Something you typed has not been saved yet. What would you like to do?")),
        sb&&!SAVE_EXACT.test(btnTx(sb))?h("p",{class:"sm"},t("ރައްކާކުރުމަށް ފިތާލާނީ: ","Saving presses: "),h("b",null,btnTx(sb))):null,
        h("div",{class:"acts"},
          sb?b("dk",ADD_TX.test(btnTx(sb))?t(btnTx(sb)==="ރެކޯޑުކުރުން"||btnTx(sb)==="Record"?"ރެކޯޑުކޮށްފައި ދިޔުން":"އިތުރުކޮށްފައި ދިޔުން",btnTx(sb)==="Record"||btnTx(sb)==="ރެކޯޑުކުރުން"?"Record and go":"Add and go"):t("ރައްކާކޮށްފައި ދިޔުން","Save and go"),"save"):null,
          b("red-out",t("ރައްކާނުކޮށް ދިޔުން","Go without saving"),"drop"),
          b("",t("މިތަނުގައި ހުރުން","Stay here"),"stay"))));
    document.body.append(wrap); GUARD.open=true; document.addEventListener("keydown",key,true);
    wrap.onclick=e=>{ if(e.target===wrap) done("stay"); };
    (wrap.querySelector(".acts button")||wrap).focus();
  });
}
/* ask when needed, then do what was chosen; resolves true when it is fine to go on */
async function guardLeave(scope){
  if(GUARD.open) return false;
  await settle();
  if(!GUARD.dirty||(scope&&GUARD.dirty!==scope)) return true;
  const sc=GUARD.dirty, a=await guardAsk(sc);
  if(a==="stay") return false;
  if(a==="drop"){ guardRestore(); guardReset(); return true; }
  const sb=saveBtnIn(sc); if(!sb){ return false; }
  sb.click(); await new Promise(r=>setTimeout(r,60)); await settle();
  if(GUARD.dirty){ return false; }               /* the save did not go through (a field still needed): stay */
  return true;
}
/* closing a window by its ✕, Esc or the space around it */
async function askClose(){ if(await guardLeave("modal")){ if($("modal").classList.contains("on")) closeModal(); } }
/* Cancel in a window drops what was typed there */
document.addEventListener("click",e=>{ const b=e.target.closest&&e.target.closest("#mbox button"); if(b&&CANCEL_TX.test(b.textContent.trim())&&GUARD.dirty==="modal"){ guardRestore(); guardReset(); } },true);
/* leaving the page: links, the menus, the back button, the case sections */
document.addEventListener("click",async e=>{
  if(GUARD.bypass||GUARD.open||GUARD.dirty!=="view") return;
  const el=e.target.closest&&e.target.closest('a[href^="#"],.qbackbtn,.qsecs button,.qsecs select,.stages button,.qbrand,.qacts a');
  if(!el||(el.closest("#view")&&!el.closest(".qsecs,.stages")&&el.tagName!=="A")) return;
  if(el.tagName==="A"&&el.getAttribute("href")===location.hash) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if(await guardLeave("view")){ GUARD.bypass=true; try{ el.click(); } finally{ GUARD.bypass=false; } }
},true);
document.addEventListener("change",async e=>{ /* the section picker on a phone */
  const s=e.target; if(!(s.closest&&s.closest(".qsecs"))||GUARD.bypass||GUARD.dirty!=="view") return;
  const v=s.value; e.stopImmediatePropagation(); s.value=UI.caseTab||s.value;
  if(await guardLeave("view")){ GUARD.bypass=true; s.value=v; s.dispatchEvent(new Event("change",{bubbles:true})); GUARD.bypass=false; }
},true);
/* the browser's or the iPad's own back: put the address back as it was (the page is still showing), then ask */
const guardHolds=()=>!!GUARD.dirty;
window.addEventListener("hashchange",async e=>{
  if(!GUARD.dirty) return;
  const to=location.hash, from=e.oldURL&&e.oldURL.includes("#")?e.oldURL.slice(e.oldURL.indexOf("#")):"#today";
  history.replaceState(null,"",from);
  if(await guardLeave()) location.hash=to;
});
/* a new window or a new page starts with nothing to ask about */
{ const _open=openModal; openModal=function(){ if(GUARD.dirty!=="view") guardReset(); return _open.apply(this,arguments); }; }
{ const _close=closeModal; closeModal=function(){ if(GUARD.dirty==="modal") guardReset(); return _close.apply(this,arguments); }; }
window.addEventListener("beforeunload",e=>{ if(GUARD.dirty){ e.preventDefault(); e.returnValue=""; } });

/* a field with no label of its own takes its name from its table column, its section heading or the page title, so a screen reader and voice control can say it */
function nameFields(root){
  const tx=e=>e?e.textContent.replace(/\s+/g," ").trim().slice(0,80):"";
  for(const el of root.querySelectorAll("input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=hidden]),select,textarea")){
    if(el.labels&&el.labels.length||el.title||el.placeholder||el.hasAttribute("aria-label")||el.hasAttribute("aria-labelledby")) continue;
    const td=el.closest("td"), th=td&&td.closest("table").querySelector("tr").children[td.cellIndex], box=el.closest("details,.panel,.card,section");
    const near=th&&th.tagName==="TH"?tx(th):tx(box&&box.querySelector("summary,h2,h3"));
    const all=el.tagName==="SELECT"&&el.options[0]&&(el.options[0].value===""||el.options[0].value==="all")?tx(el.options[0]):"";
    const name=[near||tx($("view").querySelector("h1,h2")),all].filter(Boolean).join(": "); if(name) el.setAttribute("aria-label",name);
  }
}
{ let due=0; const later=()=>{ if(!due) due=setTimeout(()=>{ due=0; nameFields($("view")); nameFields($("mbox")); },200); };
  for(const id of ["view","mbox"]) new MutationObserver(later).observe($(id),{childList:true,subtree:true}); }
