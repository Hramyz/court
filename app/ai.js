/* Qaziyya AI: reading files, intake, drafting, precedents, questions */
"use strict";
const samplePromise=(window.claude&&window.claude.use)? cdUse("sample").catch(()=>null): Promise.resolve(null);
let SAMPLE=null, IMG_OK=false;
samplePromise.then(async s=>{ SAMPLE=s; if(s&&s.limits){ try{ const l=await s.limits(); IMG_OK=!!(l&&l.images); }catch(e){} } emit(); });
const aiOn=()=>!!SAMPLE;
function aiErr(e){ if(!e) return "ނުވިއެވެ."; if(e.code==="not_granted") return "އޭއައި ބޭނުންކުރުމުގެ ހުއްދަ ނުލިބޭ."; if(e.code==="rate_limited") return "މިވަގުތު އޭއައި ބުރަވެއްޖެ. ކުޑައިރުކޮޅަކުން އަލުން މަސައްކަތްކުރައްވާ."; if(e.code==="cancelled"||e.name==="AbortError") return "ހުއްޓާލެވިއްޖެ."; return "އޭއައި އިން ޖަވާބެއް ނުލިބުނު ("+(e.code||e.message||"")+")."; }
async function ask(prompt,opts){ if(!SAMPLE) throw {code:"not_granted"}; const r=await SAMPLE(prompt,Object.assign({modelTier:"default",cache:false},opts||{})); return r; }
async function askJSON(prompt,opts){ if(!SAMPLE) throw {code:"not_granted"}; return SAMPLE.json(prompt,Object.assign({modelTier:"default",cache:false},opts||{})); }

/* ---------- reading uploaded files ---------- */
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
"Kinds of matter (type): trial = a criminal charge filed by the Prosecutor General; remand = police/PG request to detain an arrested suspect (CrPC s.58-60); bail = a bail application; review = review of detention until trial; arrest = an application for an arrest order (s.41); search = an application to search a place, or to stop and search a person (ss.31-32); order = an application for any other court order (travel ban, account freeze, production, samples, passport etc.); habeas = habeas corpus; property = return of seized property; contempt as named; civorder = an application for a court order under the Civil Procedure Act that is not interim (ss.235-241); civtemp = an application for an interim order, to do, stop or keep something until the claim is decided (ss.242-250); civil = a civil claim; inherit = division of an estate (tharika); sale = an agreed sale of land, a building or a flat brought to court so that ownership passes (Land Act 1/2002 ss.16-19, 25): partyA is the seller, partyB the buyer; gift = land, a building or a flat given in life (hiba, Land Act s.17): partyA is the giver, partyB the receiver; will = making a will (wasiyya), carrying one out after a death, or taking one back: partyA is the maker or whoever files, partyB the receiver; swap = two owners exchanging land or buildings (lajessun): partyA owns the first place, partyB the second; divide = dividing a shared plot among its owners: partyA is the applicant, partyB the other owners (a dispute over an agreement to sell, or over who owns land, is civil; dividing a dead person's estate itself is inherit); divh = the HUSBAND asks to divorce (ވަރިކުރުމަށް އެދި, Family Act 4/2000 s.23); divw = the WIFE asks for a divorce (ވަރިވުމަށް އެދި, s.24) or for fasakh (s.28); a khul' application (s.27) is divh or divw by which of the two filed it; custody = custody (hadana) or access to a child; childchoice = deciding which parent the child chooses to live with once the custody period is over (Family Act s.44(ށ), Family Regulation art.64); guardian = appointing a legal guardian, or permission to deal with a child's property (Family Act ss.47-51); famtemp = a temporary order in a family matter (2022/G-26 arts.71-74); maint = maintenance (nafaqa) of a wife or children; marriage = a marriage needing the hakim's wali (s.9); paternity = proving or denying paternity (nasab); divproof = proving that a divorce happened; divdoubt = a doubt whether what was said was a divorce (Family Regulation art.37); ruju = going back to the marriage in the waiting period (Family Act s.26); childprot = an application by the Child and Family Protection Service, the police or the State to protect a child under the Child Rights Protection Act 19/2019 (temporary assessment order ss.79-84, protection order s.90, supervision order s.93): partyA is the applicant, partyB the parents or guardians, askedKind is one of assess, protect, super; domviol = an application for an URGENT protection order under the Domestic Violence Prevention Act 3/2012 (decided on the applicant's word alone, ss.37-42); dvperm = an application for a protection order made after hearing both sides (ss.18-34). In both, partyA is the person asking for protection (or whoever applies for them), partyB the person the order would bind, via is self, child or third.",
"Date keys you may fill, by type (ISO format: YYYY-MM-DD, or YYYY-MM-DDTHH:MM when a time is given): "+JSON.stringify(keys)+". For a trial also 'prelimConfessed': true if the accused confessed at the preliminary hearing.",
"Hearing kinds: "+Object.entries(HK).map(([k,v])=>k+"="+v[0]).join("; ")+".",
"Shape: {\"type\":\"...\",\"paper\":\"what this paper is, in Dhivehi, a few words\",\"no\":\"case or application number if printed, else ''\",\"regNo\":\"\",\"title\":\"parties as 'A ވ. B' in Dhivehi\",\"partyA\":\"name of the applicant/State/claimant with ID and address if given\",\"partyB\":\"name of the accused/suspect/respondent with ID, date of birth and address if given\",\"offence\":\"the offence or claim in Dhivehi, short\",\"laws\":\"law and articles, Dhivehi\",\"inCustody\":true|false|null,\"summary\":\"4-6 sentences in formal Dhivehi on what the paper says and asks\",\"dates\":{key:value},\"fields\":[{\"label\":\"Dhivehi label\",\"value\":\"Dhivehi value as in the paper\",\"source\":\"where in the paper, e.g. ސަފްހާ 1، ނަމުގެ ސަތަރު\",\"conf\":\"hi|lo|none\"}],\"missing\":[\"what the law requires that the paper does not give, in Dhivehi, with the article\"],\"conflicts\":[\"Dhivehi\"],\"hearing\":{\"kind\":\"key or ''\",\"at\":\"datetime or ''\",\"why\":\"Dhivehi\"},\"checklist\":[{\"item\":\"Dhivehi\",\"ok\":true|false|null,\"cite\":\"e.g. ގާނޫނު 58(ޅ)\"}],\"minutes\":\"if the paper is minutes or a record of a hearing: a faithful summary in Dhivehi; else ''\",\"nextSteps\":[\"short Dhivehi steps for the magistrate\"]}",
"Also give, in the same object: \"charges\":[{\"text\":\"the offence charged, Dhivehi\",\"law\":\"law number e.g. 9/2014\",\"arts\":\"article e.g. 130(ހ)\"}] for a criminal charge; \"sections\":[{\"from\":first page (1-based),\"to\":last page,\"title\":\"what these pages are, Dhivehi\",\"sec\":one of case|evid|stmt|rec|ord|admin}] dividing a PDF that bundles several papers (the charge sheet and its annexes: statements -> stmt, evidence such as reports, photos, medical and forensic papers -> evid, court orders -> ord, the charge sheet and lists -> case); leave it empty for a single paper; and for a criminal charge \"elements\":[{\"charge\":\"short\",\"element\":\"each element the law requires for the offence\",\"evidence\":\"the evidence named in the paper for it, or ''\",\"ok\":true|false|null}] so the magistrate can see at a glance which element has no evidence named.",
"fields: list EVERY fact a magistrate needs for this kind of matter (names, ID numbers, dates of birth, addresses, offence, times of arrest and of entering court, evidence relied on, grounds and period asked for, conditions, amounts, prior record, counsel). conf 'lo' when unclear, 'none' when not readable. For remand the checklist is the ten items of CrPC s.58(ޅ). Write Dhivehi in the Dhivehi Academy spelling (court words undotted) except names, which stay as written.",
"=== EXTRACTED TEXT (may be garbled) ===\n"+(fileData.text||"(none)").slice(0,60000)
].join("\n\n");
  return askJSON(prompt,{images:fileData.images.length?fileData.images:undefined,modelTier:"complex",onText});
}

/* ---------- drafting ---------- */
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
