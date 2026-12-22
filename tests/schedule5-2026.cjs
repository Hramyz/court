/* Jurisdiction warnings on the criminal judgment page follow the Courts Act's Schedule 5 as Law 27/2026 replaced it
   (in force 21 Dec 2026): only death-penalty drug trafficking, theft etc. of MVR 1 million or more, rape as 2(ޅ);
   a note for Drug Act and theft cases filed before that date. Also the drafting rules and the Dhivehi text. */
const fs=require('fs'), src=fs.readFileSync(__dirname+'/../app/embed/crim.js','utf8');
const grab=name=>{ const i=src.indexOf('function '+name+'('); const j=src.indexOf('\nfunction ',i+10); return src.slice(i,j); };
let S={form:{}}; const isProc=()=>false, anyProved=()=>false, precWarnings=()=>[];
eval(grab('filedBeforeJA26')+'\n'+grab('warnings').replace('function warnings','globalThis.warnings=function'));
const run=(charges,filedOn)=>{ S.form=new Proxy({filedOn:filedOn||"",charges:charges.map(c=>Object.assign({offence:"x",grade:"",verdict:"",mit:{}},c))},{get:(t,k)=>k in t?t[k]:Object.assign([],{trim:()=>""})}); return warnings().join("\n"); };
const r={};
r.drugPlain=!/magistrate|Schedule 5/.test(run([{law:"da",art:"123"}],"22 December 2026"));
r.drug112=/death penalty[\s\S]*2\(ށ\)/.test(run([{law:"da",art:"112(ބ)"}],"22 December 2026"));
r.rape=/2\(ޅ\)/.test(run([{law:"pc",art:"130"}]))&&!/2\(ކ\)/.test(run([{law:"pc",art:"130"}]));
r.theftF4=!/Schedule 5/.test(run([{law:"pc",art:"211",grade:"F4"}],"22 December 2026"));
r.theftF3=/1,000,000[\s\S]*2\(ނ\)/.test(run([{law:"pc",art:"211",grade:"F3"}],"22 December 2026"));
r.oldFiled=/filed before 21 December 2026/.test(run([{law:"da",art:"123"}],"10 November 2026"))&&!/filed before/.test(run([{law:"da",art:"123"}],"21 December 2026"));
r.noJudicature=!/Judicature Act, Schedule 5|Drug Act cases \(Judicature/.test(src);
const R=JSON.parse(fs.readFileSync(__dirname+'/../app/rules.json','utf8')), rs=JSON.stringify(R);
r.rules=!/offences against the State|Drug Act cases, theft/.test(rs)&&/drug trafficking that carries the death penalty/.test(rs);
const D=JSON.parse(fs.readFileSync(__dirname+'/../app/dv.json','utf8')).dict;
const msgs=run([{law:"da",art:"112"},{law:"ta",art:"1"},{law:"pc",art:"110"},{law:"pc",art:"130"},{law:"pc",art:"212",grade:"F3"}],"1 December 2026").split("\n").filter(x=>/Schedule 5/.test(x));
r.dv=msgs.length===7&&msgs.every(m=>D[m.replace(/^Charge \d+: /,'')]);
const ok=Object.values(r).every(v=>v===true); console.log(JSON.stringify(r)); console.log(ok?'PASS':'FAIL'); process.exit(ok?0:1);
