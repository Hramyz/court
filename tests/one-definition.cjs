// Every function of the app is written once: no file replaces or wraps a function of another file (see docs/code-map.md)
const fs=require('fs'), A=__dirname+'/../app/'; const files=[...fs.readFileSync(A+'index.html','utf8').matchAll(/src="([\w-]+\.js)"/g)].map(m=>m[1]);
const src=Object.fromEntries(files.map(f=>[f,fs.readFileSync(A+f,'utf8')])), at={}, bad=[];
for(const f of files) for(const m of src[f].matchAll(/^(?:async )?function (\w+)\(/gm)){ if(at[m[1]]) bad.push(m[1]+' is written in '+at[m[1]]+' and again in '+f); at[m[1]]=f; }
for(const f of files){ for(const m of src[f].matchAll(/(?:^|[;{}]\s*)(\w+)\s*=\s*(?:async\s*)?(?:function\b|\([^()]*\)\s*=>)/gm)) if(at[m[1]]) bad.push(m[1]+' is replaced in '+f); if(/\bwindow\[\w+\]\s*=[^=]/.test(src[f])) bad.push('functions are replaced by name in '+f); }
console.log(files.length+' files, '+Object.keys(at).length+' functions'); console.log(bad.length?'FAILED '+JSON.stringify(bad):'ok'); process.exit(bad.length?1:0);
