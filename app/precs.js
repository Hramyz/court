/* Qaziyya: the Precedents page. Every Supreme Court and High Court precedent in the checked and generated lists,
   sorted by subject, Supreme Court first and newest first, with search and filters. Each one opens to a plain card:
   the rule, what it means for the magistrate, and whether it changed earlier practice (prec-notes.json, written from
   the headnotes for the leading precedents; for any other, written by Claude on request and kept in settings).
   Nothing is shown as settled until the magistrate has checked it against the judgment. */
"use strict";
let PNOTES=null;
const loadPrecNotes=()=>PNOTES? Promise.resolve(PNOTES): getJSON("prec-notes.json").catch(()=>({})).then(j=>PNOTES=j.notes||j);
const myNotes=()=>(Store.settings.precNotes=Store.settings.precNotes||{});
const noteOf=c=>myNotes()[c.id]||(PNOTES||{})[c.id]||null;

const FAMW=/ވަރި|ހުލުއު|ފަސްހު|ނަފަގާ|ހަޟާނަތު|ހަސާނަތު|ބެލެނިވެރިކަމު|ކައިވެނި|ނަސަބު|އާއިލާ|ޢާއިލާ/;
/* subjects: the checked lists' topics, or words in a generated judgment's subject and keywords */
const PSUBJ=[
  ["remand","crim","ބަންދާއި ހައްޔަރުކުރުން","Remand and arrest",["Detention and pre-trial"],/ބަންދ|ހައްޔަރ/],
  ["trial","crim","ދައުވާއާއި އިންސާފުވެރި ޝަރީއަތް","Charge and fair trial",["Charge and fair trial"],/ދައުވާ ފޯމ|ވަކީލ|ޝަރީއަތް ހިންގ|ދައުވާ ބާތިލ/],
  ["evid","crim","ހެކި އަދި ސާބިތުކުރުން","Evidence and proof",["Proof and evidence"],/ހެކި|ސާބިތު/],
  ["conf","crim","އިއުތިރާފު","Confessions",["Confessions"],/އިއުތިރާފ/],
  ["child","crim","ކުޑަކުދިން ހެކިވުމާއި ޖިންސީ ކުށް","Child witnesses and sexual offences",["Child witnesses and sexual offences","Juveniles"],/ކުޑަކުދިންނަށް|ޖިންސީ|ކުޑަކުއްޖ/],
  ["def","crim","ދިފާއު","Defences",["Defences"],/ދިފާއު ހުށަހެޅ|ދިފާއީ/],
  ["sent","crim","އަދަބު ކަނޑައެޅުން","Sentencing",["Sentencing","Qiṣāṣ and ḥadd"],/އަދަބު ކަނޑައެޅ|ހައްދު|ގިސާސ/],
  ["offence","crim","ކުށްތައް: މަސްތުވާތަކެތި، އަނިޔާ، ވައްކަން، ޓެރަރިޒަމް","Offences: drugs, violence, theft, terrorism",["Drugs","Violence","Theft and property","Terrorism"],/މަސްތުވާ|ވައްކަ|ޓެރަރިޒަމ|އަނިޔާ|މަރާލ/],
  ["interp","crim","ގާނޫނު މާނަކުރުމާއި ސާބިގާ","Interpretation and precedent",["Interpretation","Precedent"],null],
  ["cproc","civ","މަދަނީ އިޖުރާއަތާއި އިސްތިއުނާފު","Civil procedure and appeal",["Procedure and appeal","Pleadings and admissions","Jurisdiction","Limitation and time","Costs","Precedent"],/އިޖުރާއަތ|އިސްތިއުނާފ|މުއްދަތ|އިޚްތިސާސ|އިހްތިސާސ/],
  ["interim","civ","ވަގުތީ އަމުރާއި ތަންފީޒު","Interim orders and enforcement",["Interim orders","Enforcement"],/ވަގުތީ އަމުރ|ތަންފީޒ/],
  ["cevid","civ","ހެކި އަދި ސާބިތުކުރުމުގެ ބުރަދަން","Evidence and burden of proof",["Evidence and burden"],/ހެކި|ސާބިތު/],
  ["contract","civ","އެއްބަސްވުމާއި ދަރަނި","Contracts and debts",["Contract","Debt and loans","Sale and services","Cheques and banking","Construction"],/އެއްބަސްވުމ|ދަރަނި|ފައިސާ|ޗެކ|ލޯނ/],
  ["land","civ","ބިމާއި ކުލި","Land, property and rent",["Land and property","Rent and leases"],/ބިމ|ގޯތި|ކުލި|އިމާރާތ|ފްލެޓ/],
  ["company","civ","ކުންފުނި","Companies",["Company"],/ކުންފުނި/],
  ["admin","civ","އިދާރީ މުރާޖައާއި ހައްގުތައް","Administrative review, rights and compensation",["Administrative review (art. 43)","Rights remedies (art. 65)","Detention compensation (art. 58)","Torts and compensation"],/ގެއްލުމުގެ ބަދަލ|ސަރުކާރ|ކައުންސިލ/],
  ["fam","fam","އާއިލީ މައްސަލަ","Family",[],null],
];
const PGROUPS=[["crim","ޖިނާއީ","Criminal"],["civ","މަދަނީ","Civil"],["fam","އާއިލީ","Family"]];
function subjOf(c){
  if(c._subj) return c._subj;
  const hay=DVN([(c.t||[]).join(" "),c.question||"",c.outcome||""].join(" "));
  const out=[];
  if(c._lib==="civ"&&FAMW.test(hay)) out.push("fam");
  PSUBJ.forEach(([k,g,,,topics,rx])=>{ if(g!==c._lib) return;
    if((c.t||[]).some(x=>topics.includes(x))) out.push(k);
    else if(c.status==="unverified"&&rx&&rx.test(hay)) out.push(k); });
  if(!out.length) out.push(c._lib==="civ"?"cother":"other");
  return c._subj=out;
}
const subjName=k=>{ const s=PSUBJ.find(x=>x[0]===k); return s?t(s[2],s[3]):k==="other"?t("އެހެނިހެން ޖިނާއީ","Other criminal"):t("އެހެނިހެން މަދަނީ","Other civil"); };
const pdate=d=>{ const x=Date.parse(String(d||"").replace(/(\d{1,2}) (\w{3})\w* (\d{4})/,"$1 $2 $3")); return isNaN(x)?0:x; };

const PS={subj:"",q:"",court:"",show:"",sort:"lead",n:40,open:{}};
function viewPrec(){
  if(PS.mode==="guide") return viewLook();
  if(PS.mode==="law") return viewByLaw();
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})," ",t("ސާބިގާތައް ލޯޑުކުރަނީ…","Loading the precedents…")));
  Promise.all([loadCaseIndex(),loadPrecNotes()]).then(([{crim:A,civ:B}])=>{
    if((location.hash||"")!=="#prec"||(PS.mode&&PS.mode!=="list")) return;
    const ALL=A.concat(B).filter(c=>c.court==="SC"||c.court==="HC");
    ALL.forEach(subjOf);
    const cnt={}; ALL.forEach(c=>c._subj.forEach(k=>cnt[k]=(cnt[k]||0)+1));
    const noted=ALL.filter(c=>noteOf(c)).length;
    const rail=h("nav",{class:"prail","aria-label":t("މައުޒޫއުތައް","Subjects")});
    const drawRail=()=>R(rail,
      h("button",{type:"button",class:"psub"+(PS.subj===""?" on":""),onclick:()=>{ PS.subj=""; PS.n=40; drawRail(); draw(); }},h("span",null,t("ހުރިހާ ސާބިގާއެއް","All precedents")),h("b",null,ALL.length)),
      ...PGROUPS.map(([g,dv,en])=>h("div",{class:"pgrp"},h("h4",null,t(dv,en)),
        ...PSUBJ.filter(s=>s[1]===g).concat(g==="crim"?[["other"]]:g==="civ"?[["cother"]]:[]).filter(s=>cnt[s[0]]).map(s=>
          h("button",{type:"button",class:"psub"+(PS.subj===s[0]?" on":""),onclick:()=>{ PS.subj=s[0]; PS.n=40; drawRail(); draw(); window.scrollTo(0,0); }},h("span",null,subjName(s[0])),h("b",null,cnt[s[0]]))))));
    drawRail();
    const subjSel=sel(PS.subj,[["",t("ހުރިހާ މައުޒޫއެއް","Every subject")]].concat(PSUBJ.concat([["other"],["cother"]]).filter(s=>cnt[s[0]]).map(s=>[s[0],subjName(s[0])])),v=>{ PS.subj=v; PS.n=40; drawRail(); draw(); });
    subjSel.classList.add("psubsel");
    const q=h("input",{class:"inp",type:"search",value:PS.q,placeholder:t("ހޯދާ: ނަންބަރު، ފަރާތް، ބަސް (މިސާލު: ބަންދު، 107، lease)","Search: number, party, words (e.g. remand, 107, lease)"),oninput:e=>{ PS.q=e.target.value; PS.n=40; draw(); }});
    const S=(k,opts)=>{ const x=sel(PS[k],opts,v=>{ PS[k]=v; PS.n=40; draw(); }); x.style.maxWidth="230px"; return x; };
    const list=h("div",{class:"plist2"}), info=h("div",{class:"sm mut"}), more=h("div");
    function filtered(){
      const w=terms(PS.q);
      let L=ALL.filter(c=>(!PS.subj||c._subj.includes(PS.subj))&&(!PS.court||c.court===PS.court));
      if(PS.show==="tocheck") L=L.filter(c=>noteOf(c)&&!checkedOn("prec:"+c.id));
      else if(PS.show==="noted") L=L.filter(c=>noteOf(c));
      else if(PS.show==="mine") L=L.filter(c=>checkedOn("prec:"+c.id));
      else if(PS.show==="list") L=L.filter(c=>c.status==="ok");
      else if(PS.show==="later") L=L.filter(c=>{ const k=laterKind(c); return k&&k!=="pending"; });
      if(w.length) L=L.filter(c=>{ const n=noteOf(c); const hay=(c._hay||(c._h1=c._h1||DVN([c.cite,c.no,c.parties,c.line].join(" "))))+" "+(n?DVN([n.r,n.d,n.c].flat().join(" ")):""); return w.every(x=>hay.includes(x)); });
      const st={mine:0,list:1,none:2};
      L.sort(PS.sort==="new"?(a,b)=>pdate(b.date)-pdate(a.date):PS.sort==="old"?(a,b)=>pdate(a.date)-pdate(b.date)
        :(a,b)=>(a.court===b.court?0:a.court==="SC"?-1:1)||(!!noteOf(b)-!!noteOf(a))||(st[precState(a)]-st[precState(b)])||pdate(b.date)-pdate(a.date));
      return L;
    }
    /* a search answers at once from the small list, and again when the words inside the judgments have come */
    let words=!!(ALL[0]||{})._hay, wfail=false, asked=false;
    const askWords=()=>{ if(words||asked) return; asked=true; wfail=false;
      loadCaseWords().then(()=>{ words=true; },()=>{ wfail=true; asked=false; }).then(()=>{ if(V.contains(list)) draw(!words); }); };
    function draw(quiet){
      const L=filtered(), w=terms(PS.q).length; if(w&&quiet!==true) askWords();
      R(info,L.length+" "+t("ސާބިގާ","precedents")+(PS.subj?" · "+subjName(PS.subj):""),
        !w||words?null:wfail?h("span",null," · "+t("ހުކުމްތަކުގެ އެތެރެއިން ނުހޯދުނު.","Could not search inside the judgments.")):h("span",null," · ",h("span",{class:"spin"})," ",t("ހުކުމްތަކުގެ އެތެރެއިން ހޯދަނީ…","searching inside the judgments…")));
      R(list,L.length?L.slice(0,PS.n).map(c=>precCard2(c)):h("div",{class:"empty"},t("ނުފެނުނު.","Nothing found.")));
      R(more,L.length>PS.n?h("button",{class:"btn",type:"button",onclick:()=>{ PS.n+=40; draw(); }},t("އިތުރަށް ("+(L.length-PS.n)+")","More ("+(L.length-PS.n)+")")):null);
    }
    R(V,page(t("ސާބިގާ","Precedents"),h("span",null,t("ސުޕްރީމް ކޯޓާއި ހައިކޯޓުގެ "+ALL.length+" ހުކުމް، މައުޒޫއުން. "+noted+" ހުކުމެއްގެ މާނަ ލިޔެފައި.",ALL.length+" Supreme Court and High Court judgments, by subject. "+noted+" have a written explanation."))),
      lookTabs(),h("div",{class:"pwrap"},rail,
        h("div",{class:"pmain"},
          h("div",{class:"card",style:"display:flex;flex-direction:column;gap:8px"},q,
            h("div",{class:"bar qfilters"},subjSel,
              S("court",[["",t("ހުރިހާ ކޯޓެއް","Every court")],["SC",courtName("SC")],["HC",courtName("HC")]]),
              S("show",[["",t("ހުރިހާ ސާބިގާއެއް","Everything")],["noted",t("މާނަ ލިޔެފައިވާ","With an explanation")],["tocheck",t("މާނަ އެބައޮތް، އަދި ނުބަލާ","Explained, not yet checked by you")],["mine",t("ތިޔަ ބެލި","Checked by you")],["list",t("ތައްޔާރުކުރި ލިސްޓުގައިވާ","In the prepared lists")],["later",t("ފަހުން ބަދަލުވި","Later overruled or changed")]]),
              S("sort",[["lead",t("ސުޕްރީމް ކޯޓު ކުރިން","Supreme Court first")],["new",t("އެންމެ އާ ކުރިން","Newest first")],["old",t("އެންމެ ކުރީގެ ކުރިން","Oldest first")]])),info),
          h("p",{class:"sm mut",style:"margin:2px 4px"},t("މާނަ ލިޔެފައިވަނީ ސައީދު ލެކްސްގެ ހުލާސާއާއި ހެޑްނޯޓުތަކުން. ބަރޯސާވުމުގެ ކުރިން ހުކުމް ކިޔުއްވައި «ބެލީމް» ފާހަގަކުރައްވާ.","Explanations are written from the Saeed Lex headnotes and summaries. Read the judgment and mark it checked before relying on it.")),
          list,more)));
    draw();
  }).catch(e=>{ console.error(e); R(V,h("div",{class:"note"},t("ލޯޑެއް ނުވި.","Could not load."))); });
}
/* one precedent: closed it shows the rule in a line; open, the rule, what it means, the change, and the headnotes */
function precCard2(c){
  const d=h("details",{class:"pcase"}); const n=noteOf(c);
  const pick=x=>Array.isArray(x)?t(x[1]||x[0],x[0]||x[1]):x||"";
  const line=n?pick(n.r):c.line||String(((c.hn||[])[0]||[])[1]||c.outcome||"");
  const sum=h("summary",null,
    h("div",{class:"bar",style:"gap:8px;flex-wrap:wrap"},h("b",{class:"n"},c.cite||c.no),h("span",{class:"chip "+(c.court==="SC"?"gr":"")},courtName(c.court)),h("span",{class:"sm mut"},c.date||""),
      precPill(c),laterPill(c),n?h("span",{class:"chip",title:t("މާނަ ލިޔެފައި","Explained")},I("book")," ",t("މާނަ","Explained")):null,
      h("span",{class:"sm mut"},c._subj.map(subjName).join(" · "))),
    h("div",{class:"pline",dir:"auto"},line.length>240?line.slice(0,230)+"…":line));
  d.appendChild(sum);
  const body=()=>d.replaceChildren(sum,precBody(c,()=>{ const nd=precCard2(c); nd.open=true; d.replaceWith(nd); }));
  d.ontoggle=()=>{ if(!d.open||d.children.length>1) return; if(c.hn) return body();
    const w=h("div",{class:"pbody"},h("span",{class:"spin"})); d.appendChild(w);
    fullCase(c).then(body).catch(()=>{ R(w,h("div",{class:"note"},t("ލޯޑެއް ނުވި. ބަންދުކޮށް އަލުން ހުޅުއްވާ.","Could not load. Close it and open it again."))); d.addEventListener("toggle",()=>{ if(!d.open) w.remove(); },{once:true}); }); };
  return d;
}
function precBody(c,redraw){
  const n=noteOf(c), pick=x=>Array.isArray(x)?t(x[1]||x[0],x[0]||x[1]):x||"";
  const box=h("div",{class:"pbody"});
  if(c.parties) box.appendChild(h("div",{class:"sm",dir:"auto"},c.parties));
  if(n){
    box.appendChild(h("div",{class:"pexp"},
      h("div",null,h("h5",null,t("ހުކުމުން ކަނޑައެޅި އުސޫލު","The rule")),h("p",{dir:"auto"},pick(n.r))),
      h("div",null,h("h5",null,t("ތިޔަ ފަނޑިޔާރަށް މާނައަކީ","What it means for you")),h("p",{dir:"auto"},pick(n.d))),
      h("div",null,h("h5",null,t("ކުރީގެ ގޮތަށް އައި ބަދަލު","Change to earlier practice")),h("p",{dir:"auto"},pick(n.c)||t("ހުލާސާގައި ކުރީގެ ގޮތަށް ބަދަލެއް އައިކަމެއް ބަޔާންކޮށްފައެއް ނުވޭ.","The summary does not say it changed earlier practice."))),
      h("p",{class:"sm mut"},checkedOn("prec:"+c.id)?t("ތިޔަ ހުކުމް ބަލައި ކަށަވަރުކުރި: ","You checked the judgment on ")+fD(checkedOn("prec:"+c.id)):t("ކްލޯޑް ލިޔުނީ ހެޑްނޯޓުތަކުން. ހުކުމާ އަޅާކިޔައި ބަލާފައެއް ނުވޭ.","Written by Claude from the headnotes; not yet checked against the judgment."))));
  } else {
    const st=h("span",{class:"sm mut"});
    const go=h("button",{class:"btn sm dk",type:"button"},I("spark"),t(" މި ހުކުމުގެ މާނަ ލިޔުން"," Write the explanation"));
    go.onclick=async()=>{ go.disabled=true; R(st,h("span",{class:"spin"})," ",t("ލިޔެނީ…","Writing…"));
      try{ const j=await askJSON(precNotePrompt(c)); const fix=v=>String(v||"").trim();
        const note={r:[fix(j.rule_en),DVU(fix(j.rule_dv))],d:[fix(j.means_en),DVU(fix(j.means_dv))],c:[fix(j.change_en),DVU(fix(j.change_dv))],by:"claude",at:isoD(new Date())};
        if(!note.r[0]) throw {message:"empty"};
        myNotes()[c.id]=note; await holdSave(saveSettings); redraw(); }
      catch(e){ R(st,aiErr(e)); go.disabled=false; } };
    box.appendChild(h("div",{class:"bar pask"},go,st));
  }
  if((c.hn||[]).length) box.appendChild(h("details",{class:"art"},h("summary",null,t("ހެޑްނޯޓުތައް ("+c.hn.length+")","Headnotes ("+c.hn.length+")")),h("ul",{style:"padding-inline-start:20px"},c.hn.map(x=>h("li",{dir:"auto"},x[0]?h("b",null,x[0]+" "):null,x[1])))));
  if(c.outcome) box.appendChild(h("p",{class:"sm",dir:"auto"},h("b",null,t("ނިންމި ގޮތް: ","Outcome: ")),c.outcome));
  if(c.later&&c.later!=="Verify subsequent treatment") box.appendChild(h("div",{class:"note"+(laterKind(c)==="bad"?" red":"")},t("ފަހުން: ","Later: "),c.later));
  box.appendChild(h("div",{class:"bar",style:"gap:8px"},
    c.url&&/^https:\/\//.test(c.url)?h("a",{class:"btn sm",href:c.url,target:"_blank",rel:"noopener"},"Saeed Lex ↗"):null,
    c.pdf&&/^https:\/\//.test(c.pdf)?h("a",{class:"btn sm ghost",href:c.pdf,target:"_blank",rel:"noopener"},t("ރަސްމީ PDF ↗","Official PDF ↗")):null,
    precMarkBtn(c,redraw)));
  return box;
}
function precNotePrompt(c){
  return "You explain Maldivian Supreme Court and High Court precedents to a newly appointed magistrate (B. Eydhafushi Magistrate Court), who is bound by them.\n"+
    "Use ONLY the notes below (AI-written headnotes and summaries of the judgment, not its text). Add nothing they do not say; do not name sections or facts they do not give.\n"+
    "Reply with only JSON: {\"rule_en\":\"the rule the court laid down, one or two plain sentences\",\"rule_dv\":\"the same in Dhivehi\",\"means_en\":\"what it means for a magistrate in practice: what to do, check or avoid, one or two sentences\",\"means_dv\":\"the same in Dhivehi\",\"change_en\":\"only if the notes say the judgment departed from, overruled, clarified or settled earlier practice or decisions: say how, in one sentence; otherwise an empty string\",\"change_dv\":\"the same in Dhivehi, or an empty string\"}\n"+
    "Dhivehi: formal court Dhivehi, Dhivehi Academy undotted spelling (ހ not ޙ, ގ not ޤ, ތ not ޠ, ސ not ޞ, އ not ޢ).\n\n"+
    "JUDGMENT: "+(c.cite||c.no)+" · "+(c.court==="SC"?"Supreme Court":"High Court")+" · "+(c.date||"")+"\n"+
    (c.question?"Question: "+c.question+"\n":"")+(c.outcome?"Outcome: "+c.outcome+"\n":"")+(c.later&&c.later!=="Verify subsequent treatment"?"Later history: "+c.later+"\n":"")+
    "Notes:\n"+(c.hn||[]).map(x=>"- "+(x[0]?"(para "+x[0]+") ":"")+x[1]).join("\n").slice(0,6000);
}
