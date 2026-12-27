/* Qaziyya: My notes, Hearing sheet and Still to check.
   - My notes (#notes): what the magistrate learns at a court, kept beside each procedure and each script; with the questions to ask there.
     Written with the pen (ink: number of pages, kept as records inkn_<id>_0 …) or typed (t).
     Stored in settings.courtNotes {id: {k: script key or "gen", t: text, ink, at, q: the question it answers, chk: 1 = to check against the law}}
     and settings.asked {question id: date} for the things to read or decide.
   - Hearing sheet (#sheet): one hearing on one printed page: steps, words, time limits, appeal period, own notes.
   - Still to check (#check): everything waiting for the magistrate's approval, with a count.
   Time limits and questions come from sheet.json, which tools/build_handbook.py writes from the handbook's ch/sheet.txt and ch/ask.txt. */
"use strict";
const NT={tab:"ask",k:"",q:"",draft:{},edit:"",pid:{},mode:""};
const SHT={key:"remand",caseId:"",words:true,notes:true};
/* the script a checklist goes with: notes are kept once and shown beside both */
const TRACK_SCR={"crim-trial":"trial","crim-adm":"exp","ord-remand":"remand","ord-bail":"side","ord-review":"review","ord-order":"order","ord-arrest":"arrest","ord-search":"search","ord-habeas":"side","ord-property":"side","ord-nocase":"s115","ord-ptm":"ptm","ord-contempt":"contempt","ord-civorder":"civorder","ord-civtemp":"civtemp","civ-small":"civ","civ-fast":"civ","civ-multi":"civ","civ-summary":"civ","civ-default":"civdef","civ-admit":"civadm","civ-sale":"sale","civ-gift":"gift","civ-will":"will","civ-swap":"swap","civ-divide":"divide","fam-talaq":"talaq","fam-wife":"wife","fam-khul":"khul","fam-fasakh":"fasakh","fam-custody":"custody","fam-maint":"maint","fam-marriage":"marriage","fam-domviol":"domviol","fam-dvperm":"dvperm","fam-recon":"famr","fam-childchoice":"childchoice","fam-famtemp":"famtemp","fam-childprot":"childprot","fam-paternity":"paternity","fam-divproof":"proofdiv","fam-divdoubt":"doubtdiv","fam-ruju":"ruju","fam-guardian":"guardian"};
const courtNotes=()=>(Store.settings.courtNotes=Store.settings.courtNotes||{});
const askedOn=()=>(Store.settings.asked=Store.settings.asked||{});
const notesFor=k=>Object.entries(courtNotes()).filter(([,n])=>!k||n.k===k).sort((a,b)=>String(b[1].at).localeCompare(String(a[1].at)));
const noteName=k=>k==="gen"?t("އާންމު","General"):scrName(k);
const loadSheet=()=>getJSON("sheet.json");
const answered=q=>q.kind==="r"?!!askedOn()[q.k]:Object.values(courtNotes()).some(n=>n.q===q.k);
window.addEventListener("hashchange",()=>{ NT.draft={}; NT.edit=""; NT.pid={}; });

/* the pen first where there is one to write with (an iPad); the keyboard on a laptop or a phone */
const penFirst=()=>NT.mode?NT.mode==="pen":inkTablet();
const newNote=()=>"n"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
/* the box to write in: a new note, a change to one (id), or the answer to a question (q). What is typed is kept if the page is drawn again */
function noteEditor(k,o,done){
  const dk=o.id||o.q||"new:"+k, id=o.id||(NT.pid[dk]=NT.pid[dk]||newNote()), was=courtNotes()[id];
  const pen=NT.mode||!was?penFirst():!!was.ink, box=h("div",{class:"nt-ed"});
  const chk=h("input",{type:"checkbox"}); chk.checked=!!(was&&was.chk);
  const text=()=>(ta?ta.value:NT.draft[dk]!=null?NT.draft[dk]:(courtNotes()[id]||{}).t||"").trim();
  /* the note as it now stands; the pen's pages are stored as they are written */
  const put=x=>{ const n=courtNotes()[id]=Object.assign(courtNotes()[id]||{k,t:"",at:isoDT(new Date())},x); if(o.q) n.q=o.q; if(chk.checked) n.chk=1; else delete n.chk; return holdSave(saveSettings); };
  const close=f=>{ delete NT.draft[dk]; delete NT.pid[dk]; NT.edit=""; f(); };
  /* on an iPad the notepad opens over the whole screen; the box for a new note, always on the page, waits for a press */
  const wait=pen&&inkTablet()&&!o.id&&!o.q&&!o.open&&!was;
  const pad=pen&&!wait?inkSurface({title:o.title||noteName(k),view:inkTablet()?"full":"inline",done:{label:t("ރައްކާކުރުން","Save"),run:()=>save()},key:"inkn_"+id,owner:"notes",count:()=>+(courtNotes()[id]||{}).ink||0,setCount:n=>put({ink:n}),pdf:P=>inkPdf(noteFile(k),P)}):null;
  const ta=pen?null:h("textarea",{class:"inp",rows:3,"aria-label":t("ނޯޓު","Note"),placeholder:t("މިސާލު: މި ކޯޓުގައި އެކަން ކުރަނީ މިގޮތަށް…","For example: this court does it this way…"),oninput:e=>{ NT.draft[dk]=e.target.value; }});
  if(ta) ta.value=NT.draft[dk]!=null?NT.draft[dk]:was?was.t:"";
  const save=async()=>{ const x=text(); if(pad) await pad.flush(); const n=courtNotes()[id];
    if(!x&&(pad?pad.empty():!(n&&n.ink))){ if(pad&&o.cancel) return close(o.cancel); toast(t("ނޯޓެއް ލިޔުއްވާ.","Write the note first.")); if(ta) ta.focus(); return; }
    await put({t:x}); toast(t("ރައްކާކުރެވިއްޖެ","Saved")); close(done); };
  const mode=(m,ic,dv,en)=>h("button",{type:"button",class:"btn sm"+(pen===(m==="pen")?" on":" ghost"),"aria-pressed":String(pen===(m==="pen")),onclick:async()=>{ if(pen===(m==="pen")) return; if(pad) await pad.flush(); NT.mode=m; box.replaceWith(noteEditor(k,Object.assign({},o,{open:true}),done)); }},I(ic)," ",t(dv,en));
  R(box,h("div",{class:"bar nt-mode",role:"group","aria-label":t("ލިޔާ ގޮތް","How to write")},mode("pen","pen","ގަލަމުން","With the pen"),mode("type","chat","ޓައިޕުކޮށްގެން","By typing")),pen&&text()?h("div",{class:"nt-t",dir:"auto"},text()):null,wait?h("button",{type:"button",class:"btn dk nt-open",onclick:()=>box.replaceWith(noteEditor(k,Object.assign({},o,{open:true}),done))},I("pen")," ",t("ނޯޓުފޮތް ހުޅުވުން","Open the notepad")):pad||ta,
    h("label",{class:"nt-chk"},chk," ",t("މިކަން ގާނޫނުން ބަލަންޖެހޭ","Check this against the law later")),
    h("div",{class:"bar"},wait?null:h("button",{type:"button",class:"btn sm dk",onclick:save},t("ރައްކާކުރުން","Save")),o.cancel&&!pen?h("button",{type:"button",class:"btn sm ghost",onclick:()=>close(o.cancel)},t("ބާތިލުކުރުން","Cancel")):null));
  return box;
}
const noteFile=k=>DVU("އަމިއްލަ ނޯޓު")+" "+isoD(new Date());
/* a note in a few words, for lists */
const noteShort=n=>n.t||t("ގަލަމުން ލިޔެފައިވާ ނޯޓެއް","A handwritten note");
function noteRow(id,n,draw,o){
  const li=h("div",{class:"nt-n"}), q=n.q&&o&&o.asks?o.asks.find(x=>x.k===n.q):null;
  if(NT.edit===id){ R(li,noteEditor(n.k,{id,cancel:draw},draw)); return li; }
  if(Object.values(NT.pid).includes(id)) return null;   /* it is open in the box where it is being written */
  let sure=false;
  const del=h("button",{type:"button",class:"btn sm ghost",onclick:async()=>{ if(!sure){ sure=true; del.textContent=t("ޔަގީންތޯ؟ ފުހެލަން އަލުން ފިއްތަވާ","Sure? Press again to delete"); return; } delete courtNotes()[id]; await holdSave(saveSettings); draw(); for(let i=0;i<(+n.ink||0);i++) await dropDocText("inkn_"+id+"_"+i); }},t("ފުހެލުން","Delete"));
  R(li,q?h("div",{class:"sm mut"},prT(q.t)):null,n.t?h("div",{class:"nt-t",dir:"auto"},n.t):null,n.ink?inkPicture("inkn_"+id,n.ink):null,
    h("div",{class:"bar"},h("span",{class:"sm mut"},(o&&o.name?noteName(n.k)+" · ":"")+fD(n.at)),n.chk?h("span",{class:"pill due"},t("ގާނޫނުން ބަލަންޖެހޭ","To check against the law")):null,
      n.chk?h("button",{type:"button",class:"btn sm",onclick:async()=>{ delete n.chk; await holdSave(saveSettings); draw(); }},I("check")," ",t("ބެލީ","Checked")):null,
      h("button",{type:"button",class:"btn sm ghost",onclick:()=>{ NT.edit=id; NT.mode=""; draw(); const e=li.isConnected?null:document.querySelector(".nt-ed textarea"); if(e) e.focus(); }},t("ބަދަލުކުރުން","Change")),n.ink?h("button",{type:"button",class:"btn sm ghost",onclick:async()=>{ try{ await inkPdf(noteFile(n.k),await inkLoad("inkn_"+id,n.ink)); }catch(e){ console.warn(e); toast(INK_UNREAD()); } }},"PDF"):null,del));
  return li;
}
/* a question to ask at the court, or a thing to read or decide */
function askRow(q,draw,o){
  const done=answered(q), ek="ask:"+q.k, li=h("div",{class:"nt-n"+(done?" ok":"")});
  const ans=q.kind==="a"?notesFor().filter(([,n])=>n.q===q.k):[];
  R(li,h("div",{class:"nt-q"},done?I("check"):null,h("b",null,prT(q.t))),o&&o.name?h("div",{class:"sm mut"},noteName(q.s)):null,prRefs(q.refs),ans.map(([id,n])=>noteRow(id,n,draw,{})),
    NT.edit===ek?noteEditor(q.s,{q:q.k,title:prT(q.t),cancel:draw},draw)
      :h("div",{class:"bar"},q.kind==="a"?h("button",{type:"button",class:"btn sm"+(done?" ghost":" dk"),onclick:()=>{ NT.edit=ek; draw(); const e=document.querySelector(".nt-ed textarea"); if(e) e.focus(); }},done?t("އިތުރު ޖަވާބެއް ލިޔުން","Add to the answer"):t("ޖަވާބު ލިޔުން","Write the answer"))
        :h("button",{type:"button",class:"btn sm"+(done?" ghost":" dk"),onclick:async()=>{ const A=askedOn(); if(A[q.k]) delete A[q.k]; else A[q.k]=isoD(new Date()); await holdSave(saveSettings); draw(); }},done?t("ފާހަގަ ނެގުން","Remove the mark"):t("މިކަން ނިމިއްޖެ","This is done"))));
  return li;
}
/* beside a procedure or a script */
function noteBox(k){
  const d=h("details",{class:"card nt-box","data-k":k}), body=h("div"), sum=h("summary"); let loaded=null;
  const draw=()=>{ const L=notesFor(k), Q=loaded?loaded.asks.filter(q=>q.s===k&&(!answered(q)||NT.edit==="ask:"+q.k)):[];
    R(sum,I("pen")," ",h("b",null,t("އަމިއްލަ ނޯޓު","My notes")),L.length?h("span",{class:"pill done",style:"margin-inline-start:6px"},String(L.length)):null);
    if(d.open) R(body,Q.length?[h("div",{class:"sm mut"},t("ކޯޓުން އަހަންވީ ކަންކަން","To ask at the court")),Q.map(q=>askRow(q,draw))]:null,L.map(([id,n])=>noteRow(id,n,draw,loaded||{})),NT.edit?null:noteEditor(k,{},draw)); };
  d.append(sum,body); draw(); d.ontoggle=()=>{ draw(); if(d.open&&!loaded) loadSheet().then(J=>{ loaded=J; if(d.isConnected&&!NT.edit&&!NT.draft["new:"+k]&&!courtNotes()[NT.pid["new:"+k]]) draw(); }).catch(()=>{}); };
  return d;
}
const notesText=L=>{ const by={}; L.forEach(([,n])=>(by[n.k]=by[n.k]||[]).push(n)); return by; };
function viewNotes(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})));
  return loadSheet().then(J=>{ if((location.hash||"")!=="#notes") return;
    const keys=["gen"].concat(SCR_GROUPS.flatMap(g=>g[4])), opts=[["gen",t("އާންމު","General")]].concat(keys.slice(1).map(k=>[k,scrName(k)]));
    const draw=()=>{ const A=J.asks, left=A.filter(q=>!answered(q)).length, all=notesFor(), y=scrollY;
      const tab=(k,dv,en,n)=>h("button",{type:"button",class:"lktab"+(NT.tab===k?" on":""),"aria-pressed":String(NT.tab===k),onclick:()=>{ NT.tab=k; NT.edit=""; draw(); }},t(dv,en)+(n?" · "+n:""));
      let body;
      if(NT.tab==="ask"){ const sec=(kind,dv,en)=>{ const L=A.filter(q=>q.kind===kind); return h("section",{class:"card"},h("h2",{class:"nt-h"},t(dv,en)," ",h("span",{class:"sm mut",dir:"ltr"},L.filter(answered).length+" / "+L.length)),L.map(q=>askRow(q,draw,{name:true}))); };
        body=[sec("a","ކޯޓުން އަހަންވީ ކަންކަން","To ask at the court"),sec("r","އަމިއްލައަށް ކިޔަން ނުވަތަ ނިންމަންޖެހޭ ކަންކަން","To read or decide yourself")];
      } else { const list=h("div"), kSel=sel(NT.k||"gen",opts,v=>{ NT.k=v; draw(); }), q=h("input",{class:"inp",type:"search",value:NT.q,placeholder:t("ނޯޓުތަކުން ހޯދާ","Search the notes"),oninput:e=>{ NT.q=e.target.value; fill(); }});
        const fill=()=>{ const w=terms(NT.q), L=all.filter(([,n])=>{ const y2=DVN((n.t||"")+" "+noteName(n.k)); return w.every(z=>y2.includes(z)); });
          R(list,L.length?L.map(([id,n])=>noteRow(id,n,draw,{name:true,asks:A})):h("div",{class:"empty"},all.length?t("ނުފެނުނު.","Nothing found."):t("އަދި ނޯޓެއް ނެތެވެ.","No notes yet."))); };
        fill(); body=[h("section",{class:"card nt-new"},fld(t("ކޮން އަޑުއެހުމަކާ ގުޅޭތޯ؟","Which hearing is it about?"),kSel),noteEditor(NT.k||"gen",{},draw)),
          h("section",{class:"card"},all.length>4?q:null,list,all.length?h("div",{class:"bar"},h("button",{type:"button",class:"btn sm",onclick:()=>{ const by=notesText(all); exportDocx(DV("އަމިއްލަ ނޯޓުތައް"),keys.filter(k=>by[k]).flatMap(k=>[k==="gen"?DV("އާންމު"):DV(SAY_KEY_DV[k]),...by[k].map(n=>{ const a=n.q&&A.find(x=>x.k===n.q); return fD(n.at)+": "+(a?DV(a.t[1])+" ":"")+(n.t||DV("(ގަލަމުން ލިޔެފައި)")); }),""]).join("\n")); }},I("doc")," ",t("ވޯޑު ފައިލަކަށް","Download as Word"))):null)]; }
      R(V,page(t("އަމިއްލަ ނޯޓު","My notes"),t("ކޯޓުގައި ދަސްކުރެވޭ ކަންކަން، ކަމާގުޅޭ އިޖުރާއަތާއި ސްކްރިޕްޓާއެކު. މީހުންގެ ނަން ނުލިޔުއްވާށެވެ.","What you learn at the court, shown beside the procedure and the script it is about. Leave out people's names.")),
        h("div",{class:"lktabs"},tab("ask","އަހަންވީ ކަންކަން","To ask",left),tab("mine","ނޯޓުތައް","Notes",all.length)),h("div",{class:"nt-page"},body)); window.scrollTo(0,y); };
    draw(); }).catch(loadFail("#notes",viewNotes));
}
const loadFail=(at,again)=>e=>{ console.warn(e); if((location.hash||"")===at) R(V,h("div",{class:"empty"},t("ލޯޑެއް ނުކުރެވުނެވެ.","It could not be loaded.")," ",h("button",{type:"button",class:"btn sm",onclick:again},t("އަލުން މަސައްކަތްކުރުން","Try again")))); };

/* ======================= the hearing sheet ======================= */
function sheetGo(k,caseId){ SHT.key=k; SHT.caseId=caseId||""; location.hash="#sheet"; }
/* the script of a case's next hearing */
const sheetKey=c=>scrTypeKey(c)||(SCR_PATH[c.type]||["prelim"])[0];
function sheetEl(J){
  const k=SHT.key, c=SHT.caseId?caseById(SHT.caseId):null, v=scrVars(c), S=J.sheets[k]||{l:[],a:[]};
  const cite=refs=>{ const by={}; refs.forEach(([l,n])=>(by[l]=by[l]||[]).push(n)); return Object.entries(by).map(([l,n])=>t((PRLAW[l]||SCR_LAW[l])[0],(PRLAW[l]||SCR_LAW[l])[1])+" "+n.join(t("، ",", "))).join(t("؛ ","; ")); };
  const lim=(L)=>L.map(x=>h("div",{class:"hs-l"},prT(x.t)," ",h("small",null,"("+cite(x.refs)+")")));
  const N=SHT.notes?notesFor(k).filter(([,n])=>n.t):[];
  return h("div",{class:"hs",dir:document.documentElement.dir,lang:document.documentElement.lang},
    h("div",{class:"hs-h"},h("b",null,scrName(k)),h("span",null,c?h("bdi",null,c.no):null,c?" · "+DVU(c.title||c.partyB||c.partyA||""):t("މައްސަލަ ނަންބަރު: ","Case number: ")+"…………………")),
    S.l.length||S.a.length?h("div",{class:"hs-lim"},S.l.length?h("div",null,h("b",null,t("މުއްދަތުތައް","Time limits")),lim(S.l)):null,S.a.length?h("div",{class:"hs-ap"},h("b",null,t("އިސްތިއުނާފުގެ މުއްދަތު","Appeal period")),lim(S.a)):null):null,
    h("div",{class:"hs-steps"},SCR_META[k].map((m,i)=>h("div",{class:"hs-s"},h("div",{class:"hs-st"},h("span",{class:"hs-box"}),h("b",null,(i+1)+". "+t(DV(m.t),m.en))),SHT.words?h("div",{class:"hs-w",dir:"rtl",lang:"dv"},sayLines(sayFill(sayText(k,m.t),v))):m.refs?h("small",null,cite(scrRefs(m.refs))):null))),
    N.length?h("div",{class:"hs-n"},h("b",null,t("އަމިއްލަ ނޯޓު","My notes")),N.map(([,n])=>h("div",{dir:"auto"},"• "+n.t))):null);
}
/* the largest letters with which the sheet still fits on one A4 page; 0 if it does not at a size that can be read */
function sheetFit(el){
  const box=h("div",{class:"hs-measure","aria-hidden":"true"},el); document.body.appendChild(box); let f=15;
  for(;f>=9;f-=.5){ el.style.fontSize=f+"px"; if(el.getBoundingClientRect().height<=1035&&el.scrollWidth<=el.clientWidth+1) break; }
  box.remove(); return f>=9?f:0;
}
function viewSheet(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})));
  return Promise.all([loadSheet(),document.fonts?document.fonts.ready:0]).then(([J])=>{ if((location.hash||"")!=="#sheet") return;
    const prev=h("section",{class:"card hs-view"}), info=h("div",{class:"sm mut",role:"status"});
    const draw=()=>{ R(prev,sheetEl(J)); R(info,sheetFit(sheetEl(J))?t("މިއީ އެއް ސަފްހާއަށް ޗާޕުކުރެވޭ ޝީޓެކެވެ.","This prints on one page."):t("މި ބަސްތައް އެއް ސަފްހާއަކަށް ނުފެތެއެވެ. «ބުނާނެ ބަސްތައް» ނުވަތަ «އަމިއްލަ ނޯޓު» ނަގާލައްވާށެވެ.","This is too long for one page. Turn off the words or your notes.")); };
    const k=h("select",{class:"inp",onchange:e=>{ SHT.key=e.target.value; draw(); }},SCR_GROUPS.map(g=>h("optgroup",{label:t(DV(g[1]),g[2])},g[4].map(x=>h("option",{value:x},scrName(x)))))); k.value=SHT.key;
    const cs=sel(SHT.caseId,[["",t("މައްސަލައެއްގެ ނަންތަކެއް ނުޖަހާ","No case: leave the names blank")]].concat(Store.cases.filter(x=>x.status!=="closed").map(x=>[x.id,x.no+" · "+DVU(x.title||x.partyB||x.partyA||"")])),x=>{ SHT.caseId=x; const c=x&&caseById(x); if(c){ SHT.key=sheetKey(c); k.value=SHT.key; } draw(); });
    const box=(f,dv,en)=>{ const i=h("input",{type:"checkbox",onchange:e=>{ SHT[f]=e.target.checked; draw(); }}); i.checked=SHT[f]; return h("label",{class:"nt-chk"},i," ",t(dv,en)); };
    const print=()=>{ const el=sheetEl(J), f=sheetFit(el); el.style.fontSize=(f||9)+"px"; printHTML(el.outerHTML); };
    R(V,page(t("އަޑުއެހުމުގެ ޝީޓު","Hearing sheet"),t("އެއް އަޑުއެހުން އެއް ސަފްހާގައި: ފިޔަވަޅުތަކާއި، ބުނާނެ ބަސްތަކާއި، މުއްދަތުތަކާއި، އިސްތިއުނާފުގެ މުއްދަތު.","One hearing on one page: the steps, the words to say, the time limits and the appeal period.")),
      h("section",{class:"card","data-nodirty":""},h("div",{class:"fgrid"},fld(t("އަޑުއެހުން","Hearing"),k),fld(t("މައްސަލައަކުން ނަންތައް ފުރުން","Fill the names from a case"),cs)),
        h("div",{class:"bar",style:"margin-top:8px"},box("words","ބުނާނެ ބަސްތައް","The words to say"),box("notes","އަމިއްލަ ނޯޓު","My notes"),h("button",{type:"button",class:"btn dk",onclick:print},I("doc")," ",t("ޗާޕުކުރުން","Print"))),info),prev);
    draw(); }).catch(loadFail("#sheet",viewSheet));
}

/* ======================= still to check ======================= */
function viewCheck(){
  R(V,h("div",{class:"empty"},h("span",{class:"spin"})));
  return Promise.all([loadProc(),loadPrecNotes(),getJSON("practice.json"),loadSheet()]).then(([,,P,J])=>{ if((location.hash||"")!=="#check") return;
    const S=Store.settings, go=(f)=>()=>f(), rows=[];
    const sec=(ic,dv,en,all,open,name,on,note)=>rows.push({ic,dv,en,n:all.length,left:all.filter(open),name,on,note});
    sec("chat","އަޑުއެހުމުގެ ސްކްރިޕްޓް","Hearing scripts",SAY_KEYS.map(x=>x[0]),k=>!(S.sayReviewed||{})[k],scrName,k=>hbGo("scripts",k),["ސްކްރިޕްޓް ކިޔުމަށްފަހު، «ބަލައި ފާސްކުރީ» އަށް ފިއްތަވާށެވެ.","Read the script, then press \"I have reviewed this script\"."]);
    sec("list","އާއިލީ ޗެކްލިސްޓު","Family checklists",Object.keys(PROC.tracks).filter(k=>PROC.tracks[k].unrev),k=>!trackReviewed(k),k=>t(DVU(PROC.tracks[k].dv),PROC.tracks[k].en),k=>hbGo("procs",k),["ޗެކްލިސްޓު ކިޔުމަށްފަހު، އެތާ ކަށަވަރުކުރައްވާށެވެ.","Read the checklist, then approve it there."]);
    sec("pen","އަމުރުތަކުގެ ފޯމު","Order forms",Object.keys(ORDER_TPL),k=>!tplOf(k).approved,k=>DVU(ORDER_TPL[k].dv),()=>{ location.hash="#settings"; },["ސެޓިންގްސްގައި، ކޯޓުގެ ފޯމާ އެއްގޮތްތޯ ބައްލަވާށެވެ.","In Settings, match each to the court's own form."]);
    sec("check","ފަރިތަކުރުމުގެ މައްސަލަތައް","Practice cases",P.cases,c=>!checkedOn("case:"+c.k),c=>prT(c.t),c=>{ Object.assign(PRS,{tab:"c",k:c.k,at:0,pick:[]}); location.hash="#practice"; },["މައްސަލަ ނިންމުމަށްފަހު، ޖަވާބުތައް ރަނގަޅުނަމަ ފާހަގަކުރައްވާށެވެ.","Finish the case, then mark it if the answers are right."]);
    sec("book","އަހަންވީ އަދި ކިޔަންޖެހޭ ކަންކަން","Questions to ask, and things to read",J.asks,q=>!answered(q),q=>prT(q.t),()=>{ NT.tab="ask"; location.hash="#notes"; });
    const flagged=notesFor().filter(([,n])=>n.chk); if(flagged.length) sec("pen","ގާނޫނުން ބަލަންޖެހޭ ނޯޓު","Notes to check against the law",flagged,()=>true,([,n])=>noteShort(n).slice(0,90),()=>{ NT.tab="mine"; location.hash="#notes"; });
    if(Store.inbox.length) sec("spark","އޭއައި އިންބޮކްސް","AI inbox",Store.inbox,()=>true,x=>x.title||x.name||t("ލިޔުމެއް","A draft"),()=>{ location.hash="#inbox"; });
    const N=Object.keys(PNOTES||{}), nl=N.filter(id=>!checkedOn("prec:"+id)).length;
    rows.push({ic:"scale",dv:"ހުކުމްތަކުގެ މާނަ","en":"Explained judgments",n:N.length,left:{length:nl},one:()=>{ Object.assign(PS,{mode:"list",subj:"",q:"",court:"",show:"tocheck",n:40}); location.hash="#prec"; },note:["ހުކުމް ކިޔުމަށްފަހު، މާނަ ރަނގަޅުނަމަ ފާހަގަކުރައްވާށެވެ. އެންމެ ފުރަތަމަ ތިޔަބޭފުޅާގެ މައްސަލަތަކުގައި ބޭނުންކުރައްވާ ހުކުމްތައް.","Read the judgment, then mark it if the explanation is right. Start with those you use in your own cases."]});
    const tot=rows.reduce((a,x)=>a+x.n,0), left=rows.reduce((a,x)=>a+x.left.length,0), pc=tot?Math.round(100*(tot-left)/tot):100;
    R(V,page(t("ބަލަން ބާކީ ކަންކަން","Still to check"),t("ތިޔަބޭފުޅާގެ ރުހުމަށް ހުރި ހުރިހާ ކަމެއް އެއްތަނެއްގައި.","Everything waiting for your approval, in one place.")),
      h("section",{class:"card ck-top"},h("div",null,h("b",{class:"ck-n"},String(left))," ",t("ކަމެއް ބާކީ","left")," ",h("span",{class:"sm mut",dir:"ltr"},(tot-left)+" / "+tot)),h("div",{class:"pr-bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":String(pc),"aria-label":t("ބަލައި ނިމިފައި","Checked")},h("i",{style:"width:"+pc+"%"}))),
      rows.map(x=>{ const n=x.left.length, head=[I(x.ic)," ",h("b",null,t(x.dv,x.en))," ",h("span",{class:"pill "+(n?"due":"done")},n?t(n+" ބާކީ",n+" left"):t("ނިމިއްޖެ","Done"))," ",h("span",{class:"sm mut",dir:"ltr"},(x.n-n)+" / "+x.n)], note=x.note?h("p",{class:"sm mut"},t(...x.note)):null;
        return !n?h("section",{class:"card ck"},head):x.one?h("section",{class:"card ck"},head,note,h("div",{class:"bar"},h("button",{type:"button",class:"btn sm dk",onclick:x.one},t("ލިސްޓު ހުޅުވުން","Open the list")))):h("details",{class:"card ck"},h("summary",null,head),note,h("div",{class:"ck-l"},x.left.map(y=>h("button",{type:"button",class:"psub",onclick:go(()=>x.on(y))},h("span",{dir:"auto"},x.name(y)))))); }));
  }).catch(loadFail("#check",viewCheck));
}
