const fs=require('fs'),vm=require('vm');const A='/home/user/court/app/';
const c={h(){return{}},Store:{},viewSettings(){},V:{},window:{},document:{},t:(d)=>d,console};c.globalThis=c;vm.createContext(c);
for(const f of ['scripts-data.js','scripts-matters.js','say.js']){try{vm.runInContext(fs.readFileSync(A+f,'utf8'),c)}catch(e){console.log(f,e.message)}}
const src=fs.readFileSync(A+'scripts.js','utf8');
for(const n of ['SCR_BLANK','SCR_KEYS','SAY_KEY_DV','SCR_GROUPS','SCR_LAW']){const m=src.match(new RegExp('(?:const|var|let) '+n+'\\s*=\\s*'));if(m)console.log(n,src.substr(m.index,700).replace(/\n/g,' '))}
const g=(n)=>{try{return vm.runInContext('typeof '+n+'!=="undefined"?'+n+':null',c)}catch(e){return null}};
const o={};for(const n of ['SCR_NEW','SCR_OLD','SAY0','SAY_OPEN','SAY_MEET','SAY_OATH','SAY_APPEAL','SAY_KEY_DV','SCR_BLANK'])o[n]=g(n);
fs.writeFileSync('scripts.json',JSON.stringify(o));
for(const k in o)console.log(k,o[k]?JSON.stringify(o[k]).length+' '+Object.keys(o[k]).slice(0,30):null);
console.log(JSON.stringify(o.SCR_NEW[Object.keys(o.SCR_NEW)[0]]).slice(0,1500));
console.log(JSON.stringify(o.SCR_OLD).slice(0,900));
