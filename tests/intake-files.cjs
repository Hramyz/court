/* Reading a case from a file: never more pictures in a question than Claude takes, no page of a long scan left out, fewer pictures when they are refused anyway,
   photos made into ordinary JPEGs, and a plain word when a file cannot be read. Claude is a stand-in here; the paper is made up. REAL=path tries another PDF. */
const {chromium}=require('playwright'), fs=require('fs');
(async()=>{ const b=await chromium.launch(), p=await b.newPage({viewport:{width:744,height:1133}}), errs=[]; p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://127.0.0.1:8765/'); await p.waitForFunction(()=>Store.ready); const real=process.env.REAL?fs.readFileSync(process.env.REAL).toString('base64'):"";
const r=await p.evaluate(async real=>{ const bad=[], ok=(n,v)=>{ if(!v) bad.push(n); }, W=ms=>new Promise(r=>setTimeout(r,ms)), txt=()=>document.querySelector("#view").innerText;
  if(!window.PDFLib) await loadScript("lib/pdf-lib.min.js"); Store.settings.lang="en";
  const cv=document.createElement("canvas"); cv.width=600; cv.height=850; const g=cv.getContext("2d");
  const scan=async n=>{ const d=await PDFLib.PDFDocument.create(); for(let i=1;i<=n;i++){ g.fillStyle="#fff"; g.fillRect(0,0,600,850); g.fillStyle="#000"; g.font="60px serif"; g.fillText("PAGE "+i,150,300); const im=await d.embedJpg(cv.toDataURL("image/jpeg")); d.addPage([600,850]).drawImage(im,{x:0,y:0,width:600,height:850}); } return new File([await d.save()],"form.pdf",{type:"application/pdf"}); };
  let calls=[], max=5, broken=()=>false;
  const fake=async(kind,prompt,o)=>{ const im=o.images||[]; if(im.length>max||broken(prompt,im)){ calls.push([kind,im.length,"no"]); throw {code:"image_rejected",message:"x"}; } im.forEach(x=>{ if(x.type!=="image/jpeg") bad.push("type "+x.type); }); calls.push([kind,im.length,prompt]);
    if(kind==="text"){ const L=prompt.match(/they are pages ([\d, ]+) of/)[1].split(", "); return {text:L.map(n=>"[[page "+n+"]]\nމިއީ ސަފްހާ "+n+" ގެ ލިޔުން").join("\n"),truncated:false}; }
    return {type:"divw",paper:"ވަރިވުމަށް އެދޭ ފޯމު",partyA:"ނަމޫނާ",partyB:"ނަމޫނާ ދޭއް",title:"ނަމޫނާ",fields:[{label:"ނަން",value:"ނަމޫނާ",conf:"hi"}],missing:[],conflicts:[],sections:[]}; };
  SAMPLE=Object.assign((q,o)=>fake("text",q,o),{json:(q,o)=>fake("json",q,o)}); IMG_OK=true; IMG_MAX=5;
  const go=async f=>{ calls=[]; UI.intakeCase=null; location.hash="#today"; await W(100); location.hash="#intake"; route(); await W(300); const i=document.querySelector("#fileIn"), d=new DataTransfer(); d.items.add(f); i.files=d.files; i.dispatchEvent(new Event("change")); for(let k=0;k<200;k++){ await W(100); if(!UI.hold) break; } await W(200); return calls[calls.length-1]; };
  const F=real?new File([Uint8Array.from(atob(real),c=>c.charCodeAt(0))],"real.pdf",{type:"application/pdf"}):await scan(12);
  let L=await go(F); const said=()=>calls.filter(c=>c[2]!=="no").map(c=>c[0]+c[1]).join(" ");
  if(real) return {bad,calls:said(),opened:/Approve and open the case/.test(txt())};
  ok("12 pages: "+said(),said()==="text4 text3 json5"); ok("no refusals",calls.every(c=>c[2]!=="no")); ok("later pages in the question",[6,9,12].every(n=>L[2].includes("މިއީ ސަފްހާ "+n+" ގެ"))&&/pictures are pages 1, 2, 3, 4, 5 of/.test(L[2])); ok("shown to approve",/Approve and open the case/.test(txt())&&!/could not be read/.test(txt()));
  ok("3 pages in one go",(await go(await scan(3)))[1]===3&&calls.length===1);
  max=2; L=await go(await scan(12)); ok("fewer taken than said: "+said(),L[0]==="json"&&L[1]===2&&[3,7,12].every(n=>L[2].includes("މިއީ ސަފްހާ "+n+" ގެ"))&&calls.length<25&&/Approve/.test(txt()));
  max=5; broken=(q,im)=>/they are pages/.test(q)&&/pages[\d, ]* 9\b/.test(q); L=await go(await scan(12)); ok("one bad page is named, the rest read",/could not be read: 9\b/.test(txt())&&L[2].includes("މިއީ ސަފްހާ 10 ގެ"));
  broken=(q,im)=>im.length>0; await go(await scan(3)); ok("nothing readable: "+txt().slice(-120),/could not open the pictures/.test(txt())&&!/image_rejected/.test(txt())&&!/Approve and open/.test(txt()));
  Store.settings.lang="dv"; await go(await scan(1)); ok("in Dhivehi",/ފޮޓޯ އޭއައި އަކަށް ނުކިޔެވުނެވެ/.test(txt())); Store.settings.lang="en"; broken=()=>false;
  g.fillRect(0,0,9,9); const png=new File([await new Promise(r=>cv.toBlob(r,"image/png"))],"p.png",{type:"image/png"}); L=await go(png); ok("a photo becomes a JPEG",L[0]==="json"&&L[1]===1);
  await go(new File(["not a picture"],"x.jpg",{type:"image/jpeg"})); ok("a broken photo",/could not open the pictures/.test(txt())&&!calls.length);
  L=await go(await scan(30)); ok("a very long scan names what is left",/could not be read: 25, 26, 27, 28, 29, 30/.test(txt()));
  return bad; },real);
console.log(JSON.stringify(r),JSON.stringify(errs)); await b.close(); process.exit((r.bad||r).length||errs.length?1:0); })();
