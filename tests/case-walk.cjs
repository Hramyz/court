// Every kind of case, from New case to closed: each hearing kind with each of its record buttons, and each stage with every section, in both languages
const {chromium}=require('playwright'), OF=4;
async function shard(b,SH,LG){ const p=await (await b.newContext({viewport:{width:1180,height:820},acceptDownloads:true})).newPage(); let where=''; const E=new Set(), N={cases:0,hearings:0,records:0};
  p.on('pageerror',e=>E.add(where+' :: '+e.message)); p.on('console',m=>{ if(m.type()==='error') E.add(where+' :: '+m.text().slice(0,160)); }); p.on('dialog',d=>d.accept('1').catch(()=>{}));
  await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready); await p.evaluate(async l=>{ Store.settings.lang=l; await saveSettings(); await loadRules(); },LG);
  const chk=async()=>{ const r=await p.evaluate(()=>(((document.querySelector('#modal.on')||document.querySelector('#view')).innerText.match(/.{0,40}(\bundefined\b|\bNaN\b|\[object|Invalid Date|\d+h 60m|Something went wrong|ސަފްހާ ދައްކާއިރު މައްސަލައެއް).{0,30}/)||[])[0])); if(r) E.add(where+' :: shows '+r); };
  const go=async h=>{ await p.evaluate(h=>{ location.hash=h; },h); await p.waitForTimeout(25); await chk(); };
  const types=(await p.evaluate(()=>Object.keys(TYPES).filter(k=>!TYPES[k].old))).filter((_,i)=>i%OF===SH);
  for(const ty of types){ where=ty; await go('#new'); await p.click(`[data-type=${ty}]`); await p.waitForFunction(()=>/^#c-/.test(location.hash)); const id=await p.evaluate(()=>location.hash.slice(3).split('/')[0]); N.cases++;
    await p.evaluate(async id=>{ const c=caseById(id); c.partyA='ނަމޫނާ އ'; c.partyB='ނަމޫނާ ބ'; c.title='ނަމޫނާ'; await saveCase(c); },id);
    for(const k of await p.evaluate(id=>hkOpts(caseById(id)).map(o=>o[0]),id)){ where=ty+' '+k;
      const snap=await p.evaluate(id=>JSON.stringify(caseById(id)),id), back=()=>p.evaluate(([id,s])=>{ closeModal(); Store.cases[Store.cases.findIndex(c=>c.id===id)]=JSON.parse(s); },[id,snap]);
      const open1=()=>p.evaluate(async([id,k])=>{ const c=caseById(id), x={id:uid(),kind:k,at:isoDT(new Date()),status:'sched'}; c.hearings.push(x); await saveCase(c); await runHearing(id,x.id); return document.querySelector('#modal').classList.contains('on')?document.querySelectorAll('.hquick button').length:-1; },[id,k]);
      /* what the last button started may still be opening or closing a window: wait until ours stays */
      const live=()=>p.evaluate(()=>document.querySelector('#modal').classList.contains('on')?document.querySelectorAll('.hquick button').length:-1), open=async()=>{ let n; for(let t=0;t<8;t++){ await back(); n=await open1(); await p.waitForTimeout(50+t*40); if(n>=0&&await live()===n) return n; } return n; };
      let n=await open(); N.hearings++;  if(n<0){ E.add(where+' :: did not open'); n=0; } await chk();
      for(let q=0;q<Math.max(1,n);q++){ if(q) await open(); if(n){ where=ty+' '+k+' '+await p.evaluate(q=>{ const b=document.querySelectorAll('.hquick button')[q]; if(!b) throw new Error('no button '+q+' in '+document.querySelector('#modal').innerText.slice(0,200)); b.click(); return b.innerText; },q); N.records++; await p.waitForTimeout(40); }
        await p.evaluate(()=>document.querySelector('.hfoot .btn.dk.big')?.click()); await p.waitForTimeout(90); await chk(); await p.evaluate(()=>closeModal()); await go('#c-'+id+'/ready'); await go('#c-'+id+'/over'); }
      await back(); }
    for(const s of await p.evaluate(id=>STAGES[caseById(id).group].map(s=>s[0]),id)){ where=ty+' stage '+s; const ok=await p.evaluate(async([id,s])=>{ closeModal(); const c=caseById(id); await moveStage(c,s); const told=document.querySelector('#modal').classList.contains('on'), at=c.stage; closeModal(); if(at!==s){ c.stage=s; await saveCase(c); } return at===s||told; },[id,s]); if(!ok) E.add(where+' :: did not move and did not say why');
      for(const x of await p.evaluate(id=>caseMenu(caseById(id)).flatMap(m=>m[4].map(x=>x[0])),id)) await go('#c-'+id+'/'+x); } }
  return {lang:LG,...N,errors:[...E]}; }
(async()=>{ const b=await chromium.launch(); const R=await Promise.all([0,1,2,3].map(i=>shard(b,i,i%2?'en':'dv'))); console.log(JSON.stringify(R,null,1)); const bad=R.flatMap(r=>r.errors); console.log(bad.length?'FAILED':'ok',JSON.stringify(bad)); await b.close(); process.exit(bad.length?1:0); })().catch(e=>{ console.log("FAIL",e.stack); process.exit(1); });
