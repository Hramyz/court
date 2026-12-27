/* Matters that were once kept inside another kind of case open as the kind the law gives them, with nothing recorded lost; a second opening changes nothing. */
const {chromium}=require('playwright');
(async()=>{ const b=await chromium.launch(), p=await b.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready);
const bad=await p.evaluate(async()=>{ await loadRules(); await loadProc(); const bad=[], old=(type,want,dates,more)=>{
    const c=Object.assign({id:"x"+Math.random(),no:"2026-F10C-X-1",type,group:"fam",status:"open",stage:"hear",dates:Object.assign({filedOn:"2026-12-01"},dates),notes:"ނޯޓު",parties:[{id:"p1",role:"a",name:"ނަޝްވާ ނަމޫނާ",sex:"f"}],hearings:[{id:"h",at:"2026-12-10T10:00",kind:"x",status:"held"}],proc:{recs:{}}},more||{});
    migrate(c); const n=JSON.stringify([type,dates,(more||{}).proc,(more||{}).formsLog]);
    if(c.type!==want) bad.push(n+" -> "+c.type+", not "+want); if(c.dates.filedOn!=="2026-12-01"||c.parties[0].name!=="ނަޝްވާ ނަމޫނާ"||c.hearings.length!==1) bad.push(n+" lost something");
    if(c.group!==TYPES[want].g||!stagesOf(c).some(s=>s[0]===c.stage)||!PROC.tracks[trackKey(c)]) bad.push(n+" has no group, stage or checklist");
    const a=c.type; migrate(c); if(c.type!==a) bad.push(n+" changes again"); };
  old("divorce","divw",{}); old("divorce","divh",{},{proc:{track:"fam-talaq",recs:{}}}); old("divorce","divw",{},{proc:{track:"fam-fasakh",recs:{}}});
  old("divproof","divproof",{dpKind:"prove"}); old("divproof","divdoubt",{dpKind:"doubt"}); old("divproof","ruju",{dpKind:"ruju"});
  old("domviol","domviol",{askedKind:"urgent"}); old("domviol","dvperm",{askedKind:"ordinary"}); old("domviol","dvperm",{askedKind:"urgent",orderKind:"ordinary"}); old("domviol","domviol",{askedKind:"urgent",orderKind:"refused"});
  old("custody","guardian",{},{proc:{track:"fam-guardian",recs:{}}}); old("custody","custody",{});
  old("civorder","civtemp",{}); old("civorder","civorder",{notInterim:"1"});
  old("order","arrest",{},{formsLog:[{key:"j10-01"}]}); old("order","search",{},{formsLog:[{key:"j10-02"}]}); old("order","order",{},{formsLog:[{key:"j10-01"},{key:"j10-02"}]}); old("order","order",{travelBan:"1"},{formsLog:[{key:"j10-01"}]}); old("order","order",{});
  /* a new case keeps the kind that was picked */
  for(const k in TYPES){ const c=newCase(k); migrate(c); if(c.type!==k) bad.push("new "+k+" -> "+c.type); if(!SCR_PATH[k]) bad.push("no scripts for "+k); }
  return bad; });
console.log(JSON.stringify(bad),JSON.stringify(errs)); await b.close(); process.exit(bad.length||errs.length?1:0); })();
