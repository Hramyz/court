/* The appeal period the app counts and expects in a judgment, for each kind of decision. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch(), bad=[], p=await b.newPage(); p.on('pageerror',e=>bad.push(e.message));
await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready); await p.evaluate(()=>loadRules());
const R=await p.evaluate(()=>{ const out={}, at="2026-12-20", mk=(type,g,dates)=>({type,group:g,status:"open",dates,parties:[],hearings:[],charges:[]});
  const row=(n,c)=>{ const d=deadlines(c).find(x=>x.key==="appeal"); out[n]=[d?Math.round((D(d.due)-D(at))/864e5):0,d?d.cite:"",appealDays(c)]; };
  row("interim",mk("civorder","ord",{orderAt:at})); row("other",mk("civorder","ord",{orderAt:at,notInterim:"1"}));
  row("contempt",mk("contempt","ord",{orderAt:at})); out.enf=appealDays(mk("civenf","civ",{})); out.civil=appealDays(mk("civil","civ",{})); out.trial=appealDays(mk("trial","crim",{}));
  out.label=DATES.civorder.find(x=>x[0]==="notInterim").length; return out; });
console.log(JSON.stringify(R));
const is=(n,v)=>{ if(!v) bad.push(n); };
is("interim order 7 days",R.interim[2]===7&&R.interim[0]>=7&&R.interim[0]<=10&&/283\(ބ\)/.test(R.interim[1]));
is("other civil order 30 days",R.other[2]===30&&R.other[0]>=30&&R.other[0]<=34&&/283\(ހ\)/.test(R.other[1]));
is("contempt names section 88",/88/.test(R.contempt[1])&&R.contempt[2]===10);
is("enforcement ruling 7, civil 30, trial 60",R.enf===7&&R.civil===30&&R.trial===60);
console.log("BAD",bad); await b.close(); process.exit(bad.length?1:0); })();
