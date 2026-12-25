/* Builds the small judgment list the pages load first, and the parts loaded when a judgment is opened:
   - case-index.json: number, court, date, parties, standing, subjects and first line of every judgment, criminal then civil,
     in the order loadCaselaw (app/core.js) gives them;
   - case-data/NN.json: the headnotes, question, facts, outcome and links, for fullCase (app/core.js);
   - lib-info.json: the library's date and counts, and the judgments of the last import, for the Today page.
   The four judgment lists and lib-data/index.json are only read. Run after any of them changes: node tools/build_case_index.cjs [app-folder]
   (tools/build_precedents.py runs it after rebuilding its lists). With --check it writes nothing and fails if a file is out of date (tests/case-index.cjs). */
const fs=require('fs'), path=require('path'), vm=require('vm');
const dir=process.argv.slice(2).find(x=>!x.startsWith('--')), A=dir?path.resolve(dir):path.join(__dirname,'..','app'), SHARDS=96;
const src=f=>fs.readFileSync(path.join(A,f),'utf8'), J=f=>JSON.parse(src(f));
/* the app's own spelling rule and subjects, so the list and the page never disagree */
const line=(f,n)=>src(f).split('\n').find(l=>l.startsWith('const '+n+'='));
const box={}; vm.createContext(box); const P=src('precs.js');
vm.runInContext([line('core.js','DVN'),line('core.js','normHn'),line('core.js','caseKey'),P.slice(P.indexOf('const FAMW='),P.indexOf('const subjName=')),'this.X={normHn,caseKey,subjOf}'].join('\n'),box);
const {normHn,caseKey,subjOf}=box.X;
const NOLATER='Verify subsequent treatment', LIGHT=['id','no','cite','court','date','parties','status'];
const data=Array.from({length:SHARDS},()=>({})), out={shards:SHARDS};
for(const [k,a,b] of [['crim','caselaw.json','caselaw-more.json'],['civ','civ/caselaw.json','civ/caselaw-more.json']]){
  const L=J(a), have=new Set(L.map(caseKey).filter(Boolean));
  J(b).forEach(x=>{ const q=caseKey(x); if(q&&!have.has(q)){ have.add(q); L.push(x); } });
  out[k]=L.map((c,i)=>{ normHn(c); c._lib=k;
    const r={}, d={}; for(const f in c){ if(f[0]==='_') continue; if(!LIGHT.includes(f)) d[f]=c[f]; else if(c[f]!=='') r[f]=c[f]; }
    if(c.later&&c.later!==NOLATER) r.later=c.later;
    const s=String((c.hn[0]||[])[1]||c.outcome||''); if(s) r.line=s.length>240?s.slice(0,230)+'…':s;
    r._subj=subjOf(c);
    const n=(k==='crim'?0:7)+i; data[n%SHARDS][c.id]=d; r._s=n%SHARDS; return r; });
}
const ix=J('lib-data/index.json'), ids=new Set(ix.cases.map(r=>r[0])), {syncs,...info}=ix.info||{}, last=(syncs||[])[0];
const files={'case-index.json':out,'lib-info.json':{info,latest:last?[...last.added,...last.published].filter(i=>ids.has(i)):[]}};
data.forEach((d,i)=>files['case-data/'+String(i).padStart(2,'0')+'.json']=d);
const check=process.argv.includes('--check'), old=[];
if(!check) fs.mkdirSync(path.join(A,'case-data'),{recursive:true});
for(const f in files){ const s=JSON.stringify(files[f]), p=path.join(A,f);
  if((fs.existsSync(p)?fs.readFileSync(p,'utf8'):'')===s) continue; old.push(f); if(!check) fs.writeFileSync(p,s); }
if(check&&old.length){ console.error('out of date: '+old.join(', ')+'\nrun: node tools/build_case_index.cjs'); process.exit(1); }
console.log(out.crim.length+' criminal, '+out.civ.length+' civil; '+(check?'up to date':old.length+' files written')+'; list '+(Buffer.byteLength(JSON.stringify(out))/1e6).toFixed(1)+' MB');
