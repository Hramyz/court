/* Qaziyya: the magistrate's handbook, the same chapters as the Word book.
   handbook.json is made by tools/build_handbook.py from the book's own chapter files. The checklists, scripts, explained judgments
   and article notes printed in the book are live pages here, so those places are links. The text is Dhivehi in both languages. */
"use strict";
let HBOOK=null;
const loadHandbook=()=>HBOOK? Promise.resolve(HBOOK): Promise.all([getJSON("handbook.json"),loadOffice()]).then(([j])=>{
  j.ch.forEach(c=>{ let hd=""; c.b.forEach(b=>{ if(b[0]==="h") hd=b[2]; b._hd=hd; b._hay=DVN(hbText(b)); }); }); return HBOOK=j; });
const HBS={ch:1,q:"",at:-1}; /* at: the block to come back to */
const hbPlain=s=>String(s).replace(/\*\*/g,"").replace(/[\[\]]/g,"");
function hbText(b){
  if(b[0]==="t") return hbPlain(b[1].map(r=>r.join(" ")).join(" "));
  if(b[0]==="go") return "";
  return hbPlain(b.slice(b[0]==="h"||b[0]==="l"||b[0]==="q"?2:1).join(" "));
}
/* every number of a judgment, so that "2021/SC-A/62, 63" is found under both */
function hbNums(c){
  const out=[]; let pre="";
  String(c.no||c.cite||"").split(/\s*,\s*/).forEach(x=>{ const m=x.trim().match(/^(\d{4}\/[A-Z][A-Z0-9-]*\/)?0*(\d+)$/i); if(!m) return; pre=(m[1]||pre).toUpperCase(); if(pre) out.push(pre+m[2]); });
  return out;
}
const hbKey=n=>n.toUpperCase().replace(/\/0*(\d+)$/,"/$1");
/* the judgment for a number: one with an explanation first */
function hbCase(no){
  const k=hbKey(no), L=[...caseList("crim"),...caseList("civ")].filter(c=>hbNums(c).includes(k));
  return L.find(noteOf)||L[0]||null;
}
/* **bold**, [blank to fill], numbers of judgments (they open the explanation under the text), and signed numbers kept left to right */
const HB_CASE=/(\d{4}\/(?:SC|HC)-[A-Z0-9-]+\/\d+)/;
function hbRich(s){
  return String(s).split("**").map((seg,i)=>{
    const k=seg.split(/(\[[^\]]+\])/).map(x=>{
      if(/^\[.+\]$/.test(x)) return h("b",{class:"hb-fill"},x.slice(1,-1));
      return x.split(HB_CASE).map(y=>HB_CASE.test(y)?h("a",{href:"#handbook",role:"button",class:"hb-case",dir:"ltr",onclick:e=>{ e.preventDefault(); hbOpenCase(e.currentTarget,y); }},y):
        y.split(/([–+]\d+)/).map(z=>/^[–+]\d+$/.test(z)?h("span",{dir:"ltr"},z):z)); });
    return i%2?h("b",null,k):k; });
}
function hbOpenCase(btn,no){
  const blk=btn.closest(".hb-blk"), old=blk.querySelector(":scope > .hb-prec"), same=old&&old.dataset.no===no;
  if(old) old.remove(); if(same) return;
  const box=h("div",{class:"hb-prec",dir:document.documentElement.dir,"data-no":no},h("span",{class:"spin"})); blk.appendChild(box);
  Promise.all([loadCaseIndex(),loadPrecNotes()]).then(()=>{
    const c=hbCase(no); if(!c){ R(box,h("div",{class:"note"},t("މި ހުކުމެއް ލައިބްރަރީއަކު ނެތް.","This judgment is not in the library."))); return; }
    subjOf(c); const d=precCard2(c); d.open=true; R(box,h("div",{class:"sm mut n"},no),d);
  }).catch(()=>R(box,h("div",{class:"note"},t("ލޯޑެއް ނުވި.","Could not load."))));
}
/* the live page behind a link: its state is set first, then the page opened */
function hbGo(page,key){
  if(page==="practice"){ PRS.tab="c"; PRS.k=""; location.hash="#practice"; return; }
  if(page==="scripts"){ SCR.key=key; SCR.q=""; SCR.type=""; SCR.caseId=""; }
  else if(page==="procs") Object.assign(procUI,{mode:"type",group:PROC.tracks[key].g,q:"",open:{[key]:true}});
  else if(page==="office") offOpen(key);
  else if(page==="syllabus") SYS.q="";
  else if(page==="look"){ PS.mode="guide"; LKS.sec=""; LKS.q=""; }
  else if(page==="law") PS.mode="law";
  else Object.assign(PS,{mode:"list",subj:"",q:"",court:"",show:"noted"});
  location.hash="#"+(page==="look"||page==="law"?"prec":page);
}
function hbLinks(b,i){
  const go=k=>()=>{ HBS.at=i; hbGo(b[1],k); };
  const one=(ic,dv,en)=>h("button",{type:"button",class:"btn dk",onclick:go("")},I(ic)," ",t(dv,en));
  const many=(head,ic,name)=>[h("div",{class:"sm mut"},head),h("div",{class:"bar hb-keys"},b[2].map(k=>h("button",{type:"button",class:"btn sm",onclick:go(k)},I(ic)," ",name(k))))];
  const body=b[1]==="scripts"? many(t("ސްކްރިޕްޓް ހުޅުވުން:","Open the script:"),"chat",scrName)
    : b[1]==="procs"? many(t("ޗެކްލިސްޓު ހުޅުވުން:","Open the checklist:"),"list",k=>t(DVU(PROC.tracks[k].dv),PROC.tracks[k].en))
    : b[1]==="office"? many(t("ކޯޓުގެ އޮފީހުގެ ސަފްހާގައި ހުޅުވުން:","Open on the Court office page:"),"list",k=>{ const x=HBOFF.find(o=>o.k===k); return t(x.t[1],x.t[0]); })
    : b[1]==="look"? one("check","ބަލަންޖެހޭ ކަންކަން ހުޅުވުން","Open what to look out for")
    : b[1]==="practice"? one("check","ފަރިތަކުރުމުގެ ސަފްހާގައި މި މައްސަލަތައް ކުރުން","Do these cases on the Practice page")
    : b[1]==="syllabus"? one("list","އެޓޭޗްމަންޓުގެ މަންހަޖު ހުޅުވުން: ކޮންމެ ކަމެއް ވަކިން","Open the attachment syllabus, word by word")
    : b[1]==="law"? one("book","މާއްދާތަކުގެ ނޯޓު ހުޅުވުން","Open the article notes")
    : one("scale","މާނަ ލިޔެފައިވާ ހުކުމްތައް ހުޅުވުން","Open the explained judgments");
  return h("div",{class:"hb-go",dir:document.documentElement.dir},body);
}
function hbBlock(b,i){
  const k=b[0], x=k==="h"? h(b[1]===2?"h2":"h3",null,hbRich(b[2]))
    : k==="p"? h("p",null,hbRich(b[1]))
    : k==="l"? h("div",{class:"hb-li"},h("b",{class:"hb-mk"},b[1]),h("div",null,hbRich(b[2])))
    : k==="b"? h("div",{class:"hb-box"},hbRich(b[1]))
    : k==="q"? h("details",{class:"hb-q"},h("summary",null,h("b",{class:"hb-mk"},b[1])," ",hbRich(b[2])),h("p",null,hbRich(b[3])))
    : k==="go"? hbLinks(b,i)
    : h("div",{class:"hb-tw"},h("table",{class:b[1][0].length>7?"hb-wide":null},h("thead",null,h("tr",null,b[1][0].map(c=>h("th",null,hbRich(c))))),h("tbody",null,b[1].slice(1).map(r=>h("tr",null,r.map(c=>h("td",null,hbRich(c))))))));
  return h("div",{class:"hb-blk","data-i":i},x);
}
function viewHandbook(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})," ",t("ފޮތް ލޯޑުކުރަނީ…","Loading the handbook…")));
  Promise.all([loadHandbook(),loadProc()]).then(([J])=>{
    if((location.hash||"")!=="#handbook") return;
    const C=J.ch, rail=h("nav",{class:"prail","aria-label":t("ބައިތައް","Chapters")}), body=h("div",{class:"hb",dir:"rtl",lang:"dv"}), info=h("div",{class:"sm mut",role:"status"});
    const name=c=>t(c.t,c.en), heads=c=>c.b.map((b,i)=>[b,i]).filter(([b])=>b[0]==="h"&&b[1]===2);
    const show=i=>{ const e=body.querySelector('[data-i="'+i+'"]'); if(e) e.scrollIntoView({block:"start"}); };
    const go=(n,i)=>{ HBS.ch=n; HBS.q=""; HBS.at=-1; q.value=""; draw(); if(i>=0) show(i); else window.scrollTo(0,0); };
    const cSel=sel(String(HBS.ch),C.map((c,n)=>[String(n),name(c)]),v=>go(+v)); cSel.classList.add("psubsel"); cSel.setAttribute("aria-label",t("ބައި","Chapter"));
    const sBox=h("div",{class:"psubsel hb-sec"});
    const q=h("input",{class:"inp",type:"search",value:HBS.q,"aria-label":t("ފޮތުގައި ހޯދުން","Search the handbook"),placeholder:t("މުޅި ފޮތުގައި ހޯދާ (މިސާލު: ބަންދު، ކަފާލަތު، 2010/SC-A/19)","Search the whole book in Dhivehi, or a judgment number"),oninput:e=>{ HBS.q=e.target.value; HBS.at=-1; draw(); }});
    function draw(){
      const w=terms(HBS.q), c=C[HBS.ch], H=heads(c); cSel.value=String(HBS.ch);
      R(rail,C.map((x,n)=>[h("button",{type:"button",class:"psub"+(n===HBS.ch?" on":""),"aria-current":n===HBS.ch?"true":null,onclick:()=>go(n)},h("span",null,name(x))),
        n===HBS.ch&&!w.length?h("div",{class:"hb-toc",dir:"rtl"},H.map(([b,i])=>h("button",{type:"button",class:"psub",onclick:()=>show(i)},hbPlain(b[2])))):null]));
      R(sBox,!w.length&&H.length?sel("",[["",t("މި ބައިގެ ސުރުހީތައް","Sections of this chapter")]].concat(H.map(([b,i])=>[String(i),hbPlain(b[2])])),v=>{ if(v!=="") show(+v); }):null);
      if(w.length){
        const hit=C.flatMap((x,n)=>x.b.map((b,i)=>[n,i,b])).filter(([,,b])=>w.every(z=>b._hay.includes(z))), L=hit.slice(0,120);
        info.textContent=t(hit.length+" ތަނެއްގައި ފެނުނު",hit.length+" found")+(hit.length>L.length?t("، ފުރަތަމަ "+L.length+" ދައްކަނީ",", the first "+L.length+" shown"):"");
        R(body,L.length?L.map(([n,i,b])=>h("button",{type:"button",class:"card hb-hit",onclick:()=>go(n,i)},h("div",{class:"sm mut"},C[n].t,b._hd&&b[0]!=="h"?" · "+hbPlain(b._hd):""),h("div",null,hbCut(b,w)))):h("div",{class:"empty"},t("ނުފެނުނު.","Nothing found."))); return; }
      info.textContent="";
      const nav=(n,dv,en)=>C[n]?h("button",{class:"btn ghost",type:"button",onclick:()=>go(n)},t(dv,en)+": "+name(C[n])):h("span");
      R(body,h("section",{class:"card hb-ch"},h("h1",null,c.t),c.b.map(hbBlock)),h("div",{class:"bar hb-nav",dir:document.documentElement.dir},nav(HBS.ch-1,"ކުރީގެ","Before"),nav(HBS.ch+1,"ދެން","Next")));
    }
    draw();
    R(V,page(t("އަތްމަތީ ފޮތް","Handbook"),t("މެޖިސްޓްރޭޓުގެ އަތްމަތީ ފޮތް. "+J.ed,"The magistrate's handbook, in Dhivehi. "+J.en)),
      h("div",{class:"pwrap"},rail,h("div",{class:"pmain"},h("div",{class:"card",style:"display:flex;flex-direction:column;gap:8px"},q,cSel,sBox,info),
        h("p",{class:"sm mut",style:"margin:2px 4px"},t("ކިޔެވުމުގެ އެހީއެއްގެ ގޮތުގައި އޭއައި އެހީތެރިއަކު ތައްޔާރުކޮށްފައިވާ ފޮތެކެވެ. މާއްދާއަކަށް ހަވާލާދިނުމުގެ ކުރިން ގެޒެޓުގެ އަސްލު ކިޔުއްވާށެވެ.","A study aid written by an AI assistant. Read the gazetted law before you cite an article.")),body)));
    if(HBS.at>=0){ const i=HBS.at; HBS.at=-1; requestAnimationFrame(()=>show(i)); }
  }).catch(e=>{ console.error(e); if((location.hash||"")==="#handbook") R(V,h("div",{class:"note"},t("ލޯޑެއް ނުވި.","Could not load."))); });
}
/* the part of a long block around the first word searched for */
function hbCut(b,w){
  const s=hbText(b); if(s.length<=260) return s;
  const i=Math.max(0,DVN(s).indexOf(w[0])-90), a=i?s.indexOf(" ",i)+1:0;
  return (a?"…":"")+s.slice(a,a+250)+(a+250<s.length?"…":"");
}
