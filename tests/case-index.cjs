/* Faster loading: the small judgment list (case-index.json) and the parts loaded on opening (case-data/) say exactly what the full
   lists say; Today and Precedents stay light; a search answers from the small list, then from inside the judgments; a judgment opens
   with its headnotes; when a part cannot be loaded the page says so and can try again. */
const {chromium}=require('playwright'), {execFileSync}=require('child_process'), path=require('path');
(async()=>{
const out={};
try{ execFileSync('node',[path.join(__dirname,'../tools/build_case_index.cjs'),'--check'],{stdio:'pipe'}); out.fresh=true; }catch(e){ out.fresh=String(e.stderr||e); }
const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:1366,height:900},acceptDownloads:false}); const p=await ctx.newPage();
const errs=[]; let fail=false, size={}; p.on('pageerror',e=>errs.push('PE '+e.message)); p.on('console',m=>{ if(m.type()==='error'&&!(fail&&/Failed to load resource/.test(m.text()))) errs.push('CE '+m.text()); });
p.on('response',r=>{ const u=new URL(r.url()).pathname; size[u]=(size[u]||0)+(+r.headers()['content-length']||0); });
const total=()=>Object.values(size).reduce((a,x)=>a+x,0);
await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready); await p.evaluate(async()=>{ Store.settings.lang="en"; await saveSettings(); });
size={}; await p.reload(); await p.waitForFunction(()=>Store.ready); await p.waitForTimeout(1200);
out.start=total()<3e6||size;
size={}; await p.evaluate(()=>{ location.hash="#prec"; }); await p.waitForSelector('#view .plist2 .pcase'); await p.waitForTimeout(500);
out.prec=total()<3.5e6&&!Object.keys(size).some(k=>/caselaw/.test(k))||size;
/* a card opens with its headnotes, from one small part */
size={}; const card=p.locator('#view .plist2 .pcase').first(); await card.locator('summary').first().click(); await card.locator('.pbody .btn').first().waitFor();
out.open=await card.evaluate(d=>d.querySelectorAll('.pbody').length===1&&/Headnotes \(\d+\)/.test(d.innerText)&&/Outcome:/.test(d.innerText)); out.openSize=total()<4e5||size;
/* the part cannot be loaded: the card says so, and opens at the next try */
fail=true; await ctx.route('**/case-data/*',r=>r.abort()); const c2=p.locator('#view .plist2 .pcase').nth(1); await c2.locator('summary').first().click(); await c2.locator('.pbody .note').waitFor();
await ctx.unroute('**/case-data/*'); fail=false; await c2.locator('summary').first().click(); await c2.locator('summary').first().click(); await c2.locator('.pbody .btn').first().waitFor(); out.retry=true;
/* search: first the small list, then inside the judgments, with the typed words kept */
await ctx.route('**/caselaw*.json',async r=>{ await new Promise(z=>setTimeout(z,900)); r.continue(); });
const q=p.locator('#view input[type=search]'); await q.fill('ފިންގަރޕްރިންޓް'); 
out.first=await p.evaluate(()=>/searching inside/.test(document.querySelector('#view .qfilters').parentNode.innerText));
await p.waitForFunction(()=>!/searching inside/.test(document.querySelector('#view .qfilters').parentNode.innerText),null,{timeout:20000});
out.full=await p.evaluate(()=>{ const w=terms(PS.q), N=PNOTES, L=[...LIBS.crim,...LIBS.civ].filter(c=>(c.court==="SC"||c.court==="HC")&&w.every(x=>(c._hay+" "+(N[c.id]?DVN([N[c.id].r,N[c.id].d,N[c.id].c].flat().join(" ")):"")).includes(x))).length;
  const n=parseInt(document.querySelector('#view .qfilters').parentNode.querySelector('.sm.mut').innerText); return n===L&&document.querySelector('#view input[type=search]').value===PS.q||[n,L]; });
/* the two agree, entry by entry */
out.same=await p.evaluate(async()=>{ const I=await loadCaseIndex(), bad=[]; const clean=c=>JSON.stringify(Object.keys(c).filter(k=>k[0]!=="_"&&k!=="line"&&c[k]!=="").sort().map(k=>[k,c[k]]));
  for(const k of ["crim","civ"]){ const L=await loadCaselaw(k); if(L.length!==I[k].length) bad.push(k+" length"); await Promise.all(I[k].map(fullCase));
    L.forEach((c,i)=>{ const d=I[k][i]; const s=d._subj; if(clean(c)!==clean(d)||subjOf(c).join()!==s.join()) bad.push(c.id); }); }
  return bad.length?bad.slice(0,5).concat(bad.length):true; });
out.errs=errs.slice(0,5);
const bad=Object.entries(out).filter(([k,v])=>k==='errs'?v.length:v!==true); console.log(JSON.stringify(out)); await b.close(); process.exit(bad.length?1:0);
})().catch(e=>{ console.error(e); process.exit(1); });
