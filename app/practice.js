/* Qaziyya: the Practice page. Questions one at a time and made-up cases decided step by step, from practice.json, which
   tools/build_handbook.py writes from the handbook's own files (ch/quiz.txt, ch/quiz-en.txt, ch/cases.txt), so book and page agree.
   Only the results are kept, in settings.practice: q {question: 1 known, 0 not yet}, c {case: [right, steps, date]}. */
"use strict";
const PRS={tab:"q",subj:"",skip:[],show:false,k:"",at:0,pick:[]}; /* skip: questions answered this round; pick: the options chosen, step by step */
const PRSUB=[["run","ކޯޓު ހިންގުމާއި އިހްތިސާސް","Running the court"],["rem","ބަންދާއި ކަފާލާތު","Detention and bail"],["crim","ޖިނާއީ","Criminal"],["evid","ހެކި","Evidence"],["civ","މަދަނީ","Civil"],["fam","އާއިލީއާއި ތަރިކަ","Family and inheritance"],["app","އިސްތިއުނާފާއި މުއްދަތު","Appeals and deadlines"]];
const PRLAW={"12-2016":SCR_LAW.crpc,"32-2021":SCR_LAW.cpa,"11-2022":SCR_LAW.ea,"22-2010":SCR_LAW.ja,constitution:SCR_LAW.con,"18-2019":["ކުޑަކުދިންގެ އަދުލުގެ ގާނޫނު","Juvenile Justice Act"]};
const prSaved=()=>{ const p=Store.settings.practice=Store.settings.practice||{}; p.q=p.q||{}; p.c=p.c||{}; return p; };
const prName=s=>{ const x=PRSUB.find(z=>z[0]===s); return t(x[1],x[2]); };
const prT=v=>t(v[1],v[0]);
function prRefs(refs){
  if(!refs.length) return null;
  const by={}; refs.forEach(([l,n])=>(by[l]=by[l]||[]).push(n));
  const c=i=>Object.entries(by).map(([l,n])=>(PRLAW[l]||SCR_LAW[l])[i]+" "+n.join(i?", ":"، ")).join(i?"; ":"؛ ");
  return articleBox({refs,cite:c(0),cite_en:c(1)});
}
/* the next question: not yet known first, then new ones, then the known */
function prNext(L){ const q=prSaved().q, rank=x=>q[x.k]===0?0:q[x.k]===1?2:1; return L.filter(x=>!PRS.skip.includes(x.k)).sort((a,b)=>rank(a)-rank(b))[0]; }
function prQuestions(J,draw){
  const L=J.quiz.filter(x=>!PRS.subj||x.s===PRS.subj), S=prSaved(), known=L.filter(x=>S.q[x.k]===1).length, x=prNext(L);
  const pick=v=>{ Object.assign(PRS,{subj:v,skip:[],show:false}); draw(); };
  const cnt=k=>J.quiz.filter(z=>!k||z.s===k).length, all=[["",t("ހުރިހާ މައުޒޫއެއް","All subjects")]].concat(PRSUB.map(s=>[s[0],prName(s[0])]));
  const rail=h("nav",{class:"prail","aria-label":t("މައުޒޫތައް","Subjects")},all.map(([k,n])=>h("button",{type:"button",class:"psub"+(PRS.subj===k?" on":""),"aria-current":PRS.subj===k?"true":null,onclick:()=>pick(k)},h("span",null,n),h("span",{class:"n",dir:"ltr"},String(cnt(k))))));
  const ph=sel(PRS.subj,all,pick); ph.classList.add("psubsel"); ph.setAttribute("aria-label",t("މައުޒޫއު","Subject"));
  const mark=async v=>{ S.q[x.k]=v; PRS.skip.push(x.k); PRS.show=false; await holdSave(saveSettings); draw(".pr-q"); };
  const card=x? h("section",{class:"card pr-card"},h("div",{class:"sm mut"},prName(x.s)+" · "+t("ސުވާލު","Question")+" ",h("span",{dir:"ltr"},(PRS.skip.length+1)+" / "+L.length)),
      h("h2",{class:"pr-q",tabindex:"-1"},prT(x.q)),
      PRS.show? [h("div",{class:"pr-a",role:"status",tabindex:"-1"},prT(x.a)),h("div",{class:"bar"},h("button",{type:"button",class:"btn dk",onclick:()=>mark(1)},I("check")," ",t("އެނގޭ","I knew it")),h("button",{type:"button",class:"btn",onclick:()=>mark(0)},t("އަދި ނޭނގޭ","Not yet")))]
        : [h("p",{class:"sm mut"},t("ފުރަތަމަ އަމިއްލައަށް ޖަވާބުދެއްވާށެވެ.","Say your own answer first.")),h("div",{class:"bar"},h("button",{type:"button",class:"btn dk",onclick:()=>{ PRS.show=true; draw(".pr-a"); }},t("ޖަވާބު ދައްކާ","Show the answer")))])
    : h("section",{class:"card pr-card"},h("h2",{class:"pr-q",tabindex:"-1"},t("މި ބައިގެ ހުރިހާ ސުވާލެއް ނިމިއްޖެއެވެ.","That was every question here.")),h("p",null,t("އެނގޭ ސުވާލު: ","Known: "),h("b",{dir:"ltr"},known+" / "+L.length)),
        h("div",{class:"bar"},h("button",{type:"button",class:"btn dk",onclick:()=>{ PRS.skip=[]; draw(".pr-q"); }},t("އަލުން ފެށުން","Start again")),PRS.subj?h("button",{type:"button",class:"btn",onclick:()=>pick("")},t("ހުރިހާ މައުޒޫއެއް","All subjects")):null));
  return h("div",{class:"pwrap"},rail,h("div",{class:"pmain"},ph,h("div",{class:"pr-bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":String(L.length),"aria-valuenow":String(known),"aria-label":t("އެނގޭ ސުވާލު","Questions known")},h("i",{style:"width:"+Math.round(100*known/L.length)+"%"})),h("div",{class:"sm mut"},t("އެނގޭ ސުވާލު: ","Known: "),h("span",{dir:"ltr"},known+" / "+L.length)),card));
}
function prCases(J,draw){
  const S=prSaved(), open=(k)=>{ Object.assign(PRS,{k,at:0,pick:[]}); draw(".pr-t"); window.scrollTo(0,0); };
  const c=J.cases.find(x=>x.k===PRS.k);
  if(!c) return h("div",null,h("p",{class:"mut"},t("މިއީ އުފައްދާފައިވާ މައްސަލަތަކެކެވެ. ކޮންމެ ފިޔަވަޅެއްގައި ކުރާނެ ގޮތެއް ނިންމަވާށެވެ. އޭގެ ފަހުން ރަނގަޅު ގޮތާއި ގާނޫނު ފެންނާނެއެވެ.","These cases are made up. At each step, decide what to do. Then you see the right step and the law.")),
    h("div",{class:"pr-list"},J.cases.map((x,i)=>{ const r=S.c[x.k]; return h("button",{type:"button",class:"card pr-item",onclick:()=>open(x.k)},h("span",{class:"sm mut"},prName(x.s)+" · "+x.steps.length+" "+t("ފިޔަވަޅު","steps")),h("b",null,(i+1)+". "+prT(x.t)),r?h("span",{class:"pill "+(r[0]===r[1]?"done":"due")},t("އެންމެ ފަހުގެ ނަތީޖާ","Last result")+" ",h("span",{dir:"ltr"},r[0]+" / "+r[1])):null); })));
  const back=()=>{ PRS.k=""; draw(); window.scrollTo(0,0); }, right=c.steps.filter((s,i)=>PRS.pick[i]===s.r).length, done=PRS.pick.length===c.steps.length&&PRS.at===c.steps.length;
  const step=(s,i)=>{ const p=PRS.pick[i], ans=p!=null;
    return h("section",{class:"card pr-step"},h("div",{class:"sm mut"},t("ފިޔަވަޅު","Step")+" ",h("span",{dir:"ltr"},(i+1)+" / "+c.steps.length)),h("h3",{class:"pr-s"+i,tabindex:"-1"},prT(s.q)),
      h("div",{class:"pr-opts"},s.o.map((o,n)=>h("button",{type:"button",class:"pr-opt"+(ans?n===s.r?" ok":n===p?" no":"":""),disabled:ans?"":null,onclick:async()=>{ PRS.pick[i]=n; if(i===c.steps.length-1){ PRS.at=i+1; S.c[c.k]=[c.steps.filter((z,m)=>PRS.pick[m]===z.r).length,c.steps.length,isoD(new Date())]; await holdSave(saveSettings); } draw(".pr-w"+i); }},
        h("span",null,prT(o)),ans&&n===s.r?h("span",{class:"pr-tag"},I("check")," ",t("ރަނގަޅު","Right")):ans&&n===p?h("span",{class:"pr-tag"},t("ތިޔަބޭފުޅާގެ ޖަވާބު","Your answer")):null))),
      ans?h("div",{class:"pr-why pr-w"+i,tabindex:"-1"},h("b",null,p===s.r?t("ރަނގަޅު.","Right."):t("ރަނގަޅެއް ނޫން.","Not right."))," ",prT(s.w),prRefs(s.refs)):null,
      ans&&i===PRS.at&&i<c.steps.length-1?h("div",{class:"bar"},h("button",{type:"button",class:"btn dk",onclick:()=>{ PRS.at=i+1; draw(".pr-s"+(i+1)); }},t("ދެން އޮތް ފިޔަވަޅު","Next step"))):null); };
  const nx=J.cases[J.cases.indexOf(c)+1];
  return h("div",{class:"pr-case"},h("button",{type:"button",class:"btn sm",onclick:back},t("ހުރިހާ މައްސަލަތައް","All cases")),
    h("section",{class:"card pr-facts"},h("div",{class:"sm mut"},t("އުފައްދާފައިވާ މައްސަލައެއް","Made-up case")),h("h2",{class:"pr-t",tabindex:"-1"},prT(c.t)),h("p",null,prT(c.f))),
    c.steps.slice(0,PRS.at+1).map(step),
    done?h("section",{class:"card pr-end",role:"status"},h("h3",null,t("ނަތީޖާ: ","Result: "),h("span",{dir:"ltr"},right+" / "+c.steps.length)),
      h("div",{class:"bar"},c.track?h("button",{type:"button",class:"btn",onclick:()=>hbGo("procs",c.track)},I("list")," ",t("ޗެކްލިސްޓު ހުޅުވުން","Open the checklist")):null,c.script?h("button",{type:"button",class:"btn",onclick:()=>hbGo("scripts",c.script)},I("chat")," ",t("ސްކްރިޕްޓް ހުޅުވުން","Open the script")):null),
      h("div",{class:"bar"},nx?h("button",{type:"button",class:"btn dk",onclick:()=>open(nx.k)},t("ދެން އޮތް މައްސަލަ","Next case")):null,h("button",{type:"button",class:"btn",onclick:()=>open(c.k)},t("އަލުން ކުރުން","Do it again")),h("button",{type:"button",class:"btn ghost",onclick:async()=>{ await holdSave(()=>setChecked("case:"+c.k,!checkedOn("case:"+c.k))); draw(); }},checkedOn("case:"+c.k)?[I("check")," ",t("ޖަވާބުތައް ބަލައިފިން","You checked the answers")]:t("މި ޖަވާބުތައް ރަނގަޅު","These answers are right")))):null);
}
function viewPractice(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})));
  return Promise.all([getJSON("practice.json"),loadProc()]).then(([J])=>{
    if((location.hash||"")!=="#practice") return;
    /* drawn again after every answer; at: what the keyboard and the screen reader go to */
    const draw=at=>{ const tab=(k,dv,en)=>h("button",{type:"button",class:"lktab"+(PRS.tab===k?" on":""),"aria-pressed":String(PRS.tab===k),onclick:()=>{ PRS.tab=k; draw(); }},t(dv,en)), y=scrollY;
      R(V,page(t("ފަރިތަކުރުން","Practice"),t("ސުވާލުތަކާއި އުފައްދާފައިވާ މައްސަލަތައް. މިއީ ކިޔެވުމުގެ އެހީއެކެވެ.","Questions and made-up cases, to study with.")),h("div",{class:"lktabs"},tab("q","ސުވާލުތައް","Questions"),tab("c","މައްސަލަތައް","Cases")),PRS.tab==="q"?prQuestions(J,draw):prCases(J,draw));
      window.scrollTo(0,y); const e=at&&V.querySelector(at); if(e){ e.focus({preventScroll:true}); e.scrollIntoView({block:"nearest"}); } };
    draw();
  }).catch(e=>{ console.warn(e); if((location.hash||"")==="#practice") R(V,h("div",{class:"empty"},t("ލޯޑެއް ނުކުރެވުނެވެ.","It could not be loaded.")," ",h("button",{type:"button",class:"btn sm",onclick:viewPractice},t("އަލުން މަސައްކަތްކުރުން","Try again")))); });
}
