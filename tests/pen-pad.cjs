/* Writing with the pencil on an iPad mini: a palm before, during or after a stroke never ends it, marks the page or moves it; a stroke the
   system cuts short is kept; a finger scrolls; nothing redraws under the pen; the eraser takes a stroke crossed between its points; full pages stay quick;
   the line is the same when read again; My notes is written with the pen, kept, shown, deleted and put in the backup. */
const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch(); const ctx=await b.newContext({...devices['iPad Mini'],viewport:{width:744,height:1133},screen:{width:744,height:1133}}); const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&errs.push(m.text()));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(()=>{ window.W=ms=>new Promise(r=>setTimeout(r,ms));
  window.ev=(cv,type,x,y,o={})=>{ const r=cv.getBoundingClientRect(); return cv.dispatchEvent(new PointerEvent(type,Object.assign({pointerId:7,pointerType:"pen",clientX:r.left+x,clientY:r.top+y,pressure:.5,buttons:type==="pointerup"?0:1,bubbles:true,cancelable:true},o))); };
  window.palm=(cv,type,x,y,o={})=>ev(cv,type,x,y,Object.assign({pointerId:21,pointerType:"touch",width:20,height:20},o));
  window.wave=(cv,x,y,n=20,between)=>{ ev(cv,"pointerdown",x,y,{pressure:0}); for(let i=1;i<n;i++){ ev(cv,"pointermove",x-i*8,y+Math.sin(i)*9); if(between&&i===(n>>1)) between(); } ev(cv,"pointerup",x-n*8,y,{pressure:0}); };
  window.btn=(re,el)=>[...(el||document).querySelectorAll("button")].find(x=>re.test(x.textContent)); });
const r=await p.evaluate(async()=>{ const o={}, $=s=>document.querySelector(s); Store.settings.lang="en"; await loadSamples(); Store.note=null;
  const c=Store.cases.find(c=>c.type==="trial"); c.hearings.push({id:"pp1",kind:"trial",at:isoDT(new Date()),status:"sched"}); await saveCase(c); await runHearing(c.id,"pp1"); await W(600);
  const cv=$(".ink-page"), sc=$(".ink-scroll"), strokes=async(i=0)=>{ const d=await getDocText("ink_pp1_"+i); return inkDecode(d&&d.text); };
  o.top=cv.getBoundingClientRect().top;
  /* the palm lands and lifts in the middle of a stroke */
  wave(cv,500,120,20,()=>{ palm(cv,"pointerdown",300,400); palm(cv,"pointermove",300,380); palm(cv,"pointerup",300,380); });
  /* the palm is there first, a big one, and moves while the pen writes */
  palm(cv,"pointerdown",300,500); palm(cv,"pointermove",300,490); wave(cv,500,180,20,()=>palm(cv,"pointermove",300,300)); palm(cv,"pointermove",300,200); palm(cv,"pointerup",300,200);
  await W(700); palm(cv,"pointerdown",300,600,{width:80,height:70}); palm(cv,"pointermove",300,300,{width:80,height:70}); palm(cv,"pointerup",300,300,{width:80,height:70});
  o.still=sc.scrollTop===0;
  /* the system takes the pen away; a new stroke starts without the last one's end */
  ev(cv,"pointerdown",500,240); for(let i=1;i<9;i++) ev(cv,"pointermove",500-i*8,240); ev(cv,"pointercancel",430,240);
  ev(cv,"pointerdown",500,300); for(let i=1;i<9;i++) ev(cv,"pointermove",500-i*8,300); wave(cv,500,340);
  await W(2500); o.top=cv.getBoundingClientRect().top-o.top; const S=await strokes(); o.kept=S.length; o.points=S.map(s=>s.p.length).join(); o.pressure=Math.max(...S[0].p.map(q=>q[2]))<=.5&&S[0].p[0][2]<.3;
  /* the same line again from the record */
  const a=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data.slice(), t2=document.createElement("canvas"); t2.width=cv.width; t2.height=cv.height; inkRender(t2,S,t2.width/INK_W); const z=t2.getContext("2d").getImageData(0,0,cv.width,cv.height).data; let diff=0; for(let i=0;i<a.length;i+=4) if(Math.abs(a[i]-z[i])>90) diff++; o.sameLine=diff;
  /* a finger scrolls, and the page glides on */
  $('#mbox .inkpad').setView('half'); await W(300); const f=(type,y,at)=>{ const e=new PointerEvent(type,{pointerId:31,pointerType:"touch",clientX:300,clientY:y,width:20,height:20,bubbles:true}); cv.dispatchEvent(e); };
  f("pointerdown",800); for(let i=1;i<=6;i++){ await W(12); f("pointermove",800-i*15); } f("pointerup",710); const at=sc.scrollTop; await W(500); o.scrolled=at>=60&&at<110&&sc.scrollTop>at; sc.scrollTop=0; $('#mbox .inkpad').setView('full'); await W(300);
  /* a save, another case's save and a turn of the bar while the pen is down leave the stroke whole */
  ev(cv,"pointerdown",500,400); for(let i=1;i<6;i++) ev(cv,"pointermove",500-i*8,400); const same=document.querySelector(".ink-page")===cv; emit(); await W(2400); for(let i=6;i<12;i++) ev(cv,"pointermove",500-i*8,400); ev(cv,"pointerup",400,400); await W(2400);
  const S2=await strokes(); o.held=same&&$(".ink-page")===cv&&S2.length===S.length+1&&S2.at(-1).p.length>=11;
  /* eraser between two far points; undo brings it back */
  ev(cv,"pointerdown",100,460); ev(cv,"pointermove",600,460); ev(cv,"pointerup",600,460); btn(/^Eraser$/).click(); ev(cv,"pointerdown",350,440); ev(cv,"pointermove",350,480); ev(cv,"pointerup",350,480); await W(2400); const n1=(await strokes()).length; btn(/^Undo$/).click(); await W(2400); o.erase=n1-S2.length+"/"+((await strokes()).length-S2.length); btn(/^Pen$/).click();
  /* a full page: writing and erasing stay quick */
  const long=[]; for(let k=0;k<450;k++) long.push({c:0,w:2.2,p:Array.from({length:40},(_,i)=>[900-(k%15)*55-i,130+Math.floor(k/15)*40+Math.sin(i)*9,.5])}); await putDocText("ink_pp1_0",c.id,inkEncode(long),[]); for(let i=1;i<14;i++) await putDocText("ink_pp1_"+i,c.id,inkEncode(long.slice(0,20)),[]);
  c.hearings.find(x=>x.id==="pp1").inkPages=14; closeModal(); await W(200); await runHearing(c.id,"pp1"); await W(900); const cs=[...document.querySelectorAll(".ink-page")]; o.pages=cs.length; o.live=cs.filter(x=>x.width>0).length;
  let t=performance.now(); for(let k=0;k<20;k++) wave(cs[0],500,300+k*5); o.write=(performance.now()-t)/400; btn(/^Eraser$/).click(); t=performance.now(); wave(cs[0],600,300,60); o.eraseMs=(performance.now()-t)/60;
  $(".ink-scroll").scrollTop=1e6; await W(500); const lastC=cs[13], d=lastC.width?lastC.getContext("2d").getImageData(0,0,lastC.width,Math.min(400,lastC.height)).data:[]; let ink=0; for(let i=0;i<d.length;i+=4) if(d[i]<70) ink++; o.lastDrawn=ink>200; o.firstFreed=cs[0].width===0;
  btn(/^Pen$/).click(); wave(lastC,500,200); $("#mbox .inkpad").flush(); closeModal(); await W(400); o.onClose=(await strokes(13)).length; o.gone=!INK_LIVE.has("ink_pp1"); return o; });
/* the notepad's sizes, and the ink under the tip before the pen is lifted */
r.view=await p.evaluate(async()=>{ const o={}, $=s=>document.querySelector(s), c=Store.cases.find(c=>c.type==="trial"); c.hearings.push({id:"pp2",kind:"trial",at:isoDT(new Date()),status:"sched"}); await saveCase(c); await runHearing(c.id,"pp2"); await W(500);
  const pad=$("#mbox .inkpad"), cv=$(".ink-page"), box=()=>pad.getBoundingClientRect(), hit=(x,y)=>document.elementFromPoint(x,y), script=()=>{ const s=$("#mbox .row>.col2"), q=s.getBoundingClientRect(), e=hit(q.left+q.width/2,Math.max(q.top,130)+60); return !!e&&s.contains(e); };
  o.full=pad.dataset.view==="full"&&box().height===innerHeight&&box().width===innerWidth&&!script(); o.page=cv.getBoundingClientRect().width/innerWidth;
  /* a dot, and the last bit of a line, are on the screen at once */
  const dark=t=>{ const d=t.getContext("2d").getImageData(0,0,t.width,t.height).data; let n=0; for(let i=3;i<d.length;i+=4) if(d[i]>90) n++; return n; }, tip=()=>$(".ink-tip");
  ev(cv,"pointerdown",400,300); o.dot=tip().style.visibility==="visible"&&dark(tip())>1; /* the leftmost ink on the sheet, across the page */
  const reach=()=>{ const g=tip(), d=g.getContext("2d").getImageData(0,0,g.width,g.height).data; let x=1e9; for(let i=3;i<d.length;i+=4) if(d[i]>90) x=Math.min(x,((i-3)/4)%g.width); return g.getBoundingClientRect().left-cv.getBoundingClientRect().left+x*360/g.width; };
  inkLead(0); let x=400; const go=async n=>{ for(let i=0;i<n;i++){ await W(9); x-=5; ev(cv,"pointermove",x,300); } }; await go(8); o.exact=Math.abs(reach()-x); inkLead(36); await go(4); o.lead=x-reach();
  /* a corner: no guess past it. Along a long line the sheet moves on */
  ev(cv,"pointermove",x,300); for(let i=1;i<=2;i++){ await W(9); ev(cv,"pointermove",x+i*9,300); } o.corner=dark(tip())>5; await go(12); o.moved=x-reach()>4&&x<330; const end=x; ev(cv,"pointerup",x,300);
  const pg=cv.getContext("2d"), k=cv.width/cv.getBoundingClientRect().width, ink=x=>{ const d=pg.getImageData(Math.round(x*k),Math.round(292*k),1,Math.round(16*k)).data; for(let i=0;i<d.length;i+=4) if(d[i]<120) return true; return false; }; o.kept=ink(end+3)&&!ink(end-6)&&[...Array(12)].every((_,i)=>ink(395-i*4));
 o.tipOff=tip().style.visibility==="hidden";
  btn(/^With the script$/).click(); await W(400); const q=cv.getBoundingClientRect(); o.half=script()&&box().height<innerHeight*.6; /* only the words and the pad; the tools stay on top, however far the script is scrolled */
  const seen=e=>!!e&&e.getClientRects().length>0; $("#mbox .row").scrollTop=400; await W(100); const tb=$("#mbox .ink-bar"); o.only=!seen($("#mbox h2"))&&!seen($("#mbox .hclock"))&&!seen($("#mbox .say-bar"))&&seen($("#mbox .steps .say"))&&!seen($("#mbox .col3 textarea"))&&getComputedStyle(tb).position==="static"&&tb.getBoundingClientRect().bottom<=$("#mbox .ink-scroll").getBoundingClientRect().top+1&&tb.getBoundingClientRect().height<60; $("#mbox .row").scrollTop=0; wave(cv,400,150,10); 
  btn(/^Minimize$/).click(); await W(300); o.min=script()&&box().height<70&&!!hit(...(b=>[b.left+b.width/2,b.top+b.height/2])(btn(/^Save$/).getBoundingClientRect())).closest("button");
  btn(/^Full screen$/).click(); await W(400); o.back=box().height===innerHeight; wave(cv,400,400,10); await pad.flush(); o.strokes=inkDecode((await getDocText("ink_pp2_0")).text).length; closeModal(); await W(300); return o; });
/* My notes with the pen */
r.notes=await p.evaluate(async()=>{ const o={}, $=s=>document.querySelector(s); location.hash="#notes"; for(let i=0;i<60&&!$(".nt-page");i++) await W(50);
  btn(/Write the answer/).click(); await W(400); const cv=$(".ink-page"); o.penFirst=!!cv; wave(cv,500,120); wave(cv,500,170); await W(2500); const id=Object.keys(courtNotes())[0]; o.asWritten=!!id&&courtNotes()[id].ink===1; emit(); await W(200); o.stays=$(".ink-page")===cv;
  wave(cv,500,220); btn(/^Save$/).click(); await W(600); o.shown=document.querySelectorAll(".ink-pic canvas").length; o.answered=answered({kind:"a",k:courtNotes()[id].q}); o.strokes=inkDecode((await getDocText("inkn_"+id+"_0")).text).length;
  o.texts=noteTexts(Store.settings).map(x=>x[0]).join()==="inkn_"+id+"_0";
  /* change it: the pen's page comes back; typing is there too */
  btn(/^Change$/).click(); await W(500); wave($(".ink-page"),500,300); btn(/By typing/).click(); await W(500); const ta=$(".nt-ed textarea"); ta.value="typed as well"; ta.dispatchEvent(new Event("input",{bubbles:true})); btn(/^Save$/).click(); await W(500);
  o.both=courtNotes()[id].t==="typed as well"&&courtNotes()[id].ink===1&&inkDecode((await getDocText("inkn_"+id+"_0")).text).length; o.one=Object.keys(courtNotes()).length;
  /* nothing written: nothing kept */
  NT.mode=""; btn(/Write the answer/).click(); await W(400); btn(/^Save$/).click(); await W(300); o.none=Object.keys(courtNotes()).length===1&&!$(".nt-ed"); return o; });
await p.screenshot({path:require('os').tmpdir()+'/pen-notes.png'});
r.after=await p.evaluate(async()=>{ const o={}, id=Object.keys(courtNotes())[0], $=s=>document.querySelector(s); let file=null; const sv=window.saveBlobAs; window.saveBlobAs=async(n,b)=>{ file=new File([b],n); }; await makeBackup(false); window.saveBlobAs=sv;
  Store.settings.lang="en"; NT.tab="mine"; viewNotes(); await W(500); let d=btn(/^Delete$/); d.click(); d.click(); await W(500); o.deleted=!Object.keys(courtNotes()).length&&!(await getDocText("inkn_"+id+"_0"));
  await restoreBackup(file); await W(300); o.restored=courtNotes()[id]&&inkDecode((await getDocText("inkn_"+id+"_0")).text).length; return o; });
r.wide=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
console.log(JSON.stringify(r)); console.log('errors',JSON.stringify(errs));
const n=r.notes, w=r.view, ok=w.full&&w.page>.95&&w.dot&&w.exact<4&&w.lead>6&&w.lead<45&&w.corner&&w.moved&&w.kept&&w.tipOff&&w.half&&w.only&&w.min&&w.back&&w.strokes===3&&r.top===0&&r.still&&r.kept===5&&r.pressure&&r.sameLine<60&&r.scrolled&&r.held&&r.erase==='0/1'&&r.pages===14&&r.live<6&&r.write<2&&r.eraseMs<8&&r.lastDrawn&&r.firstFreed&&r.onClose===21&&r.gone&&n.penFirst&&n.asWritten&&n.stays&&n.shown===1&&n.answered&&n.strokes===3&&n.texts&&n.both===4&&n.one===1&&n.none&&r.after.deleted&&r.after.restored===4&&r.wide<=0&&!errs.length;
await b.close(); process.exit(ok?0:1);})();
