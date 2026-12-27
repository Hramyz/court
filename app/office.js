/* Qaziyya: the Court office page. The lists of the court's daily, weekly, monthly and yearly work to tick, who does what, and how to deal
   with other offices, from office.json, which tools/build_handbook.py writes from the handbook's own file (ch/office.txt).
   Kept in settings.office: chief (acting chief magistrate now) and ticks {list: {p: period, k: {item: 1}}}. No staff names and no money. */
"use strict";
const OFS={g:"L",k:"day"}; /* the tab (L lists, W who does what, O other offices) and the open list */
const OFWHO={c:["ކޯޓުގެ އިސް މެޖިސްޓްރޭޓު","Court's chief magistrate"],m:["ކޮންމެ މެޖިސްޓްރޭޓެއް","Each magistrate"],r:["ރަޖިސްޓްރާރު","Registrar"],a:["އެޑްމިނިސްޓްރޭޓަރު","Administrator"],s:["މުވައްޒަފުން","Staff"],q:["ޖުޑީޝަލް ދާއިރާގެ އިސް މެޖިސްޓްރޭޓު","Chief magistrate of the circuit"]};
let HBOFF=[];
const loadOffice=()=>getJSON("office.json").then(j=>HBOFF=j);
const offSaved=()=>{ const o=Store.settings.office=Store.settings.office||{}; o.ticks=o.ticks||{}; return o; };
function offOpen(key){ const x=HBOFF.find(o=>o.k===key); if(x) Object.assign(OFS,{g:x.g,k:key}); }
/* the period a list's ticks belong to: a new day, week (from Sunday), month or year starts it empty */
function offPeriod(k,d=new Date()){
  const day=isoD(d);
  if(k==="week"){ const s=new Date(d); s.setDate(s.getDate()-s.getDay()); return isoD(s); }
  return k==="day"?day:k==="month"?day.slice(0,7):k==="year"?day.slice(0,4):"";
}
const offTicks=k=>{ const x=offSaved().ticks[k]; return x&&x.p===offPeriod(k)?x.k:{}; };
async function offTick(k,item,on){
  const S=offSaved(), cur={...offTicks(k)}; if(on) cur[item]=1; else delete cur[item];
  S.ticks[k]={p:offPeriod(k),k:cur}; await holdSave(saveSettings);
}
function offRow(x,r,ticks,after){
  const text=prT(r.t), id="of-"+r.k;
  if(x.g!=="L") return h("div",{class:"of-row"},h("div",null,h("div",null,text),scrCite(r.r)));
  const cb=h("input",{type:"checkbox",id,onchange:async e=>{ await offTick(x.k,r.k,e.target.checked); after(); }}); cb.checked=!!ticks[r.k];
  return h("div",{class:"of-row"},cb,h("div",null,h("label",{for:id},text),h("div",{class:"sm mut"},t(...OFWHO[r.w])),scrCite(r.r)));
}
function offList(x,draw){
  const chief=!!offSaved().chief, ticks=offTicks(x.k), handover=x.k==="start"||x.k==="end";
  const count=h("div",{class:"sm mut",role:"status"}), say=()=>{ const n=Object.keys(offTicks(x.k)).length; R(count,t("ފާހަގަކުރެވިފައި: ","Ticked: "),h("span",{dir:"ltr"},n+" / "+x.i.length)); };
  const mine=x.i.filter(r=>handover||r.w==="m"||(chief&&r.w==="c")), rest=x.i.filter(r=>!mine.includes(r)), rows=L=>L.map(r=>offRow(x,r,ticks,say));
  say();
  return [count,mine.length?h("section",{class:"card of-mine"},handover?null:h("h2",null,t("ތިޔަބޭފުޅާގެ މަސައްކަތް","Your work")),rows(mine)):null,
    rest.length?h("section",{class:"card of-rest"},h("h2",null,chief?t("އެހެން ފަރާތްތައް ކުރާ ކަންކަން. ކުރެވޭތޯ ބައްލަވާށެވެ","Done by others. See that it is done"):t("އެހެން ފަރާތްތައް ކުރާ ކަންކަން","Done by others")),
      chief?null:h("p",{class:"sm mut"},t("އިސް މެޖިސްޓްރޭޓުގެ މަސްއޫލިއްޔަތާ ހަވާލުވެ ނުހުންނެވިއިރު، މިއީ އެނގިވަޑައިގަތުމަށްޓަކައެވެ.","While you are not acting chief magistrate, this is for you to know, not to run.")),rows(rest)):null,
    h("div",{class:"bar"},h("button",{type:"button",class:"btn",onclick:async()=>{ delete offSaved().ticks[x.k]; await holdSave(saveSettings); draw(); }},t("ފާހަގަތައް ފޮހެލުން","Clear the ticks")))];
}
function viewOffice(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})));
  return loadOffice().then(J=>{
    if((location.hash||"")!=="#office") return;
    const draw=at=>{
      const y=scrollY, L=J.filter(x=>x.g===OFS.g), x=L.find(o=>o.k===OFS.k)||L[0], S=offSaved(), name=o=>prT(o.t), open=k=>{ OFS.k=k; draw(".of-t"); }; OFS.k=x.k;
      const tab=(g,dv,en)=>h("button",{type:"button",class:"lktab"+(OFS.g===g?" on":""),"aria-pressed":String(OFS.g===g),onclick:()=>{ OFS.g=g; draw(); }},t(dv,en));
      const rail=h("nav",{class:"prail","aria-label":t("ލިސްޓުތައް","Lists")},L.map(o=>h("button",{type:"button",class:"psub"+(o===x?" on":""),"aria-current":o===x?"true":null,onclick:()=>open(o.k)},h("span",null,name(o)),h("span",{class:"n",dir:"ltr"},String(o.i.length)))));
      const ph=sel(x.k,L.map(o=>[o.k,name(o)]),open); ph.classList.add("psubsel"); ph.setAttribute("aria-label",t("ލިސްޓު","List"));
      const sw=h("input",{type:"checkbox",onchange:async e=>{ S.chief=e.target.checked; await holdSave(saveSettings); draw(); }}); sw.checked=!!S.chief;
      R(V,page(t("ކޯޓުގެ އޮފީސް","Court office"),t("ކޯޓުގެ އޮފީހުގެ މަސައްކަތާއި، ކުރާ ފަރާތާއި، މާއްދާ. މުވައްޒަފުންގެ ނަމެއް ނުވަތަ ފައިސާގެ ހިސާބެއް މިތަނުގައި ނުބެހެއްޓެއެވެ.","The work of the court office, who does it, and the rule. No staff names or money records are kept here.")),
        h("section",{class:"card of-chief","data-nodirty":""},h("label",{class:"bar",style:"gap:8px"},sw,h("b",null,t("މިހާރު މިހުންނަނީ އިސް މެޖިސްޓްރޭޓުގެ މަސްއޫލިއްޔަތާ ހަވާލުވެގެން","I am acting chief magistrate now"))),
          h("p",{class:"sm mut"},t("އިސް މެޖިސްޓްރޭޓު ޗުއްޓީގައި ހުންނަވާއިރު މި ޖައްސަވާށެވެ. އޭރުން އެ މަސްއޫލިއްޔަތުތައް ތިޔަބޭފުޅާގެ ލިސްޓުގައި ފެންނާނެއެވެ.","Tick this while the chief magistrate is on leave. Those duties then move into your own list."))),
        h("div",{class:"lktabs"},tab("L","ލިސްޓުތައް","Lists to tick"),tab("W","ކުރާ ފަރާތް","Who does what"),tab("O","އެހެން އިދާރާތައް","Other offices")),
        h("div",{class:"pwrap"},rail,h("div",{class:"pmain","data-nodirty":""},ph,h("h2",{class:"of-t",tabindex:"-1"},name(x)),x.n[0]?h("p",{class:"mut"},prT(x.n)):null,x.g==="L"?offList(x,draw):h("section",{class:"card"},x.i.map(r=>offRow(x,r))))));
      if(at){ const e=V.querySelector(at); if(e) e.focus({preventScroll:true}); window.scrollTo(0,Math.min(y,V.querySelector(".pwrap").offsetTop)); } else window.scrollTo(0,y);
    };
    draw();
  }).catch(loadFail("#office",viewOffice));
}
