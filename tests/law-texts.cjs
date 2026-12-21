/* The procedure Acts as the app quotes them (21 Dec 2026): the Criminal Procedure Act whole from mvlaw (5th amendment),
   the Civil Procedure Act and Family Act checked against mvlaw, the Courts Act as amended by Law 27/2026, and the
   procedure checklists citing sections that exist, with contempt under the new Chapter 8. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:850}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.goto('http://127.0.0.1:8765/');await p.evaluate(()=>localStorage.clear());await p.reload();await p.waitForFunction(()=>Store.ready);
const r=await p.evaluate(async()=>{
  const A=(await (await fetch("act.json")).json()).laws, C=(await (await fetch("civ/act.json")).json()).laws, P=await (await fetch("proc.json")).json();
  const law=(L,k)=>L.find(x=>x.key===k), secs=l=>Object.fromEntries(l.sections.map(s=>[String(s.n),s])), txt=s=>s.p.map(r=>r[3]).join(" ");
  const cr=secs(law(A,"crpc")), ja=secs(law(A,"ja")), cpa=secs(law(C,"cpa")), fa=secs(law(C,"fa"));
  const out={};
  out.crpc=law(A,"crpc").sections.length===244&&["55","61-1","61-2","72-3","96","203","198-3"].every(n=>cr[n])&&!cr["16-1"]&&!cr["73-3"]
    &&/48 \(ސާޅީސްއަށެއް\) ގަޑިއިރު/.test(txt(cr["198"]))&&/mvlaw/.test(law(A,"crpc").state);
  out.cpa=law(C,"cpa").sections.length===429&&/\(ހ\) ގެ ދަށުން/.test(txt(cpa["400"]))&&/mvlaw/.test(law(C,"cpa").state);
  out.fa=law(C,"fa").sections.length===75;
  out.ja=!ja["7"]&&!ja["73"]&&!ja["76"]&&ja["104"]&&/ކުރިން 95/.test(ja["104"].note)&&/25,000/.test(txt(ja["85"]))&&ja["66-2"]&&ja["68-1"]
    &&/27\/2026 ގެ 85/.test(ja["sch5"].note)&&ja["18"].p.some(r=>r[0]==="1-ށ")&&/Law 27\/2026/.test(law(A,"ja").state);
  const civja=secs(law(C,"ja")); out.civja=/27\/2026/.test(civja["52"].note||"")&&/27\/2026/.test(civja["66"].note||"");
  /* every Act reference in the checklists resolves */
  const S={crpc:cr,ja,cpa,"4-2000":fa,pc:secs(law(A,"pc"))}, bad=[];
  Object.entries(P.tracks).forEach(([t,tr])=>tr.checks.forEach(c=>c.refs.forEach(([l,n])=>{ if(S[l]&&!S[l][n]) bad.push(t+" "+c.id+" "+l+" "+n); })));
  out.refs=bad.length?bad.slice(0,5).join("; "):true;
  const ct=P.tracks["ord-contempt"].checks; out.contempt=ct.some(c=>c.refs.some(r=>r[0]==="ja"&&r[1]==="85"))&&!ct.some(c=>c.refs.some(r=>r[1]==="76"))&&/ކޯޓުތަކުގެ ގާނޫނު/.test(ct[1].cite);
  const j3=P.tracks["crim-trial"].checks.find(c=>c.id==="j3"); out.pc=j3.refs.some(r=>r[0]==="pc"&&r[1]==="1000")&&!j3.refs.some(r=>r[0]==="crpc"&&r[1]==="1000");
  /* the law panel finds a hyphenated section */
  out.panel=!!(await lawArticle("crpc","198-3"));
  return out;
});
await b.close();
const ok=Object.values(r).every(v=>v===true)&&!errs.length;
console.log(JSON.stringify(r),errs.join(" | "));console.log(ok?'PASS':'FAIL');process.exit(ok?0:1);})();
