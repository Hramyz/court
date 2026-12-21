/* Dhivehi labels for the bench pages. The bench code writes its labels in English; this layer
   swaps each label for its Dhivehi as the page draws it. Stored values never change. */
(function(){
  if(/[?&]lang=en\b/.test(location.search)){ document.documentElement.lang="en"; document.documentElement.dir="ltr"; window.__dvCite=s=>s; window.__dvDur=s=>s; return; }
  const base="";
  let DV={}, RX=[];
  const norm=s=>s.replace(/\s+/g," ").trim();
  const SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,CODE:1,PRE:1};
  const miss=new Set(); window.__dvMissing=miss;
  /* citations: "CrPC s.60(ށ); Reg. art. 13" and the like */
  const CT=[[/Criminal Procedure Act/g,"ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު"],[/Civil Procedure Act/g,"މަދަނީ އިޖުރާއަތުގެ ގާނޫނު"],[/\bCrPC\b/g,"ޖިނާއީ އިޖުރާއަތުގެ ގާނޫނު"],[/\bCPA\b/g,"މަދަނީ އިޖުރާއަތުގެ ގާނޫނު"],[/Penal Code/g,"ޖިނާއީ ގާނޫނު"],[/Evidence Act/g,"ހެކީގެ ގާނޫނު"],[/Judicature Act/g,"ކޯޓުތަކުގެ ގާނޫނު"],[/Courts Act/g,"ކޯޓުތަކުގެ ގާނޫނު"],[/\bLaw (\d+\/\d{4})/g,"ގާނޫނު $1"],[/Contract Act/g,"އެއްބަސްވުމުގެ ގާނޫނު"],[/Constitution/g,"ޤާނޫނުއަސާސީ"],[/\bRegulation\b/g,"ގަވާއިދު"],[/\bReg\./g,"ގަވާއިދު"],[/\bSchedules\b/g,"ޖަދުވަލު"],[/\bSchedule\b/g,"ޖަދުވަލު"],[/\bchapters\b/g,"ބާބު"],[/\bch\.\s*/g,"ބާބު "],[/\bart\.\s*/g,"މާއްދާ "],[/\bss?\.\s*/g,"މާއްދާ "],[/\bitem\b/g,"ނަންބަރު"],[/\band\b/g,"އަދި"],[/\bor\b/g,"ނުވަތަ"],[/\bAct\b/g,"ގާނޫނު"],[/\bbox\b/g,"ބޮކްސް"]];
  const cite=s=>{ let t=s; for(const [a,b] of CT) t=t.replace(a,b); return /[A-Za-z]{2}/.test(t.replace(/\bp\d+\b/g,""))?null:t; };
  const DU=[[/(\d+) years?/g,"$1 އަހަރު"],[/(\d+) months?/g,"$1 މަސް"],[/(\d+) days?/g,"$1 ދުވަސް"],[/(\d+) hours?/g,"$1 ގަޑިއިރު"],[/\bfull\b/g,"ފުރިހަމަ"],[/\bin prison\b/g,"ޖަލުގައި"],[/\bbaseline\b/g,"އަސާސީ"]];
  const dur=s=>{ let t=s; for(const [a,b] of DU) t=t.replace(a,b); return t; };
  function core(k){
    if(DV[k]!=null) return DV[k];
    for(const [re,f] of RX){ const m=k.match(re); if(m){ const r=f(m); if(r!=null) return r; } }
    let m=k.match(/^(.*\S)\s*·\s*from your entries$/); if(m){ const a=core(m[1]); if(a!=null) return a+" · ތިޔަ ބޭފުޅާ ލިޔުއްވި ގޮތުން"; }
    m=k.match(/^(.*?)\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)([.:?]?)$/);
    if(m&&m[1]){ const c=cite(m[2]); if(c!=null){ const a=DV[m[1]]!=null?DV[m[1]]:core(m[1]); if(a!=null) return a+" ("+c+")"+(m[3]==="?"?"؟":m[3]); } }
    if(k.indexOf(" · ")>0){ const ps=k.split(" · ").map(x=>core(x.trim())); if(ps.every(x=>x!=null)) return ps.join(" · "); }
    if(/\?$/.test(k)&&DV[k.slice(0,-1)]!=null) return DV[k.slice(0,-1)]+"؟";
    if(/^[^a-z]*$/i.test(k)===false){ const c=cite(k); if(c!=null&&c!==k) return c; }
    return null;
  }
  function tr(s){
    const k=norm(s); if(!k || !/[A-Za-z]{2}/.test(k)) return null;
    const r=core(k); if(r!=null) return r;
    miss.add(k); return null;
  }
  window.__dvCite=cite; window.__dvDur=dur;
  function inSkip(n){ for(let p=n.parentNode;p&&p.nodeType===1;p=p.parentNode){ if(SKIP[p.tagName]||p.isContentEditable||p.hasAttribute("data-noi18n")||p.classList.contains("dv")&&p.classList.contains("part")) return true; } return false; }
  function doText(n){
    if(n.__dv===n.nodeValue) return;
    if(inSkip(n)) return;
    const t=tr(n.nodeValue);
    if(t!=null){ const lead=n.nodeValue.match(/^\s*/)[0], tail=n.nodeValue.match(/\s*$/)[0];
      const p=n.parentNode; if(p&&p.tagName==="OPTION"&&!p.hasAttribute("value")) p.setAttribute("value",norm(n.nodeValue));
      n.nodeValue=lead+t+tail; }
    n.__dv=n.nodeValue;
  }
  const ATTRS=["placeholder","title","aria-label"];
  function doEl(el){
    for(const a of ATTRS){ const v=el.getAttribute&&el.getAttribute(a); if(v&&el["__dv_"+a]!==v){ const t=tr(v); if(t!=null) el.setAttribute(a,t); el["__dv_"+a]=el.getAttribute(a); } }
    if(el.tagName==="INPUT"&&(el.type==="button"||el.type==="submit")&&el.value){ const t=tr(el.value); if(t!=null) el.value=t; }
  }
  function walk(root){
    if(root.nodeType===3){ doText(root); return; }
    if(root.nodeType!==1 && root.nodeType!==9 && root.nodeType!==11) return;
    if(root.nodeType===1){ if(SKIP[root.tagName]&&root.tagName!=="INPUT") return; doEl(root); }
    const w=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    let n; while((n=w.nextNode())){ if(n.nodeType===3) doText(n); else doEl(n); }
  }
  let queued=new Set(), sched=false;
  function flush(){ sched=false; const q=[...queued]; queued.clear(); q.forEach(n=>{ if(n.isConnected) walk(n); }); }
  const mo=new MutationObserver(ms=>{
    for(const m of ms){
      if(m.type==="characterData") queued.add(m.target);
      else if(m.type==="attributes") queued.add(m.target);
      else m.addedNodes.forEach(n=>queued.add(n));
    }
    if(!sched){ sched=true; Promise.resolve().then(flush); }
  });
  /* Qaziyya: translate the English labels of a judgment or inheritance part drawn inside the case page */
  function attach(root){
    walk(root);
    const mo2=new MutationObserver(ms=>{
      for(const m of ms){ if(m.type==="characterData"||m.type==="attributes") queued.add(m.target); else m.addedNodes.forEach(n=>queued.add(n)); }
      if(!sched){ sched=true; Promise.resolve().then(flush); }
    });
    mo2.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
    return mo2;
  }
  window.DVI18N={attach};
  window.dvT=s=>{ const t=tr(s); return t==null?s:t; };
  const req=new XMLHttpRequest(); req.open("GET",base+"dv.json",false);
  try{ req.send(); const j=JSON.parse(req.responseText); DV=j.dict||{}; RX=(j.rx||[]).map(([p,r])=>[new RegExp(p),m=>{ let bad=false; const out=r.replace(/\$([cdtl]?)(\d)/g,(_,f,i)=>{ const v=m[i]===undefined?"":m[i]; if(f==="c"){ const c=cite(v); if(c==null){ bad=true; return v; } return c; } if(f==="d") return dur(v); if(f==="t"){ const x=core(norm(v)); return x==null?v:x; } if(f==="l") return v.split(/;\s*/).map(it=>{ const q=it.match(/^(.*?)\s*\(box ([^)]*)\)$/); const a=q?core(norm(q[1])):core(norm(it)); return q?(a==null?q[1]:a)+" (ބޮކްސް "+q[2]+")":(a==null?it:a); }).join("؛ "); const x=DV[norm(v)]; return x==null?v:x; }); return bad?null:out; }]); }catch(e){}
})();
