// The notice wording panel in Settings: edit a notice, see it used, restore the standard wording.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(()=>location.hash='#settings');await p.waitForTimeout(1200);
console.log('items',await p.locator('.nt-item').count());
const it=p.locator('.nt-item[data-k="red"]'); await it.locator('summary').click();
await it.locator('textarea').fill('ތަތްކުރީ {claimant} ………\nދެވަނަ ސަތަރު');
await it.locator('button.dk').click(); await p.waitForTimeout(400);
const r=await p.evaluate(()=>{ const c=newCase("civil"); c.no="C-1/2026"; return {saved:Store.settings.civNotices.red, text:redNoticeText(c,{name:"X"})}; });
console.log('saved',JSON.stringify(r.saved)); console.log('used',r.text.includes('ދެވަނަ ސަތަރު'));
await p.reload(); await p.waitForFunction(()=>Store.ready); await p.waitForTimeout(800);
console.log('kept after reload',await p.evaluate(()=>!!(Store.settings.civNotices||{}).red));
await p.evaluate(()=>location.hash='#settings');await p.waitForTimeout(1200);
const it2=p.locator('.nt-item[data-k="red"]'); await it2.locator('summary').click(); await it2.locator('button.ghost').click(); await p.waitForTimeout(400);
console.log('restored',await p.evaluate(()=>{ const c=newCase("civil"); return !(Store.settings.civNotices||{}).red && redNoticeText(c,{name:"X"}).includes("31(ށ)"); }));
console.log(JSON.stringify(errs)); await b.close();})();
