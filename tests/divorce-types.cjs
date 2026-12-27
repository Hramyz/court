/* The law has two divorce applications: the husband's (Family Act s.23, to divorce his wife) and the wife's (s.24, to be divorced; s.28, fasakh).
   Each is its own case type, with its own checklist, script and names for the parties; khul' may come from either (Family Regulation art. 45).
   Cases saved when both were one type open as the right one. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
await p.evaluate(async()=>{ await loadProc(); Store.note=null; Store.settings.lang="en"; await saveSettings(); });
const fail=[]; const chk=(name,ok,r)=>{ console.log(name,ok?"ok":"FAIL",JSON.stringify(r)); if(!ok) fail.push(name); };
const reg=async type=>{ await p.evaluate(()=>{ location.hash="#new"; route(); }); await p.waitForSelector('#newprac'); const n=await p.locator('[data-type=divh]:visible,[data-type=divw]:visible').count(); await p.click('[data-type='+type+']'); await p.waitForFunction(()=>/^#c-/.test(location.hash)); await p.waitForTimeout(300);
  return p.evaluate(n=>{ const c=caseById(location.hash.slice(3).split('/')[0]); return {n,type:c.type,track:trackKey(c),tracks:tracksOf(c).join(),a:roleName(c,"a"),b:roleName(c,"b"),script:scrTypeKey(c),scripts:SCR_PATH[c.type].join(),dates:DATES[c.type].length,judg:DOCK.famjudg.for.includes(c.type)}; },n); };
const h=await reg("divh"), w=await reg("divw");
chk("husband",h.n===2&&h.track==="fam-talaq"&&h.tracks==="fam-talaq,fam-khul"&&h.a==="Husband"&&h.b==="Wife"&&h.script==="talaq"&&!/wife|fasakh/.test(h.scripts)&&h.dates>5&&h.judg,h);
chk("wife",w.track==="fam-wife"&&w.tracks==="fam-wife,fam-fasakh,fam-khul"&&w.a==="Wife"&&w.b==="Husband"&&w.script==="wife"&&!/talaq/.test(w.scripts)&&w.dates>5&&w.judg,w);
const old=await p.evaluate(()=>[["fam-talaq",""],["fam-wife",""],["fam-fasakh",""],["fam-khul","f"],["fam-khul","m"],[null,"f"],[null,"m"],[null,""]].map(([tr,sex],i)=>{ const c=migrate({id:"o"+i,type:"divorce",parties:[{id:"1",role:"a",name:"X",sex}],stage:"recon",proc:{track:tr,from:"filed",recs:{t1:{at:"2026-12-01"}}}}); return c.type+":"+trackKey(c)+":"+c.stage+":"+Object.keys(c.proc.recs); }));
chk("old cases",old.join()===["divh:fam-talaq","divw:fam-wife","divw:fam-fasakh","divw:fam-khul","divh:fam-khul","divw:fam-wife","divh:fam-talaq","divh:fam-talaq"].map(x=>x+":recon:t1").join(),old);
await p.evaluate(()=>{ location.hash="#new"; route(); }); await p.waitForSelector('#newprac'); const find=async q=>{ await p.fill('#view input[type=search]',q); await p.waitForTimeout(150); return p.evaluate(()=>[...document.querySelectorAll('[data-type]')].filter(x=>x.offsetParent).map(x=>x.dataset.type).join()); };
const s=[await find("ވަރިކުރުމަށް"),await find("ވަރިވުމަށް"),await find("ހުލްއު"),await find("fasakh")]; chk("search",s[0]==="divh"&&s[1]==="divw"&&s[2]==="divh,divw"&&s[3]==="divw",s);
console.log("fail:",JSON.stringify(fail)); console.log("errors:",JSON.stringify(errs)); await b.close(); process.exit(fail.length||errs.length?1:0);})().catch(e=>{console.error(e);process.exit(1);});
