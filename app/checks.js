/* Qaziyya: the check before a judgment is finalised.
   Every charge or claim has a finding and an outcome; costs are dealt with (civil and family);
   the appeal period is stated, with the right number of days. Anything missing is shown;
   the magistrate goes back to fix it or finalises anyway with a reason, which is logged. */

const isJudgDoc=d=>d&&(d.sec==="judg"||/judg/.test(d.kind||""));
/* the appeal period the law gives for this case: criminal 60 days (12/2016 s.198-3), civil and family 30 (32/2021 s.283(ހ)),
   an interim civil order or an enforcement ruling 7 (s.283(ބ)), orders in criminal matters 10 */
function appealDays(c){ return c.type==="trial"?60:c.type==="civorder"?civOrdDays(c.dates):c.type==="civenf"||(c.type==="domviol"&&dvShort(c.dates))?7:c.group==="ord"?10:30; }
const DVNUM=s=>String(s||"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d));

/* a precedent's later treatment (same reading as the judgment pages): "bad" overruled or set aside, "part" partly varied,
   "doubt" history unclear, "pending" appeal pending */
function laterKind(x){
  const s=String((x&&x.later)||"");
  if(!x) return "";
  if(x.status==="setaside") return "bad";
  if(/^prior\b/i.test(s)) return "";
  if(/partly|partially|in part|varied by/i.test(s)) return "part";
  if(/inconsistent|conflict|contradict|unclear/i.test(s)) return /set aside|overturn|overrul|annul|revers|stayed|suspended/i.test(s)?"doubt":/pending|under appeal|being heard|leave to appeal granted|granted leave/i.test(s)?"pending":"";
  if(/set aside|overturn|overrul|annul|revers/i.test(s)) return "bad";
  if(/appeal pending|pending appeal|leave to appeal granted|under appeal|being heard/i.test(s)) return "pending";
  return "";
}
/* precedents named in a judgment's text whose later treatment means they should not be relied on as they stand */
function laterCited(text){
  const T=String(text||"").replace(/\s+/g,"").toUpperCase(), out=[], seen=new Set();
  ["crim","civ"].forEach(k=>(LIBS[k]||[]).forEach(x=>{ const kind=laterKind(x); if(!kind||kind==="pending") return;
    const keys=[x.no,x.cite].map(v=>String(v||"").replace(/\s+/g,"").toUpperCase()).filter(v=>v.length>=6);
    keys.forEach(q=>{ if(!seen.has(q)&&T.includes(q)){ seen.add(q); out.push({x,kind,q}); } }); }));
  return out;
}
function judgmentChecks(c,text){
  const T=DVU(text||""), out=[], crim=c.group==="crim";
  const add=(ok,dv,en,fix)=>out.push({ok,dv,en,fix});
  /* 1. every charge or claim: a finding (the verdict) and an outcome (sentence or order made) */
  const L=c.charges||[];
  if(!L.length) add(false,crim?"ދައުވާ ލިޔެފައެއް ނުވޭ":"ދައުވާ / އެދޭ ގޮތް ލިޔެފައެއް ނުވޭ",crim?"No charges recorded":"No claims recorded","charges");
  L.forEach((x,i)=>{ const name=(x.no?x.no+" · ":"")+String(x.text||"").slice(0,50)||String(i+1);
    if(!x.outcome) add(false,"ނިންމުމެއް ނެތް: "+name,"No finding: "+name,"charges");
    else { const needs=crim?x.outcome==="guilty":["granted","partly"].includes(x.outcome);
      if(needs&&!String(x.sentence||"").trim()) add(false,(crim?"އަދަބު ލިޔެފައެއް ނުވޭ: ":"ހުކުމްކުރި ގޮތް ލިޔެފައެއް ނުވޭ: ")+name,(crim?"No sentence: ":"No order made: ")+name,"charges");
      else add(true,"ނިންމުމާއި ނަތީޖާ: "+name,"Finding and outcome: "+name); } });
  /* 2. costs, in civil and family cases */
  if(c.group==="civ"||(c.group==="fam"&&!protCase(c))){
    const inText=/ހަރަދ|ޚަރަދ/.test(T), done=!!(c.dates||{}).costsAt||!!c.noCosts;
    add(inText||done,"ޝަރީއަތުގެ ޚަރަދާމެދު ނިންމުން","Costs dealt with",inText||done?null:"costs");
  }
  /* 3. the appeal period, stated with the right number of days */
  const want=appealDays(c), m=DVNUM(T).match(/އިސްތިއު?ނާފ[^.\n]{0,160}?(\d{1,3})\s*\(?[^\d\n]{0,12}ދުވަ/)||DVNUM(T).match(/(\d{1,3})\s*\(?[^\d\n]{0,12}ދުވަސ[^.\n]{0,120}އިސްތިއު?ނާފ/);
  if(!/އިސްތިއު?ނާފ/.test(T)) add(false,"އިސްތިއުނާފުކުރެވޭނެ މުއްދަތު ހުކުމުގައި ބަޔާންކޮށްފައެއް ނުވޭ ("+want+" ދުވަސް)","The appeal period is not stated ("+want+" days)");
  else if(m&&+m[1]!==want) add(false,"ހުކުމުގައިވާ އިސްތިއުނާފުގެ މުއްދަތު "+m[1]+" ދުވަސް؛ ގާނޫނުގައިވަނީ "+want+" ދުވަސް","The judgment says "+m[1]+" days to appeal; the law gives "+want);
  else add(true,"އިސްތިއުނާފުގެ މުއްދަތު ("+want+" ދުވަސް)","Appeal period stated ("+want+" days)");
  /* 4. no precedent cited that a later judgment overruled, set aside or partly varied */
  const LC=laterCited(text), KD={bad:["ފަހުން ބާތިލުކޮށް ނުވަތަ ބަދަލުކޮށްފައިވާ ސާބިގާއެއް ހުކުމުގައި ބަޔާންކޮށްފައި: ","A precedent cited was later overruled or set aside: "],part:["ފަހުން ބައެއް ބަދަލުކޮށްފައިވާ ސާބިގާއެއް ހުކުމުގައި ބަޔާންކޮށްފައި (ބަދަލުވި ބައި ބައްލަވާ): ","A precedent cited was later partly varied (check which part): "],doubt:["ފަހުން ހިނގި ގޮތް ސާފުނޫން ސާބިގާއެއް ހުކުމުގައި ބަޔާންކޮށްފައި (Saeed Lex ގައި ބައްލަވާ): ","A precedent cited has an unclear later history (check on Saeed Lex): "]};
  LC.forEach(({x,kind})=>add(false,KD[kind][0]+(x.cite||x.no),KD[kind][1]+(x.cite||x.no)+(x.later?" · "+x.later:"")));
  if(!LC.length) add(true,"ބަޔާންކުރި ސާބިގާތަކުގެ ތެރޭގައި ފަހުން ބާތިލުކުރި ސާބިގާއެއް ނެތް","No precedent cited was later overruled or set aside");
  return out;
}

/* shown when a judgment is finalised; resolves true to go ahead */
async function judgmentCheck(c,text){
  try{ await Promise.all([loadCaselaw("crim"),loadCaselaw("civ")]); }catch(e){}
  const L=judgmentChecks(c,text), bad=L.filter(x=>!x.ok);
  const why=h("textarea",{class:"inp",rows:2,placeholder:t("ސަބަބު (ލިޔުން ލާޒިމު)","Reason (required)")});
  const noCosts=(c.group==="civ"||(c.group==="fam"&&!protCase(c)))&&L.some(x=>x.fix==="costs")? h("label",{class:"bar",style:"gap:6px"},(()=>{ const cb=h("input",{type:"checkbox"}); cb.onchange=()=>{ c.noCosts=cb.checked?isoD(new Date()):""; }; return cb; })(),t("ޚަރަދާމެދު އަމުރެއް ނުކުރަން ނިންމީ","I decided to make no order on costs")):null;
  const dialog=h("dialog",{class:"issue-check jcheck","aria-label":t("ހުކުމް ނިހާއީކުރުމުގެ ކުރިން","Before finalising the judgment")},
    h("h2",null,t("ހުކުމް ނިހާއީކުރުމުގެ ކުރިން","Before finalising the judgment")),
    h("ul",{class:"jlist"},L.map(x=>h("li",{class:x.ok?"ok":"bad"},h("span",{class:"jmark","aria-hidden":"true"},x.ok?"✓":"✗"),t(x.dv,x.en)))),
    noCosts,
    bad.length?h("div",null,h("p",{class:"sm"},t("މި ކަންކަން ފުރިހަމަނުކޮށް ނިހާއީކުރަނީނަމަ، ސަބަބު ލިޔުއްވާ. އެ ސަބަބު ހިނގި ކަންތައްތަކުގައި ރެކޯޑުވާނެއެވެ.","To finalise without these, give a reason; it is recorded in the case events.")),why):null,
    h("form",{method:"dialog",class:"bar"},
      h("button",{class:"btn",value:"cancel",autofocus:true},t("އަނބުރާ ގޮސް ރަނގަޅުކުރުން","Go back and fix")),
      bad.some(x=>x.fix==="charges")?h("button",{class:"btn",value:"charges"},t("ދައުވާތައް ހުޅުވުން","Open the charges / claims")):null,
      h("button",{class:"btn issue",value:"go"},bad.length?t("މިގޮތަށް ނިހާއީކުރުން","Finalise anyway"):t("ނިހާއީކުރުން","Finalise"))));
  document.body.append(dialog);
  return new Promise(resolve=>{
    dialog.addEventListener("submit",e=>{ const v=e.submitter&&e.submitter.value; if(v==="go"&&bad.length&&!why.value.trim()){ e.preventDefault(); why.focus(); toast(t("ސަބަބު ލިޔުއްވާ.","Give a reason.")); } });
    dialog.onclose=async()=>{ const v=dialog.returnValue; dialog.remove();
      if(v==="charges"){ closeModal(); UI.caseTab="charges"; viewCase(c.id); resolve(false); return; }
      if(v!=="go"){ resolve(false); return; }
      /* costs may have been ticked as no order, which settles that line */
      if(bad.length){ const still=judgmentChecks(c,text).filter(x=>!x.ok); if(still.length) logEv(c,t("ހުކުމް ނިހާއީކުރީ، ފުރިހަމަނުވާ ކަންކަމާއެކު: ","Judgment finalised with open points: ")+still.map(x=>x.dv).join("؛ ")+" · "+t("ސަބަބު: ","Reason: ")+why.value.trim()); }
      await saveCase(c); resolve(true); };
    dialog.showModal(); });
}
