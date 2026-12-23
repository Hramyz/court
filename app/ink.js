/* Qaziyya: handwritten hearing notes. In hearing mode the notes are a ruled page written with the Apple Pencil.
   The pencil writes; a finger scrolls (so a resting palm leaves no marks); a mouse also writes, for use at a desk.
   Each page is kept with the hearing as strokes (one record per page) and saved as it is written.
   Pages can be read again from the hearings list and downloaded as a PDF. */

const INK_W=1000, INK_H=1414, INK_LINE=56, INK_COLORS=["#1b1f2a","#1d4ed8","#b91c1c"], INK_SIZES=[2.2,3.6];

/* strokes are kept as whole numbers, each point as the change from the one before */
function inkEncode(strokes){ return JSON.stringify(strokes.map(s=>{ const o=[s.c,s.w]; let px=0,py=0,pp=0;
  s.p.forEach(([x,y,p])=>{ const X=Math.round(x*2),Y=Math.round(y*2),P=Math.round(p*20); o.push(X-px,Y-py,P-pp); px=X;py=Y;pp=P; }); return o; })); }
function inkDecode(str){ try{ return JSON.parse(str||"[]").map(o=>{ const s={c:o[0],w:o[1],p:[]}; let x=0,y=0,p=0;
  for(let i=2;i<o.length;i+=3){ x+=o[i];y+=o[i+1];p+=o[i+2]; s.p.push([x/2,y/2,p/20]); } return s; }); }catch(e){ return []; } }

function inkPaper(g,scale){
  g.fillStyle="#fffdf6"; g.fillRect(0,0,INK_W*scale,INK_H*scale);
  g.strokeStyle="#c9d8ea"; g.lineWidth=1;
  for(let y=INK_LINE*2;y<INK_H;y+=INK_LINE){ g.beginPath(); g.moveTo(0,y*scale); g.lineTo(INK_W*scale,y*scale); g.stroke(); }
  g.strokeStyle="#efb4b4"; g.beginPath(); g.moveTo((INK_W-90)*scale,0); g.lineTo((INK_W-90)*scale,INK_H*scale); g.stroke(); /* margin on the right: Dhivehi starts there */
}
function inkSeg(g,a,b,s,scale){
  const w=s.w*(0.55+0.9*Math.min(1,(a[2]+b[2])/2||0.5))*scale;
  g.strokeStyle=INK_COLORS[s.c]||INK_COLORS[0]; g.lineWidth=Math.max(0.6,w); g.lineCap="round"; g.lineJoin="round";
  g.beginPath(); g.moveTo(a[0]*scale,a[1]*scale); g.lineTo(b[0]*scale,b[1]*scale); g.stroke();
}
function inkStroke(g,s,scale){ const P=s.p; if(!P.length) return; if(P.length===1){ inkSeg(g,P[0],[P[0][0]+0.3,P[0][1]+0.3,P[0][2]],s,scale); return; } for(let i=1;i<P.length;i++) inkSeg(g,P[i-1],P[i],s,scale); }
function inkRender(cv,strokes,scale){ const g=cv.getContext("2d"); g.setTransform(1,0,0,1,0,0); inkPaper(g,scale); strokes.forEach(s=>inkStroke(g,s,scale)); }

async function inkLoad(x){ const n=+x.inkPages||0, pages=[]; for(let i=0;i<n;i++){ const r=await getDocText("ink_"+x.id+"_"+i); pages.push(inkDecode(r&&r.text)); } return pages; }   /* throws when a page cannot be read */
const INK_UNREAD=()=>t("ކުރިން ލިޔުނު ނޯޓު ނުކިޔުނު. އެ ނޯޓު އެބައޮތެވެ.","The notes written earlier could not be read. They are still there.");

/* the writing pad for one hearing */
function inkPad(c,x){
  let pages=[[]], tool="pen", color=0, size=0, dirty=new Set(), timer=null, undo=[];
  const scroller=h("div",{class:"ink-scroll"}), status=h("span",{class:"sm mut ink-status"});
  const canv=[];
  const scaleOf=cv=>cv.width/INK_W;
  const fit=cv=>{ const r=window.devicePixelRatio||1, w=Math.max(200,scroller.clientWidth-16); cv.style.width=w+"px"; cv.style.height=(w*INK_H/INK_W)+"px"; cv.width=Math.round(w*r); cv.height=Math.round(w*r*INK_H/INK_W); };
  const draw=i=>inkRender(canv[i],pages[i],scaleOf(canv[i]));
  const save=async()=>{ clearTimeout(timer); timer=null; const L=[...dirty]; dirty.clear(); if(!L.length) return;
    for(const i of L) await putDocText("ink_"+x.id+"_"+i,c.id,inkEncode(pages[i]),[]);
    if((+x.inkPages||0)!==pages.length){ x.inkPages=pages.length; const k=c.hearings.findIndex(y=>y.id===x.id); if(k>=0){ c.hearings[k]=x; await saveCase(c); } }
    R(status,t("ލިޔުން ރައްކާވެއްޖެ ","Saved ")+fT(new Date())); };
  const later=i=>{ dirty.add(i); R(status,t("ލިޔަމުން…","Writing…")); clearTimeout(timer); timer=setTimeout(save,900); };
  const snap=i=>{ undo.push({i,s:pages[i].slice()}); if(undo.length>60) undo.shift(); };

  const addCanvas=i=>{
    const cv=h("canvas",{class:"ink-page","aria-label":t("ލިޔާ ސަފުހާ ","Writing page ")+(i+1)});
    const wrap=h("div",{class:"ink-wrap"},cv,h("span",{class:"ink-no"},String(i+1)));
    scroller.appendChild(wrap); canv[i]=cv; fit(cv); draw(i);
    let cur=null, pid=null, fy=null;
    const pt=e=>{ const r=cv.getBoundingClientRect(); return [(e.clientX-r.left)/r.width*INK_W,(e.clientY-r.top)/r.height*INK_H,e.pointerType==="pen"?(e.pressure||0.5):0.5]; };
    const erasing=e=>tool==="erase"||(e.buttons&32);
    const eraseAt=p=>{ const before=pages[i].length; pages[i]=pages[i].filter(s=>!s.p.some(q=>Math.abs(q[0]-p[0])<14&&Math.abs(q[1]-p[1])<14)); if(pages[i].length!==before){ draw(i); later(i); } };
    cv.addEventListener("pointerdown",e=>{
      if(e.pointerType==="touch"){ fy=e.clientY; pid=e.pointerId; try{ cv.setPointerCapture(e.pointerId); }catch(_){} return; } /* a finger scrolls */
      e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(_){} pid=e.pointerId; snap(i);
      if(erasing(e)){ cur="erase"; eraseAt(pt(e)); return; }
      cur={c:color,w:INK_SIZES[size],p:[pt(e)]}; inkStroke(cv.getContext("2d"),cur,scaleOf(cv));
    });
    cv.addEventListener("pointermove",e=>{
      if(e.pointerId!==pid) return;
      if(e.pointerType==="touch"&&fy!=null){ scroller.scrollTop-= (e.clientY-fy); fy=e.clientY; return; }
      if(!cur) return; e.preventDefault();
      const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
      for(const ev of (evs.length?evs:[e])){ const p=pt(ev);
        if(cur==="erase"){ eraseAt(p); continue; }
        const a=cur.p[cur.p.length-1]; if(Math.abs(a[0]-p[0])+Math.abs(a[1]-p[1])<0.8) continue;
        cur.p.push(p); inkSeg(cv.getContext("2d"),a,p,cur,scaleOf(cv)); }
    });
    const end=e=>{ if(e.pointerId!==pid) return; pid=null; fy=null;
      if(cur&&cur!=="erase"){ pages[i].push(cur); later(i); if(i===pages.length-1&&cur.p.some(q=>q[1]>INK_H-INK_LINE*2)) newPage(false); }
      cur=null; };
    cv.addEventListener("pointerup",end); cv.addEventListener("pointercancel",end);
    cv.addEventListener("contextmenu",e=>e.preventDefault());
  };
  const newPage=(go=true)=>{ pages.push([]); addCanvas(pages.length-1); dirty.add(pages.length-1); later(pages.length-1); if(go) canv[pages.length-1].scrollIntoView({behavior:"smooth",block:"start"}); };

  /* the toolbar */
  const btn=(label,fn,title)=>{ const b=h("button",{type:"button",class:"btn sm",title:title||null},label); b.onclick=fn; return b; };
  const toolBtns={};
  const setTool=k=>{ tool=k; Object.entries(toolBtns).forEach(([n,b])=>b.classList.toggle("on",n===k)); };
  toolBtns.pen=btn(t("ގަލަން","Pen"),()=>setTool("pen")); toolBtns.erase=btn(t("ފޮހެލި","Eraser"),()=>setTool("erase"),t("ލިޔުމެއްގެ މައްޗަށް ގަލަން ދަމާލުމުން ފޮހެވޭނެ","Run the pencil over a stroke to remove it"));
  const dots=INK_COLORS.map((col,k)=>{ const b=h("button",{type:"button",class:"ink-dot"+(k===0?" on":""),style:"background:"+col,"aria-label":[t("ކަޅު","Black"),t("ނޫ","Blue"),t("ރަތް","Red")][k]}); b.onclick=()=>{ color=k; setTool("pen"); dots.forEach(d=>d.classList.toggle("on",d===b)); }; return b; });
  const sz=INK_SIZES.map((v,k)=>{ const b=h("button",{type:"button",class:"btn sm ink-size"+(k===0?" on":""),"aria-label":[t("ހިތި","Fine"),t("ފަލަ","Thick")][k]},h("span",{style:"display:inline-block;width:18px;height:"+(k?5:2)+"px;background:currentColor;border-radius:3px"})); b.onclick=()=>{ size=k; sz.forEach(d=>d.classList.toggle("on",d===b)); }; return b; });
  const undoB=btn(t("ފަހަތަށް","Undo"),()=>{ const u=undo.pop(); if(!u) return; pages[u.i]=u.s; draw(u.i); later(u.i); });
  const pageB=btn(t("އާ ސަފުހާ","New page"),()=>newPage(true));
  const pdfB=btn(t("ޕީޑީއެފް","PDF"),()=>inkPdf(c,x,pages));
  setTool("pen");
  const bar=h("div",{class:"bar ink-bar"},toolBtns.pen,toolBtns.erase,h("span",{class:"ink-sep"}),...dots,h("span",{class:"ink-sep"}),...sz,h("span",{class:"ink-sep"}),undoB,pageB,pdfB,status);
  const pad=h("div",{class:"inkpad"},bar,scroller);
  pad.flush=()=>{ if(timer) return save(); };

  /* load what was written before, then fit the pages to the width */
  const start=async()=>{ let L; try{ L=await inkLoad(x); }catch(e){ console.warn(e); tools(false); const again=h("button",{class:"btn sm",type:"button",onclick:()=>{ again.disabled=true; start(); }},t("އަލުން މަސައްކަތްކުރުން","Try again")); R(status); R(scroller,h("div",{class:"note",role:"alert"},INK_UNREAD()," ",again)); return; }
    tools(true); R(scroller); if(L.length) pages=L; pages.forEach((_,i)=>addCanvas(i));
    if(!(+x.inkPages)) R(status,t("ގަލަމުން ލިޔުއްވާ. އިނގިލިން ސްކްރޯލްކުރެވޭނެ.","Write with the pencil; a finger scrolls.")); };
  const tools=on=>bar.querySelectorAll("button").forEach(b=>b.disabled=!on);   /* no writing until the earlier pages are here */
  tools(false); start();
  let rw=null; new ResizeObserver(()=>{ clearTimeout(rw); rw=setTimeout(()=>canv.forEach((cv,i)=>{ fit(cv); draw(i); }),120); }).observe(scroller);
  return pad;
}

/* the pages as a PDF, one page each */
async function inkPdf(c,x,pages){
  if(!pages) try{ pages=await inkLoad(x); }catch(e){ console.warn(e); toast(INK_UNREAD()); return; }
  if(!pages.some(p=>p.length)){ toast(t("ލިޔެފައި އެއްވެސް އެއްޗެއް ނެތް.","Nothing written yet.")); return; }
  if(!window.PDFLib) await loadScript("lib/pdf-lib.min.js");
  const doc=await PDFLib.PDFDocument.create(), cv=document.createElement("canvas"), s=1.2; cv.width=INK_W*s; cv.height=INK_H*s;
  for(const p of pages){ if(!p.length) continue; inkRender(cv,p,s); const img=await doc.embedPng(cv.toDataURL("image/png")); const pg=doc.addPage([595,842]); pg.drawImage(img,{x:0,y:0,width:595,height:842}); }
  const bytes=await doc.save();
  await saveBlobAs(DVU("ނޯޓު")+" "+(c.no||"")+" "+isoD(D(x.at))+".pdf",new Blob([bytes],{type:"application/pdf"}));
}

/* reading the notes again, from the hearings list */
async function inkView(c,x){
  let pages; try{ pages=await inkLoad(x); }catch(e){ console.warn(e); toast(INK_UNREAD()); return; }
  const box=h("div",{class:"ink-view"});
  openModal(mhead(t("އަޑުއެހުމުގެ ނޯޓު","Hearing notes"),c.no+" · "+fDT(x.at)),
    h("div",{class:"bar"},h("button",{class:"btn sm",type:"button",onclick:()=>inkPdf(c,x,pages)},t("ޕީޑީއެފް ޑައުންލޯޑުކުރުން","Download as PDF")),h("button",{class:"btn sm",type:"button",onclick:()=>runHearing(c.id,x.id)},t("އިތުރަށް ލިޔުން","Write more"))),box);
  pages.forEach((p,i)=>{ const cv=h("canvas",{class:"ink-page"}); const w=Math.min(900,box.clientWidth||800), r=window.devicePixelRatio||1; cv.style.width=w+"px"; cv.style.height=(w*INK_H/INK_W)+"px"; cv.width=w*r; cv.height=w*r*INK_H/INK_W; inkRender(cv,p,cv.width/INK_W); box.appendChild(h("div",{class:"ink-wrap"},cv,h("span",{class:"ink-no"},String(i+1)))); });
}
/* in the hearings list: a small picture of the first page; a tap opens the notes */
function inkBtn(c,x){
  if(!(+x.inkPages)) return null;
  const cv=h("canvas",{class:"ink-thumb","aria-hidden":"true"}), r=window.devicePixelRatio||1, w=84;
  cv.style.width=w+"px"; cv.style.height=Math.round(w*INK_H/INK_W)+"px"; cv.width=w*r; cv.height=Math.round(w*r*INK_H/INK_W);
  inkPaper(cv.getContext("2d"),cv.width/INK_W);
  getDocText("ink_"+x.id+"_0").then(rec=>{ if(rec) inkRender(cv,inkDecode(rec.text),cv.width/INK_W); }).catch(()=>{});
  return h("button",{class:"ink-tbtn",type:"button",onclick:()=>inkView(c,x),title:t("ނޯޓު ހުޅުވުން","Open the notes")},cv,h("span",{class:"sm"},t("ނޯޓު","Notes")+" · "+x.inkPages));
}
