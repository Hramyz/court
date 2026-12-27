/* Qaziyya: the attachment syllabus. Every word of the court's syllabus on its own line: what it is, its articles, its place in the handbook, and its
   checklist, script, case type and office list, from syllabus.json, which tools/build_handbook.py writes from the handbook's own file (ch/syllabus.txt). */
"use strict";
const SYS={k:"1",q:""}; /* the open part and the search */
let SYL=[];
const loadSyllabus=()=>getJSON("syllabus.json").then(j=>SYL=j);
/* start a case of this kind, as the New case page does */
async function syStart(type){
  const c=newCase(type); await saveCase(c); if(!c.sample) await claimNo(c);
  UI.caseTab="parties"; location.hash="#c-"+c.id;
}
function syRow(x){
  const hb=()=>{ HBS.ch=x.h[0]; HBS.q=""; HBS.at=x.h[1]; location.hash="#handbook"; };
  const btn=(ic,label,name,on)=>h("button",{type:"button",class:"btn sm",onclick:on},I(ic)," ",label+(name?": "+name:""));
  const link=([k,v])=>k==="t"?btn("plus",t("މައްސަލައެއް ފެށުން","Start a case"),t(DV(TYPES[v].dv),TYPES_EN[v]),()=>syStart(v))
    :k==="p"?btn("list",t("ޗެކްލިސްޓު","Checklist"),t(DVU(PROC.tracks[v].dv),PROC.tracks[v].en),()=>hbGo("procs",v))
    :k==="s"?btn("chat",t("ސްކްރިޕްޓް","Script"),scrShort(v),()=>hbGo("scripts",v))
    :btn("list",t("ކޯޓުގެ އޮފީސް","Court office"),prT(HBOFF.find(o=>o.k===v).t),()=>hbGo("office",v));
  return h("div",{class:"sy-row"},h("h3",null,prT(x.t)),h("div",null,prT(x.w)),scrCite(x.r),
    h("div",{class:"bar"},btn("book",t("އަތްމަތީ ފޮތުން ކިޔުން","Read in the handbook"),"",hb),x.l.map(link)));
}
function viewSyllabus(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})));
  return Promise.all([loadSyllabus(),loadProc(),loadOffice()]).then(()=>{
    if((location.hash||"")!=="#syllabus") return;
    const out=h("div"), count=p=>p.g.reduce((n,g)=>n+g.i.length,0), rail=h("nav",{class:"prail","aria-label":t("ބައިތައް","Parts")});
    const label=t("މަންހަޖުގެ ބަހެއް ހޯދުން","Search the syllabus"), name=p=>p.k+". "+prT(p.t);
    const open=k=>{ SYS.k=k; SYS.q=""; q.value=""; draw(); };
    const q=h("input",{class:"inp",type:"search",value:SYS.q,"aria-label":label,placeholder:label,oninput:e=>{ SYS.q=e.target.value; draw(); }});
    const ph=sel(SYS.k,SYL.map(p=>[p.k,name(p)]),open); ph.classList.add("psubsel"); ph.setAttribute("aria-label",t("ބައި","Part"));
    const groups=(p,keep)=>p.g.map(g=>{ const L=g.i.filter(keep); return L.length?h("section",{class:"card"},g.t[0]?h("h2",null,prT(g.t)):null,L.map(syRow)):null; });
    function draw(){
      const w=terms(SYS.q), p=SYL.find(x=>x.k===SYS.k)||SYL[0]; ph.value=p.k;
      const keep=x=>{ const s=DVN([...x.t,...x.w].join(" ")).toLowerCase(); return w.every(z=>s.includes(z)); };
      R(rail,SYL.map(x=>h("button",{type:"button",class:"psub"+(x===p&&!w.length?" on":""),"aria-current":x===p&&!w.length?"true":null,onclick:()=>open(x.k)},h("span",null,name(x)),h("span",{class:"n",dir:"ltr"},String(count(x))))));
      if(!w.length) return R(out,h("h2",{class:"of-t"},name(p)),groups(p,()=>true));
      const hit=SYL.filter(x=>x.g.some(g=>g.i.some(keep)));
      R(out,hit.length?hit.map(x=>[h("h2",{class:"of-t"},name(x)),groups(x,keep)]):h("div",{class:"empty",role:"status"},t("ނުފެނުނު.","Nothing found.")));
    }
    draw();
    R(V,page(t("އެޓޭޗްމަންޓުގެ މަންހަޖު","Attachment syllabus"),t("މަންހަޖުގައިވާ ކޮންމެ ކަމެއް ވަކިން: އެއީ ކޮބައިކަމާއި، މާއްދާއާއި، ފޮތުން އަދި ގަޒިއްޔާއިން އެކަން ފެންނަ ތަން.","Every item on its own: what it is, its articles, and where it is in the handbook and in Qaziyya.")),
      h("div",{class:"pwrap"},rail,h("div",{class:"pmain","data-nodirty":""},h("div",{class:"card",style:"display:flex;flex-direction:column;gap:8px"},q,ph),out)));
  }).catch(loadFail("#syllabus",viewSyllabus));
}
