/* Qaziyya: what a magistrate should look out for, drawn from the precedents (bench-guide.json, written from the headnotes).
   - The Precedents page has it as a second view: by stage of the work, searchable, every point with the judgments behind it.
   - The hearing screen, the case's hearings, and the Ready pages show the sections that fit that case and that hearing.
   It is a reading aid: it changes no checklist and decides nothing. */
"use strict";
let BGUIDE=null;
const loadGuide=()=>BGUIDE? Promise.resolve(BGUIDE): getJSON("bench-guide.json").then(j=>BGUIDE=j.sections);
const LKS={sec:"",q:""};

/* the judgments behind a point: chips; a chip opens that precedent's card under the point */
function lookChips(ids){
  const under=h("div",{class:"lkcard"}); let on="";
  const chips=ids.map(id=>{ const c=precById("crim",id)||precById("civ",id); if(!c) return null;
    const k=laterKind(c);
    const b=h("button",{class:"chip lkc"+(k==="bad"?" red":""),type:"button","aria-expanded":"false",title:courtName(c.court)+(c.date?" · "+c.date:"")},I("scale")," ",h("span",{dir:"ltr"},c.cite||c.no),checkedOn("prec:"+id)?" ✓":null,k&&k!=="pending"?" ⚠":null);
    b.onclick=()=>{ chips.forEach(x=>x&&x.setAttribute("aria-expanded","false")); if(on===id){ on=""; R(under); return; }
      on=id; b.setAttribute("aria-expanded","true"); subjOf(c); const d=precCard2(c); d.open=true; R(under,d); };
    return b; });
  return [h("div",{class:"bar lkchips"},chips),under];
}
const lookPoint=p=>h("li",{class:"lkp"},h("div",{class:"lkt",dir:"auto"},t(p.r[1],p.r[0])),lookChips(p.p));
const lookReady=()=>Promise.all([loadGuide(),loadCaseIndex(),loadPrecNotes()]);
const lookNote=()=>h("p",{class:"sm mut",style:"margin:2px 4px"},t("މި ނުކުތާތައް ލިޔެފައިވަނީ ހުކުމްތަކުގެ ހެޑްނޯޓުންނެވެ. ހުކުމާ އަޅާކިޔައި އަދި ބަލާފައެއް ނެތެވެ. ބަރޯސާވުމުގެ ކުރިން ހުކުމް ކިޔުއްވާށެވެ.","These points are written from the headnotes and have not been checked against the judgments. Read the judgment before you rely on one."));

/* the switch between the three views of the Precedents page */
function lookTabs(){
  const B=(m,dv,en,ic)=>h("button",{type:"button",class:"lktab"+((PS.mode||"list")===m?" on":""),"aria-pressed":String((PS.mode||"list")===m),onclick:()=>{ PS.mode=m; viewPrec(); window.scrollTo(0,0); }},I(ic)," ",t(dv,en));
  return h("div",{class:"lktabs"},B("list","ހުކުމްތައް","Judgments","scale"),B("law","ގާނޫނުގެ މާއްދާއިން","By law","book"),B("guide","ބަލަންޖެހޭ ކަންކަން","What to look out for","check"));
}
function viewLook(){
  lookReady().then(([S])=>{
    if((location.hash||"")!=="#prec"||PS.mode!=="guide") return;
    const rail=h("nav",{class:"prail","aria-label":t("މަރުހަލާތައް","Stages")}), info=h("div",{class:"sm mut"});
    const total=S.reduce((a,s)=>a+s.p.length,0), nj=new Set(S.flatMap(s=>s.p.flatMap(p=>p.p))).size;
    const go=k=>{ LKS.sec=k; dSel.value=k; drawRail(); draw(); window.scrollTo(0,0); };
    const drawRail=()=>R(rail,h("button",{type:"button",class:"psub"+(LKS.sec===""?" on":""),onclick:()=>go("")},h("span",null,t("ހުރިހާ ކަމެއް","Everything")),h("b",null,total)),
      S.map(s=>h("button",{type:"button",class:"psub"+(LKS.sec===s.k?" on":""),onclick:()=>go(s.k)},h("span",null,t(s.t[1],s.t[0])),h("b",null,s.p.length))));
    const dSel=sel(LKS.sec,[["",t("ހުރިހާ ކަމެއް","Everything")]].concat(S.map(s=>[s.k,t(s.t[1],s.t[0])])),go); dSel.classList.add("psubsel");
    const q=h("input",{class:"inp",type:"search",value:LKS.q,placeholder:t("ހޯދާ (މިސާލު: ހާޒިރު، ބަންދު، ސޮއި)","Search (e.g. absent, remand, signature)"),oninput:e=>{ LKS.q=e.target.value; draw(); }});
    const list=h("div",{class:"lksecs"});
    function draw(){
      const w=terms(LKS.q); let n=0;
      const out=S.filter(s=>!LKS.sec||s.k===LKS.sec).map(s=>{
        const L=s.p.filter(p=>{ if(!w.length) return true; const hay=DVN([p.r.join(" "),s.t.join(" "),p.p.map(id=>{ const c=precById("crim",id)||precById("civ",id); return c?(c.cite||"")+" "+c.no:""; }).join(" ")].join(" ")); return w.every(x=>hay.includes(x)); });
        n+=L.length; return L.length?h("section",{class:"card lksec"},h("h3",null,I(s.i)," ",t(s.t[1],s.t[0])),h("ol",{class:"lklist"},L.map(lookPoint))):null; });
      info.textContent=t(n+" ނުކުތާ",n+" points");
      R(list,n?out:h("div",{class:"empty"},t("ނުފެނުނު.","Nothing found.")));
    }
    drawRail(); draw();
    R(V,page(t("ސާބިގާ","Precedents"),h("span",null,t("ދަށު ކޯޓަކުން ބަލަންޖެހޭ ކަންކަން، މަރުހަލާއަކަށްފަހު މަރުހަލާއަކުން: "+nj+" ހުކުމަކުން ނެގި "+total+" ނުކުތާ.","What a lower court should look out for, stage by stage: "+total+" points from "+nj+" judgments."))),
      lookTabs(),h("div",{class:"pwrap"},rail,h("div",{class:"pmain"},h("div",{class:"card",style:"display:flex;flex-direction:column;gap:8px"},q,dSel,info),lookNote(),list)));
  }).catch(e=>{ console.error(e); R(V,lookTabs(),h("div",{class:"note"},t("ލޯޑެއް ނުވި.","Could not load."))); });
}

/* the sections that fit a case at one point of the work */
function lookFor(c,where,kind){
  const crim=c.group==="crim", fam=c.group==="fam";
  const ord=c.group==="ord", rem=c.type==="remand"||c.type==="review"||c.type==="bail";
  if(where==="judg") return ord? (rem?["remand"]:["judg"]) : crim?["crimev","conf","child","judg","sentence"]:fam?["family","civev","judg"]:["civev","judg"];
  if(kind){
    if(/remand|review|bail/.test(kind)) return ["remand","hearing"];
    if(/^(prelim|s115|ptm)$/.test(kind)) return ["charge","conf","hearing"];
    if(kind==="exp") return ["conf","sentence","judg"];
    if(kind==="sent") return ["sentence"];
    if(/judg/.test(kind)) return crim?["judg","sentence"]:["judg"];
    if(kind==="closing") return ["crimev","judg"];
    if(kind==="enf") return ["after"];
    if(/^orciv/.test(kind)) return ["hearing","interim"];
    if(/^or/.test(kind)) return ["hearing"];
    if(kind==="trial") return ["take","hearing","crimev","child"];
    if(kind==="civev") return ["take","civev","hearing"];
    if(/^civ/.test(kind)) return ["hearing","absent","civev","interim"];
    if(isTrKind(kind)) return ["hearing","civev"];
    if(["famprot","famdv","famdvperm","famchoice"].includes(kind)) return ["hearing","child"];
    if(/^fam/.test(kind)) return ["family","hearing","absent"];
    return ["hearing"];
  }
  if(c.type==="enforce") return ["after"];
  return ord?(rem?["start","remand"]:["start","hearing","interim"]):crim?["start","charge","hearing","take"]:fam?["start","hearing","absent","family"]:["start","hearing","absent","take","interim"];
}
function lookBox(c,where,kind){
  const d=h("details",{class:"card pprec lead lkbox"},h("summary",null,I("check")," ",h("b",null,t("ސާބިގާތަކުން ބަލަންޖެހޭ ކަންކަން","What to look out for, from the precedents"))));
  let done=false;
  d.ontoggle=()=>{ if(!d.open||done) return; done=true; const b=h("div",{class:"lksecs"},h("span",{class:"spin"})); d.appendChild(b);
    lookReady().then(([S])=>R(b,lookFor(c,where,kind).map((k,i)=>S.find(s=>s.k===k)).filter(Boolean).map((s,i)=>h("details",{class:"art lkin",open:i===0?"":null},h("summary",null,h("b",null,t(s.t[1],s.t[0])),h("span",{class:"sm mut"}," · "+s.p.length)),h("ol",{class:"lklist"},s.p.map(lookPoint)))),lookNote()))
      .catch(()=>{ done=false; b.remove(); d.open=false; toast(t("ލޯޑެއް ނުވި.","Could not load.")); }); };
  return d;
}
