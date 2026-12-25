/* Inheritance calculator: a small share of a plot no longer blocks its division. The 600 sq ft minimum in Land Act
   1/2002 s.15(ހ)(1) and (2) was repealed by Law 25/2015. Shares are still worked out; checked in both languages. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
const out={};
for(const l of ['dv','en']){
  await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
  await p.evaluate(async l=>{ Store.settings.lang=l; await saveSettings(); location.hash='#tharika'; },l);
  await p.locator('#land').waitFor({state:'attached'});
  const lb=p.locator('#l-'+l); if(await lb.count()&&await lb.isVisible()) await lb.click();
  await p.evaluate(()=>{ const walk=r=>{ for(const e of r.querySelectorAll('*')){ if(e.id==='land') return e; if(e.shadowRoot){ const x=walk(e.shadowRoot); if(x) return x; } } return null; };
    const i=walk(document); i.value='1000'; i.dispatchEvent(new Event('input')); });
  const lang=await p.locator('#l-'+l).getAttribute('aria-pressed');
  const txt=await p.locator('#landout').textContent();
  const chips=await p.locator('#landout .landchips > span').count();
  // the same plot entered as an asset: shared, then given to one heir
  await p.locator('#a-add').evaluate(e=>e.click());
  const set=async(f,v)=>p.locator(`[data-f="${f}"]`).first().evaluate((e,v)=>{ e.value=v; e.dispatchEvent(new Event('input',{bubbles:true})); e.dispatchEvent(new Event('change',{bubbles:true})); },v);
  await set('value','100000'); await set('sqft','1000');
  const page=()=>p.locator('.page').first().textContent();
  const shared=await page();
  const heir=await p.locator('[data-f="to"]').first().evaluate(e=>[...e.options].map(o=>o.value).find(v=>v&&!v.startsWith('__')));
  await set('to',heir); const given=await page();
  const bad=/cannot be (divided|split)|under 600|below 600|600 sq ft or more|ބައިނުކުރެވޭނެ|600 އަކަފޫޓަށްވުރެ/;
  out[l]={lang,chips,law:/25\/2015/.test(txt),blocks:bad.test(txt)||bad.test(shared)||bad.test(given),heir:!!heir,whole:/the whole 1,?000|1,?000 އަކަފޫޓު މުޅިން/.test(given)};
  if(process.argv[2]) await p.locator('#land-fold').screenshot({path:process.argv[2]+'/land-'+l+'.png'}).catch(()=>{});
}
console.log(JSON.stringify(out)); console.log('errors:',JSON.stringify(errs)); await b.close();
process.exit(Object.values(out).every(o=>o.lang==='true'&&o.chips>1&&o.law&&!o.blocks&&o.heir&&o.whole)&&!errs.length?0:1);})();
