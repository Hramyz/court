/* Law 33/2026 (7th amendment to the Penal Code) on the judgment page: 218, 310 and 616 carry the new wording and, dated,
   the earlier one; the text reaches the drafting for each of the three charges; other articles are as they were. */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
const src=require('fs').readFileSync(__dirname+'/../app/embed/crim.js','utf8');
const grab=(a,z)=>{ const i=src.indexOf(a), j=src.indexOf(z,i); if(i<0||j<0) throw new Error('not found: '+a); return src.slice(i,j); };
/* the page's own functions that choose and format the law, run on its own data */
const code=grab('const lawOf=','/* quotations that follow')+grab('function lawParse','function renderLaw');
await p.goto('http://127.0.0.1:8765/');await p.waitForFunction(()=>Store.ready);
const r=await p.evaluate(async code=>{
  const A=(await (await fetch("act.json")).json()).laws, pc=A.find(l=>l.key==="pc"), out={}; let big="";
  A.forEach(l=>{ l.byN={}; l.sections.forEach(s=>l.byN[String(s.n)]=s); });
  const T=new Function("LAW","lawLoaded","isProc","anyProved","G","procLawRefs","rulesFor","caseText","S","fullText",code+"; return {lawText,lawSecText,lawParse,lawNums};")(A,true,()=>false,f=>f.charges.some(c=>c.verdict==="proved"),{law:""},()=>[],()=>"",()=>big,{},()=>"");
  const F=art=>({charges:[{law:"pc",art,grade:"F4",verdict:"proved",agg:{},mit:{}}],issues:[{ci:0}],evidence:[],route:"trial"});
  const NEW="23 ޑިސެންބަރު 2026 އިން ފެށިގެން", OLD="2026 ގެ ކުރިން";
  const s218=T.lawSecText("pc","218"), s310=T.lawSecText("pc","310"), s616=T.lawSecText("pc","616");
  out.both=[s218,s310].every(t=>t.includes(NEW)&&t.includes(OLD)&&t.indexOf(NEW)<t.indexOf(OLD));
  out.old218=/ދަރަޖަ، އެއް ދަރަޖަ ތިރިވާނެއެވެ/.test(s218.split(OLD)[1])&&/އެއް ދަރަޖަ މަތިވާނެއެވެ/.test(s218.split(OLD)[0]);
  out.new310=/3 ވަނަ ދަރަޖައިގެ/.test(s310.split(OLD)[0])&&!/3 ވަނަ ދަރަޖައިގެ/.test(s310.split(OLD)[1]);
  out.s616=/ޖުވާކުޅުން/.test(s616)&&/ޖުނަހްގެ 3 ވަނަ/.test(s616)&&/ޖުނަޙްގެ 1 ވަނަ/.test(s616)&&s616.includes(NEW);
  /* the charge's article reaches every part that uses it, the long ones (246, 310, 616) too */
  out.drafting=["all","intro","sum","bg","why","verdict","q0"].flatMap(k=>["218(ށ)","310(ހ)","616(ނ)(1)","246(ހ)"].filter(a=>!T.lawText(F(a),k).includes(a.slice(0,3)+" ވަނަ މާއްދާ (")).map(a=>k+" "+a.slice(0,3))).join("; ")||true;
  /* three long articles in one case: all of them, in every part about the whole case */
  const three=Object.assign(F("246"),{charges:["246(ހ)","310(ހ)","616(ނ)(1)"].map(a=>F(a).charges[0])});
  out.three=["all","intro","sum","bg","why","verdict"].every(k=>["246","310","616"].every(n=>T.lawText(three,k).includes(n+" ވަނަ މާއްދާ (")));
  out.whole616=s616.includes("ކެސީނޯ")&&!pc.byN["616-1"];
  /* a very large case: the old, smaller limit, so that the request stays under Claude's 256 KB */
  big="ހ".repeat(100000); const small=T.lawText(F("616"),"all").length; big=""; const wide=T.lawText(F("616"),"all").length;
  out.bigCase=small<17000&&wide>18000&&wide<27000||[small,wide].join();
  out.state=/33\/2026/.test(pc.state)&&/1 to 6/.test(pc.state);
  out.others=pc.sections.length===213&&pc.sections.filter(s=>JSON.stringify(s).includes("33/2026")).map(s=>s.n).join()==="218,310,616";
  return out;
},code);
await b.close();
const ok=Object.values(r).every(v=>v===true)&&!errs.length;
console.log(JSON.stringify(r),errs.join(" | "));console.log(ok?'PASS':'FAIL');process.exit(ok?0:1);})();
