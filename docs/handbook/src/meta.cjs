const fs=require('fs');const s=fs.readFileSync('/home/user/court/app/scripts.js','utf8').split('\n');
const pick=n=>{const i=s.findIndex(l=>l.startsWith('const '+n+'='));let b=s[i].slice(('const '+n+'=').length);let j=i;for(;;){try{return eval('('+b.replace(/;\s*$/,'')+')')}catch(e){j++;if(j>i+25)throw n;b+='\n'+s[j]}}};
fs.writeFileSync('meta.json',JSON.stringify({KEYS:pick('SCR_KEYS'),GROUPS:pick('SCR_GROUPS'),LAW:pick('SCR_LAW'),BLANK:pick('SCR_BLANK')}));
