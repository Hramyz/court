// Reads every text the magistrate can check out of the running app (server on port 8765) into one JSON file: node dump.cjs out.json
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('http://127.0.0.1:8765/');await p.waitForFunction(()=>Store.ready);
const d=await p.evaluate(async()=>{ await loadProc(); await loadPrecNotes(); const J=await loadSheet(),g=getJSON;
 const o={scripts:SAY_KEYS.map(k=>({k:k[0],en:k[1],dv:SAY_KEY_DV[k[0]],steps:SCR_META[k[0]].map(m=>({t:m.t,en:m.en,refs:m.refs,say:SAY0[k[0]][m.t],r:m.r.map(r=>[r[0],r[1],r[2]])}))})),
 tracks:PROC.tracks, tpl:Object.entries(ORDER_TPL).map(([k,v])=>({k,dv:v.dv,en:v.en,f:v.f,body:v.body})), sheets:J, LN:await g('law-notes.json'), PR:await g('practice.json'), OF:await g('office.json'), SY:await g('syllabus.json'), BG:await g('bench-guide.json'), notices:NOTICE_T0, targets:CIV_T0, types:Object.fromEntries(Object.entries(TYPES).map(([k,v])=>[k,[v.g,v.dv,TYPES_EN[k]]])), holidays:HOLIDAYS_SEED };

 o.pn=Object.entries(PNOTES); return o; }).catch(e=>({err:String(e)}));
fs.writeFileSync(process.argv[2],JSON.stringify(d)); console.log(d.err||Object.keys(d)); await b.close();})();
