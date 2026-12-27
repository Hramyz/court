// Writes appdata.json: the civil and family hearing steps and the list of official forms, read from the app's own code.
const fs=require('fs'),vm=require('vm');const A=(process.env.COURT||'/home/user/court')+'/app/', src=f=>fs.readFileSync(A+f,'utf8');
const cut=(f,a,b)=>{ const s=src(f), i=s.indexOf(a), j=s.indexOf(b,i); if(i<0||j<0) throw new Error(f+': '+a); return s.slice(i,j+b.length); };
const c={};vm.createContext(c);
vm.runInContext([cut('core.js','const CIV_SCRIPTS=','\n};'),cut('childprot.js','CIV_SCRIPTS.childprot=','"]]};'),cut('domviol.js','CIV_SCRIPTS.domviol=','"]]};'),cut('transfer.js','CIV_SCRIPTS.sale=','"]]};'),cut('transfer.js','CIV_SCRIPTS.gift=','"]]};'),
  cut('land.js','CIV_SCRIPTS.will=','"]]};'),cut('land.js','CIV_SCRIPTS.swap=','"]]};'),cut('land.js','CIV_SCRIPTS.divide=','"]]};'),cut('divproof.js','CIV_SCRIPTS.proofdiv=','"]]};'),cut('divproof.js','CIV_SCRIPTS.ruju=','"]]};'),
  ...['famtemp','guardian','childchoice','doubtdiv','arrest','search','order','contempt','civorder','civtemp'].map(k=>cut('famorders.js','CIV_SCRIPTS.'+k+'=','"]]};')),cut('domviol.js','CIV_SCRIPTS.dvperm=','"); }'),
  cut('forms.js','const FK=','};'),cut('forms.js','const FORMS=[','\n];'),'this.X={CIV_SCRIPTS,FK,FORMS}'].join('\n').replace(/\bALLC\b|\bCIVSENT\b/g,'null'),c);
const {CIV_SCRIPTS,FK,FORMS}=c.X;
fs.writeFileSync('appdata.json',JSON.stringify({steps:CIV_SCRIPTS,forms:FORMS.map(f=>[f[0],f[1],f[2],FK[f[4]][0]])}));
console.log('hearing steps',Object.keys(CIV_SCRIPTS).join(' '),'forms',FORMS.length);
