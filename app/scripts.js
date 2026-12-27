/* Qaziyya: the Hearing scripts tab. Puts the scripts of scripts-data.js beside those of say.js (one mechanism: the same own wording,
   reviewed marks and Settings editor), adds what to say to each likely answer, and shows them
   - on the Scripts page: by type of case, with search, filled from a case if one is chosen;
   - in the hearing screen: the replies under each step, the words for this type of case, and "when something happens".
   The words to say are Dhivehi in both languages; headings, notes and answers follow the screen language. */
"use strict";
const SCR_META={}; /* key -> [{t,en,refs,r}] */
const scrNotes=s=>String(s).split("\n").map(l=>{ if(l[0]!=="#") return l; const [dv,en]=l.slice(1).split("||"); SCR_NOTE[dv.trim()]=en; return "("+dv.trim()+")"; }).join("\n");
Object.entries(SCR_NEW).forEach(([k,S])=>{ SAY0[k]={}; SCR_META[k]=S.map(([dv,en,w,refs,r])=>{ SAY0[k][dv]=scrNotes(w); return {t:dv,en,refs,r:(r||[]).map(x=>[x[0],x[1],scrNotes(x[2])])}; }); });
Object.entries(SCR_OLD).forEach(([k,S])=>{ SCR_META[k]=Object.keys(SAY0[k]).map((dv,i)=>({t:dv,en:S[i][0],refs:S[i][1],r:(S[i][2]||[]).map(x=>[x[0],x[1],scrNotes(x[2])])})); });
const SCR_KEYS=[["contempt","Orders: contempt of court","އަމުރު: ކޯޓުގެ ހުރުމަތް ކެނޑުން"],["arrest","Orders: arrest","އަމުރު: ހައްޔަރުކުރުން"],["search","Orders: search of a place","އަމުރު: ބަލައި ފާސްކުރުން"],["order","Orders: other court orders, travel ban","އަމުރު: އެހެން އަމުރުތަކާއި، ފުރުން މަނާކުރުން"],["civorder","Orders: civil court order","އަމުރު: މަދަނީ ކޯޓު އަމުރު"],["civtemp","Orders: civil interim order","އަމުރު: މަދަނީ ވަގުތީ އަމުރު"],
 ["civpre","Civil: settlement and track","މަދަނީ: އެއްބަސްވުމާއި ޓްރެކް"],["civdef","Civil: judgment without a defence","މަދަނީ: ގައިރު ހާޒިރުގައި ހުކުމްކުރުން"],["civadm","Civil: claim admitted","މަދަނީ: އެއްބަސްވެވޭ ދައުވާ"],["civenf","Civil: enforcing a judgment","މަދަނީ: ހުކުމް ތަންފީޒުކުރުން"],["inherit","Inheritance","މަދަނީ: ތަރިކަ ބެހުން"],["sale","Civil: sale of land or a building","މަދަނީ: ބިމާއި އިމާރާތް ވިއްކުން"],["gift","Civil: gift of land or a building (hiba)","މަދަނީ: ހިބައިން ދިނުން"],["will","Civil: will (wasiyya)","މަދަނީ: ވަސިއްޔަތް"],["swap","Civil: swap of two places","މަދަނީ: ލާޖެއްސުން"],["divide","Civil: division of a plot","މަދަނީ: ގޯތި ބައިކުރުން"],
 ["talaq","Family: divorce asked by the husband","އާއިލީ: ފިރިމީހާ ވަރިކުރުމަށް އެދުން"],["wife","Family: divorce asked by the wife","އާއިލީ: އަނބިމީހާ ވަރިވުމަށް އެދުން"],["khul","Family: khul'","އާއިލީ: ހުލްއު ވަރި"],["fasakh","Family: annulment (fasakh)","އާއިލީ: ކާވެނި ފަސްހުކުރުން"],
 ["custody","Family: custody and access","އާއިލީ: ހަޒާނަތާއި ބައްދަލުކުރުން"],["maint","Family: maintenance","އާއިލީ: ހަރަދު"],["marriage","Family: marriage by the court's wali","އާއިލީ: ހާކިމުގެ ވަލީގައި ކާވެނިކުރުން"],["paternity","Family: paternity","އާއިލީ: ނަސަބު"],["proofdiv","Family: proof of divorce","އާއިލީ: ވަރި ސާބިތުކުރުން"],["doubtdiv","Family: a doubt about a divorce","އާއިލީ: ވަރިއާމެދު އުފެދޭ ޝައްކު"],["ruju","Family: going back to the marriage (ruju)","އާއިލީ: ކާވެނި ރުޖޫއަކުރުން"],["childchoice","Family: the child's choice of parent","އާއިލީ: ކުއްޖާ އުޅެން އިހްތިޔާރުކުރާ ފަރާތް"],["guardian","Family: appointing a legal guardian","އާއިލީ: ގާނޫނީ ބަލަދުވެރިޔަކު އައްޔަނުކުރުން"],["famtemp","Family: temporary order","އާއިލީ: ވަގުތީ އަމުރު"],["childprot","Family: child protection orders","އާއިލީ: ކުޑަކުދިން ރައްކާތެރިކުރުމުގެ އަމުރު"],["domviol","Family: domestic violence, urgent order","އާއިލީ: ގެވެށި އަނިޔާ، އަވަސް އަމުރު"],["dvperm","Family: domestic violence, order after hearing both sides","އާއިލީ: ގެވެށި އަނިޔާ، ދާއިމީ އަމުރު"],
 ["sitatt","Someone does not come","ފަރާތެއް ހާޒިރުނުވުން"],["sitlaw","Lawyer, language, silence, confession","ވަކީލު، ބަސް، ހަނުހުރުން، އިއުތިރާފު"],["sitwit","Problems with a witness","ހެކިންނާ ގުޅޭ މައްސަލަތައް"],["sitcourt","In the courtroom","ޝަރީއަތުގެ މަޖިލީހުގައި ދިމާވާ ކަންކަން"]];
SCR_KEYS.forEach(([k,en,dv])=>{ SAY_KEYS.push([k,en]); SAY_KEY_DV[k]=dv; });
const SCR_GROUPS=[["crim","ޖިނާއީ","Criminal","scale",["prelim","exp","s115","ptm","status","trial","judg","enf"]],
 ["ord","ބަންދާއި އަމުރު","Detention and orders","pen",["remand","review","arrest","search","order","side","contempt","civorder","civtemp"]],
 ["civ","މަދަނީ","Civil","folder",["civ","civpre","civdef","civadm","inherit","sale","gift","will","swap","divide","civj","civenf"]],
 ["fam","އާއިލީ","Family","users",["fam","talaq","wife","khul","fasakh","famr","custody","maint","marriage","paternity","proofdiv","doubtdiv","ruju","childchoice","guardian","famtemp","childprot","domviol","dvperm"]],
 ["sit","ކަމެއް ދިމާވެއްޖެނަމަ","When something happens","alert",["sitatt","sitlaw","sitwit","sitcourt"]]];
/* the scripts one kind of case goes through, in order */
const SCR_PATH={trial:["prelim","exp","status","s115","ptm","trial","judg"],remand:["remand","review"],bail:["side"],review:["review"],arrest:["arrest"],search:["search"],order:["order"],habeas:["side"],property:["side"],nocase:["s115"],ptm:["ptm"],contempt:["contempt"],civorder:["civorder"],civtemp:["civtemp"],enforce:["enf"],
 civil:["civ","civpre","civdef","civadm","civj"],civenf:["civenf"],inherit:["inherit","civj"],sale:["sale","civj"],gift:["gift","civj"],will:["will","civj"],swap:["swap","civj"],divide:["divide","civj"],divproof:["proofdiv","civj"],divdoubt:["doubtdiv","civj"],ruju:["ruju","civj"],childchoice:["childchoice","civj"],guardian:["guardian","civj"],famtemp:["famtemp"],divh:["fam","talaq","khul","famr","famtemp","civj","domviol"],divw:["fam","wife","fasakh","khul","famr","famtemp","civj","domviol"],custody:["fam","custody","famtemp","civj","childprot","domviol"],maint:["fam","maint","civj"],marriage:["marriage","civj"],paternity:["fam","paternity","civj"],childprot:["childprot"],domviol:["domviol"],dvperm:["dvperm"]};
const SCR={key:"prelim",type:"",caseId:"",q:"",open:new Set()}; /* open: the replies left open, kept when the page is drawn again */
const scrName=k=>{ const x=SAY_KEYS.find(z=>z[0]===k); return t(DV(SAY_KEY_DV[k]),x?x[1]:k); };

const scrShort=k=>{ const s=scrName(k).replace(/^[^:]{2,14}:\s*/,""); return s.charAt(0).toUpperCase()+s.slice(1); };

const SCR_NOTE_DV={}; Object.entries(SCR_NOTE).forEach(([k,v])=>SCR_NOTE_DV[DV(k)]=v);

const SCR_LAW={"2024-G-2":["ފަނޑިޔާރުންގެ ހާޒިރީއާއި ޗުއްޓީގެ އުސޫލު","Judges' Attendance and Leave Rules"],"10-2008":["ޖުޑީޝަލް ސަރވިސް ކޮމިޝަނުގެ ގާނޫނު","Judicial Service Commission Act"],"2026-R-34":["ފަނޑިޔާރުންގެ މާލީ ބަޔާނާބެހޭ ގަވާއިދު","Judges' Financial Statements Regulation"],"2026-R-44":["ފަނޑިޔާރުންގެ މަސައްކަތު ފެންވަރު ވަޒަންކުރުމުގެ ގަވާއިދު","Judges' Evaluation Regulation"],"1-2002":["ބިމުގެ ގާނޫނު","Land Act"],"9-68":["މިލްކުވެރިކަން ބަދަލުކުރުމުގެ ގާނޫނު (9/68)","Transfer of Ownership Act (9/68)"],"2022-R-105":["ސިވިލް ކޯޓުގެ ގަވާއިދު","Civil Court Regulation"],"9-2014":["ގާނޫނުލްއުގޫބާތު","Penal Code"],crpc:["ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު","Criminal Procedure Act"],reg:["ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދު","Criminal Trial Regulation"],cpa:["މަދަނީ އިޖުރާއަތުގެ ގާނޫނު","Civil Procedure Act"],con:["ގާނޫނުއަސާސީ","Constitution"],ea:["ހެއްކާބެހޭ ގާނޫނު","Evidence Act"],ja:["ކޯޓުތަކުގެ ގާނޫނު","Courts Act"],"4-2000":["އާއިލާ ގާނޫނު","Family Act"],"13-2010":["ފަނޑިޔާރުންގެ ގާނޫނު","Judges Act"],"3-2012":["ގެވެށި އަނިޔާ ހުއްޓުވުމުގެ ގާނޫނު","Domestic Violence Prevention Act"],"19-2019":["ކުޑަކުދިންގެ ހައްގުތަކުގެ ގާނޫނު","Child Rights Act"],"2026-R-60":["މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު","Magistrate Courts Regulation"],"2026-R-35":["ފަނޑިޔާރުން ތަނާޒުލުވުމުގެ ގަވާއިދު","Recusal Regulation"],"2022-G-26":["އާއިލީ އިޖުރާއަތުގެ އުސޫލު","Family Procedure Rules"],"2022-R-99":["އާއިލާއާބެހޭ ގަވާއިދު","Family Regulation"]};
const scrRefs=s=>String(s||"").split(" ").filter(Boolean).flatMap(p=>{ const [l,a]=p.split(":"); return a.split(",").map(n=>[l==="cpa"?"32-2021":l,n]); });
function scrCite(s){ if(!s) return null; const C=i=>s.split(" ").map(p=>{ const [l,a]=p.split(":"); return SCR_LAW[l][i]+" "+a.split(",").join("، "); }).join("؛ ");
  return articleBox({refs:scrRefs(s),cite:C(0),cite_en:C(1).replace(/،/g,",").replace(/؛/g,";")}); }

/* own wording is kept in settings.say[script]: a step under its title, a reply under "title ▸ the answer" */
const scrOwn=(key,id)=>{ const w=((Store.settings.say||{})[key]||{})[id]; return w!=null&&String(w).trim()?w:null; };
const scrRid=(m,r)=>m.t+" ▸ "+r[1];
const scrReply=(key,m,r)=>scrOwn(key,scrRid(m,r))||r[2];
const SCR_CHANGED=()=>h("span",{class:"pill done"},t("ބަދަލުކޮށްފައި","Your wording"));
/* the editor for a step or a reply: saving the draft's own words, or nothing, brings the draft back */
function scrEditor(key,id,draft,back){
  const S=Store.settings, own=scrOwn(key,id), ta=area(DV(own||draft),()=>{},8,{dir:"rtl",class:"inp say-area","aria-label":t("ބުނާނެ ބަސްތައް","Words to say")});
  const drop=()=>{ if(S.say&&S.say[key]) delete S.say[key][id]; };
  return [ta,h("div",{class:"bar",style:"margin-top:6px;gap:6px"},
    h("button",{class:"btn sm dk",type:"button",onclick:async()=>{ const w=ta.value.trim(); if(!w||w===DV(draft).trim()) drop(); else { S.say=S.say||{}; S.say[key]=S.say[key]||{}; S.say[key][id]=w; } await saveSettings(); toast(t("ރައްކާކުރެވިއްޖެ","Saved")); }},t("ރައްކާކުރުން","Save")),
    own?h("button",{class:"btn sm ghost",type:"button",onclick:async()=>{ drop(); await saveSettings(); }},t("ޑްރާފްޓަށް","Restore the draft")):null,
    h("button",{class:"btn sm ghost",type:"button",onclick:back},t("ބާތިލުކުރުން","Cancel")))];
}
const scrEditBtn=f=>h("button",{class:"btn sm ghost",type:"button",onclick:f},I("pen"),t("ބަސްތައް ބަދަލުކުރުން","Change the wording"));

/* the likely answers to a step: open one to see what to say next; on the Scripts page each can be changed too */
function scrReplies(key,m,v,o){
  if(!m||!m.r.length) return null;
  const {sit,edit}=o||{};
  return h("div",{class:"scr-rs"},h("div",{class:"sm mut"},sit?t("ދެން ބުނާނެ ބަސް، ހާލަތަކުން","What to say next, if:"):t("ޖަވާބުގެ މައްޗަށް، ދެން ބުނާނެ ބަސް","If they answer:")),
    m.r.map(x=>{ const id=scrRid(m,x), box=h("div"), say=()=>R(box,h("div",{class:"say",dir:"rtl"},sayLines(sayFill(scrReply(key,m,x),v))),edit?h("div",{class:"bar scr-foot"},scrEditBtn(()=>{ R(box,scrEditor(key,id,x[2],say)); box.querySelector("textarea").focus(); })):null);
      const d=h("details",{class:"scr-r","data-r":id},h("summary",null,h("b",null,t(DV(x[1]),x[0]))," ",scrOwn(key,id)?SCR_CHANGED():null),box);
      if(edit&&SCR.open.has(key+"|"+id)) d.open=true;
      d.ontoggle=()=>{ if(edit) SCR.open[d.open?"add":"delete"](key+"|"+id); };
      say(); return d; }));
}
/* without a case the names stand as the role, in brackets */
const SCR_BLANK={court:"ކޯޓު",judge:"ފަނޑިޔާރު",date:"ތާރީހު",day:"ދުވަސް",time:"ގަޑި",caseNo:"ގަޒިއްޔާ ނަންބަރު",accused:"ދައުވާލިބޭ މީހާ",applicant:"އެދޭ ފަރާތް",claimant:"ދައުވާކުރާ ފަރާތް",respondent:"ދައުވާލިބޭ ފަރާތް",child:"ކުއްޖާގެ ނަން",hearing:"އަޑުއެހުމުގެ ބާވަތް",charges:"ދައުވާ",appealDays:"އިސްތިއުނާފުގެ މުއްދަތު"};
function scrVars(c){ if(c) return sayVars(c,(c.hearings||[]).find(x=>x.status==="sched")||{}); const S=Store.settings, o={}; Object.entries(SCR_BLANK).forEach(([k,v])=>o[k]="["+v+"]"); if(S.court) o.court=S.court; if(S.judge) o.judge=S.judge; return o; }

/* one script, step by step; opts.edit adds the wording editor, opts.only a list of step titles to show */
function scrSteps(key,v,opts){
  const o=opts||{}, L=SCR_META[key].filter(m=>!o.only||o.only.includes(m.t));
  return h("ol",{class:"scr-steps"},L.map(m=>{
    const li=h("li",{"data-k":key+"|"+m.t}), head=()=>h("h4",null,t(DV(m.t),m.en),scrOwn(key,m.t)?SCR_CHANGED():null);
    const draw=()=>R(li,head(),h("div",{class:"say",dir:"rtl"},sayLines(sayFill(sayText(key,m.t),v))),scrReplies(key,m,v,{sit:/^sit/.test(key),edit:o.edit}),
      h("div",{class:"bar scr-foot"},scrCite(m.refs),o.edit?scrEditBtn(()=>{ R(li,head(),scrEditor(key,m.t,SAY0[key][m.t],draw)); li.querySelector("textarea").focus(); }):null));
    draw(); return li; }));
}
const scrHay=(k,m)=>DVN([m.t,m.en,sayText(k,m.t),m.r.map(x=>[x[0],x[1],scrReply(k,m,x)].join(" ")).join(" "),SAY_KEY_DV[k],SAY_KEYS.find(z=>z[0]===k)[1]].join(" "));

function viewScripts(){
  const S=Store.settings, body=h("div",{class:"pmain"}), rail=h("nav",{class:"prail","aria-label":t("ސްކްރިޕްޓްތައް","Scripts")});
  const c=SCR.caseId?caseById(SCR.caseId):null, v=scrVars(c);
  const typ=c?c.type:SCR.type, path=typ&&SCR_PATH[typ];
  const groups=path?[["path","މި ބާވަތުގެ މައްސަލައިގެ ތަރުތީބު","In order, for this case type","list",path],SCR_GROUPS[4]]:SCR_GROUPS;
  const all=groups.flatMap(g=>g[4]); if(!all.includes(SCR.key)) SCR.key=all[0];
  const go=k=>{ SCR.key=k; SCR.q=""; q.value=""; dSel.value=k; draw(); window.scrollTo(0,0); };
  const dSel=h("select",{class:"inp psubsel","aria-label":t("ސްކްރިޕްޓް","Script"),onchange:e=>go(e.target.value)},groups.map(g=>h("optgroup",{label:t(DV(g[1]),g[2])},g[4].map(k=>h("option",{value:k},scrName(k)))))); dSel.value=SCR.key;
  const tSel=sel(typ||"",[["",t("ހުރިހާ ސްކްރިޕްޓެއް","All scripts")]].concat(Object.keys(SCR_PATH).filter(k=>TYPES[k]).map(k=>[k,t(DVU(TYPES[k].dv),TYPES_EN[k]||k)])),x=>{ SCR.type=x; SCR.caseId=""; SCR.key=x?SCR_PATH[x][0]:"prelim"; viewScripts(); });
  const cSel=sel(SCR.caseId,[["",t("މައްސަލައެއްގެ ނަންތަކެއް ނުޖަހާ","No case: leave the names blank")]].concat(Store.cases.filter(x=>x.status!=="closed").map(x=>[x.id,x.no+" · "+DVU(x.title||x.partyB||x.partyA||"")])),x=>{ SCR.caseId=x; const d=x&&caseById(x); if(d) SCR.key=scrTypeKey(d)||(SCR_PATH[d.type]||["prelim"])[0]; viewScripts(); });
  const q=h("input",{class:"inp",type:"search",value:SCR.q,placeholder:t("ހޯދާ (މިސާލު: ވަކީލު، ހާޒިރުނުވުން، ހަރަދު)","Search (e.g. lawyer, absent, maintenance)"),oninput:e=>{ SCR.q=e.target.value; draw(); }});
  const railBtn=k=>h("button",{type:"button",class:"psub"+(SCR.key===k&&!SCR.q.trim()?" on":""),onclick:()=>go(k)},h("span",null,scrShort(k)),(S.sayReviewed||{})[k]?h("b",{title:t("ބެލިފައި","Reviewed")},"✓"):null);
  function draw(){
    R(rail,groups.map(g=>[h("div",{class:"scr-g"},I(g[3])," ",t(DV(g[1]),g[2])),g[4].map(railBtn)]));
    const w=terms(SCR.q);
    if(w.length){ const hit=SAY_KEYS.map(([k])=>[k,SCR_META[k].filter(m=>{ const y=scrHay(k,m); return w.every(z=>y.includes(z)); })]).filter(x=>x[1].length);
      const n=hit.reduce((a,x)=>a+x[1].length,0);
      R(body,h("div",{class:"sm mut"},t(n+" ތަނެއްގައި ފެނުނު",n+" found")),n?hit.map(([k,L])=>h("section",{class:"card scr"},h("div",{class:"bar",style:"justify-content:space-between"},h("h3",null,scrName(k)),h("button",{class:"btn sm ghost",type:"button",onclick:()=>go(k)},t("މުޅި ސްކްރިޕްޓް","The whole script"))),scrSteps(k,v,{only:L.map(m=>m.t),edit:true}))):h("div",{class:"empty"},t("ނުފެނުނު.","Nothing found."))); return; }
    const k=SCR.key, rev=(S.sayReviewed||{})[k], i=all.indexOf(k);
    const nav=(j,dv,en)=>all[j]?h("button",{class:"btn ghost",type:"button",onclick:()=>go(all[j])},t(dv,en)+": "+scrName(all[j])):h("span");
    R(body,h("section",{class:"card scr"},h("div",{class:"bar",style:"justify-content:space-between"},h("h2",null,scrName(k)),
        h("div",{class:"bar",style:"gap:6px"},h("button",{class:"btn sm",type:"button",onclick:()=>sheetGo(k,SCR.caseId)},I("doc")," ",t("އެއް ސަފްހާގެ ޝީޓު","One-page sheet")),rev?h("span",{class:"pill done"},t("ބެލީ ","Reviewed ")+fD(rev)):h("span",{class:"pill due"},t("ޑްރާފްޓު · ނުބަލާ","Draft · not yet reviewed")),
          h("button",{class:"btn sm "+(rev?"ghost":"dk"),type:"button",onclick:async()=>{ S.sayReviewed=S.sayReviewed||{}; if(rev) delete S.sayReviewed[k]; else S.sayReviewed[k]=isoD(new Date()); await saveSettings(); }},rev?t("ބެލިކަން ފުހެލުން","Mark as not reviewed"):t("ބަލައި ފާސްކުރީ","I have reviewed this script")))),
      scrSteps(k,v,{edit:true})),noteBox(k),h("div",{class:"bar",style:"justify-content:space-between"},nav(i-1,"ކުރީގެ","Before"),nav(i+1,"ދެން","Next")));
  }
  draw();
  R(V,page(t("އަޑުއެހުމުގެ ސްކްރިޕްޓް","Hearing scripts"),t("ކޮންމެ ބާވަތެއްގެ މައްސަލައެއްގައި ބުނާނެ ބަސްތަކާއި، ލިބޭ ޖަވާބަކަށް ދެން ބުނާނެ ބަސް.","What to say in each kind of hearing, and what to say next to each likely answer.")),
    h("div",{class:"pwrap"},rail,h("div",{class:"pmain"},h("div",{class:"card",style:"display:flex;flex-direction:column;gap:8px"},h("div",{class:"fgrid"},fld(t("މައްސަލައިގެ ބާވަތް","Type of case"),tSel),fld(t("މައްސަލައަކުން ނަންތައް ފުރުން","Fill the names from a case"),cSel)),q,dSel),
      h("p",{class:"sm mut",style:"margin:2px 4px"},t("މި ބަސްތަކަކީ ގާނޫނުތަކުން ލިޔެފައިވާ ޑްރާފްޓެކެވެ. ބޭނުންކުރުމުގެ ކުރިން ބައްލަވާށެވެ. ……… އޮތް ތަންތަން އަޑުއެހުމުގައި ފުރިހަމަކުރައްވާށެވެ. އިޓަލިކުން ލިޔެފައިހުރީ ނޯޓު، ކިޔާކަށް ނޫނެވެ.","These words are drafts written from the laws. Review them before you use them. Fill the ……… blanks on the day. Lines in italics are notes, not read out.")),body)));
}

/* the script that fits this case's type, if there is one of its own */
function scrTypeKey(c){
  const tr=(()=>{ try{ return trackKey(c); }catch(e){ return ""; } })();
  return {"fam-talaq":"talaq","fam-wife":"wife","fam-khul":"khul","fam-fasakh":"fasakh","civ-default":"civdef","civ-admit":"civadm"}[tr]||{civenf:"civenf",inherit:"inherit",sale:"sale",gift:"gift",will:"will",swap:"swap",divide:"divide",custody:"custody",maint:"maint",marriage:"marriage",paternity:"paternity",civil:"civpre"}[c.type]||"";
}
/* in the hearing screen, under the steps */
function scrBoxes(c,x){
  const v=sayVars(c,x), k=scrTypeKey(c), out=[];
  const box=(title,ic,fill)=>{ const d=h("details",{class:"card pprec scr-box"},h("summary",null,I(ic)," ",h("b",null,title))); let done=false; d.ontoggle=()=>{ if(d.open&&!done){ done=true; d.appendChild(fill()); } }; return d; };
  if(k) out.push(box(t("މި ބާވަތުގެ މައްސަލައިގެ ބަސްތައް","Words for this kind of case")+" · "+scrShort(k),"chat",()=>scrSteps(k,v)));
  if(c.type==="custody") out.push(box(t("ކުއްޖާއަށް ރައްކާތެރިކަން ބޭނުންނަމަ","If the child needs protection")+" · "+scrShort("childprot"),"chat",()=>scrSteps("childprot",v)));
  if(["divh","divw","custody","childchoice","guardian","maint","paternity","marriage","divproof","divdoubt","ruju"].includes(c.type)) out.push(box(t("ވަގުތީ އަމުރަކަށް އެދިއްޖެނަމަ","If a temporary order is asked for")+" · "+scrShort("famtemp"),"chat",()=>scrSteps("famtemp",v)));
  if(["divh","divw","custody","maint","childprot"].includes(c.type)) out.push(box(t("ގެވެށި އަނިޔާއެއްގެ ވާހަކަ ދައްކައިފިނަމަ","If someone speaks of violence at home")+" · "+scrShort("domviol"),"chat",()=>scrSteps("domviol",v)));
  out.push(box(t("ކަމެއް ދިމާވެއްޖެނަމަ","When something happens"),"alert",()=>{ const show=h("div");
    const s=h("select",{class:"inp","aria-label":t("ދިމާވި ކަމެއް ނަންގަވާ","Choose what happened"),onchange:e=>{ const [a,i]=e.target.value.split(":"); R(show,a?scrSteps(a,v,{only:[SCR_META[a][+i].t]}):null); }},h("option",{value:""},t("ދިމާވި ކަމެއް ނަންގަވާ","Choose what happened")),SCR_GROUPS[4][4].map(a=>h("optgroup",{label:scrName(a)},SCR_META[a].map((m,i)=>h("option",{value:a+":"+i},t(DV(m.t),m.en))))));
    return h("div",{style:"display:flex;flex-direction:column;gap:8px"},s,show); }));
  return out;
}
