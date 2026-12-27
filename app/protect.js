/* Qaziyya: keeping the magistrate's work safe, and showing what the magistrate has checked.
   - A backup file (zip) with every case, the text of every document, the judgments being drafted,
     the register, the settings, the AI inbox and the original files.
   - Restoring from that file adds what is missing and replaces older copies; nothing newer is overwritten.
   - A reminder on the Today screen when the last backup is more than 30 days old.
   - "Checked by the magistrate" marks on precedents, with the date, used first when precedents are ranked.
   Loaded after the other scripts; it reuses their helpers. */

/* ======================= backup ======================= */
const BACKUP_DAYS=30;
function lastBackup(){ return Store.settings.lastBackup||""; }
function backupDue(){ const b=D(lastBackup()); return Store.cases.some(c=>!c.sample)&&(!b||dayDiff(new Date(),b)>BACKUP_DAYS); }

/* the judgment pages keep their drafts themselves: in the database under bench/<kind>, or in this browser under their own keys */
const BENCH_LS={crim:{lib:"cjd-cases",set:"cjd-standing",out:"cjd-out-"},civ:{lib:"jd2-cases",set:"jd2-standing",out:"jd2-out-"}};
const lsJSON=k=>{ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };
async function benchRead(kind){
  if(EMB[kind]&&EMB[kind].api) await EMB[kind].api.flush();
  const out={};
  if(Store.mode==="db"){ const s=await benchCol(kind).get(); if(!firm(s)) throw new Error("not read"); s.docs.forEach(d=>{ out[d.id]=clone(d.data()); }); return out; }
  const K=BENCH_LS[kind], lib=lsJSON(K.lib)||{}, set=lsJSON(K.set);
  for(const id in lib){ out["case_"+id]=lib[id]; const o=lsJSON(K.out+id); if(o) out["out_"+id]={kind:"out",id,out:o}; }
  if(set) out.settings=set;
  return out;
}
/* a draft is put back when it is missing here or older here; the style settings only when there are none */
async function benchRestore(kind,recs){
  const now=await benchRead(kind), K=BENCH_LS[kind]; let n=0;
  const put=async(k,v)=>{
    if(Store.mode==="db") return keep("bench_"+kind+"_"+k,()=>benchCol(kind).doc(k).set(clone(v)));
    if(k==="settings") localStorage.setItem(K.set,JSON.stringify(v)); else if(k.startsWith("out_")) localStorage.setItem(K.out+v.id,JSON.stringify(v.out)); };
  const lib=lsJSON(K.lib)||{};
  for(const [k,r] of Object.entries(recs||{})){
    if(!k.startsWith("case_")||(now[k]&&(now[k].updated||0)>=(r.updated||0))) continue;
    for(const x of ["out_"+r.id,"en_"+r.id]) if(recs[x]) await put(x,recs[x]);
    await put(k,r); lib[r.id]=r; n++;
  }
  if(recs&&recs.settings&&!now.settings) await put("settings",recs.settings);
  if(n){ try{ localStorage.setItem(K.lib,JSON.stringify(lib)); }catch(e){ if(Store.mode!=="db") throw e; } if(EMB[kind]){ EMB[kind].host&&EMB[kind].host.remove(); delete EMB[kind]; } }   /* opened afresh, it reads them */
  return n;
}
async function regRead(){ if(Store.mode!=="db") return LS.get("registry")||[]; const s=await root().collection("registry").get(); if(!firm(s)) throw new Error("not read"); return s.docs.map(d=>clone(d.data())); }
/* the handwritten pages of My notes */
const noteTexts=S=>Object.entries((S&&S.courtNotes)||{}).flatMap(([id,n])=>Array.from({length:+n.ink||0},(_,i)=>["inkn_"+id+"_"+i,t("އަމިއްލަ ނޯޓު","My notes")]));
/* the texts a case and the inbox point to: [record, name shown if it cannot be read] */
function textsOf(cases,inbox){
  const L=[];
  for(const c of cases){ for(const d of (c.docs||[])) L.push([d.id,d.title]);
    for(const x of (c.hearings||[])) for(let i=0;i<(+x.inkPages||0);i++) L.push(["ink_"+x.id+"_"+i,t("އަޑުއެހުމުގެ ނޯޓު","Hearing notes")+" "+(c.no||"")]); }
  for(const it of inbox) if(it.docId) L.push([it.docId,it.title]);
  return L;
}

async function makeBackup(withOriginals){
  if(!Store.got.cases||!Store.got.settings) throw new Error(t("ޑޭޓާ އަދި ލިބިފައެއް ނުވޭ. ކުޑައިރުކޮޅަކުން އަލުން މަސައްކަތްކުރައްވާ.","your data has not arrived yet; try again in a moment"));
  if(!window.JSZip) await loadScript("lib/jszip.min.js");
  const zip=new JSZip(), docs={}, missing=[], cases=Store.cases.filter(c=>!c.sample);
  const inbox=Store.inbox.filter(it=>!(caseById(it.caseId)||{}).sample), texts=textsOf(cases,inbox).concat(noteTexts(Store.settings));
  const next=async()=>{ for(let x;(x=texts.shift());){ try{ const rec=await getDocText(x[0]); if(rec) docs[x[0]]=rec; }catch(e){ console.warn(e); missing.push(x[1]); } } };
  await Promise.all([1,2,3,4,5,6].map(next));
  const bench={}; for(const k of ["crim","civ"]) try{ bench[k]=await benchRead(k); }catch(e){ console.warn(e); missing.push(t("ލިޔަމުންދާ ހުކުމްތައް","Judgments being drafted")); }
  let registry=[]; try{ registry=await regRead(); }catch(e){ console.warn(e); missing.push(t("ރަޖިސްޓަރީ","The register")); }
  const whole=!missing.length;
  let files=0;
  if(withOriginals){
    for(const c of cases) for(const f of (c.files||[])) for(const v of (f.versions||[])){
      try{ const b=await fetch("/_blob/"+v.asset).then(r=>{ if(!r.ok) throw new Error(r.status); return r.blob(); }); zip.file("originals/"+v.asset,b); files++; }
      catch(e){ missing.push(f.name); }
    }
  }
  const data={qaziyya:"backup",version:2,made:isoDT(new Date()),court:Store.settings.court||"",cases,settings:Store.settings,inbox,registry,bench,docs};
  zip.file("backup.json",JSON.stringify(data));
  zip.file("README.txt","Qaziyya backup "+data.made+"\nCases: "+data.cases.length+"\nDocument texts: "+Object.keys(docs).length+"\nOriginal files: "+files+(missing.length?"\nCould not be read: "+missing.join(", "):"")+"\nRestore it from Qaziyya: Settings, Backup, Restore.\n");
  const blob=await zip.generateAsync({type:"blob",compression:"DEFLATE"});
  const p=n=>String(n).padStart(2,"0"), d=new Date();
  await saveBlobAs("Qaziyya backup "+d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+".zip",blob);
  if(whole){ Store.settings.lastBackup=isoDT(new Date()); await saveSettings(); }   /* a backup with texts missing does not stop the reminder */
  return {cases:data.cases.length,docs:Object.keys(docs).length,files,missing};
}

/* adds what is missing; replaces a case, a text or a draft only where the backup's copy is newer */
async function restoreBackup(file){
  if(!Store.got.cases||!Store.got.settings) throw new Error(t("ޑޭޓާ އަދި ލިބިފައެއް ނުވޭ. ކުޑައިރުކޮޅަކުން އަލުން މަސައްކަތްކުރައްވާ.","your data has not arrived yet; try again in a moment"));
  if(!window.JSZip) await loadScript("lib/jszip.min.js");
  const notOne=()=>new Error(t("މިއީ ގަޒިއްޔާގެ ބެކަޕެއް ނޫން","Not a Qaziyya backup"));
  let data, zip=null;
  if(/\.json$/i.test(file.name)) data=JSON.parse(await file.text());
  else { zip=await JSZip.loadAsync(file); const j=zip.file("backup.json"); if(!j) throw notOne(); data=JSON.parse(await j.async("string")); }
  if(!data||(data.qaziyya!=="backup"&&data.app!=="Qaziyya")||!Array.isArray(data.cases)) throw notOne();   /* app: the JSON backups made before December 2026 */
  const out={added:0,replaced:0,kept:0,docs:0,files:0,drafts:0}, docs=data.docs||{};
  const A=zip&&window.claude&&window.claude.use? await cdUse("assets").catch(()=>null):null;
  const putText=async(id,caseId)=>{ const rec=docs[id]; if(!rec) return; const cur=await getDocText(id);
    if(!cur||String(rec.updated||"")>String(cur.updated||"")){ await putDocText(id,caseId,rec.text,rec.versions,rec.updated); out.docs++; } };
  for(const b of data.cases){
    if(!b||!b.id||b.sample) continue;
    const cur=caseById(b.id);
    if(cur&&String(cur.updated||"")>=String(b.updated||"")) out.kept++;
    else {
      /* originals whose stored copy can no longer be read are put back from the backup */
      if(A) for(const f of (b.files||[])) for(const v of (f.versions||[])){
        const ok=await fetch("/_blob/"+v.asset,{method:"HEAD"}).then(r=>r.ok).catch(()=>false);
        const z=zip.file("originals/"+v.asset);
        if(!ok&&z){ try{ const r=await A.upload(await z.async("blob")); v.asset=r.id; out.files++; }catch(e){ console.warn(e); } }
      }
      await saveCase(migrate(b)); cur?out.replaced++:out.added++;
    }
    for(const [id] of textsOf([caseById(b.id)],[])) await putText(id,b.id);
  }
  for(const it of (data.inbox||[])) if(!Store.inbox.some(x=>x.id===it.id)&&caseById(it.caseId)){ if(it.docId) await putText(it.docId,it.caseId); await inboxPut(it); }
  if((data.registry||[]).length){ regLoad(); const have=new Set((await regRead()).map(e=>e.id)); for(const e of data.registry) if(!have.has(e.id)) await regSave(e); }
  for(const k of ["crim","civ"]) if(data.bench&&data.bench[k]) out.drafts+=await benchRestore(k,data.bench[k]);
  /* settings: only what was never set here */
  const S=Store.settings, base=JSON.parse(SETTINGS0), same=(a,b)=>JSON.stringify(a)===JSON.stringify(b); let ch=false;
  for(const [k,v] of Object.entries(data.settings||{})) if(!["rev","lastBackup"].includes(k)&&(S[k]==null||S[k]===""||same(S[k],base[k]))&&!same(S[k],v)){ S[k]=v; ch=true; }
  if(data.settings&&data.settings.checked){ S.checked=Object.assign({},data.settings.checked,S.checked); ch=true; }
  for(const k of ["courtNotes","asked"]) if(data.settings&&data.settings[k]){ S[k]=Object.assign({},data.settings[k],S[k]); ch=true; }
  for(const [id] of noteTexts(data.settings)) await putText(id,"notes");
  if(ch) await saveSettings();
  return out;
}

function backupPanel(){
  const last=lastBackup();
  const status=h("div",{class:"sm",role:"status"});
  const run=(withOriginals)=>async ev=>{ const b=ev.currentTarget; b.disabled=true; R(status,h("span",{class:"spin"})," ",t("ބެކަޕް ހަދަނީ…","Making the backup…"));
    try{ const r=await makeBackup(withOriginals); R(status,t("ބެކަޕް ހެދިއްޖެ: "+r.cases+" މައްސަލަ، "+r.docs+" ލިޔުން، "+r.files+" އަސްލު ފައިލު","Backup made: "+r.cases+" cases, "+r.docs+" documents, "+r.files+" original files")+(r.missing.length?t(" · ކިޔޭނެ ނުވި: "," · could not be read: ")+r.missing.join("، "):"")); }
    catch(e){ console.error(e); R(status,t("ބެކަޕް ނުހެދުނު: ","The backup failed: ")+(e.message||e)); }
    b.disabled=false; };
  const fi=h("input",{type:"file",accept:".zip,.json",hidden:true});
  fi.onchange=async()=>{ const f=fi.files[0]; if(!f) return; R(status,h("span",{class:"spin"})," ",t("ރިސްޓޯ ކުރަނީ…","Restoring…"));
    try{ const r=await restoreBackup(f); R(status,t("ރިސްޓޯ ކުރެވިއްޖެ: އިތުރުކުރި "+r.added+"، ބަދަލުކުރި "+r.replaced+"، މިހާރުގެ ކޮޕީ އާކަމުން ބެހެއްޓި "+r.kept+"، ލިޔުން "+r.docs+"، އަސްލު ފައިލު "+r.files,"Restored: "+r.added+" added, "+r.replaced+" replaced with the newer backup copy, "+r.kept+" kept (this copy is newer), "+r.docs+" documents, "+r.files+" original files")+(r.drafts?t("، ޑްރާފްޓު ހުކުމް ",", judgment drafts ")+r.drafts:"")+(UNSAVED.size?" · "+whyUnsaved():"")); }
    catch(e){ console.error(e); R(status,t("ރިސްޓޯ ނުކުރެވުނު: ","Could not restore: ")+(e.message||e)); }
    fi.value=""; };
  const dlCur=async ev=>{ const b=ev.currentTarget; b.disabled=true;
    try{ for(const [path,name] of [["caselaw.json","Qaziyya checked precedents (criminal).json"],["civ/caselaw.json","Qaziyya checked precedents (civil).json"]]){ const r=await fetch(path); if(r.ok) await saveBlobAs(name,await r.blob()); } }
    catch(e){ toast(t("ޑައުންލޯޑު ނުކުރެވުނު.","Download failed.")); } b.disabled=false; };
  return panel("shield",t("ބެކަޕް","Backup"),null,
    h("p",{class:"sm",style:"margin:0 0 8px"},t("ހުރިހާ މައްސަލައެއް، ލިޔުންތަކުގެ ލަފުޒު، ލިޔަމުންދާ ހުކުމްތައް، ރަޖިސްޓަރީ، ސެޓިންގްސް، އޭއައި އިންބޮކްސް އަދި އަސްލު ފައިލުތައް އެއް ފައިލަކަށް. ކޮމްޕިއުޓަރުގައި ނުވަތަ ޔޫއެސްބީއެއްގައި ބަހައްޓަވާ.","Every case, the text of every document, the judgments being drafted, the register, the settings, the AI inbox and the original files, in one file. Keep it on your computer or a USB drive.")),
    h("p",{class:"sm "+(backupDue()?"od over":"mut"),style:"margin:0 0 8px"},last?t("ފަހުގެ ބެކަޕް: ","Last backup: ")+fDT(last):t("އަދި ބެކަޕެއް ނުހަދާ","No backup made yet")),
    h("div",{class:"bar"},
      h("button",{class:"btn dk",type:"button",onclick:run(true)},I("download"),t("ބެކަޕް ހެދުން (އަސްލު ފައިލުތަކާއެކު)","Make a backup (with original files)")),
      h("button",{class:"btn",type:"button",onclick:run(false)},t("އަސްލު ފައިލު ނުލާ","Without original files")),
      h("button",{class:"btn",type:"button",onclick:()=>fi.click()},I("upload"),t("ބެކަޕުން ރިސްޓޯ ކުރުން","Restore from a backup")),fi),
    h("p",{class:"sm mut",style:"margin:8px 0 0"},t("ރިސްޓޯ ކުރުމުން ފުހެލެވޭ އެއްޗެއް ނެތް: ނެތް މައްސަލަތައް އިތުރުކޮށް، ބެކަޕްގައިވާ ކޮޕީ އާނަމަ އެކަނި ބަދަލުކުރާނެ.","Restoring never deletes: it adds missing cases and replaces a case only where the backup's copy is newer.")),
    h("div",{class:"bar",style:"margin-top:8px"},h("button",{class:"btn sm",type:"button",onclick:dlCur},I("book"),t("ބަލައިފައިވާ ސާބިގާތަކުގެ ލިސްޓު ޑައުންލޯޑުކުރުން","Download the checked precedent lists"))),
    status,checkedSummary());
}

/* the Today screen and Settings get the backup */
const _viewTodayP=viewToday;
viewToday=function(){
  _viewTodayP();
  if(!backupDue()) return;
  const last=lastBackup();
  const n=h("div",{class:"note",role:"status"},I("shield")," ",last?t("ފަހުގެ ބެކަޕް ހެދީ "+fD(last)+". އާ ބެކަޕެއް ހައްދަވާ.","The last backup was made on "+fD(last)+". Make a new one."):t("އަދި ބެކަޕެއް ހަދާފައެއް ނުވެއެވެ.","No backup has been made yet."),
    " ",h("button",{class:"btn sm dk",type:"button",onclick:async ev=>{ ev.currentTarget.disabled=true; try{ await makeBackup(true); route(); }catch(e){ toast(t("ބެކަޕް ނުހެދުނު.","The backup failed.")); } }},t("މިހާރު ބެކަޕް ހެދުން","Back up now")));
  V.prepend(n);
};
const _viewSettingsP=viewSettings;
viewSettings=function(){
  _viewSettingsP();
  const head=V.querySelector(".page-heading,.bar");
  const p=backupPanel();
  if(head&&head.nextSibling) V.insertBefore(p,head.nextSibling); else V.appendChild(p);
};

/* ======================= checked by the magistrate ======================= */
const CHK=()=>(Store.settings.checked=Store.settings.checked||{});
const checkedOn=key=>(CHK()[key]||{}).at||"";
async function setChecked(key,on){ if(on) CHK()[key]={at:isoDT(new Date())}; else delete CHK()[key]; await saveSettings(); }
/* a precedent's standing: checked by you, from the prepared list, or not yet checked */
function precState(c){
  if(checkedOn("prec:"+c.id)) return "mine";
  if(c.status==="ok") return "list";
  return "none";
}
function precPill(c){
  const s=precState(c);
  if(s==="mine") return h("span",{class:"pill done",title:t("ފަނޑިޔާރު ބެލި","Checked by the magistrate")},I("check"),t(" ތިޔަ ބެލި "," Checked by you ")+fD(checkedOn("prec:"+c.id)));
  if(s==="list") return h("span",{class:"pill ok",title:t("ސައީދު ލެކްސްގެ ހެޑްނޯޓުތަކުން ތައްޔާރުކުރި ލިސްޓު","Prepared list, from Saeed Lex headnotes")},t("ތައްޔާރުކުރި ލިސްޓު","Prepared list"));
  return h("span",{class:"pill due",title:t("ލަފުޒު ބަލައި ކަށަވަރުކުރެވިފައެއް ނުވޭ","Not yet checked against the judgment")},t("ނުބަލާ","Not checked"));
}
function precCheckBtn(c,redraw){
  const key="prec:"+c.id, on=!!checkedOn(key);
  return h("button",{class:"btn sm"+(on?"":" dk"),type:"button",onclick:async()=>{ await setChecked(key,!on); toast(on?t("ބެލިކަމުގެ ފާހަގަ ނަގައިފި.","Mark removed."):t("ބެލިކަމަށް ފާހަގަކުރެވިއްޖެ.","Marked as checked.")); redraw&&redraw(); }},
    on?t("ފާހަގަ ނެގުން","Remove my mark"):[I("check"),t(" ހުކުމް ބަލައި ކަށަވަރުކުރީމް"," I have checked this judgment")]);
}
/* checked precedents come first when the AI and the search rank them */
const _libSearchP=libSearch;
libSearch=function(terms,limit,lib){
  const L=_libSearchP(terms,200,lib), w={mine:3,list:1.5,none:1};
  return L.map((c,i)=>({c,s:w[precState(c)]*(L.length-i)})).sort((a,b)=>b.s-a.s).slice(0,limit||30).map(x=>x.c);
};
/* the library list: the mark on every card, and a filter for what you have checked */
const _resCurP=resCur;
resCur=function(body){
  _resCurP(body);
  let tries=0; const tag=()=>{ const list=body.querySelector(".list"); if(!list){ if(++tries<100) setTimeout(tag,120); return; }
    const LIB=LIBS[RS.curLib==="civ"?"civ":"crim"]||[];
    const mark=()=>[...list.querySelectorAll("details.art")].forEach(d=>{ if(d.dataset.chk) return; d.dataset.chk="1";
      const key=d.querySelector("summary b.n")?.textContent||""; const c=LIB.find(x=>(x.cite||x.no)===key); if(!c) return;
      const pill=h("span",{style:"margin-inline-start:6px"},precPill(c)); d.querySelector("summary").appendChild(pill);
      d.appendChild(h("div",{class:"bar",style:"margin-top:6px"},precCheckBtn(c,()=>{ R(pill,precPill(c)); d.lastChild.replaceWith(h("div",{class:"bar",style:"margin-top:6px"},precCheckBtn(c,()=>{ d.dataset.chk=""; resCur(body); }))); }))); });
    mark(); new MutationObserver(mark).observe(list,{childList:true}); };
  tag();
};
/* the checked marks at a glance, for Settings */
function checkedSummary(){
  const n=Object.keys(CHK()).filter(k=>k.startsWith("prec:")).length;
  const tr=Object.keys(Store.settings.reviewedTracks||{}).length;
  return h("p",{class:"sm"},t("ތިޔަ ބެލި ސާބިގާ: "+n+" · ކަށަވަރުކުރި ޗެކްލިސްޓު: "+tr,"Precedents you have checked: "+n+" · Checklists you have approved: "+tr));
}
