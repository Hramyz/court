/* Qaziyya: how the courts read each article.
   - law-cases.json: for every law, article by article, the Supreme Court and High Court judgments that name it (tools/build_law_cases.py).
   - law-notes.json: short notes on the most-applied articles, written from the headnotes (tools/build_law_notes.py).
   The Precedents page has it as a third view, "By law"; the law reader and the articles under each procedure step open the same thing in place. */
"use strict";
let LCASES=null, LNOTES=null;
const loadLawCases=()=>LCASES? Promise.resolve(LCASES): getJSON("law-cases.json").then(j=>LCASES=j);
const loadLawNotes=()=>LNOTES? Promise.resolve(LNOTES): getJSON("law-notes.json").then(j=>LNOTES=j.laws);
const lawReady=()=>Promise.all([loadLawCases(),loadLawNotes(),loadCaseIndex(),loadPrecNotes()]);
const BL={law:"12-2016",art:"",q:"",sort:"most"};
/* the laws a magistrate uses most, first; the English names */
const BLMAIN=["12-2016","32-2021","22-2010","constitution","11-2022","9-2014","4-2000","13-2010"];
const BLEN={"12-2016":"Criminal Procedure Act","32-2021":"Civil Procedure Act","22-2010":"Courts Act",constitution:"Constitution","11-2022":"Evidence Act","9-2014":"Penal Code","4-2000":"Family Act","13-2010":"Judges Act",
  "17-2011":"Drugs Act","17-2014":"Sexual Offences Act","12-2009":"Child Sex Abuse Act","4-91":"Contracts Act","2-2008":"Employment Act","1-2002":"Land Act","9-68":"Transfer of Ownership Act","10-96":"Companies Act","19-2019":"Child Rights Act","3-2012":"Domestic Violence Prevention Act","18-2019":"Juvenile Justice Act","2026-R-35":"Recusal Regulation","34-2026":"Defamation Act","22-2026":"Immigration Act","31-2026":"Personal Data Protection Act"};
const BLKEY={crpc:"12-2016",cpa:"32-2021",ja:"22-2010",jda:"13-2010",pc:"9-2014",con:"constitution",ea:"11-2022",da:"17-2011",soa:"17-2014",wa:"17-2010",aca:"2-2000",ta:"32-2015"};
const lawFile=k=>BLKEY[k]||k;
const blName=(j,k)=>{ const n=j.names[k]||["",k]; const dv=k==="constitution"?"ގާނޫނުއަސާސީ":DVU(n[1]); return t(dv,BLEN[k]||dv); };
const blNo=(j,k)=>k==="constitution"?"":(j.names[k]||[""])[0];
const artWord=n=>t(n+" ވަނަ މާއްދާ","Article "+n);

/* one judgment: number, court, date, the headnote that names the article; opens to the full card */
function blRow(j,row){
  const id=row[0], hi=row[1]||[], c=precById("crim",id)||precById("civ",id), m=c?null:j.more[id]; if(!c&&!m) return null;
  const k=c?laterKind(c):"", n=c?noteOf(c):null, court=c?c.court:m[1];
  const d=h("details",{class:"pcase bljudg"+(k==="bad"?" blbad":"")}), txt=h("div",{class:"pline",dir:"auto"});
  const says=L=>{ const s=L.filter(Boolean).map(DVU); if(!s.length) return; R(txt,s[0].length>420?s[0].slice(0,410)+"…":s[0]); d._all=s; };
  d.appendChild(h("summary",null,h("div",{class:"bar",style:"gap:8px;flex-wrap:wrap"},h("b",{class:"n",dir:"ltr"},c?(c.cite||c.no):m[0]),h("span",{class:"chip "+(court==="SC"?"gr":"")},courtName(court)),h("span",{class:"sm mut"},(c?c.date:m[2])||""),
      c?precPill(c):null,c?laterPill(c):null,m&&m[3]?h("span",{class:"sm mut"},DVU(m[3])):null),
    n&&hi.length?h("div",{class:"pline",dir:"auto"},h("b",null,t(n.r[1]||n.r[0],n.r[0]||n.r[1]))):null, hi.length?txt:null));
  if(hi.length){ if(c){ const fill=()=>says(hi.map(i=>(c.hn[i]||[])[1])); if(c.hn) fill(); else { R(txt,h("span",{class:"mut"},"…")); d._load=()=>fullCase(c).then(fill).catch(()=>R(txt)); } }
    else { R(txt,h("span",{class:"mut"},"…")); d._load=()=>shard("d",m[4],DSH).then(s=>{ const p=((s[id]||{}).p||[]); says(hi.map(i=>Array.isArray(p[i])?p[i][1]:p[i])); if(!d._all) R(txt); }).catch(()=>R(txt)); } }
  d.ontoggle=async()=>{ if(!d.open||d.children.length>1||d._busy) return;
    if(c&&!c.hn){ d._busy=true; const w=h("span",{class:"spin"}); d.appendChild(w); try{ await fullCase(c); }catch(e){ R(txt,t("ލޯޑެއް ނުވި.","Could not load.")); return; } finally{ w.remove(); d._busy=false; } if(!d.open) return; }
    const a=d._all||[], more=a.length>1||(a[0]&&a[0].length>420)? h("ul",{class:"blhn"},a.map(x=>h("li",{dir:"auto"},x))):null;
    const body=h("div",null,more); d.appendChild(body);
    if(c){ const fill=()=>{ const b=precBody(c,()=>{ const nb=fill(); body.replaceChild(nb,body.lastChild); }); return b; }; body.appendChild(fill()); }
    else body.appendChild(h("div",{class:"bar",style:"margin-top:8px"},h("button",{type:"button",class:"btn sm",onclick:async e=>{ const b=e.currentTarget; b.disabled=true; try{ const I0=await loadLibIndex(); const r=I0.cases.find(x=>x[0]===id); if(r) await openJudg(r); } finally{ b.disabled=false; } }},I("book")," ",t("ހުކުމް ހުޅުވާ","Open the judgment")))); };
  return d;
}
function blList(j,L,first){
  const box=h("div",{class:"bljs"}); let n=first;
  const put=(a,b)=>L.slice(a,b).map(r=>{ const x=blRow(j,r); if(x&&x._load) x._load(); return x; }).filter(Boolean);
  const btn=h("button",{type:"button",class:"btn sm blmore"}); const lab=()=>{ const left=L.length-n; if(left<=0) btn.remove(); else R(btn,t("އިތުރު "+Math.min(20,left)+" ދައްކާ ("+left+" ބާކީ)","Show "+Math.min(20,left)+" more ("+left+" left)")); };
  btn.onclick=()=>{ put(n,n+20).forEach(x=>box.insertBefore(x,btn)); n+=20; lab(); };
  put(0,n).forEach(x=>box.appendChild(x)); box.appendChild(btn); lab(); return box;
}
const blOver=r=>{ const c=precById("crim",r[0])||precById("civ",r[0]); return c&&laterKind(c)==="bad"?1:0; };
/* the notes on an article */
const blNotes=(N,file,n)=>((N[file]||{})[n]||[]);
const blNoteList=P=>h("ol",{class:"lklist"},P.map(lookPoint));
const blNoteWarn=()=>h("p",{class:"sm mut",style:"margin:6px 0 0"},t("މި ނޯޓުތައް ލިޔެފައިވަނީ ހުކުމްތަކުގެ ހެޑްނޯޓުންނެވެ. ހުކުމުގެ ލަފުޒާ އަޅާކިޔައެއް ނުވެއެވެ. ބަރޯސާވުމުގެ ކުރިން ހުކުމް ކިޔުއްވާށެވެ.","These notes are written from the headnotes and have not been checked against the judgments. Read the judgment before relying on one."));
/* everything on one article: the notes, the judgments whose headnote names it, the others that cite it */
function articleJudgments(j,N,file,n,first){
  const L=((j.laws[file]||{})[n]||[]).slice().sort((a,b)=>blOver(a)-blOver(b)), named=L.filter(r=>r.length>1), rest=L.filter(r=>r.length<2), P=blNotes(N,file,n);
  const out=[];
  if(P.length) out.push(h("section",{class:"card blnote"},h("h3",null,I("check")," ",t("ކޯޓުތަކުން މި މާއްދާ މާނަކުރާ ގޮތް","How the courts read it")),blNoteList(P),blNoteWarn()));
  if(named.length) out.push(h("section",{class:"blsec"},h("h3",null,I("scale")," ",t("މި މާއްދާއާ ބެހޭގޮތުން ބުނެފައިވާ ހުކުމްތައް","Judgments that say something about it"),h("span",{class:"sm mut"}," · "+named.length)),blList(j,named,first||10)));
  if(rest.length){ const d=h("details",{class:"card blrest"},h("summary",null,h("b",null,t("މި މާއްދާއަށް ހަވާލާދީފައިވާ އެހެން ހުކުމްތައް","Other judgments that cite it"))," ",h("span",{class:"sm mut"},"· "+rest.length)));
    d.ontoggle=()=>{ if(d.open&&d.children.length<2) d.appendChild(blList(j,rest,20)); }; out.push(d); }
  if(!out.length) out.push(h("div",{class:"empty"},t("މި މާއްދާ ބަޔާންކުރާ ހުކުމެއް ނުފެނެއެވެ.","No judgment in the library names this article.")));
  return out;
}
const blCaveat=()=>h("p",{class:"sm mut blcav"},t("މާއްދާގެ ނަންބަރު އޮންނަނީ ހުކުމްކުރި ދުވަހު އޮތް ގޮތަށެވެ. ފަހުން އައި އިސްލާހަކުން ނަންބަރު ނުވަތަ ލަފުޒު ބަދަލުވެފައި އޮވެދާނެއެވެ. މި ލިސްޓު އެކުލަވާލެވިފައިވަނީ ޝާއިއުކޮށްފައިވާ ހެޑްނޯޓުތަކާއި ހަވާލާތަކުންނެވެ.","Judgments use the article numbers of their own date, so a later amendment may have changed the number or the wording. The lists come from the published headnotes and citation lists."));

/* the view */
function viewByLaw(){
  R(V,lookTabs(),h("div",{class:"empty"},h("span",{class:"spin"})," ",t("ލޯޑުކުރަނީ…","Loading…")));
  lawReady().then(async([j,N])=>{
    const here=()=>(location.hash||"")==="#prec"&&PS.mode==="law"; if(!here()) return;
    const cnt=k=>Object.values(j.laws[k]).reduce((s,L)=>s+L.length,0), ALLK=Object.keys(j.laws), others=ALLK.filter(k=>!BLMAIN.includes(k)).sort((a,b)=>cnt(b)-cnt(a));
    if(!j.laws[BL.law]) BL.law=BLMAIN[0];
    const go=(k,a)=>{ BL.law=k; BL.art=a||""; BL.q=""; viewByLaw(); window.scrollTo(0,0); };
    const law=await libLaw(BL.law).catch(()=>null); if(!here()) return;
    const file=BL.law, A=j.laws[file], heads={}, texts={}; let cur="";
    ((law||{}).s||[]).forEach(x=>{ if(x[0]===0) cur=""; else if(x[0]===1){ cur=String(x[1]); heads[cur]=DVU(x[2]||""); texts[cur]=(x[2]||"")+" "+(x[3]||""); } else if(cur) texts[cur]+=" "+(x[3]||x[2]||""); });
    const B=k=>h("button",{type:"button",class:"psub"+(k===file?" on":""),onclick:()=>go(k)},h("span",null,blName(j,k)),h("b",null,Object.keys(j.laws[k]).length));
    const rail=h("nav",{class:"prail","aria-label":t("ގާނޫނުތައް","Laws")},BLMAIN.filter(k=>j.laws[k]).map(B),h("h4",null,t("އެހެން ގާނޫނުތައް","Other laws")),others.map(B));
    const pick=sel(file,BLMAIN.filter(k=>j.laws[k]).concat(others).map(k=>[k,blName(j,k)]),v=>go(v)); pick.classList.add("psubsel");
    const main=h("div",{class:"pmain"});
    if(BL.art){
      const n=BL.art, a=await lawArticle(file,n).catch(()=>null); if(!here()) return;
      const nums=Object.keys(A), i=nums.indexOf(n);
      const nav=(x,dv,en)=>x?h("button",{type:"button",class:"btn sm",onclick:()=>go(file,x)},t(dv,en)+" ",h("span",{class:"n"},x)):null;
      R(main,h("div",{class:"bar blback"},h("button",{type:"button",class:"btn",onclick:()=>{ const q=BL._q||""; BL.art=""; BL.q=q; viewByLaw(); window.scrollTo(0,0); }},t("→ މާއްދާތަކުގެ ލިސްޓަށް","← Back to the articles")),h("span",{style:"flex:1"}),nav(nums[i-1],"ކުރީގެ:","Previous:"),nav(nums[i+1],"ދެން އޮތް:","Next:")),
        h("section",{class:"card blart"},h("div",{class:"sm mut"},blName(j,file)," ",h("span",{dir:"ltr"},blNo(j,file))),h("h2",null,artWord(n),a&&a.head?": ":"",a&&a.head?h("span",{lang:"dv",dir:"rtl"},a.head):null),
          a?h("div",{class:"bltext",lang:"dv",dir:"rtl"},a.paras.map(p=>h("p",{style:p[2]>1?"padding-inline-start:"+((p[2]-1)*18)+"px":""},p[0]?h("b",null,p[0]+" "):null,p[1]))):h("p",{class:"mut"},t("މާއްދާގެ ލަފުޒު ނުފެނެއެވެ.","Text not found.")),a&&a.gaz?gazNote(a.gaz):null),
        articleJudgments(j,N,file,n,10),blCaveat());
      const T=main.querySelector(".bltext"); if(T&&T.textContent.length>900){ T.classList.add("clip"); const b=h("button",{type:"button",class:"btn sm ghost",onclick:()=>{ T.classList.remove("clip"); b.remove(); }},t("މާއްދާ ފުރިހަމައަށް ކިޔުން","Read the whole article")); T.after(b); }
    } else {
      const q=h("input",{class:"inp",type:"search",value:BL.q,placeholder:t("މާއްދާގެ ނަންބަރު ނުވަތަ ބަހެއް (މިސާލު: 60، ބަންދު)","Article number, or a word (e.g. 60, remand)"),oninput:e=>{ BL.q=e.target.value; draw(); }});
      const srt=sel(BL.sort,[["most",t("އެންމެ ގިނައިން ބޭނުންކުރާ މާއްދާ ކުރިން","Most applied first")],["num",t("ނަންބަރުގެ ތަރުތީބުން","In order of number")]],v=>{ BL.sort=v; draw(); });
      const info=h("div",{class:"sm mut"}), list=h("div",{class:"blarts"}); let lim=60;
      const rows=Object.keys(A).map(n=>{ const L=A[n], P=blNotes(N,file,n); return {n,all:L.length,named:L.filter(r=>r.length>1).length,P,hay:DVN([n,texts[n]||"",P.map(p=>p.r.join(" ")).join(" ")].join(" "))}; });
      function draw(){
        const s=BL.q.trim(), num=/^\d+(-\d+)?$/.test(s), w=num?[]:terms(s.replace(/[;:،]/g," "));
        const L=rows.filter(r=>num?r.n===s||r.n.split("-")[0]===s:w.every(x=>r.hay.includes(x)));
        if(BL.sort==="most") L.sort((a,b)=>(b.P.length>0)-(a.P.length>0)||b.named-a.named||b.all-a.all); else L.sort((a,b)=>parseInt(a.n)-parseInt(b.n)||a.n.localeCompare(b.n,"en",{numeric:true}));
        info.textContent=t(L.length+" މާއްދާ",L.length+" article"+(L.length===1?"":"s"));
        R(list,L.length?L.slice(0,lim).map(r=>h("button",{type:"button",class:"blrow",onclick:()=>{ BL._q=BL.q; go(file,r.n); }},h("b",{class:"n bln"},r.n),h("span",{class:"blh"},h("span",{lang:"dv",dir:"rtl",class:"blhd"},heads[r.n]||""),r.P.length?h("span",{class:"blp",dir:"auto"},t(r.P[0].r[1],r.P[0].r[0])):null),
            h("span",{class:"blc"},r.P.length?h("span",{class:"chip gr"},t("ނޯޓު","Note")):null,h("span",{class:"sm mut"},t(r.all+" ހުކުމް",r.all+" judgment"+(r.all===1?"":"s")))))):
          h("div",{class:"empty"},num?t("މި މާއްދާ ބަޔާންކުރާ ހުކުމެއް ނުފެނެއެވެ.","No judgment in the library names this article."):t("ނުފެނުނު.","Nothing found.")),
          L.length>lim?h("button",{type:"button",class:"btn",onclick:()=>{ lim+=100; draw(); }},t("އިތުރަށް ދައްކާ","Show more")):null);
      }
      R(main,h("div",{class:"card blpick"},pick,h("div",{class:"bar",style:"gap:8px"},h("div",{style:"flex:1;min-width:220px"},q),srt),info),list,blCaveat()); draw();
    }
    const nn=Object.values(N).reduce((s,v)=>s+Object.keys(v).length,0);
    R(V,page(t("ސާބިގާ","Precedents"),h("span",null,t("މާއްދާއެއް ހޮވުމުން، ކޯޓުތަކުން އެ މާއްދާ މާނަކޮށްފައިވާ ގޮތް ފެންނާނެއެވެ. ގާނޫނު: "+ALLK.length+"، ނޯޓު އޮތް މާއްދާ: "+nn+".","Pick an article to see how the courts have read and applied it: "+ALLK.length+" laws, "+nn+" articles with a note."))),lookTabs(),
      h("div",{class:"pwrap"},rail,main));
  }).catch(e=>{ console.error(e); R(V,lookTabs(),h("div",{class:"note"},t("ލޯޑެއް ނުވި.","Could not load."))); });
}

/* in the law reader: under an article, its judgments */
function readerJudgments(file,n){
  const d=h("details",{class:"blin",hidden:""});
  lawReady().then(([j,N])=>{ const L=(j.laws[file]||{})[n]; if(!L) return; d.hidden=false;
    d.appendChild(h("summary",null,I("scale")," ",t("މި މާއްދާގެ ހުކުމްތައް","Judgments on this article")," ",h("span",{class:"sm mut"},"· "+L.length),blNotes(N,file,n).length?h("span",{class:"chip gr",style:"margin-inline-start:6px"},t("ނޯޓު","Note")):null));
    d.ontoggle=()=>{ if(d.open&&d.children.length<2) d.appendChild(h("div",{class:"blinb"},articleJudgments(j,N,file,n,5),blCaveat())); }; }).catch(()=>{});
  return d;
}
/* under a procedure step: how the courts read the articles it cites */
const _articleBoxB=articleBox;
articleBox=function(x){
  const a=_articleBoxB(x); if(!a||!(x.refs||[]).length) return a;
  const d=h("details",{class:"art blstep",hidden:""}), refs=[];
  x.refs.forEach(([l,n])=>{ const k=[lawFile(l),String(n)]; if(!refs.some(r=>r[0]===k[0]&&r[1]===k[1])) refs.push(k); });
  loadLawNotes().then(N=>{ const G=refs.filter(([l,n])=>blNotes(N,l,n).length); if(!G.length) return; d.hidden=false;
    const cnt=G.reduce((s,[l,n])=>s+blNotes(N,l,n).length,0);
    d.appendChild(h("summary",null,I("check")," ",t("ކޯޓުތަކުން މި މާއްދާތައް މާނަކުރާ ގޮތް","How the courts read these articles"),h("span",{class:"sm mut"}," · "+cnt)));
    d.ontoggle=()=>{ if(!d.open||d.children.length>1) return; const box=h("div",null,h("span",{class:"spin"})); d.appendChild(box);
      lawReady().then(([j])=>R(box,G.map(([l,n])=>h("div",{class:"blg"},h("h5",null,blName(j,l)+(t("، ",", "))+artWord(n)),blNoteList(blNotes(N,l,n)))),blNoteWarn())); }; }).catch(()=>{});
  return h("div",null,a,d);
};
