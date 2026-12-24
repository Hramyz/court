// The main tabs must be reachable at every screen width: the top tabs or the bottom bar, never neither, never both.
const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(), out=[], errors=[];
 for(const lg of ["en","dv"]){ const p=await b.newPage(); p.on("pageerror",e=>errors.push(String(e)));
  await p.goto("http://127.0.0.1:8765/"); await p.waitForFunction(()=>Store.ready);
  await p.evaluate(async l=>{ Store.note=null; Store.settings.lang=l; await saveSettings(); location.hash="#today"; },lg); await p.waitForTimeout(400);
  for(const [w,h] of [[320,640],[390,844],[430,932],[667,375],[744,1133],[760,900],[761,900],[768,1024],[820,1180],[844,390],[900,430],[901,430],[932,430],[1000,700],[1024,768],[1280,800]]){
   await p.setViewportSize({width:w,height:h});
   const r=await p.evaluate(()=>{ const see=s=>[...document.querySelectorAll(s)].filter(e=>{ const r=e.getBoundingClientRect(); return r.width>8&&r.height>8&&r.top>=0&&r.bottom<=innerHeight+1&&r.left>=-1&&r.right<=innerWidth+1; }).length;
    return {top:see(".qnav .qn"),bar:see(".qtabs .qt"),all:document.querySelectorAll(".qnav .qn").length,names:see(".qnav .qn>span:not(.ct),.qtabs .qt>span:not(.ct)"),barAll:document.querySelectorAll(".qtabs .qt").length,over:document.documentElement.scrollWidth-innerWidth,
    cut:[...document.querySelectorAll(".qtabs .qt>span:not(.ct)")].filter(e=>e.getClientRects().length&&(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0||e.getBoundingClientRect().width>e.parentNode.getBoundingClientRect().width+1)).length}; });
   if(!((r.top===r.all&&!r.bar)||(r.bar===r.barAll&&!r.top))||r.names!==r.top+r.bar||r.over>0||r.cut||(r.bar&&r.barAll!==8)) out.push(lg+" "+w+"x"+h+" "+JSON.stringify(r)); }
  await p.close(); }
 console.log("bad:",out,"errors:",errors); await b.close(); process.exit(out.length||errors.length?1:0); })();
