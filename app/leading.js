/* Qaziyya: precedents beside the procedure, and what each Saeed Lex import brought.
   - Every step that cites law sections shows the Supreme Court and High Court judgments whose headnotes cite the same
     sections (proc-prec.json, made by tools/build_proc_precedents.py), with that headnote as the rule.
   - Every kind of case shows its leading cases (the Constitution articles and sections it turns on, and its subjects).
   - "New judgments" lists what the last imports added (lib-data/index.json info.syncs), magistrate court appeals first. */
"use strict";
let PPREC=null;
const loadProcPrec=()=>PPREC? Promise.resolve(PPREC): getJSON("proc-prec.json").catch(()=>({crim:{},civ:{},tracks:{}})).then(j=>PPREC=j);
/* save a mark without redrawing the page, so an open list stays open */
async function holdSave(f){ UI.hold=true; try{ await f(); }finally{ UI.hold=false; } }
function precMarkBtn(c,redraw){
  const key="prec:"+c.id, on=!!checkedOn(key);
  return h("button",{class:"btn sm"+(on?" ghost":""),type:"button",onclick:async()=>{ await holdSave(()=>setChecked(key,!on)); toast(on?t("ބެލިކަމުގެ ފާހަގަ ނަގައިފި.","Mark removed."):t("ބެލިކަމަށް ފާހަގަކުރެވިއްޖެ.","Marked as checked.")); redraw&&redraw(); }},
    on?t("ފާހަގަ ނެގުން","Remove my mark"):[I("check"),t(" ހުކުމް ބަލައި ކަށަވަރުކުރީމް"," I have checked this judgment")]);
}
/* the later-treatment pill, from laterKind (checks.js), read the same way as the judgment pages */
function laterPill(c){ const k=laterKind(c); if(!k) return null;
  const L={bad:["ފަހުން ބާތިލުކޮށް ނުވަތަ ބަދަލުކޮށްފައި","Overruled or set aside"],part:["ބައެއް ބަދަލުކޮށްފައި","Partly varied"],doubt:["ފަހުން ހިނގި ގޮތް ސާފެއް ނޫން","Later history unclear"],pending:["އިސްތިއުނާފުގައި","Appeal pending"]}[k];
  return h("span",{class:"pill "+(k==="bad"?"over":"due"),title:c.later||""},t(L[0],L[1])); }

/* one precedent: number, court, date, standing, the rule (the headnote that cites the section), later treatment */
function precRow(c,hi){
  const hn=(c.hn||[])[hi]||(c.hn||[])[0]||["",""], rule=String(hn[1]||c.outcome||"");
  const later=c.later&&!/^Verify subsequent treatment$/.test(c.later)?c.later:"";
  const short=rule.length>280;
  const ruleEl=h("div",{class:"prule",dir:"auto"},short?rule.slice(0,260)+"…":rule);
  if(short){ ruleEl.style.cursor="pointer"; ruleEl.title=t("ފުރިހަމައަށް ކިޔުމަށް","Click to read it all"); ruleEl.onclick=()=>{ ruleEl.textContent=rule; ruleEl.style.cursor=""; ruleEl.onclick=null; }; }
  const row=h("div",{class:"prec"});
  if(!c.hn){ R(ruleEl,h("span",{class:"spin"})); fullCase(c).then(()=>row.replaceWith(precRow(c,hi))).catch(()=>R(ruleEl,c.line||"")); }
  const draw=()=>R(row,
    h("div",{class:"bar",style:"gap:8px;flex-wrap:wrap"},h("b",{class:"n"},c.cite||c.no),h("span",{class:"sm mut"},courtName(c.court)+(c.date?" · "+c.date:"")),precPill(c),laterPill(c)),
    ruleEl,
    later?h("div",{class:"sm"+(laterKind(c)==="bad"?"":" mut"),style:laterKind(c)==="bad"?"color:#9b1c1c":""},later):null,
    h("div",{class:"bar",style:"gap:8px;margin-top:2px"},c.url&&/^https:\/\//.test(c.url)?h("a",{class:"sm",href:c.url,target:"_blank",rel:"noopener"},"Saeed Lex"):null,precMarkBtn(c,draw)));
  draw();
  return row;
}
/* a list of [lib,id,hn] shown five at a time */
function precList(items){
  const box=h("div",{class:"plist"},h("span",{class:"spin"}));
  loadCaseIndex().then(()=>{
    const L=items.map(([lib,id,hi])=>{ const c=precById(lib,id); return c&&[c,hi]; }).filter(Boolean);
    let n=5; const draw=()=>R(box,L.slice(0,n).map(([c,hi])=>precRow(c,hi)),
      L.length>n?h("button",{class:"btn sm ghost",type:"button",onclick:()=>{ n=L.length; draw(); }},t("ހުރިހާ "+L.length+" ދައްކާ","Show all "+L.length)):null,
      L.length?null:h("div",{class:"mut sm"},t("ނުފެނުނު.","None found.")));
    draw();
  }).catch(()=>R(box,h("div",{class:"note"},t("ލޯޑެއް ނުވި.","Could not load."))));
  return box;
}
/* the judgments on the sections a step cites */
function stepPrecItems(x){
  const out=[], seen=new Set();
  (x.refs||[]).forEach(([l,n])=>["crim","civ"].forEach(lib=>((PPREC[lib]||{})[l+":"+n]||[]).forEach(([id,hi])=>{ if(!seen.has(id)){ seen.add(id); out.push([lib,id,hi]); } })));
  return out;
}
function stepPrecBox(x){
  if(!(x.refs||[]).length) return null;
  const d=h("details",{class:"art pprec",hidden:""});
  loadProcPrec().then(()=>{ const items=stepPrecItems(x); if(!items.length) return;
    d.hidden=false;
    d.appendChild(h("summary",null,I("scale")," ",t("މި މާއްދާތަކާ ބެހޭ ސާބިގާ","Precedents on these sections"),h("span",{class:"sm mut"}," · "+items.length)));
    let done=false; d.ontoggle=()=>{ if(d.open&&!done){ done=true; d.appendChild(precList(items)); } }; });
  return d;
}
const _articleBoxL=articleBox;
articleBox=function(x){ const a=_articleBoxL(x), p=stepPrecBox(x); return p? h("div",null,a,p): a; };

/* the leading cases for a whole kind of case */
function leadBox(trackK){
  const d=h("details",{class:"card pprec lead",hidden:""});
  loadProcPrec().then(P=>{ const tr=(P.tracks||{})[trackK]; if(!tr) return;
    const items=[]; Object.entries(tr).forEach(([lib,L])=>L.forEach(([id,hi])=>items.push([lib,id,hi]))); if(!items.length) return;
    d.hidden=false;
    d.appendChild(h("summary",null,I("scale")," ",h("b",null,t("މި ބާވަތުގެ މައްސަލަތަކުގައި މުހިންމު ސާބިގާ","Leading cases for this kind of case")),h("span",{class:"sm mut"}," · "+items.length)));
    d.appendChild(h("p",{class:"sm mut"},t("ސުޕްރީމް ކޯޓާއި ހައިކޯޓުގެ ހުކުމްތައް: މި ބާވަތުގެ މައްސަލަތަކާ ގުޅޭ ގާނޫނުއަސާސީގެ މާއްދާތަކާއި އިޖުރާއަތުގެ މާއްދާތައް ބަޔާންކުރާ ހުކުމްތައް ކުރިން. ތިޔަ ބެލި ސާބިގާ އަދި ތައްޔާރުކުރި ލިސްޓު ކުރިން.","Supreme Court and High Court judgments that cite the Constitution articles and procedure sections this kind of case turns on, then leading cases on its subject. Checked ones first.")));
    let done=false; d.ontoggle=()=>{ if(d.open&&!done){ done=true; d.appendChild(precList(items)); } }; });
  return d;
}

/* ---------------- new judgments from each import ---------------- */
const NEWSEEN=()=>(Store.settings.newSeen=Store.settings.newSeen||{});
const isMagCourt=r=>/މެޖިސްޓްރޭޓް/.test(r[14]||"");
const reversed=r=>{ const o=DVN(r[10]||""); return !/^އިސްތިއުނާފު ބާތިލ/.test(o)&&/ބާތިލ|ބަދަލުކުރި|އަލުން ބެލުމަށ|އުވާލ/.test(o); };
const NEW_GROUPS=[["crim",()=>t("ޖިނާއީ","Criminal"),r=>r[5]==="ޖިނާއީ"],["civ",()=>t("މަދަނީ އަދި އާއިލީ","Civil and family"),r=>/މަދަނީ|އާއިލީ|ޢާއިލީ|ފައިސާ ހޯދުން|ބެލެނިވެރިކަމ/.test(r[5]||"")],["other",()=>t("އެހެނިހެން","Other"),null]];
function newRows(ix,si){
  const s=((ix.info||{}).syncs||[])[si||0]; if(!s) return [];
  const R0=new Map(ix.cases.map(r=>[r[0],r]));
  const L=[...s.added.map(id=>[id,"new"]),...s.published.map(id=>[id,"pub"])].map(([id,k])=>{ const r=R0.get(id); return r&&{r,k}; }).filter(Boolean);
  const w=x=>(isMagCourt(x.r)?0:4)+(reversed(x.r)?0:2)+(x.r[3]==="SC"?0:1);
  return L.sort((a,b)=>w(a)-w(b)||String(b.r[4]).localeCompare(String(a.r[4])));
}
/* how many judgments of the last import are not read yet (lib-info.json, made by tools/build_case_index.cjs) */
const newUnread=()=>getJSON("lib-info.json").then(j=>j.latest.filter(id=>!NEWSEEN()[id]).length);
const NS={sync:0,group:"",unread:false};
function resNew(body){
  R(body,h("div",{class:"empty"},h("span",{class:"spin"})));
  loadLibIndex().then(ix=>{
    const syncs=(ix.info||{}).syncs||[];
    if(!syncs.length){ R(body,h("div",{class:"card"},t("އަދި އިމްޕޯޓެއް ރެކޯޑުކުރެވިފައެއް ނުވެއެވެ.","No import has been recorded yet."))); return; }
    const list=h("div",{class:"list"}), count=h("span",{class:"sm mut"});
    const draw=()=>{ const all=newRows(ix,NS.sync), g=NEW_GROUPS.find(x=>x[0]===NS.group);
      const L=all.filter(x=>(!g||(g[2]?g[2](x.r):!NEW_GROUPS.some(y=>y[2]&&y[2](x.r))))&&(!NS.unread||!NEWSEEN()[x.r[0]]));
      count.textContent=L.length+" "+t("ހުކުމް","judgments")+" · "+all.filter(x=>!NEWSEEN()[x.r[0]]).length+" "+t("ނުކިޔާ","unread");
      R(list,L.length?L.map(x=>newRow(x,draw)):h("div",{class:"empty"},t("ނުފެނުނު.","Nothing here.")));
    };
    const syncSel=sel(String(NS.sync),syncs.map((s,i)=>[String(i),s.d+" · "+(s.added.length+s.published.length)]),v=>{ NS.sync=+v; draw(); });
    syncSel.style.maxWidth="240px";
    const grp=sel(NS.group,[["",t("ހުރިހާ ބާވަތެއް","Every kind")]].concat(NEW_GROUPS.map(g=>[g[0],g[1]()])),v=>{ NS.group=v; draw(); });
    grp.style.maxWidth="240px";
    const un=h("label",{class:"bar sm",style:"gap:6px"},h("input",{type:"checkbox",checked:NS.unread,onchange:e=>{ NS.unread=e.target.checked; draw(); }}),t("ނުކިޔާ ހުކުމް ހަމައެކަނި","Unread only"));
    const allRead=h("button",{class:"btn sm",type:"button",onclick:async()=>{ const at=isoDT(new Date()); newRows(ix,NS.sync).forEach(x=>{ if(!NEWSEEN()[x.r[0]]) NEWSEEN()[x.r[0]]=at; }); await holdSave(saveSettings); draw(); }},I("check"),t("ހުރިހާ ހުކުމެއް ކިޔުނު","Mark all read"));
    R(body,
      h("div",{class:"card",style:"display:flex;flex-direction:column;gap:8px"},
        h("p",{class:"sm",style:"margin:0"},t("ކޮންމެ އިމްޕޯޓަކުން އައި އާ ހުކުމްތަކާއި، ކުރިން ތަފްސީލު ނެތި، ފަހުން ތަފްސީލު އިތުރުކުރެވުނު ހުކުމްތައް. މެޖިސްޓްރޭޓް ކޯޓުތަކުން އިސްތިއުނާފުކުރެވި، ދަށު ކޯޓުގެ ނިންމުން ބަދަލުކުރި ހުކުމްތައް ކުރިން.","What each import brought: new judgments, and earlier ones whose details have now been added. Appeals from magistrate courts where the decision was changed come first.")),
        h("div",{class:"bar qfilters"},syncSel,grp,un,allRead),count),
      h("section",{class:"panel"},h("div",{class:"pb"},list)));
    draw();
  }).catch(e=>{ console.error(e); R(body,h("div",{class:"note"},t("ލައިބްރަރީ ލޯޑެއް ނުވި.","The library could not be loaded."))); });
}
function newRow(x,redraw){
  const r=x.r, seen=!!NEWSEEN()[r[0]];
  const flags=[isMagCourt(r)?h("span",{class:"pill due"},t("މެޖިސްޓްރޭޓް ކޯޓުން","From a magistrate court")):null,
    reversed(r)?h("span",{class:"pill over"},t("ދަށު ކޯޓުގެ ނިންމުން ބަދަލުކުރި","Lower court changed")):null,
    x.k==="pub"?h("span",{class:"chip"},t("ތަފްސީލު އިތުރުކުރެވުނު","Details added")):h("span",{class:"chip gr"},t("އާ","New"))];
  const c={id:r[0]};
  const box=h("div",{class:"newj"+(seen?" seen":"")});
  const draw=()=>{ const s=!!NEWSEEN()[r[0]]; box.className="newj"+(s?" seen":"");
    R(box,h("div",{class:"bar",style:"justify-content:space-between;align-items:flex-start;gap:10px"},
      h("div",{style:"flex:1"},
        h("div",{class:"bar",style:"gap:8px;flex-wrap:wrap"},h("b",{class:"n"},r[2]||r[1]),h("span",{class:"sm mut"},courtName(r[3])+" · "+r[4]+(r[5]?" · "+DVU(r[5]):"")),...flags),
        r[9]?h("div",{dir:"auto"},DVU(r[9])):null,
        r[10]?h("div",{class:"sm"},h("b",null,t("ނިންމުން: ","Outcome: ")),h("span",{dir:"auto"},DVU(r[10]))):null,
        r[14]?h("div",{class:"sm mut"},t("ދަށު ކޯޓު: ","Lower court: "),h("span",{dir:"auto"},DVU(r[14]))):null,
        r[12]?h("div",{class:"sm mut",dir:"auto"},DVU(r[12]).slice(0,300)):null),
      h("div",{class:"bar",style:"flex-direction:column;align-items:stretch;gap:6px"},
        h("button",{class:"btn sm",type:"button",onclick:async()=>{ if(!s){ NEWSEEN()[r[0]]=isoDT(new Date()); await holdSave(saveSettings); draw(); } openJudg(r); }},t("ހުކުމް ހުޅުވުން","Open judgment")),
        h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ if(s) delete NEWSEEN()[r[0]]; else NEWSEEN()[r[0]]=isoDT(new Date()); await holdSave(saveSettings); draw(); redraw&&redraw(); }},s?t("ނުކިޔާ ކަމަށް ބަދަލުކުރުން","Mark unread"):[I("check"),t(" ކިޔުނު ކަމަށް"," Mark read")]),
        precMarkBtn(c,draw))));
  };
  draw();
  return box;
}
/* Today: a line when the last import has unread judgments */
const _viewTodayL=viewToday;
viewToday=function(){
  _viewTodayL();
  const mark=V.lastElementChild;
  newUnread().then(n=>{ if(!n||!mark||!V.contains(mark)||V.querySelector(".newnote")) return;
    V.prepend(h("div",{class:"note newnote",role:"status"},I("scale")," ",t("ލައިބްރަރީއަށް އިތުރުކުރެވުނު "+n+" ހުކުމެއް އަދި ނުކިޔާ.",n+" judgments added to the library are not read yet."),
      " ",h("button",{class:"btn sm dk",type:"button",onclick:()=>{ RS.tab="new"; location.hash="#research"; if(location.hash==="#research") viewResearch(); }},t("ބެލުން","Open"))));
  }).catch(()=>{});
};
