/* Qaziyya AI: reading files, intake, drafting, precedents, questions */
"use strict";
const samplePromise=(window.claude&&window.claude.use)? cdUse("sample").catch(()=>null): Promise.resolve(null);
/* IMG_MAX: how many pictures Claude takes in one question here; IMG_PAGES: how many pages of one file are read as pictures */
let SAMPLE=null, IMG_OK=false, IMG_MAX=4;
const IMG_PAGES=24;
samplePromise.then(async s=>{ SAMPLE=s; if(s&&s.limits){ try{ const l=await s.limits(); IMG_OK=!!(l&&l.images); if(IMG_OK&&l.images.maxCount>0) IMG_MAX=l.images.maxCount; }catch(e){} } emit(); });
const aiOn=()=>!!SAMPLE;
function aiErr(e){ if(!e) return t("ނުވިއެވެ.","It did not work.");
  const m={not_granted:["އޭއައި ބޭނުންކުރުމުގެ ހުއްދަ ނުލިބޭ.","The AI is not allowed here."],rate_limited:["މިވަގުތު އޭއައި ބުރަވެއްޖެ. ކުޑައިރުކޮޅަކުން އަލުން މަސައްކަތްކުރައްވާ.","The AI is busy, or your usage limit is reached. Try again in a while."],cancelled:["ހުއްޓާލެވިއްޖެ.","Stopped."],image_rejected:["މި ފައިލުގެ ފޮޓޯ އޭއައި އަކަށް ނުކިޔެވުނެވެ. ޖޭޕީޖީ ނުވަތަ ޕީޑީއެފްގެ ގޮތުގައި އަލުން ގެންނަވާށެވެ.","The AI could not open the pictures in this file. Bring it again as a JPG or a PDF."]}[e.name==="AbortError"?"cancelled":e.code];
  return m?t(m[0],m[1]):t("އޭއައި އިން ޖަވާބެއް ނުލިބުނު","The AI gave no answer")+" ("+(e.code||e.message||"")+")."; }
async function ask(prompt,opts){ if(!SAMPLE) throw {code:"not_granted"}; const r=await SAMPLE(prompt,Object.assign({modelTier:"default",cache:false},opts||{})); return r; }
async function askJSON(prompt,opts){ if(!SAMPLE) throw {code:"not_granted"}; return SAMPLE.json(prompt,Object.assign({modelTier:"default",cache:false},opts||{})); }

/* ---------- reading uploaded files ---------- */
async function jpegOf(cv){ const b=await new Promise(r=>cv.toBlob(r,"image/jpeg",.82)); cv.width=cv.height=0; return b; }
const pagesText=f=>f.pageText.map((x,i)=>"[ސަފްހާ "+(i+1)+"]\n"+x).join("\n\n");
/* a photo is made into an ordinary JPEG of a size Claude takes, the right way up */
async function photoJpeg(file){
  let m; try{ m=await createImageBitmap(file,{imageOrientation:"from-image"}); }catch(e){ throw {code:"image_rejected"}; }
  const k=Math.min(1,2000/Math.max(m.width,m.height)), cv=document.createElement("canvas"); cv.width=Math.round(m.width*k); cv.height=Math.round(m.height*k);
  const g=cv.getContext("2d"); g.fillStyle="#fff"; g.fillRect(0,0,cv.width,cv.height); g.drawImage(m,0,0,cv.width,cv.height); return jpegOf(cv);
}
async function readFile(file,onStep){
  const name=file.name||"file", ext=(name.split(".").pop()||"").toLowerCase(), out={name,text:"",images:[],pages:0};
  if(ext==="pdf"||file.type==="application/pdf"){
    if(!window.pdfjsLib) throw new Error("pdf");
    pdfjsLib.GlobalWorkerOptions.workerSrc="lib/pdf.worker.min.js";
    const doc=await pdfjsLib.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
    out.pages=doc.numPages; out.pageText=[]; out.pics=[]; /* pics: the page number of each picture */
    for(let i=1;i<=Math.min(doc.numPages,40);i++){ onStep&&onStep(t("ސަފްހާ "+i+" ކިޔަނީ…","Reading page "+i+"…")); const pg=await doc.getPage(i), tc=await pg.getTextContent(), tx=tc.items.map(x=>x.str).join(" "); out.pageText.push(tx);
      if(!IMG_OK||!(i<=8||(tx.match(/[\u0780-\u07B1]/g)||[]).length<60)) continue; /* a scan has no Dhivehi text of its own: only its picture can be read */
      if(out.images.length>=IMG_PAGES){ (out.unread=out.unread||[]).push(i); continue; }
      const vp=pg.getViewport({scale:1.5}), cv=document.createElement("canvas"); cv.width=vp.width; cv.height=vp.height; await pg.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise; const b=await jpegOf(cv); if(b){ out.images.push(b); out.pics.push(i); } }
    for(let i=41;i<=doc.numPages;i++) (out.unread=out.unread||[]).push(i);
    out.text=pagesText(out);
  } else if(ext==="docx"){
    if(!window.mammoth) await loadScript("lib/mammoth.browser.min.js");
    const r=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()}); out.text=r.value||"";
  } else if(/^image\//.test(file.type)||["jpg","jpeg","png","webp","gif"].includes(ext)){
    if(!IMG_OK) throw new Error("img"); out.images.push(await photoJpeg(file)); out.pages=1; out.pageText=[""]; out.pics=[1];
  } else { out.text=await file.text(); }
  return out;
}

/* the pages that do not fit in one question are written out by the AI, a few at a time; their text then takes the place of the scan's own */
async function readPics(f,list,onStep){
  if(!list.length) return;
  const nos=list.map(i=>f.pics[i]);
  onStep&&onStep(t("އޭއައި އިން ސަފްހާ "+nos.join("، ")+" ކިޔަނީ…","The AI is reading page "+nos.join(", ")+"…"));
  try{
    const r=await ask("Write out everything on these pages of a Maldivian court paper, in the order of the pictures: they are pages "+nos.join(", ")+" of the file. Start each page with a line of its own: [[page N]]. Keep the language and spelling of the paper. Copy names, ID numbers, dates, amounts and case numbers exactly; write [?] for what cannot be read, never a guess. For tick boxes write [x] or [ ] before the words, and write (blank) for a part of a form left empty. Name stamps, signatures and photographs in square brackets. Add nothing else.",{images:list.map(i=>f.images[i])});
    const got={}; String(r.text||"").split(/\[\[page\s+(\d+)\]\]/i).forEach((x,i,a)=>{ if(i%2) got[+x]=(a[i+1]||"").trim(); });
    if(nos.length===1&&!got[nos[0]]) got[nos[0]]=String(r.text||"").trim();
    list.forEach((i,k)=>{ const n=nos[k]; if(got[n]){ f.pageText[n-1]=got[n]; f.done.add(i); } else f.unread.push(n); });
    if(r.truncated&&!f.unread.includes(nos[nos.length-1])) f.unread.push(nos[nos.length-1]);
  }catch(e){
    if(e&&e.code==="image_rejected"&&list.length>1){ const h=list.length>>1; await readPics(f,list.slice(0,h),onStep); return readPics(f,list.slice(h),onStep); }
    if(!e||!["image_rejected","refused","empty_completion","upstream_error"].includes(e.code)) throw e;
    f.unread.push(...nos);
  }
}
/* reads the whole file: the first pages as pictures with the question, the others written out before it. A refusal for too many pictures is met with fewer of them */
async function aiIntake(f,existing,onText,onStep){
  if(!f.images.length) return intakeAsk(f,existing,[],onText);
  f.done=new Set(); f.unread=f.unread||[];
  for(let k=Math.min(IMG_MAX,8,f.images.length);;k>>=1){
    const rest=f.images.map((x,i)=>i).filter(i=>i>=k&&!f.done.has(i)&&!f.unread.includes(f.pics[i])), n=Math.min(IMG_MAX,4);
    for(let i=0;i<rest.length;i+=n) await readPics(f,rest.slice(i,i+n),onStep);
    f.text=pagesText(f); f.unread.sort((a,b)=>a-b);
    if(!k&&!f.done.size&&!/[\u0780-\u07B1]{3}/.test(f.pageText.join(""))) throw {code:"image_rejected"};
    onStep&&onStep(t("އޭއައި އިން ލިޔުން ކިޔަނީ…","The AI is reading it…"));
    try{ return await intakeAsk(f,existing,f.images.slice(0,k),onText); }catch(e){ if(!k||!e||e.code!=="image_rejected") throw e; }
  }
}
/* ---------- intake: what is this paper and what does it say ---------- */
async function intakeAsk(fileData,existing,pics,onText){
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
"On a form, say in fields which boxes are ticked, and put in missing every part the law or the form needs that is blank (for a divorce form: no ground ticked, no details written, an annex not attached). In conflicts put numbers, names and dates that disagree within the paper, a Hijri and a Gregorian date that are not the same day included. An earlier case number of the same parties is a field of its own, never the number of this case. A paper addressed to another court, or a finished judgment, is said to be that in paper.",
pics.length?"The pictures are pages "+fileData.pics.slice(0,pics.length).join(", ")+" of the file"+(fileData.pages>pics.length?"; the other pages are in the text below.":"."):"",
fileData.unread&&fileData.unread.length?"These pages could not be read; name them in missing: "+fileData.unread.join(", ")+".":"",
"=== EXTRACTED TEXT (may be garbled) ===\n"+(fileData.text||"(none)").slice(0,60000)
].filter(Boolean).join("\n\n");
  return askJSON(prompt,{images:pics.length?pics:undefined,modelTier:"complex",onText});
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
