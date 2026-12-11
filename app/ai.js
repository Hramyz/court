/* Court Desk AI: reading files, intake, drafting, precedents, questions */
"use strict";
const samplePromise=(window.claude&&window.claude.use)? cdUse("sample").catch(()=>null): Promise.resolve(null);
let SAMPLE=null, IMG_OK=false;
samplePromise.then(async s=>{ SAMPLE=s; if(s&&s.limits){ try{ const l=await s.limits(); IMG_OK=!!(l&&l.images); }catch(e){} } emit(); });
const aiOn=()=>!!SAMPLE;
function aiErr(e){ if(!e) return "ނުވިއެވެ."; if(e.code==="not_granted") return "އޭއައި ބޭނުންކުރުމުގެ ހުއްދަ ނުލިބޭ."; if(e.code==="rate_limited") return "މިވަގުތު އޭއައި ބުރަވެއްޖެ. ކުޑައިރުކޮޅަކުން އަލުން މަސައްކަތްކުރައްވާ."; if(e.code==="cancelled"||e.name==="AbortError") return "ހުއްޓާލެވިއްޖެ."; return "އޭއައި އިން ޖަވާބެއް ނުލިބުނު ("+(e.code||e.message||"")+")."; }
const STYLE=[
"LANGUAGE AND SPELLING (the magistrate's standing rule, overrides anything above):",
"- Write formal court Dhivehi in Thaana, never English, never transliteration, never markdown (no #, no *, no bullets made of symbols).",
"- Dhivehi Academy 2024 rules: court words undotted: ދައުވާ، ގާނޫނު، ހުކުމް، ގަޒިއްޔާ، ތަހުގީގު، ހާޒިރު، މުއްދަތު، ފުރުސަތު، ސަބަބު، ތާރީހު، ހާލަތު، މައުލޫމާތު، ގަވާއިދު، އަމުރު، ހައްގު، ބާތިލު، ތައާރަފު. Keep ޚ ޣ ޝ. Dots only for Arabic personal names, titles of office (ގާޒީ written ޤާޟީ is allowed only in a quoted name), and names of Allah (ﷲ). Never ޘ ޛ ޟ ޡ ޥ ޜ.",
"- Word spacing per the Academy: ވަނަ after a number with a space (58 ވަނަ މާއްދާ); joining suffixes attached (ކުރުން، ކޮށް، އާއި، އަށް).",
"- Numbers as digits; sums as 5,000.00ރ. (ފަސްހާސް ރުފިޔާ); periods as 15 (ފަނަރަ) ދުވަސް.",
"- Never invent a fact, name, number, date or finding. Missing items go in square brackets: [ފަނޑިޔާރުގެ ނަން]. Where something needs checking add [ޔަގީންކުރައްވާ: ...]."
].join("\n");
async function ask(prompt,opts){ if(!SAMPLE) throw {code:"not_granted"}; const r=await SAMPLE(prompt,Object.assign({modelTier:"default",cache:false},opts||{})); return r; }
async function askJSON(prompt,opts){ if(!SAMPLE) throw {code:"not_granted"}; return SAMPLE.json(prompt,Object.assign({modelTier:"default",cache:false},opts||{})); }

/* ---------- reading uploaded files ---------- */
function loadScript(src){ return new Promise((ok,no)=>{ const s=document.createElement("script"); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); }); }
async function readFile(file,onStep){
  const name=file.name||"file", ext=(name.split(".").pop()||"").toLowerCase(), out={name,text:"",images:[],pages:0};
  if(ext==="pdf"||file.type==="application/pdf"){
    if(!window.pdfjsLib) throw new Error("pdf");
    pdfjsLib.GlobalWorkerOptions.workerSrc="lib/pdf.worker.min.js";
    const doc=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
    out.pages=doc.numPages; const T=[];
    for(let i=1;i<=Math.min(doc.numPages,40);i++){ onStep&&onStep("ސަފްހާ "+i+" ކިޔަނީ…"); const pg=await doc.getPage(i); const tc=await pg.getTextContent(); T.push("[ސަފްހާ "+i+"]\n"+tc.items.map(x=>x.str).join(" "));
      if(IMG_OK&&i<=8){ const vp=pg.getViewport({scale:1.5}); const cv=document.createElement("canvas"); cv.width=vp.width; cv.height=vp.height; await pg.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise; const b=await new Promise(r=>cv.toBlob(r,"image/jpeg",.82)); if(b) out.images.push(b); } }
    out.text=T.join("\n\n");
  } else if(ext==="docx"){
    if(!window.mammoth) await loadScript("lib/mammoth.browser.min.js");
    const r=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()}); out.text=r.value||"";
  } else if(/^image\//.test(file.type)||["jpg","jpeg","png","webp","gif"].includes(ext)){
    if(!IMG_OK) throw new Error("img"); out.images.push(file); out.pages=1;
  } else { out.text=await file.text(); }
  return out;
}

/* ---------- intake: what is this paper and what does it say ---------- */
async function aiIntake(fileData,existing,onText){
  const keys={}; Object.keys(DATES).forEach(t=>keys[t]=DATES[t].filter(x=>x[0]!=="#").map(x=>x[0]+" ("+x[1]+")"));
  const prompt=[
"You are the intake clerk of the B. Eydhafushi Magistrate Court, Maldives. Read the court paper below (page images and/or extracted text; extracted Thaana text from PDFs is often garbled, so trust the images where they differ) and fill in the case record. Answer with ONE JSON object only.",
existing? "This paper is being ADDED to an existing case. The existing record:\n"+caseRecord(existing,{short:true})+"\nFill in only what this paper adds or changes; keep type '"+existing.type+"'.":"This paper may open a NEW matter.",
"Kinds of matter (type): trial = a criminal charge filed by the Prosecutor General; remand = police/PG request to detain an arrested suspect (CrPC s.58-60); bail = a bail application; review = review of detention until trial; order = an application for a court order (search, arrest, account freeze, travel ban, production, samples etc.); habeas = habeas corpus; property = return of seized property; contempt as named; civorder = an application for an order under the Civil Procedure Act (ss.235-244); civil = a civil claim; inherit = division of an estate (tharika); divorce = a divorce application (talaq by the husband, s.23; the wife's application, s.24; khul', s.27; fasakh, s.28 of the Family Act 4/2000); custody = custody (hadana) or access to a child; maint = maintenance (nafaqa) of a wife or children; marriage = a marriage needing the hakim's wali (s.9); paternity = proving or denying paternity (nasab).",
"Date keys you may fill, by type (ISO format: YYYY-MM-DD, or YYYY-MM-DDTHH:MM when a time is given): "+JSON.stringify(keys)+". For a trial also 'prelimConfessed': true if the accused confessed at the preliminary hearing.",
"Hearing kinds: "+Object.entries(HK).map(([k,v])=>k+"="+v[0]).join("; ")+".",
"Shape: {\"type\":\"...\",\"paper\":\"what this paper is, in Dhivehi, a few words\",\"no\":\"case or application number if printed, else ''\",\"regNo\":\"\",\"title\":\"parties as 'A ވ. B' in Dhivehi\",\"partyA\":\"name of the applicant/State/claimant with ID and address if given\",\"partyB\":\"name of the accused/suspect/respondent with ID, date of birth and address if given\",\"offence\":\"the offence or claim in Dhivehi, short\",\"laws\":\"law and articles, Dhivehi\",\"inCustody\":true|false|null,\"summary\":\"4-6 sentences in formal Dhivehi on what the paper says and asks\",\"dates\":{key:value},\"fields\":[{\"label\":\"Dhivehi label\",\"value\":\"Dhivehi value as in the paper\",\"source\":\"where in the paper, e.g. ސަފްހާ 1، ނަމުގެ ސަތަރު\",\"conf\":\"hi|lo|none\"}],\"missing\":[\"what the law requires that the paper does not give, in Dhivehi, with the article\"],\"conflicts\":[\"Dhivehi\"],\"hearing\":{\"kind\":\"key or ''\",\"at\":\"datetime or ''\",\"why\":\"Dhivehi\"},\"checklist\":[{\"item\":\"Dhivehi\",\"ok\":true|false|null,\"cite\":\"e.g. ގާނޫނު 58(ޅ)\"}],\"minutes\":\"if the paper is minutes or a record of a hearing: a faithful summary in Dhivehi; else ''\",\"nextSteps\":[\"short Dhivehi steps for the magistrate\"]}",
"Also give, in the same object: \"charges\":[{\"text\":\"the offence charged, Dhivehi\",\"law\":\"law number e.g. 9/2014\",\"arts\":\"article e.g. 130(ހ)\"}] for a criminal charge; \"sections\":[{\"from\":first page (1-based),\"to\":last page,\"title\":\"what these pages are, Dhivehi\",\"sec\":one of case|evid|stmt|rec|ord|admin}] dividing a PDF that bundles several papers (the charge sheet and its annexes: statements -> stmt, evidence such as reports, photos, medical and forensic papers -> evid, court orders -> ord, the charge sheet and lists -> case); leave it empty for a single paper; and for a criminal charge \"elements\":[{\"charge\":\"short\",\"element\":\"each element the law requires for the offence\",\"evidence\":\"the evidence named in the paper for it, or ''\",\"ok\":true|false|null}] so the magistrate can see at a glance which element has no evidence named.",
"fields: list EVERY fact a magistrate needs for this kind of matter (names, ID numbers, dates of birth, addresses, offence, times of arrest and of entering court, evidence relied on, grounds and period asked for, conditions, amounts, prior record, counsel). conf 'lo' when unclear, 'none' when not readable. For remand the checklist is the ten items of CrPC s.58(ޅ). Write Dhivehi in the Dhivehi Academy spelling (court words undotted) except names, which stay as written.",
"=== EXTRACTED TEXT (may be garbled) ===\n"+(fileData.text||"(none)").slice(0,60000)
].join("\n\n");
  return askJSON(prompt,{images:fileData.images.length?fileData.images:undefined,modelTier:"complex",onText});
}

/* ---------- law text for prompts ---------- */
async function lawText(spec){ /* spec {crpc:[..],reg:[..],cpa:[..],"4-2000":[..]} */
  const L=[];
  for(const k in spec){ const seen=new Set();
    for(const n of (spec[k]||[])){ if(seen.has(String(n))) continue; seen.add(String(n));
      let a=null; try{ a=await lawArticle(k,n); }catch(e){}
      if(a) L.push("["+a.law+"، "+a.n+" ވަނަ މާއްދާ: "+a.head+"]\n"+a.paras.map(p=>(p[0]?p[0]+" ":"")+p[1]).join("\n")); } }
  return L.join("\n\n");
}
function lawSpecFor(c,kind){
  const spec={};
  if(DOCK[kind]&&DOCK[kind].proc){ const P=RULES.PROC[DOCK[kind].proc]; Object.assign(spec,clone(P.laws||{})); }
  if(kind==="judg"){ spec.crpc=[154,155,156,158,159,160,161,186]; spec.reg=[136,137,138,139,140,142]; }
  const nums=((c.laws||"")+" "+(c.offence||"")).match(/\d{2,4}/g)||[];
  const txt=(c.laws||"")+" "+(c.offence||"");
  const tgt=/17\/2011|މަސްތުވާ/.test(txt)?"da":/12\/2009/.test(txt)?"csa":/17\/2014|ޖިންސީ/.test(txt)?"soa":/17\/2010|ހަތިޔާރ/.test(txt)?"wa":c.type==="civil"?null:"pc";
  if(tgt&&c.group!=="fam"&&c.group!=="civ"){ spec[tgt]=(spec[tgt]||[]).concat(nums.filter(n=>!/^(20\d\d|9|17|12|11)$/.test(n)).slice(0,6)); }
  /* the articles the case's procedure rests on */
  if(c.group==="civ"||c.group==="fam"||kind==="civord"){ const T=trackOf(c); (T?T.checks:[]).forEach(x=>(x.refs||[]).forEach(([l,n])=>{ spec[l]=spec[l]||[]; if(spec[l].length<24) spec[l].push(n); })); }
  if(c.group==="civ"||c.group==="fam") spec.cpa=(spec.cpa||[]).concat([261,265]);
  return spec;
}

/* ---------- drafting ---------- */
function planFor(c,kind){
  if(kind==="judg"){
    if((Store.settings.format||"t12")==="crc") return [["header","the COVER only (plain lines, as set out under FORMAT), no paragraph numbers"],["ތައާރަފު","the ތައާރަފު part only"],["ދައުވާގެ ގާނޫނީ އަސާސް","each charge with the provision quoted from ACT TEXT and the particulars"],["ޝަރީއަތް ހިނގައިދިޔަ ގޮތް","the course of the trial with its subheadings; testimony stated neutrally; a footnote to the hearing minutes for each fact"],["ދައުވާއާމެދު ނިންމާ ގޮތް","charge by charge, element by element under Penal Code s.24, using the MAGISTRATE'S DECISION, then every defence point answered"],["އަދަބު ކަނޑައެޅުން","only if a charge is proved: grade, baseline, factors, guideline, custody deducted"],["ހުކުމް","the operative orders (1) (2) …, the appeal sentence and the signature lines; no paragraph numbers"]];
    return [["header","the HEADER only (cover and parties page) exactly as set out under FORMAT"],["ދައުވާގެ ހުލާސާ",""],["ދައުވާއަށް ޖަވާބުދީފައިވާ ގޮތް",""],["ހެކިބަހުން ފާހަގަކުރެވޭ ކަންކަން",""],["ދިފާއުގެ ކަންކަމަށް ޝަރީއަތުން ޖަވާބުދީފައިވުން",""],["ހެކި އަދި ގަރީނާ ވަޒަންކުރި ގޮތް",""],["ނިންމުމަށް ވާސިލްވި ސަބަބު",""],["ހުކުމް","the verdict on each charge, as decided"],["ކަނޑައެޅި އަދަބު","only if a charge is proved"],["ފިޔަވަޅު އެޅުން","only if ordered; else reply with nothing"],["ހިންގާ ފިޔަވަޅުތަކާއި ޕްރޮގްރާމްތައް","only if ordered; else reply with nothing"],["ފިޔަވަޅުތަކުގެ މުރާޖާ","only if ordered; else reply with nothing"],["ފަހު ނިންމުން","the closing: appeal sentence (60 days, CrPC s.198-3) and signature lines"]];
  }
  if(kind==="civord") return [["header","the TOP of the order: the court lines, ނަންބަރު, the title, the parties and what is asked"],["submissions","what each side said, then the law (quote only from ACT TEXT) and the reasons"],["ނިންމުން","the order made, numbered; the appeal sentence; the signature lines"]];
  if(kind==="civjudg"||kind==="famjudg") return [["header","the HEADER and parties page only, as set out under FORMAT"],["ތައާރަފު",""],["މައްސަލައިގައި ކަން ހިނގާފައިވާ ގޮތް",""],["ދެފަރާތުން ހުށަހެޅި ހެކި",""],["questions","one heading per question the magistrate decided, each answered with the evidence, the law and the decision"],["ޚަރަދު","only if costs were ordered; else reply with nothing"],["މައްސަލަ ނިންމަން ފެންނަ ގޮތް",""],["ހުކުމް","the operative orders, the appeal sentence and the signature lines"]];
  if(kind==="minutes") return [["minutes","the whole minutes"]];
  const P=RULES.PROC[DOCK[kind].proc];
  if(P.plan) return P.plan.map(p=>[p[1]||p[0],p[2]]);
  return [["header","the TOP of the decision: the court lines, ނަންބަރު, the title, and the information blocks (case, submission, applicant, respondents)"],["submissions","each submission in turn: ހުށަހެޅުން N: what it asks and under which provision; N.1 the applicant's case; N.2 the reply; ފާހަގަކުރެވުނު ކަންކަން: N.3 onwards with the law; the decision on it"],["ނިންމުން","one numbered line per submission with its result; the appeal sentence; the signature lines"]];
}
function rulesFor(c,kind){
  if(kind==="judg") return RULES.CRIM_RULES+"\n"+(fmtOf(c)==="crc"?RULES.RULES_CRC:RULES.RULES_T12);
  if(kind==="civjudg"||kind==="famjudg"){ const f=fmtOf(c); const R=RULES.CIV_RULES+"\n"+(f==="sc"?RULES.RULES_SC:f==="cc"?RULES.RULES_HS+"\n"+RULES.RULES_CC:RULES.RULES_HS);
    return kind==="famjudg"? R+"\n\nTHIS IS A FAMILY CASE (Family Act 4/2000; for children also the Child Rights Protection Act 19/2019). Use the same headings and layout. Call the parties by their family roles where the record does (ފިރިމީހާ / އަނބިމީހާ). Where children are concerned, state how their best interests were weighed. Quote only from ACT TEXT.": R; }
  if(kind==="civord") return RULES.RULES_PROC+"\n\nTHIS DOCUMENT: an order under the Civil Procedure Act 32/2021, ss.235-244. Quote only from ACT TEXT.";
  if(kind==="minutes") return "You write the official minutes (މަހުޒަރު) of a hearing of the B. Eydhafushi Magistrate Court, Maldives: who attended, what each party said in the order said, each ruling and announcement of the judge, the next date. Faithful to the notes; nothing added.";
  const P=RULES.PROC[DOCK[kind].proc];
  return RULES.RULES_PROC+"\n\nTHIS DOCUMENT: "+P.doc+" ("+P.en+")\n"+(P.rules||"")+"\n\nWHAT THIS ORDER MUST CONTAIN / THE HEARING STEPS:\n"+(P.checks||[]).map(x=>"- "+x[0]+" ["+x[1]+"]").join("\n")+"\n\nTHE FACTS THIS KIND OF ORDER RESTS ON:\n"+(P.boxes||[]).map(b=>b.n+": "+(b.fields||[]).map(f=>f.label).join("; ")).join("\n");
}
function decisionText(dec){
  if(!dec) return "(none)";
  const L=[]; const lab={outcome:"ނިންމުން",reasons:"ސަބަބުތައް",sentence:"އަދަބު / މުއްދަތު / ޝަރުތުތައް",orders:"އިތުރު އަމުރުތައް",questions:"ނިންމި ސުވާލުތައް",notes:"އިތުރު ނޯޓު"};
  Object.keys(lab).forEach(k=>{ if(dec[k]&&String(dec[k]).trim()) L.push(lab[k]+": "+dec[k]); });
  return L.join("\n")||"(none)";
}
async function aiDraft(c,kind,dec,onProgress,signal){
  await loadRules();
  const sys=rulesFor(c,kind)+"\n\n"+STYLE;
  const acts=await lawText(lawSpecFor(c,kind));
  const plan=planFor(c,kind);
  const judge=Store.settings.judge||"[ފަނޑިޔާރުގެ ނަން]";
  const base=sys+"\n\nJUDGE: "+judge+"\nCOURT: "+(Store.settings.court||"ބ. އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓު")+"\nTODAY: "+isoD(new Date())+"\n\n=== THE CASE RECORD ===\n"+caseRecord(c)+"\n\n=== THE MAGISTRATE'S DECISION (write it up exactly; add nothing) ===\n"+decisionText(dec)+"\n\n=== ACT TEXT (quote only from here) ===\n"+(acts||"(none)");
  let done=[];
  for(let i=0;i<plan.length;i++){
    const [head,desc]=plan[i];
    onProgress&&onProgress({i,n:plan.length,head,text:done.join("\n\n")});
    const so=done.join("\n\n"); const ctx=so.length>9000? "…"+so.slice(-9000): so;
    const prompt=base+"\n\n=== WRITTEN SO FAR ===\n"+(ctx||"(nothing yet)")+"\n\n=== YOUR TASK ===\nWrite ONLY the next part"+(/^[a-z]+$/.test(head)?"":" under the heading «"+head+"» (start with that heading on its own line)")+": "+(desc||"as the rules above describe")+". Plain text, no markdown. If the rules say to leave this part out for this case, reply with nothing at all.";
    const r=await ask(prompt,{modelTier:"complex",signal,onText:({text})=>onProgress&&onProgress({i,n:plan.length,head,text:(so?so+"\n\n":"")+text})});
    const t=(r.text||"").trim(); if(t) done.push(t);
  }
  return done.join("\n\n");
}
/* the judgement format: the case's own choice, else the magistrate's default for its group */
function fmtOf(c){ if(c&&c.format) return c.format; return c&&c.group!=="crim"&&c.group!=="ord"? (Store.settings.formatCiv||"hs"): (Store.settings.format||"t12"); }
async function aiSuggestDecision(c,kind){
  await loadRules();
  const acts=await lawText(lawSpecFor(c,kind));
  const prompt="You assist a magistrate of the B. Eydhafushi Magistrate Court, Maldives. From the case record and the law below, PROPOSE (for the magistrate to accept, change or reject) the decision for: "+DOCK[kind].dv+". Be balanced; weigh both sides; say where the record is not enough. Write in formal Dhivehi (Academy spelling, court words undotted). Reply with JSON only: {\"outcome\":\"…\",\"reasons\":\"…, each reason with its article\",\"sentence\":\"period, conditions, amount or sentence if any, else ''\",\"orders\":\"other orders if any, else ''\",\"questions\":\"the questions to decide, one per line, only for a judgement\",\"gaps\":\"what is missing in the record\"}\n\n=== RECORD ===\n"+caseRecord(c)+"\n\n=== LAW ===\n"+(acts||"");
  return askJSON(prompt,{modelTier:"complex"});
}
async function aiMinutes(c,hr,notes){
  const prompt="Write the official minutes (މަހުޒަރު) of this hearing of the B. Eydhafushi Magistrate Court from the judge's rough notes. Formal court Dhivehi, Academy spelling (court words undotted), short numbered paragraphs in the order things happened; nothing added that the notes do not say; [ޔަގީންކުރައްވާ: …] where the notes are unclear. Plain text only.\n\nCASE: "+(c.no||"")+" · "+(c.title||"")+"\nHEARING: "+(HK[hr.kind]||[hr.kind])[0]+" · "+fDT(hr.at)+"\n\nNOTES:\n"+notes;
  const r=await ask(prompt,{modelTier:"default"}); return (r.text||"").trim();
}
async function aiAsk(c,q,onText){
  const hist=(c.chat||[]).slice(-6).map(m=>(m.r==="u"?"ސުވާލު: ":"ޖަވާބު: ")+m.t).join("\n");
  const prompt="You answer a magistrate's question about one case of the B. Eydhafushi Magistrate Court, Maldives, from its record only. Answer in clear Dhivehi (Academy spelling), short; say plainly when the record does not answer it; point to the hearing date or document the answer comes from. Do not decide the case.\n\n=== RECORD ===\n"+caseRecord(c)+(hist?"\n\n=== EARLIER ===\n"+hist:"")+"\n\nQUESTION: "+q;
  const r=await ask(prompt,{onText}); return (r.text||"").trim();
}
async function aiPrecedents(c,onStep){
  const LIB=await loadCaselaw(libFor(c));
  onStep&&onStep("ސުވާލުތައް ދެނެގަނެނީ…");
  const plan=await askJSON("A magistrate of the B. Eydhafushi Magistrate Court, Maldives, needs potentially relevant precedent (Supreme Court and High Court) for this case. List the 1-4 LEGAL questions the case turns on, each with 10-16 search terms: Dhivehi words and short phrases as written in Maldivian judgements and headnotes (e.g. ހެކިބަސް، އިއުތިރާފު، ބަންދު، ކުޑަކުއްޖާ، ވައްކަން، ޤާނޫނުއަސާސީ) plus a few English terms. JSON only: [{\"q\":\"the question in Dhivehi\",\"terms\":[\"…\"]}]\n\n"+caseRecord(c,{short:true}),{modelTier:"default"});
  const qs=Array.isArray(plan)?plan.filter(q=>q&&Array.isArray(q.terms)).slice(0,4):[]; const picked=[];
  for(let i=0;i<qs.length;i++){
    const cands=libSearch(qs[i].terms||[],24,LIB); if(!cands.length) continue;
    onStep&&onStep("ސުވާލު "+(i+1)+": "+cands.length+" ހުކުމް ބަލަނީ…");
    const ctext=cands.map(x=>"ID "+x.id+" | "+(x.court==="SC"?"ސުޕްރީމް ކޯޓު":"ހައިކޯޓު")+" | "+[x.cite,x.no].filter(Boolean).join(" · ")+" | "+x.date+(x.later?" | later: "+x.later:"")+"\n  "+(x.question||x.outcome||"")+"\n"+(x.hn||[]).slice(0,8).map((p,j)=>"  ["+(j+1)+"]"+(p[0]?" ¶"+p[0]:"")+" "+p[1]).join("\n")).join("\n\n");
    const r=await askJSON("You screen precedents for a Maldivian magistrate, bound by the ratio of Supreme Court and High Court decisions. A judgement is ON POINT only if it decided the SAME legal question in comparable circumstances. A wrong precedent is worse than none. Pick at most 3, prefer the Supreme Court and the more recent. JSON only: [{\"id\":\"…\",\"para\":\"paragraph number(s) if given\",\"prop\":\"what the court held on this point, one or two sentences in Dhivehi, faithful to the note\",\"fit\":\"why it fits this case, Dhivehi, one sentence\"}]\n\nQUESTION: "+qs[i].q+"\n\nCASE:\n"+caseRecord(c,{short:true})+"\n\nCANDIDATES:\n"+ctext,{modelTier:"complex"});
    (Array.isArray(r)?r:[]).forEach(p=>{ if(!p) return; const x=cands.find(y=>String(y.id)===String(p.id)); if(x&&!picked.some(q=>q.id===x.id)) picked.push({id:x.id,label:[x.cite,x.no].filter(Boolean).join(" · "),court:x.court,date:x.date,para:(p.para && (x.hn||[]).some(([n])=>n && String(n)===String(p.para)))?p.para:"",prop:p.prop||"",fit:p.fit||"",q:qs[i].q,url:x.url||"",pdf:x.pdf||"",later:x.later||""}); });
  }
  return picked;
}
