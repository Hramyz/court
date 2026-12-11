/* Qaziyya: keeping the magistrate's work safe, and showing what the magistrate has checked.
   - A backup file (zip) with every case, the text of every document, the settings, the AI inbox and the original files.
   - Restoring from that file adds what is missing and replaces older copies; nothing newer is overwritten.
   - A reminder on the Today screen when the last backup is more than 30 days old.
   - "Checked by the magistrate" marks on precedents, with the date, used first when precedents are ranked.
   Loaded after the other scripts; it reuses their helpers. */

/* ======================= backup ======================= */
const BACKUP_DAYS=30;
function lastBackup(){ return Store.settings.lastBackup||""; }
function backupDue(){ const b=D(lastBackup()); return Store.cases.some(c=>!c.sample)&&(!b||dayDiff(new Date(),b)>BACKUP_DAYS); }

async function makeBackup(withOriginals){
  if(!window.JSZip) await loadScript("lib/jszip.min.js");
  const zip=new JSZip(), docs={}, missing=[];
  for(const c of Store.cases) for(const d of (c.docs||[])){ const rec=await getDocText(d.id); if(rec) docs[d.id]=rec; }
  /* handwritten hearing notes: one record per page */
  for(const c of Store.cases) for(const x of (c.hearings||[])) for(let i=0;i<(+x.inkPages||0);i++){ const k="ink_"+x.id+"_"+i, rec=await getDocText(k); if(rec) docs[k]=rec; }
  let files=0;
  if(withOriginals){
    for(const c of Store.cases) for(const f of (c.files||[])) for(const v of (f.versions||[])){
      try{ const b=await fetch("/_blob/"+v.asset).then(r=>{ if(!r.ok) throw new Error(r.status); return r.blob(); }); zip.file("originals/"+v.asset,b); files++; }
      catch(e){ missing.push(f.name); }
    }
  }
  const data={qaziyya:"backup",version:1,made:isoDT(new Date()),court:Store.settings.court||"",cases:Store.cases.filter(c=>!c.sample),settings:Store.settings,inbox:Store.inbox,docs};
  zip.file("backup.json",JSON.stringify(data));
  zip.file("README.txt","Qaziyya backup "+data.made+"\nCases: "+data.cases.length+"\nDocument texts: "+Object.keys(docs).length+"\nOriginal files: "+files+(missing.length?"\nCould not be read: "+missing.join(", "):"")+"\nRestore it from Qaziyya: Settings, Backup, Restore.\n");
  const blob=await zip.generateAsync({type:"blob",compression:"DEFLATE"});
  const p=n=>String(n).padStart(2,"0"), d=new Date();
  await saveBlobAs("Qaziyya backup "+d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+".zip",blob);
  Store.settings.lastBackup=isoDT(new Date()); await saveSettings();
  return {cases:data.cases.length,docs:Object.keys(docs).length,files,missing};
}

/* adds what is missing; replaces a case only where the backup's copy is newer */
async function restoreBackup(file){
  if(!window.JSZip) await loadScript("lib/jszip.min.js");
  let data, zip=null;
  if(/\.json$/i.test(file.name)) data=JSON.parse(await file.text());
  else { zip=await JSZip.loadAsync(file); const j=zip.file("backup.json"); if(!j) throw new Error(t("މިއީ ގަޒިއްޔާގެ ބެކަޕެއް ނޫން","Not a Qaziyya backup")); data=JSON.parse(await j.async("string")); }
  if(!data||data.qaziyya!=="backup"||!Array.isArray(data.cases)) throw new Error(t("މިއީ ގަޒިއްޔާގެ ބެކަޕެއް ނޫން","Not a Qaziyya backup"));
  const out={added:0,replaced:0,kept:0,docs:0,files:0};
  const A=zip&&window.claude&&window.claude.use? await cdUse("assets").catch(()=>null):null;
  for(const b of data.cases){
    const cur=caseById(b.id);
    if(cur&&String(cur.updated||"")>=String(b.updated||"")){ out.kept++; continue; }
    /* originals whose stored copy can no longer be read are put back from the backup */
    if(A) for(const f of (b.files||[])) for(const v of (f.versions||[])){
      const ok=await fetch("/_blob/"+v.asset,{method:"HEAD"}).then(r=>r.ok).catch(()=>false);
      const z=zip.file("originals/"+v.asset);
      if(!ok&&z){ try{ const r=await A.upload(await z.async("blob")); v.asset=r.id; out.files++; }catch(e){} }
    }
    const c=migrate(b); await saveCase(c); cur?out.replaced++:out.added++;
    for(const d of (c.docs||[])){ const rec=(data.docs||{})[d.id]; if(rec&&!(await getDocText(d.id))){ await putDocText(d.id,c.id,rec.text,rec.versions); out.docs++; } }
    for(const x of (c.hearings||[])) for(let i=0;i<(+x.inkPages||0);i++){ const k="ink_"+x.id+"_"+i, rec=(data.docs||{})[k]; if(rec&&!(await getDocText(k))){ await putDocText(k,c.id,rec.text,[]); out.docs++; } }
  }
  for(const it of (data.inbox||[])) if(!Store.inbox.some(x=>x.id===it.id)) await inboxPut(it);
  /* settings: only what this copy lacks */
  const S=Store.settings; let ch=false;
  for(const [k,v] of Object.entries(data.settings||{})) if(S[k]==null||S[k]===""){ S[k]=v; ch=true; }
  if(data.settings&&data.settings.checked){ S.checked=Object.assign({},data.settings.checked,S.checked); ch=true; }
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
    try{ const r=await restoreBackup(f); R(status,t("ރިސްޓޯ ކުރެވިއްޖެ: އިތުރުކުރި "+r.added+"، ބަދަލުކުރި "+r.replaced+"، މިހާރުގެ ކޮޕީ އާކަމުން ބެހެއްޓި "+r.kept+"، ލިޔުން "+r.docs+"، އަސްލު ފައިލު "+r.files,"Restored: "+r.added+" added, "+r.replaced+" replaced with the newer backup copy, "+r.kept+" kept (this copy is newer), "+r.docs+" documents, "+r.files+" original files")); }
    catch(e){ console.error(e); R(status,t("ރިސްޓޯ ނުކުރެވުނު: ","Could not restore: ")+(e.message||e)); }
    fi.value=""; };
  const dlCur=async ev=>{ const b=ev.currentTarget; b.disabled=true;
    try{ for(const [path,name] of [["caselaw.json","Qaziyya checked precedents (criminal).json"],["civ/caselaw.json","Qaziyya checked precedents (civil).json"]]){ const r=await fetch(path); if(r.ok) await saveBlobAs(name,await r.blob()); } }
    catch(e){ toast(t("ޑައުންލޯޑު ނުކުރެވުނު.","Download failed.")); } b.disabled=false; };
  return panel("shield",t("ބެކަޕް","Backup"),null,
    h("p",{class:"sm",style:"margin:0 0 8px"},t("ހުރިހާ މައްސަލައެއް، ލިޔުންތަކުގެ ލަފުޒު، ސެޓިންގްސް، އޭއައި އިންބޮކްސް އަދި އަސްލު ފައިލުތައް އެއް ފައިލަކަށް. ކޮމްޕިއުޓަރުގައި ނުވަތަ ޔޫއެސްބީއެއްގައި ބަހައްޓަވާ.","Every case, the text of every document, the settings, the AI inbox and the original files, in one file. Keep it on your computer or a USB drive.")),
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
