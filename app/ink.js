/* Qaziyya: handwritten hearing notes. In hearing mode the notes are a ruled page written with the Apple Pencil.
   The pencil writes; a finger scrolls; a resting palm does nothing; a mouse also writes, for use at a desk.
   Each page is kept with the hearing as strokes (one record per page) and saved as it is written.
   My notes (notes.js) uses the same pad: inkSurface().
   Pages can be read again from the hearings list and downloaded as a PDF. */

const INK_W=1000, INK_H=1414, INK_LINE=56, INK_COLORS=["#1b1f2a","#1d4ed8","#b91c1c"], INK_SIZES=[2.2,3.6];

/* strokes are kept as whole numbers, each point as the change from the one before */
function inkEncode(strokes){ return JSON.stringify(strokes.map(s=>{ const o=[s.c,s.w]; let px=0,py=0,pp=0;
  s.p.forEach(([x,y,p])=>{ const X=Math.round(x*2),Y=Math.round(y*2),P=Math.round(p*20); o.push(X-px,Y-py,P-pp); px=X;py=Y;pp=P; }); return o; })); }
/* a page that cannot be read throws: shown as empty, the next save would write over it */
function inkDecode(str){ return JSON.parse(str||"[]").map(o=>{ const s={c:o[0],w:o[1],p:[]}; let x=0,y=0,p=0;
  for(let i=2;i<o.length;i+=3){ x+=o[i];y+=o[i+1];p+=o[i+2]; s.p.push([x/2,y/2,p/20]); } return s; }); }

function inkPaper(g,scale){
  g.fillStyle="#fffdf6"; g.fillRect(0,0,INK_W*scale,INK_H*scale);
  g.strokeStyle="#c9d8ea"; g.lineWidth=1;
  for(let y=INK_LINE*2;y<INK_H;y+=INK_LINE){ g.beginPath(); g.moveTo(0,y*scale); g.lineTo(INK_W*scale,y*scale); g.stroke(); }
  g.strokeStyle="#efb4b4"; g.beginPath(); g.moveTo((INK_W-90)*scale,0); g.lineTo((INK_W-90)*scale,INK_H*scale); g.stroke(); /* margin on the right: Dhivehi starts there */
}
/* a line goes in curves through the middle of each two points, so it is smooth however far apart the points are.
   inkStep draws up to the middle before point i, inkTail the last bit; on the pad and from the record the line comes out the same */
const inkMid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
function inkPen(g,s,p,scale){ g.strokeStyle=INK_COLORS[s.c]||INK_COLORS[0]; g.lineWidth=Math.max(0.6,s.w*(0.55+0.9*Math.min(1,p||0.5))*scale); g.lineCap="round"; g.lineJoin="round"; g.beginPath(); }
function inkStep(g,s,i,scale){ const P=s.p, b=P[i-1], m=inkMid(b,P[i]), a=i>1?inkMid(P[i-2],b):b;
  inkPen(g,s,(b[2]+P[i][2])/2,scale); g.moveTo(a[0]*scale,a[1]*scale); g.quadraticCurveTo(b[0]*scale,b[1]*scale,m[0]*scale,m[1]*scale); g.stroke(); }
function inkTail(g,s,scale){ const P=s.p, z=P[P.length-1], a=P.length>1?inkMid(P[P.length-2],z):[z[0]-0.3,z[1]-0.3];
  inkPen(g,s,z[2],scale); g.moveTo(a[0]*scale,a[1]*scale); g.lineTo(z[0]*scale,z[1]*scale); g.stroke(); }
function inkStroke(g,s,scale){ if(!s.p.length) return; for(let i=1;i<s.p.length;i++) inkStep(g,s,i,scale); inkTail(g,s,scale); }
/* does the eraser, moved from a to b, come within d of the stroke? */
function inkHit(s,a,b,d){
  if(!s.box){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; for(const [x,y] of s.p){ if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } s.box=[x0,y0,x1,y1]; }
  const [x0,y0,x1,y1]=s.box; if(Math.max(a[0],b[0])<x0-d||Math.min(a[0],b[0])>x1+d||Math.max(a[1],b[1])<y0-d||Math.min(a[1],b[1])>y1+d) return false;
  const far=(q,u,v)=>{ const dx=v[0]-u[0],dy=v[1]-u[1],l=dx*dx+dy*dy, k=l?Math.max(0,Math.min(1,((q[0]-u[0])*dx+(q[1]-u[1])*dy)/l)):0; return Math.hypot(u[0]+k*dx-q[0],u[1]+k*dy-q[1]); };
  const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/8));
  for(let k=0;k<=n;k++){ const q=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n]; for(let i=0;i<s.p.length;i++) if(far(q,s.p[Math.max(0,i-1)],s.p[i])<d) return true; }
  return false;
}
/* the paper has no see-through parts: told so, the screen puts it up faster */
const inkCtx=cv=>cv.getContext("2d",{alpha:false});
function inkRender(cv,strokes,scale){ const g=inkCtx(cv); g.setTransform(1,0,0,1,0,0); inkPaper(g,scale); strokes.forEach(s=>inkStroke(g,s,scale)); }

/* what was written before; throws when a page cannot be read */
async function inkLoad(key,n){ const pages=[]; for(let i=0;i<(+n||0);i++){ const r=await getDocText(key+"_"+i); pages.push(inkDecode(r&&r.text)); } return pages; }
const INK_UNREAD=()=>t("ކުރިން ލިޔުނު ނޯޓު ނުކިޔުނު. އެ ނޯޓު އެބައޮތެވެ.","The notes written earlier could not be read. They are still there.");

/* pads now open, by record: what is on them is stored when the page is hidden, and before the same record is opened again */
const INK_LIVE=new Map();
const inkFlushAll=()=>{ for(const p of INK_LIVE.values()) p.flush(); };
document.addEventListener("visibilitychange",()=>{ if(document.hidden) inkFlushAll(); });
window.addEventListener("pagehide",inkFlushAll); window.addEventListener("hashchange",inkFlushAll);

/* a touch screen large enough to write on: an iPad, not a phone or a laptop */
const inkTablet=()=>matchMedia("(any-pointer:coarse)").matches&&Math.min(innerWidth,innerHeight)>=600;
/* the writing pad for one hearing */
function inkPad(c,x){
  return inkSurface({title:c.no,view:inkTablet()?"full":"inline",half:t("ސްކްރިޕްޓާއެކު","With the script"),key:"ink_"+x.id,owner:c.id,count:()=>+x.inkPages||0,pdf:pages=>inkPdf(inkName(c,x),pages),
    setCount:async n=>{ x.inkPages=n; const k=c.hearings.findIndex(y=>y.id===x.id); if(k>=0){ c.hearings[k]=x; await saveCase(c); } }});
}
/* how far ahead of its last known place the line is drawn, in ms: kept on this device, since it depends on the screen */
let INK_LEAD=null;
const inkLead=v=>{ if(v!=null){ INK_LEAD=v; try{ localStorage.setItem("inkLead",v); }catch(_){} } if(INK_LEAD==null){ let k=null; try{ k=localStorage.getItem("inkLead"); }catch(_){} INK_LEAD=[0,20,36,55].includes(+k)&&k!=null?+k:36; } return INK_LEAD; };
/* a pad. o: key (its pages are key_0, key_1 …), owner (kept with each page), count() and setCount(n) for the number of pages, pdf(pages).
   One pen stroke at a time, whatever else touches the glass: a palm or a finger never ends it, and nothing scrolls while the pen is
   writing; just after it, a finger has to move further before the page follows.
   o.view: "inline" in its place on the page, "full" the whole screen, "half" half of it with the page beside or above, "min" one bar at
   the foot. o.title, o.half (name of the half-screen button) and o.done (label and what it does) are for the bar on top. */
function inkSurface(o){
  let pages=[[]], tool="pen", color=0, size=0, timer=null, first=0, undo=[], width=0, redraw=new Set(), raf=0;
  let pen=null;          /* the stroke being written: {id, i, r: the page's place on the screen, s: stroke, or erase:true} */
  const tip=h("canvas",{class:"ink-tip"}); let tipG=null;
  let hint=null;         /* shown on an empty first page; the bar above keeps its height, so the page never shifts under the pen */
  let touch=null, lastPen=-1e9, glide=0;
  const dirty=new Set(), canv=[], near=new Set();
  const scroller=h("div",{class:"ink-scroll"}), status=h("span",{class:"sm mut ink-status",role:"status"});
  const scaleOf=cv=>cv.width/INK_W;
  /* a page far from view gives its picture back: an iPad has little room for them, and shows blank pages when it runs out */
  const ratio=()=>Math.min(2,window.devicePixelRatio||1,1600/width);
  const fit=i=>{ const cv=canv[i], r=ratio(); cv.style.width=width+"px"; cv.style.height=(width*INK_H/INK_W)+"px";
    const w=near.has(i)?Math.round(width*r):0, ht=near.has(i)?Math.round(width*r*INK_H/INK_W):0; if(cv.width!==w||cv.height!==ht){ cv.width=w; cv.height=ht; return true; } return false; };
  const draw=i=>{ if(near.has(i)) inkRender(canv[i],pages[i],scaleOf(canv[i])); };
  const drawSoon=i=>{ redraw.add(i); if(!raf) raf=requestAnimationFrame(()=>{ raf=0; const L=[...redraw]; redraw.clear(); L.forEach(draw); }); };
  const wake=i=>{ if(!near.has(i)){ near.add(i); fit(i); draw(i); } };
  const seen=new IntersectionObserver(L=>{ for(const e of L){ const i=+e.target.dataset.i; if(e.isIntersecting) wake(i); else if(near.has(i)&&!(pen&&pen.i===i)){ near.delete(i); fit(i); } } },{root:scroller,rootMargin:"60% 0px"});

  const save=async()=>{ clearTimeout(timer); timer=null; first=0; const L=[...dirty]; dirty.clear(); if(!L.length) return;
    await Promise.all(L.map(i=>putDocText(o.key+"_"+i,o.owner,inkEncode(pages[i]),[])));
    if(o.count()!==pages.length) await o.setCount(pages.length);
    if(!timer) R(status,L.some(i=>UNSAVED.has("doc_"+o.key+"_"+i))?t("އަދި ރައްކާނުވޭ","Not saved yet"):t("ރައްކާވެއްޖެ ","Saved ")+fT(new Date())); };
  /* stored in a pause of the writing, never in the middle of a stroke, and at least every fifteen seconds */
  const later=i=>{ dirty.add(i); const now=Date.now(); if(!timer) R(status,t("ލިޔަމުން…","Writing…")); if(!first) first=now;
    clearTimeout(timer); timer=setTimeout(tryStore,now-first>15000?50:2000); };
  const tryStore=()=>{ if(pen) timer=setTimeout(tryStore,200); else save(); };
  const snap=i=>{ undo.push({i,s:pages[i].slice()}); if(undo.length>60) undo.shift(); };

  const pt=(e,p)=>[(e.clientX-p.r.left)/p.r.width*INK_W,(e.clientY-p.r.top)/p.r.height*INK_H,e.pointerType==="pen"?e.pressure:0.5];
  const eraseTo=q=>{ const i=pen.i, a=pen.at||q, L=pages[i].filter(s=>!inkHit(s,a,q,14)); pen.at=q; if(L.length!==pages[i].length){ if(!pen.cut){ snap(i); pen.cut=true; } pages[i]=L; drawSoon(i); } };
  const add=e=>{ const q=pt(e,pen); if(pen.erase) return eraseTo(q);
    const H=pen.h; if(e.timeStamp>H[H.length-1][2]){ H.push([q[0],q[1],e.timeStamp]); if(H.length>40) H.shift(); }
    const P=pen.s.p, a=P[P.length-1]; if(Math.hypot(a[0]-q[0],a[1]-q[1])<1) return;
    q[2]=q[2]>0?a[2]*0.6+q[2]*0.4:a[2];                     /* pressure changes little by little, so the line has no knots */
    P.push(q); };
  /* While the pen is down the line is drawn on a small clear sheet lying over that part of the page, and goes on to the page when the pen is
     lifted or reaches the edge of the sheet: an iPad takes far longer to show a change to a whole page than to a small sheet. The sheet
     also shows where the pen is about to be (LEAD ms ahead), because the screen shows everything a moment late; that part is never kept. */
  const TILE=360, EDGE=70;
  const place=()=>{ const P=pen.s.p, css=width/INK_W, r=ratio(), z=P[P.length-1], w=Math.round(TILE*r); if(tip.width!==w||!tipG){ tip.width=tip.height=w; tipG=tip.getContext("2d"); }
    pen.x=Math.round(z[0]*css-TILE/2); pen.y=Math.round(z[1]*css-TILE/2); pen.from=P.length; const wrap=canv[pen.i].parentNode; if(tip.parentNode!==wrap) wrap.appendChild(tip); tip.style.transform="translate("+pen.x+"px,"+pen.y+"px)"; tip.style.visibility="visible"; };
  /* what is final goes on to the page: the steps not yet there */
  const settle=()=>{ const g=inkCtx(canv[pen.i]), k=scaleOf(canv[pen.i]); for(let i=Math.max(1,pen.from);i<pen.s.p.length;i++) inkStep(g,pen.s,i,k); pen.from=pen.s.p.length; };
  const live=e=>{ const P=pen.s.p, z=P[P.length-1], css=width/INK_W, r=ratio(), S=css*r, x=z[0]*css-pen.x, y=z[1]*css-pen.y;
    if(x<EDGE||y<EDGE||x>TILE-EDGE||y>TILE-EDGE||P.length-pen.from>150){ settle(); place(); }
    tipG.setTransform(1,0,0,1,0,0); tipG.clearRect(0,0,tip.width,tip.height); tipG.setTransform(1,0,0,1,-pen.x*r,-pen.y*r);
    for(let i=Math.max(1,pen.from);i<P.length;i++) inkStep(tipG,pen.s,i,S);
    const A=ahead(e), f=A.length?A[0]:null, a=P.length>1?inkMid(P[P.length-2],z):[z[0]-0.3,z[1]-0.3];
    inkPen(tipG,pen.s,z[2],S); tipG.moveTo(a[0]*S,a[1]*S); if(f) tipG.quadraticCurveTo(z[0]*S,z[1]*S,(z[0]+f[0])/2*S,(z[1]+f[1])/2*S); else tipG.lineTo(z[0]*S,z[1]*S); for(const q of A) tipG.lineTo(q[0]*S,q[1]*S); tipG.stroke(); };
  /* the points the pen is about to pass: the iPad's own guess where it reaches far enough, else the present speed carried on along the present bend */
  const ahead=e=>{ const lead=inkLead(), H=pen.h, z=H[H.length-1]; if(!lead||H.length<3) return [];
    const L=e.getPredictedEvents?e.getPredictedEvents().filter(v=>v.timeStamp>z[2]&&v.timeStamp-z[2]<=lead+4):[];
    if(L.length&&L[L.length-1].timeStamp-z[2]>=lead*0.6) return L.map(v=>pt(v,pen));
    let m=H.length-1, o=0; while(m>0&&z[2]-H[m][2]<12) m--; o=m; while(o>0&&H[m][2]-H[o][2]<12) o--;
    const M=H[m], O=H[o], d1=z[2]-M[2], d0=M[2]-O[2]; if(d1<4||d0<4||d1>60) return [];
    const v1=Math.hypot(z[0]-M[0],z[1]-M[1])/d1, v0=Math.hypot(M[0]-O[0],M[1]-O[1])/d0; if(v1<0.05) return [];
    const g=Math.atan2(z[1]-M[1],z[0]-M[0]); let turn=v0?g-Math.atan2(M[1]-O[1],M[0]-O[0]):0; turn=Math.atan2(Math.sin(turn),Math.cos(turn));
    if(Math.abs(turn)>1.2) return [];                        /* a sharp corner: no guess until the new direction is clear */
    const bend=turn/((d0+d1)/2), n=Math.max(1,Math.round(lead/6)), dt=lead/n; let v=v1*Math.min(1,v0?Math.pow(v1/v0,0.5):1), w=g+bend*d1/2, x=z[0], y=z[1], far=0; const out=[];
    for(let k=0;k<n;k++){ w+=bend*dt*Math.pow(0.85,k); const st=Math.min(v*dt,60-far); if(st<=0) break; far+=st; x+=Math.cos(w)*st; y+=Math.sin(w)*st; out.push([x,y]); }
    return out; };
  /* how often the screen is redrawn while the pen writes. In Low Power Mode an iPad halves it, and every line trails: said once */
  let gaps=[], told=false; const beat=was=>requestAnimationFrame(now=>{ if(!pen) return; if(was) gaps.push(now-was); beat(now); });
  const slow=()=>{ if(told||gaps.length<60||tool!=="pen") return; const m=gaps.slice().sort((a,b)=>a-b)[gaps.length>>1]; gaps=[]; if(m>28&&m<45&&matchMedia("(any-pointer:coarse)").matches){ told=true; toast(t("މި އައިޕެޑުން ސްކްރީން ދައްކަނީ މަޑުންނެވެ. ލޯ ޕަވަރ މޯޑު އޮންކޮށްފައިވާނަމަ، އެ ނިވާލައްވާ.","This iPad is redrawing slowly, so the line trails. If Low Power Mode is on, turn it off (Settings, Battery).")); } };
  /* the stroke is done: kept whole, however it ended */
  const finish=()=>{ if(!pen) return; const p=pen, cv=canv[p.i]; if(!p.erase) settle(); pen=null; lastPen=performance.now();
    if(p.erase){ if(p.cut) later(p.i); return; }
    snap(p.i); inkTail(inkCtx(cv),p.s,scaleOf(cv)); tip.style.visibility="hidden"; pages[p.i].push(p.s); later(p.i); slow();
    if(p.i===pages.length-1&&p.s.p.some(q=>q[1]>INK_H-INK_LINE*2)) newPage(false); };
  /* a finger moves the page; when the pad has no further to go, the screen behind it moves */
  const move=d=>{ const y=scroller.scrollTop; scroller.scrollTop=y-d; const rest=d+(scroller.scrollTop-y); if(Math.abs(rest)>=1&&pad.dataset.view==="inline"&&scroller.closest("#view")) window.scrollBy(0,-rest); };
  const stopTouch=()=>{ touch=null; cancelAnimationFrame(glide); };
  const palm=e=>pen||Math.max(e.width||0,e.height||0)>50;

  const addCanvas=i=>{
    const cv=h("canvas",{class:"ink-page","data-i":String(i),"aria-label":t("ލިޔާ ސަފުހާ ","Writing page ")+(i+1)});
    scroller.appendChild(h("div",{class:"ink-wrap"},cv,h("span",{class:"ink-no"},String(i+1)))); canv[i]=cv; fit(i); if(i===0) wake(0); seen.observe(cv);
    /* the iPad's own gestures (Scribble, double-tap zoom, the magnifier) stay out of the page */
    for(const n of ["touchstart","touchmove","touchend"]) cv.addEventListener(n,e=>{ if(e.cancelable) e.preventDefault(); },{passive:false});
    cv.addEventListener("pointerdown",e=>{
      if(e.pointerType==="touch"){ cancelAnimationFrame(glide); if(touch||palm(e)) return; touch={id:e.pointerId,y:e.clientY,y0:e.clientY,on:false,far:performance.now()-lastPen<500?30:8,v:0,at:e.timeStamp}; try{ cv.setPointerCapture(e.pointerId); }catch(_){} return; }
      if(e.pointerType==="mouse"&&e.button!==0) return;
      e.preventDefault(); finish(); stopTouch(); wake(i); if(hint){ hint.remove(); hint=null; } try{ cv.setPointerCapture(e.pointerId); }catch(_){}
      pen={id:e.pointerId,i,r:cv.getBoundingClientRect()}; const q=pt(e,pen);
      if(tool==="erase"||(e.buttons&32)){ pen.erase=true; eraseTo(q); return; }
      if(!(q[2]>0)) q[2]=0.25;
      pen.s={c:color,w:INK_SIZES[size],p:[q]}; pen.h=[[q[0],q[1],e.timeStamp]]; place(); live(e); beat(0); });
    cv.addEventListener("pointermove",e=>{
      if(pen&&e.pointerId===pen.id){ e.preventDefault(); const L=e.getCoalescedEvents?e.getCoalescedEvents():[]; for(const ev of (L.length?L:[e])) add(ev); if(pen.s) live(e); return; }
      if(!touch||e.pointerId!==touch.id) return;
      if(palm(e)){ stopTouch(); return; }
      if(!touch.on){ if(Math.abs(e.clientY-touch.y0)<touch.far) return; touch.on=true; touch.y=e.clientY; touch.at=e.timeStamp; return; }
      const d=e.clientY-touch.y, dt=Math.max(1,e.timeStamp-touch.at); touch.v=touch.v*0.6+(d/dt)*0.4; touch.y=e.clientY; touch.at=e.timeStamp; move(d); });
    const end=e=>{ if(pen&&e.pointerId===pen.id){ if(e.type==="pointerup") add(e); finish(); return; }
      if(!touch||e.pointerId!==touch.id) return; const T=touch; touch=null; if(!T.on||e.type!=="pointerup"||e.timeStamp-T.at>80) return;
      let v=T.v, was=performance.now(); const go=now=>{ const dt=Math.min(40,now-was); was=now; move(v*dt); v*=Math.pow(0.996,dt); if(Math.abs(v)>0.03&&scroller.isConnected) glide=requestAnimationFrame(go); }; glide=requestAnimationFrame(go); };
    for(const n of ["pointerup","pointercancel","lostpointercapture"]) cv.addEventListener(n,end);
    cv.addEventListener("contextmenu",e=>e.preventDefault());
  };
  const newPage=(go=true)=>{ pages.push([]); addCanvas(pages.length-1); later(pages.length-1); if(go) canv[pages.length-1].scrollIntoView({behavior:"smooth",block:"nearest"}); };

  /* the toolbar */
  const btn=(label,fn,title)=>{ const b=h("button",{type:"button",class:"btn sm",title:title||null},label); b.onclick=fn; return b; };
  const toolBtns={};
  const setTool=k=>{ tool=k; Object.entries(toolBtns).forEach(([n,b])=>{ b.classList.toggle("on",n===k); b.setAttribute("aria-pressed",String(n===k)); }); };
  toolBtns.pen=btn(t("ގަލަން","Pen"),()=>setTool("pen")); toolBtns.erase=btn(t("ފޮހެލި","Eraser"),()=>setTool("erase"),t("ލިޔުމެއްގެ މައްޗަށް ގަލަން ދަމާލުމުން ފޮހެވޭނެ","Run the pencil over a stroke to remove it"));
  const dots=INK_COLORS.map((col,k)=>{ const b=h("button",{type:"button",class:"ink-dot"+(k===0?" on":""),style:"background:"+col,"aria-label":[t("ކަޅު","Black"),t("ނޫ","Blue"),t("ރަތް","Red")][k]}); b.onclick=()=>{ color=k; setTool("pen"); dots.forEach(d=>d.classList.toggle("on",d===b)); }; return b; });
  const sz=INK_SIZES.map((v,k)=>{ const b=h("button",{type:"button",class:"btn sm ink-size"+(k===0?" on":""),"aria-label":[t("ހިތި","Fine"),t("ފަލަ","Thick")][k]},h("span",{style:"display:inline-block;width:18px;height:"+(k?5:2)+"px;background:currentColor;border-radius:3px"})); b.onclick=()=>{ size=k; sz.forEach(d=>d.classList.toggle("on",d===b)); }; return b; });
  const undoB=btn(t("ފަހަތަށް","Undo"),()=>{ const u=undo.pop(); if(!u) return; pages[u.i]=u.s; draw(u.i); later(u.i); });
  const pageB=btn(t("އާ ސަފުހާ","New page"),()=>newPage(true));
  const pdfB=btn(t("ޕީޑީއެފް","PDF"),()=>o.pdf(pages));
  const leadS=h("select",{class:"inp ink-lead","aria-label":t("ގަލަމާ ކައިރިކުރުން","How closely the ink follows the pen"),onchange:e=>inkLead(+e.target.value)},[[0,"ގަލަން: އާންމު","Pen: exact"],[20,"ގަލަން: ކައިރި","Pen: close"],[36,"ގަލަން: ވަރަށް ކައިރި","Pen: closer"],[55,"ގަލަން: އެންމެ ކައިރި","Pen: closest"]].map(([v,dv,en])=>h("option",{value:String(v)},t(dv,en)))); leadS.value=String(inkLead());
  setTool("pen");
  const bar=h("div",{class:"bar ink-bar"},toolBtns.pen,toolBtns.erase,h("span",{class:"ink-sep"}),...dots,h("span",{class:"ink-sep"}),...sz,h("span",{class:"ink-sep"}),undoB,pageB,pdfB,leadS);
  /* how much of the screen the notes take */
  const VIEWS=[["full","މުޅި ސްކްރީން","Full screen"],["half","",""],["min","ކުޑަކުރުން","Minimize"]];
  const viewBtn={}; VIEWS.forEach(([k,dv,en])=>viewBtn[k]=btn(k==="half"?o.half||t("ދެބައިކުޅަ އެއްބައި","Half screen"):t(dv,en),()=>setView(k)));
  const inl=btn(t("ކުޑަކުރުން","Minimize"),()=>setView("inline"));
  const head=h("div",{class:"ink-head"},h("b",{class:"ink-title",dir:"auto"},o.title||t("ނޯޓު","Notes")),status,h("div",{class:"bar ink-views"},viewBtn.half,viewBtn.min,inl,viewBtn.full,o.done?h("button",{type:"button",class:"btn sm dk",onclick:()=>o.done.run()},o.done.label):null));
  const pad=h("div",{class:"inkpad"},head,bar,scroller), tablet=o.view!=="inline";
  const setView=v=>{ finish(); pad.className="inkpad v-"+v; pad.dataset.view=v; for(const k in viewBtn) viewBtn[k].hidden=k===v||(!tablet&&k!=="full"); inl.hidden=tablet||v==="inline"; refit(); };
  pad.setView=setView;
  pad.flush=()=>{ finish(); return save(); };
  pad.empty=()=>!pages.some(p=>p.length);

  /* load what was written before, then fit the pages to the width */
  const start=async()=>{ let L; try{ const was=INK_LIVE.get(o.key); if(was&&was!==pad) await was.flush(); INK_LIVE.set(o.key,pad); L=await inkLoad(o.key,o.count()); }catch(e){ console.warn(e); tools(false); const again=h("button",{class:"btn sm",type:"button",onclick:()=>{ again.disabled=true; start(); }},t("އަލުން މަސައްކަތްކުރުން","Try again")); R(status); R(scroller,h("div",{class:"note",role:"alert"},INK_UNREAD()," ",again)); return; }
    tools(true); R(scroller); if(L.length) pages=L; width=widthNow(); pages.forEach((_,i)=>addCanvas(i));
    if(!o.count()){ hint=h("div",{class:"ink-hint"},t("ގަލަމުން ލިޔުއްވާ. އިނގިލިން ސްކްރޯލްކުރެވޭނެ.","Write with the pencil; a finger scrolls.")); canv[0].parentNode.appendChild(hint); } };
  const widthNow=()=>Math.min(1120,Math.max(200,scroller.clientWidth-(pad.dataset.view==="inline"?16:8)));
  const tools=on=>bar.querySelectorAll("button").forEach(b=>b.disabled=!on);   /* no writing until the earlier pages are here */
  /* only a new width needs the pages drawn again, and never under the pen */
  let rw=null; setView(o.view||"inline"); tools(false); start();
  function refit(){ clearTimeout(rw); if(pen){ rw=setTimeout(refit,200); return; } const w=widthNow(); if(!canv.length||!scroller.clientWidth||Math.abs(w-width)<2) return;
    const y=scroller.scrollTop*w/width; width=w; canv.forEach((cv,i)=>{ if(fit(i)) draw(i); }); scroller.scrollTop=y; }
  new ResizeObserver(()=>{ clearTimeout(rw); rw=setTimeout(refit,120); if(!pad.isConnected&&INK_LIVE.get(o.key)===pad){ save(); INK_LIVE.delete(o.key); seen.disconnect(); } }).observe(scroller);
  return pad;
}

/* the pages as a PDF, one page each */
const inkName=(c,x)=>DVU("ނޯޓު")+" "+(c.no||"")+" "+isoD(D(x.at));
async function inkPdf(name,pages){
  if(!pages.some(p=>p.length)){ toast(t("ލިޔެފައި އެއްވެސް އެއްޗެއް ނެތް.","Nothing written yet.")); return; }
  if(!window.PDFLib) await loadScript("lib/pdf-lib.min.js");
  const doc=await PDFLib.PDFDocument.create(), cv=document.createElement("canvas"), s=1.2; cv.width=INK_W*s; cv.height=INK_H*s;
  for(const p of pages){ if(!p.length) continue; inkRender(cv,p,s); const img=await doc.embedPng(cv.toDataURL("image/png")); const pg=doc.addPage([595,842]); pg.drawImage(img,{x:0,y:0,width:595,height:842}); }
  const bytes=await doc.save();
  await saveBlobAs(name+".pdf",new Blob([bytes],{type:"application/pdf"}));
}
/* a small record's writing as a picture, cut off below the last line written */
function inkPicture(key,n){
  const box=h("div",{class:"ink-pic",role:"img","aria-label":t("ގަލަމުން ލިޔެފައިވާ ނޯޓެއް","A handwritten note")});
  inkLoad(key,n).then(L=>{ for(const p of L){ if(!p.length) continue; let low=0; p.forEach(s=>s.p.forEach(q=>{ if(q[1]>low) low=q[1]; }));
      const H=Math.min(INK_H,Math.ceil((low+20)/INK_LINE)*INK_LINE+8), s=1.4, cv=h("canvas"); cv.width=INK_W*s; cv.height=H*s; inkRender(cv,p,s); box.appendChild(cv); } })
    .catch(e=>{ console.warn(e); R(box,h("div",{class:"note"},INK_UNREAD())); });
  return box;
}

/* reading the notes again, from the hearings list */
async function inkView(c,x){
  let pages; try{ pages=await inkLoad("ink_"+x.id,x.inkPages); }catch(e){ console.warn(e); toast(INK_UNREAD()); return; }
  const box=h("div",{class:"ink-view"});
  openModal(mhead(t("އަޑުއެހުމުގެ ނޯޓު","Hearing notes"),c.no+" · "+fDT(x.at)),
    h("div",{class:"bar"},h("button",{class:"btn sm",type:"button",onclick:()=>inkPdf(inkName(c,x),pages)},t("ޕީޑީއެފް ޑައުންލޯޑުކުރުން","Download as PDF")),h("button",{class:"btn sm",type:"button",onclick:()=>runHearing(c.id,x.id)},t("އިތުރަށް ލިޔުން","Write more"))),box);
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
