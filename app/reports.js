/* Qaziyya: the court's returns in the Judicial Administration's own files.
   Monthly report (Word), Table 5 (Excel: cases pending at the month's end and cases concluded in it) and the daily sheet (Excel),
   filled from the cases. The files keep their layout; rows are added where there are more cases than the template has. */
const XNS="http://schemas.openxmlformats.org/spreadsheetml/2006/main", XDR="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing", XMLNS_XML="http://www.w3.org/XML/1998/namespace";
async function formZip(key){
  if(!window.JSZip) await loadScript("lib/jszip.min.js");
  if(!window._FORMB) window._FORMB=fetch("forms.json").then(r=>{ if(!r.ok) throw new Error("forms.json"); return r.json(); }).catch(e=>{ window._FORMB=null; throw e; });
  const B=await window._FORMB; if(!B[key]) throw new Error("form "+key); return JSZip.loadAsync(B[key],{base64:true});
}
/* ---------- which cases count ---------- */
const rCases=()=>Store.cases.filter(c=>!isSample(c)||UI.statSamples);
const filedOn=c=>{ const x=c.dates||{}; return x.acceptedAt||x.filedOn||x.appliedAt||x.courtAt||c.created; };
const doneOn=c=>{ const x=c.dates||{}; return x.judgedAt||(c.group==="ord"&&x.orderAt)||(c.status==="closed"?disposedOn(c):null)||null; };
const isDone=(c,at)=>{ const d=D(doneOn(c)); return !!d&&d<at; };
const pendingAt=at=>rCases().filter(c=>D(filedOn(c))<at&&!isDone(c,at));
const inMonth=(v,y,m)=>{ const d=D(v); return !!d&&d.getFullYear()===y&&d.getMonth()===m; };
const dots=v=>{ const d=D(v); if(!d) return ""; const p=n=>String(n).padStart(2,"0"); return p(d.getDate())+"."+p(d.getMonth()+1)+"."+d.getFullYear(); };
const monthName=(y,m)=>fD(new Date(y,m,15)).replace(/^\d+\s*/,"").replace(/\s*\d{4}$/,"");
const confessed=c=>{ const x=c.dates||{}; return !!(x.prelimConfessed||x.pleaDealAt||x.pleaChangedAt); };
const judgWritten=c=>(c.disposal&&c.disposal.madeAt)||(c.docs||[]).filter(d=>/judg/.test(d.kind||"")).map(d=>d.aiApproved||d.at||d.created||d.date).filter(Boolean).sort()[0]||null;
const accused=c=>partiesOf(c,"b").length?partiesOf(c,"b"):[{name:c.partyB||""}];
const lawOf=c=>{ const L=[...new Set((c.charges||[]).map(y=>y.law).filter(Boolean))], A=[...new Set((c.charges||[]).map(y=>y.arts).filter(Boolean))]; return [L.join("\n")||c.laws||"",A.join("\n")]; };
const hearingsIn=(c,a,b)=>(c.hearings||[]).filter(y=>{ const d=D(y.at); return d&&d>=a&&d<b; });
const adjBy=y=>y.status==="adj"?(y.adjBy==="court"?"court":"other"):null;

/* ---------- spreadsheet helpers ---------- */
const colN=ref=>{ const m=String(ref).match(/^([A-Z]+)/); return m?m[1].split("").reduce((n,ch)=>n*26+ch.charCodeAt(0)-64,0):0; };
const colL=n=>{ let s=""; while(n>0){ const r=(n-1)%26; s=String.fromCharCode(65+r)+s; n=Math.floor((n-1)/26); } return s; };
const xEls=(el,tag)=>[...el.getElementsByTagNameNS(XNS,tag)];
async function xOpen(key){ const zip=await formZip(key), P=new DOMParser();
  const wb=P.parseFromString(await zip.file("xl/workbook.xml").async("string"),"application/xml");
  const rels=P.parseFromString(await zip.file("xl/_rels/workbook.xml.rels").async("string"),"application/xml");
  const sst=zip.file("xl/sharedStrings.xml")? xEls(P.parseFromString(await zip.file("xl/sharedStrings.xml").async("string"),"application/xml"),"si").map(si=>xEls(si,"t").map(t=>t.textContent).join("")):[];
  const sheets={}; for(const s of xEls(wb,"sheet")){ const id=s.getAttribute("r:id")||s.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id");
    const rel=[...rels.getElementsByTagName("Relationship")].find(r=>r.getAttribute("Id")===id); const path="xl/"+rel.getAttribute("Target").replace(/^\/?xl\//,"");
    sheets[s.getAttribute("name")]={path,doc:P.parseFromString(await zip.file(path).async("string"),"application/xml")}; }
  return {zip,wb,sst,sheets};
}
function xRow(doc,r){ const sd=xEls(doc,"sheetData")[0]; let row=xEls(sd,"row").find(e=>+e.getAttribute("r")===r);
  if(!row){ row=doc.createElementNS(XNS,"row"); row.setAttribute("r",r); const after=xEls(sd,"row").find(e=>+e.getAttribute("r")>r); sd.insertBefore(row,after||null); } return row; }
function xCell(doc,ref){ const r=+ref.match(/\d+/)[0], row=xRow(doc,r); let c=xEls(row,"c").find(e=>e.getAttribute("r")===ref);
  if(!c){ c=doc.createElementNS(XNS,"c"); c.setAttribute("r",ref); const after=xEls(row,"c").find(e=>colN(e.getAttribute("r"))>colN(ref)); row.insertBefore(c,after||null); } return c; }
function xGet(X,doc,ref){ const c=xCell(doc,ref), v=xEls(c,"v")[0], is=xEls(c,"t").map(t=>t.textContent).join(""); return c.getAttribute("t")==="s"&&v? X.sst[+v.textContent]||"": is||(v?v.textContent:""); }
function xSet(doc,ref,v){ const c=xCell(doc,ref); while(c.firstChild) c.removeChild(c.firstChild); c.removeAttribute("t");
  if(v==null||v==="") return;
  if(typeof v==="number"){ const e=doc.createElementNS(XNS,"v"); e.textContent=String(v); c.appendChild(e); return; }
  c.setAttribute("t","inlineStr"); const is=doc.createElementNS(XNS,"is"), tt=doc.createElementNS(XNS,"t"); tt.setAttributeNS(XMLNS_XML,"xml:space","preserve"); tt.textContent=xmlText(v); is.appendChild(tt); c.appendChild(is); }
/* add k rows after row `after`, copying its look; everything below moves down */
function xInsertRows(doc,drawing,after,k){ if(k<=0) return;
  const shift=s=>s.replace(/(\$?[A-Z]{1,3}\$?)(\d+)/g,(m,a,n)=>+n>after?a+(+n+k):m);
  xEls(doc,"row").slice().reverse().forEach(row=>{ const r=+row.getAttribute("r"); if(r>after){ row.setAttribute("r",r+k); xEls(row,"c").forEach(c=>c.setAttribute("r",shift(c.getAttribute("r")))); } });
  xEls(doc,"f").forEach(f=>f.textContent=shift(f.textContent));
  xEls(doc,"mergeCell").forEach(m=>m.setAttribute("ref",shift(m.getAttribute("ref"))));
  const dim=xEls(doc,"dimension")[0]; if(dim) dim.setAttribute("ref",shift(dim.getAttribute("ref")));
  if(drawing) [...drawing.getElementsByTagNameNS(XDR,"row")].forEach(e=>{ if(+e.textContent>=after) e.textContent=String(+e.textContent+k); });
  const base=xEls(doc,"row").find(e=>+e.getAttribute("r")===after);
  for(let i=k;i>=1;i--){ const nr=base.cloneNode(true); nr.setAttribute("r",after+i); xEls(nr,"c").forEach(c=>{ c.setAttribute("r",colL(colN(c.getAttribute("r")))+(after+i)); while(c.firstChild) c.removeChild(c.firstChild); c.removeAttribute("t"); }); base.parentNode.insertBefore(nr,base.nextSibling); }
}
async function xSave(X,name,drawing,drawingPath){
  const ser=new XMLSerializer();
  for(const s of Object.values(X.sheets)) X.zip.file(s.path,ser.serializeToString(s.doc));
  if(drawing) X.zip.file(drawingPath,ser.serializeToString(drawing));
  /* the formulas are worked out again when the file is opened */
  if(X.zip.file("xl/calcChain.xml")){ X.zip.remove("xl/calcChain.xml");
    X.zip.file("xl/_rels/workbook.xml.rels",(await X.zip.file("xl/_rels/workbook.xml.rels").async("string")).replace(/<Relationship [^>]*calcChain[^>]*\/>/,""));
    X.zip.file("[Content_Types].xml",(await X.zip.file("[Content_Types].xml").async("string")).replace(/<Override [^>]*calcChain[^>]*\/>/,"")); }
  let wb=ser.serializeToString(X.wb); wb=/<calcPr[^>]*\/>/.test(wb)? wb.replace(/<calcPr([^>]*)\/>/,(m,a)=>"<calcPr"+a.replace(/\s*fullCalcOnLoad="[^"]*"/,"")+' fullCalcOnLoad="1"/>'): wb.replace("</workbook>",'<calcPr fullCalcOnLoad="1"/></workbook>'); X.zip.file("xl/workbook.xml",wb);
  if(X.zip.file("docProps/core.xml")){ let x=await X.zip.file("docProps/core.xml").async("string"); x=x.replace(/<dc:creator>[^<]*<\/dc:creator>/,"<dc:creator>"+(Store.settings.court||"").replace(/&/g,"&amp;")+"</dc:creator>").replace(/<cp:lastModifiedBy>[^<]*<\/cp:lastModifiedBy>/,"<cp:lastModifiedBy>Qaziyya</cp:lastModifiedBy>"); X.zip.file("docProps/core.xml",x); }
  const blob=await X.zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
  await saveBlobAs(name,blob); return blob;
}

/* ---------- Table 5 ---------- */
const TICK="✓";
const flagRE={traf:/މީހުން ޓްރެފިކް|ހިއުމަން ޓްރެފިކ|human traffick/i,dv:/ގެވެށި|domestic/i,child:/ކުޑަކުދިން|ކުޑަކުއްޖ|ކުއްޖެއްގެ|child/i};
function t5Row(doc,r,n,c,b,done){ const e=new Date(Math.min(+b-1,Date.now()));
  const x=c.dates||{}, A=accused(c), hay=DVU([c.offence,c.title,...(c.charges||[]).map(y=>y.text)].join(" ")), [law,arts]=lawOf(c), H=(c.hearings||[]).filter(y=>D(y.at)<=e).sort((p,q)=>D(p.at)-D(q.at));
  const held=H.filter(y=>y.status==="held").length, adjO=H.filter(y=>adjBy(y)==="other").length, adjC=H.filter(y=>adjBy(y)==="court").length, last=H.slice(-1)[0];
  const cust=A.find(p=>p.custody), rFrom=cust?(x.detainFrom||x.detainOrderAt||x.arrestedAt||""):"";
  const V={A:n,B:dots(filedOn(c)),C:dots(filedOn(c)),D:c.no||"",E:c.regNo||"",F:c.refNo||"",G:c.policeRef||"",H:law,I:arts,J:c.offence||typeName(c),
    N:flagRE.traf.test(hay)?TICK:"",O:flagRE.dv.test(hay)||c.type==="domviol"?TICK:"",P:flagRE.child.test(hay)?TICK:"",
    R:A.map(p=>[p.name,p.address].filter(Boolean).join("، ")).join("\n"),S:A.map(p=>p.address2||"").filter(Boolean).join("\n"),T:A.map(p=>p.idNo||"").join("\n"),
    U:A.some(p=>p.sex==="f")?TICK:"",V:A.some(p=>p.sex==="m")?TICK:"",W:A.map(p=>p.dob?dots(p.dob):"").join("\n"),X:A.map(p=>p.dob?String(ageOf(p.dob)):"").join("\n"),
    Y:Store.settings.judge||"",Z:dots(filedOn(c)),AA:dots(rFrom),AB:cust?(cust.custodyWhere||""):"",AC:rFrom?dayDiff(done?D(doneOn(c)):e,D(rFrom)):"",
    AD:last?dots(last.at):"",AE:last&&!done?dayDiff(e,D(last.at)):"",AG:H.length||"",
    AI:H.length?"ބޭއްވުނު_"+String(held).padStart(2,"0")+"\nކެންސަލްވި_"+String(adjO).padStart(2,"0")+"\nކެންސަލްކުރި_"+String(adjC).padStart(2,"0"):"",
    AJ:H.map(y=>dots(y.at)+" "+DVU((HK[y.kind]||[y.kind])[0])+(y.outcome?"، "+y.outcome:y.status==="adj"?"، ފަސްކުރެވުނު"+(y.adjWhy?": "+y.adjWhy:""):"")).join("\n"),
    AK:done? dots(doneOn(c))+" - "+(c.closedReason||"ނިމިފައި"): dots(e)+" - "+DVU(stageLabel(c.group,c.stage)),
    AL:!done&&dayDiff(e,D(filedOn(c)))>180?(c.delayReason||""):""};
  Object.entries(V).forEach(([k,v])=>xSet(doc,k+r,typeof v==="number"?v:String(v||"")));
}
async function makeTable5(y,m){
  const a=new Date(y,m,1), b=new Date(y,m+1,1), X=await xOpen("table5"), S=Object.values(X.sheets)[0], doc=S.doc;
  const drawPath=X.zip.file("xl/drawings/drawing1.xml")?"xl/drawings/drawing1.xml":null, drawing=drawPath?new DOMParser().parseFromString(await X.zip.file(drawPath).async("string"),"application/xml"):null;
  const P=pendingAt(b).sort((p,q)=>D(filedOn(p))-D(filedOn(q))), C=rCases().filter(c=>{ const d=D(doneOn(c)); return d&&d>=a&&d<b; }).sort((p,q)=>D(doneOn(p))-D(doneOn(q)));
  const when=monthName(y,m)+" "+y, court=Store.settings.court||"";
  xSet(doc,"A1",xGet(X,doc,"A1").replace("(ސެކްޝަން)",court).replace("(މަސް)",when));
  /* pending: rows 5-7 in the template */
  const k1=Math.max(0,P.length-3); xInsertRows(doc,drawing,7,k1);
  for(let r=5;r<=7+k1;r++) ["AI","AJ","AK"].forEach(cl=>xSet(doc,cl+r,""));
  P.forEach((c,i)=>t5Row(doc,5+i,i+1,c,b,false));
  /* the summary under the list */
  const s0=8+k1; const prev=pendingAt(a).length, filed=rCases().filter(c=>{ const d=D(filedOn(c)); return d&&d>=a&&d<b; }).length;
  [[0,prev],[1,0],[2,filed],[3,0],[4,C.length]].forEach(([i,v])=>xSet(doc,"H"+(s0+i),v));
  /* concluded this month: rows 15-22 */
  const h14=14+k1; xSet(doc,"A"+h14,xGet(X,doc,"A"+h14).replace("(މަސް)",when));
  const first=15+k1, k2=Math.max(0,C.length-8); xInsertRows(doc,drawing,first+7,k2);
  C.forEach((c,i)=>t5Row(doc,first+i,i+1,c,b,true));
  return xSave(X,"Table 5 "+when+".xlsx",drawing,drawPath);
}

/* ---------- the daily sheet ---------- */
async function makeDailySheet(day){
  const d0=D(day), d1=addD(d0,1), X=await xOpen("dailysheet"), S=X.sheets["Dhuvahu Sheet"].doc, N=X.sheets["Notice"]&&X.sheets["Notice"].doc;
  const L=[]; rCases().forEach(c=>hearingsIn(c,d0,d1).filter(y=>y.status!=="moved").forEach(y=>L.push({c,y}))); L.sort((p,q)=>D(p.y.at)-D(q.y.at));
  xSet(S,"A1",xGet(X,S,"A1").replace(/[:：]?\s*$/,"")+": "+fD(d0));
  L.slice(0,198).forEach(({c,y},i)=>{ const r=4+i, A=accused(c);
    const V={A:i+1,B:fT(y.at),C:c.no||"",D:A.map(p=>[p.name,p.address].filter(Boolean).join("، ")).join("\n"),E:c.offence||typeName(c),F:y.room||"",G:"ހާޒިރުވެގެން",H:c.group==="civ"||c.group==="fam"?"ބަދަލުލިބޭ":"ދަޢުވާލިބޭ",I:DVU((HK[y.kind]||[y.kind])[0])};
    Object.entries(V).forEach(([k,v])=>xSet(S,k+r,v));
    if(N){ const priv=protCase(c); /* the notice is put up for everyone: no family named in a protection order case */ const W={A:fT(y.at),B:y.room||"",C:priv?"":A.map(p=>p.address||"").join("\n"),D:priv?publicNames(c):A.map(p=>p.name).join("\n"),E:DVU((HK[y.kind]||[y.kind])[0]),F:c.offence||typeName(c),G:dots(filedOn(c)),H:c.no||"",I:i+1};
      Object.entries(W).forEach(([k,v])=>xSet(N,k+(3+i),v)); } });
  return xSave(X,"Daily sheet "+isoD(d0)+".xlsx");
}

/* ---------- the monthly report (Word) ---------- */
const MRE=[/ޖެނު|ޖަނަ/,/ފެބު|ފެބްރު/,/މާރ|މާޗ/,/އޭޕްރ/,/މެއި/,/ޖޫން/,/ޖުލަ/,/އޮގަ/,/ސެޕް/,/އޮކް/,/ނޮވެ/,/ޑިސެ/];
const tcTxt=tc=>[...tc.getElementsByTagNameNS(WNS,"t")].map(e=>e.textContent).join("").trim();
function tcSet(doc,tc,v){ const ts=[...tc.getElementsByTagNameNS(WNS,"t")]; v=v==null?"":String(v);
  if(ts.length){ ts.forEach((e,i)=>e.textContent=i?"":v); return; } if(v) writeCell(doc,tc,v); }
function monthRows(tbl){ const out={}; kids(tbl,"tr").forEach(tr=>{ const cs=kids(tr,"tc"), txt=cs.map(tcTxt).map(DVU);
  const mi=txt.findIndex(s=>MRE.some(re=>re.test(s))); if(mi>=0){ const k=MRE.findIndex(re=>re.test(txt[mi])); if(!(k in out)) out[k]={tr,cs,mi}; }
  else if(txt.some(s=>/^ޖުމްލަ$/.test(s))&&Object.keys(out).length===12) out.total={tr,cs,mi:txt.findIndex(s=>/^ޖުމްލަ$/.test(s))}; }); return out; }
/* fill month rows: vals(k) gives the cells left of the month name, in order */
function fillMonths(doc,tbl,upto,vals){ const M=monthRows(tbl), sum=[];
  for(let k=0;k<=upto;k++){ const R0=M[k]; if(!R0) continue; const v=vals(k); v.forEach((x,i)=>{ if(R0.cs[i]&&i<R0.mi){ tcSet(doc,R0.cs[i],x); sum[i]=(sum[i]||0)+(+x||0); } }); }
  for(let k=upto+1;k<12;k++){ const R0=M[k]; if(R0) R0.cs.slice(0,R0.mi).forEach(tc=>tcSet(doc,tc,"")); }
  if(M.total) sum.forEach((s,i)=>{ if(M.total.cs[i]&&i<M.total.mi) tcSet(doc,M.total.cs[i],s); }); }
function listRows(doc,tbl,items,cols){ /* header row, then data rows, the last one may be a total */
  const rows=kids(tbl,"tr"), totalTr=rows.find((tr,i)=>i>0&&kids(tr,"tc").map(tcTxt).some(s=>/^ޖުމްލަ$/.test(DVU(s)))), data=rows.slice(1).filter(tr=>tr!==totalTr);
  while(data.length<items.length){ const nr=data[data.length-1].cloneNode(true); data[data.length-1].parentNode.insertBefore(nr,data[data.length-1].nextSibling); data.push(nr); }
  data.forEach((tr,i)=>{ const cs=kids(tr,"tc"); cols(items[i],i).forEach((v,j)=>{ if(cs[j]) tcSet(doc,cs[j],items[i]?v:(j===cs.length-1?String(i+1):"")); }); });
  if(totalTr){ const cs=kids(totalTr,"tc"), ti=cs.map(tcTxt).findIndex(s=>/^ޖުމްލަ$/.test(DVU(s))); if(ti>0) tcSet(doc,cs[ti-1],items.reduce((n,it)=>n+(+(it&&it.n)||0),0)); } }
async function makeMonthly(y,m){
  const F=await parseForm("monthly"), doc=F.doc, body=doc.getElementsByTagNameNS(WNS,"body")[0];
  const all=rCases(), mm=(v,k)=>inMonth(v,y,k);
  /* the text: year, month, no sections in this court */
  [...body.getElementsByTagNameNS(WNS,"p")].forEach(p=>{ let r=pTxt(p), T=r.trim(), k;
    if(/^މަސް \/ އަހަރު$/.test(T)){ replaceInPara(p,r.indexOf(T),r.indexOf(T)+T.length,monthName(y,m)+" "+y); return; }
    if(/^ބީ \(ކޯޑް\) ސެކްޝަން$/.test(T)){ replaceInPara(p,r.indexOf(T),r.indexOf(T)+T.length,""); return; }
    while((k=r.indexOf("(އަހަރު)"))>=0){ replaceInPara(p,k,k+8,String(y)); r=pTxt(p); }
    if((k=r.indexOf("ކޮވިޑް"))>=0) replaceInPara(p,k,k+6,""); });
  const top=[...body.getElementsByTagNameNS(WNS,"tbl")].filter(tb=>{ let e=tb.parentNode; while(e&&e!==body){ if(e.localName==="tbl") return false; e=e.parentNode; } return true; });
  const byHead=re=>top.find(tb=>re.test(DVU(kids(kids(tb,"tr")[0],"tc").map(tcTxt).join("|"))));
  /* 01: cases filed, by what the finding rested on */
  const t01=byHead(/އިއުތިރާފްގެ މައްޗަށް/);
  if(t01) fillMonths(doc,t01,m,k=>{ const L=all.filter(c=>mm(filedOn(c),k)), cr=L.filter(c=>c.type==="trial"); const conf=cr.filter(confessed).length, ev=cr.filter(c=>!confessed(c)&&(c.dates||{}).judgedAt).length; return [L.length,0,ev,conf]; });
  /* 02: hearings this month */
  const a=new Date(y,m,1), b=new Date(y,m+1,1), HM=[]; all.forEach(c=>hearingsIn(c,a,b).forEach(y0=>HM.push({c,y:y0})));
  const t02=byHead(/^ކެންސަލުވި\|ކެންސަލުކުރި\|ބޭއްވުނު/);
  if(t02){ const cs=kids(kids(t02,"tr")[1],"tc"), held=HM.filter(z=>z.y.status==="held").length, cC=HM.filter(z=>adjBy(z.y)==="court").length, cO=HM.filter(z=>adjBy(z.y)==="other").length;
    [cO,cC,held,0,HM.length,HM.length,""].forEach((v,i)=>cs[i]&&tcSet(doc,cs[i],v)); }
  const reasons=f=>{ const o={}; HM.filter(z=>adjBy(z.y)===f).forEach(z=>{ const k=z.y.adjWhy||t((ADJ_BY.find(q=>q[0]===z.y.adjBy)||[,"އެހެން ސަބަބެއް"])[1],"Other"); o[k]=(o[k]||0)+1; }); return Object.entries(o).map(([k,n])=>({k,n})); };
  const t12=byHead(/ކެންސަލްކުރި ސަބަބު/), t22=byHead(/ކެންސަލްވި ސަބަބު/);
  if(t12) listRows(doc,t12,reasons("court"),(it,i)=>it?[it.n,it.k,i+1]:["","",i+1]);
  if(t22) listRows(doc,t22,reasons("other"),(it,i)=>it?[it.n,it.k,i+1]:["","",i+1]);
  /* 03: withdrawn, transferred */
  const t03=byHead(/ތަހްވީލުކުރި\|ތަނާޒުލުވި/);
  if(t03) fillMonths(doc,t03,m,k=>{ const L=all.filter(c=>c.status==="closed"&&mm(disposedOn(c),k)); return [L.filter(c=>/ތަހްވީލ|ފޮނުވ|ޕީޖީ.*އަނބުރާ|އަނބުރާ.*ޕީޖީ|transfer/i.test(DVU(c.closedReason||""))).length,L.filter(c=>/ތަނާޒުލ|withdraw/i.test(DVU(c.closedReason||""))).length]; });
  /* 04: lawyers in the cases concluded */
  const t04=byHead(/އަމިއްލަ ވަކީލުން/);
  if(t04) fillMonths(doc,t04,m,k=>{ const L=all.filter(c=>mm(doneOn(c),k)&&accused(c).some(p=>p.lawyer)); const st=L.filter(c=>accused(c).some(p=>p.lawyer&&(p.legalAid||/ލީގަލް އެއިޑ|ދައުލަތުގެ ފަރާތުން|އެޓަރނީ ޖެނެރަލ|AG/i.test(DVU(p.lawyer))))).length; return [L.length,L.length-st,st]; });
  /* 06: judgments not yet written up */
  const judged=all.filter(c=>(c.dates||{}).judgedAt&&D(c.dates.judgedAt)<b);
  const t06=byHead(/ރިޕޯޓް ނިމިފައިނުވާ ސަބަބު\|ނިންމި/);
  const notW=judged.filter(c=>{ const w=judgWritten(c); return !w||D(w)>=b; });
  if(t06) listRows(doc,t06,notW.map(c=>({c,n:1})),(it,i)=>it?["ޑްރާފްޓްކުރުމަށް",Store.settings.judge||"",dots(it.c.dates.judgedAt),it.c.no||"",i+1]:["","","","-",""]);
  const t61=byHead(/^ލިޔެވިފައިނުވާ\|ލިޔެވުނު\|ލިޔަން ހުރި\|މަސް/);
  if(t61) fillMonths(doc,t61,m,k=>{ const s=new Date(y,k,1), e=new Date(y,k+1,1);
    const prev=judged.filter(c=>D(c.dates.judgedAt)<s&&!(judgWritten(c)&&D(judgWritten(c))<s)).length, rec=judged.filter(c=>{ const d=D(c.dates.judgedAt); return d>=s&&d<e; }).length;
    const wr=judged.filter(c=>{ const w=D(judgWritten(c)); return w&&w>=s&&w<e; }).length; return [prev+rec-wr,wr,prev+rec,rec,prev]; });
  const t62=byHead(/ކުރީ މަހެއްގައި ހުކުމްކޮށްފައިވާ/);
  if(t62) fillMonths(doc,t62,m,k=>{ const s=new Date(y,k,1), e=new Date(y,k+1,1), W=judged.filter(c=>{ const w=D(judgWritten(c)); return w&&w>=s&&w<e; });
    return [W.filter(c=>D(c.dates.judgedAt)<s).length,W.filter(c=>D(c.dates.judgedAt)>=s).length]; });
  /* 10: court orders made from the forms */
  const t10=byHead(/^ޢަދަދު\|ތަފްޞީލު|^އަދަދު\|ތަފްސީލު/);
  if(t10){ const log=[]; all.forEach(c=>(c.formsLog||[]).filter(z=>D(z.at)>=a&&D(z.at)<b).forEach(z=>log.push(z.key)));
    const cnt=re=>log.filter(k=>re.test(k)).length;
    kids(t10,"tr").slice(1).forEach(tr=>{ const cs=kids(tr,"tc"), L=DVU(tcTxt(cs[1]||cs[0]));
      const v=/^ކޯޓަށް ހާޒިރުވުމަށް ފޮނުވުނު އަމުރު/.test(L)?cnt(/^j24(-02|-03)?$/): /ބަންދުގައި ބަހައްޓައިގެން/.test(L)?cnt(/^(j15|j24-04)$/): /ދައުލަތުގެ ވަކީލުންނަށް/.test(L)?cnt(/^j24-01$/): null;
      if(v!=null) tcSet(doc,cs[0],v); }); }
  F.slots=[]; const blob=await buildForm(F,{});
  await saveBlobAs("Monthly report "+monthName(y,m)+" "+y+".docx",blob); return blob;
}

/* ---------- on the statistics page ---------- */
function reportsCard(a){
  const y=a.getFullYear(), m=a.getMonth(), day=h("input",{class:"inp",type:"date",value:isoD(new Date()),style:"max-width:170px"});
  const run=(fn,label)=>h("button",{class:"btn",type:"button",onclick:async e=>{ const bt=e.currentTarget; bt.disabled=true; try{ await fn(); }catch(err){ console.error(err); toast(t("ފައިލު ހެދޭނުވި: ","Could not make the file: ")+err.message); } bt.disabled=false; }},I("down"),label);
  return h("section",{class:"card"},h("h3",null,t("ޖުޑީޝަލް އެޑްމިނިސްޓްރޭޓިވް ޑިޕާޓްމަންޓަށް ފޮނުވާ ރިޕޯޓުތައް","Returns to the Judicial Administration")),
    h("p",{class:"sm mut",style:"margin:0 0 8px"},t("ރަސްމީ ފޯމުތަކުގައި، މައްސަލަތަކުގެ މައުލޫމާތުން ފުރިފައި. ފޮނުވުމުގެ ކުރިން ބަލާލުން.","In the official files, filled from the cases. Check before sending.")),
    h("div",{class:"bar"},run(()=>makeMonthly(y,m),t("މަސްދުވަހުގެ ރިޕޯޓު","Monthly report")+" · "+monthName(y,m)),run(()=>makeTable5(y,m),t("ޓޭބަލް 5","Table 5")+" · "+monthName(y,m))),
    h("div",{class:"bar",style:"margin-top:8px"},day,run(()=>makeDailySheet(day.value),t("ދުވަހުގެ ޝީޓު","Daily sheet"))));
}
