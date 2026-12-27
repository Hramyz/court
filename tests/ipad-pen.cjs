const {chromium,devices}=require('playwright');
const OUT=require('path').join(require('os').tmpdir(),'ipad-pen-');
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({...devices['iPad Mini'],viewport:{width:744,height:1133},screen:{width:744,height:1133}});
const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(String(e))); p.on('console',m=>{if(m.type()==='error'&&!/caselaw\.json|404/.test(m.text()))errs.push('CE '+m.text())});
const cdp=await ctx.newCDPSession(p);
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{await loadSamples();}); await p.waitForTimeout(1500);
const rep={};
// overflow + small tap targets on each main page
for(const hsh of ['#today','#cases','#cal','#research','#remand','#stats','#settings']){
  await p.evaluate(h=>location.hash=h,hsh); await p.waitForTimeout(1200);
  rep[hsh]=await p.evaluate(()=>{ const vw=innerWidth; const over=document.documentElement.scrollWidth-vw;
    const small=[...document.querySelectorAll('button,a.btn,input[type=checkbox],select')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&r.top<innerHeight&&(r.height<36);}).map(e=>(e.textContent||e.getAttribute('aria-label')||e.className).trim().slice(0,20));
    return {overflowPx:over,smallTargets:small.length,ex:small.slice(0,4)}; });
  await p.screenshot({path:OUT+hsh.slice(1)+'.png'});
}
// hearing with real pen + finger input
const id=await p.evaluate(()=>Store.cases.find(c=>c.type==="trial"||c.group==="crim").id);
await p.evaluate(id=>{const c=Store.cases.find(c=>c.id===id); const x=addHearing?null:null; },id);
const hid=await p.evaluate(async id=>{const c=Store.cases.find(c=>c.id===id); c.hearings=c.hearings||[]; const x={id:"iph",at:new Date().toISOString().slice(0,16),kind:"trial"}; c.hearings.push(x); await saveCase(c); runHearing(id,"iph"); return "iph";},id);
await p.waitForTimeout(1200);
const box=await p.locator('.ink-page').first().boundingBox();
const pen=async(type,x,y)=>cdp.send('Input.dispatchMouseEvent',{type,x,y,button:'left',buttons:type==='mouseReleased'?0:1,clickCount:1,pointerType:'pen',force:0.6});
for(let s=0;s<3;s++){ const y0=box.y+120+s*60; await pen('mousePressed',box.x+300,y0); for(let k=1;k<=12;k++) await pen('mouseMoved',box.x+300+k*15,y0+(k%3)*4); await pen('mouseReleased',box.x+480,y0); }
await p.waitForTimeout(300);
const st1=await p.evaluate(()=>document.querySelector('.ink-scroll').scrollTop);
// finger drag upward should scroll, not draw
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+200,y:box.y+500}]});
for(let k=1;k<=8;k++) await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:box.x+200,y:box.y+500-k*30}]});
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
await p.waitForTimeout(1500);
rep.ink=await p.evaluate(async()=>{ const c=Store.cases.find(c=>(c.hearings||[]).some(x=>x.id==="iph")); const x=c.hearings.find(x=>x.id==="iph"); const r=await getDocText("ink_iph_0"); return {pages:x.inkPages,strokes:r?inkDecode(r.text).length:0,scrollTop:document.querySelector('.ink-scroll').scrollTop}; });
rep.ink.scrollBefore=st1;
await p.screenshot({path:OUT+'hearing-upright.png'});
// the script above the notes
await p.locator('#mbox .ink-views button').first().tap(); await p.waitForTimeout(400); await p.screenshot({path:OUT+'hearing-drawer.png'});
rep.drawer=await p.evaluate(()=>getComputedStyle(document.querySelector('.modal.hearing .col2')).display);
rep.under=await p.evaluate(()=>{ const q=document.querySelector('.modal.hearing .col2').getBoundingClientRect(), n=document.querySelector('.inkpad').getBoundingClientRect(); return q.top<n.top-200; });
await p.locator('#mbox .ink-views button').last().tap(); await p.waitForTimeout(300);
// rotate
await p.setViewportSize({width:1133,height:744}); await p.waitForTimeout(800); await p.screenshot({path:OUT+'hearing-landscape.png'});
rep.landscape=await p.evaluate(()=>{const m=document.querySelector('.modal.hearing .box').getBoundingClientRect(); return {w:Math.round(m.width),h:Math.round(m.height),inkW:Math.round(document.querySelector('.ink-page').getBoundingClientRect().width), over:document.documentElement.scrollWidth-innerWidth};});
await p.keyboard.press('Escape'); await p.waitForTimeout(600);
await p.evaluate(id=>{location.hash="#c-"+id+"/hear"},id); await p.waitForTimeout(1200); await p.screenshot({path:OUT+'case-landscape.png'});
await p.setViewportSize({width:744,height:1133}); await p.waitForTimeout(800); await p.screenshot({path:OUT+'case-upright.png'});
rep.thumb=await p.locator('.ink-tbtn').count();
console.log(JSON.stringify(rep,null,1)); console.log(JSON.stringify(errs)); await b.close();})();
