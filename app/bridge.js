/* Bench pages run in a frame inside Court Desk. The frame's own claude API does not answer,
   so every call goes through the page above. Arguments are copied into that page's realm,
   because the store accepts only its own plain data. */
(function(){
  let P=null; try{ if(window.parent!==window && window.parent.claude && window.parent.claude.use) P=window.parent; }catch(e){}
  let B=null;
  /* the bench code asks window.__cdC: the bridge inside Court Desk, the page's own API when opened alone */
  Object.defineProperty(window,"__cdC",{configurable:true,get(){ return B||window.claude; }});
  if(!P) return;
  const isObj=x=>x!==null && typeof x==="object";
  const toParent=x=>{
    if(!isObj(x)) return x;
    if(typeof AbortSignal!=="undefined" && x instanceof AbortSignal){ const c=new P.AbortController(); if(x.aborted) c.abort(); else x.addEventListener("abort",()=>c.abort()); return c.signal; }
    try{ return P.structuredClone(x); }catch(e){}
    if(Array.isArray(x)){ const a=new P.Array(); x.forEach(v=>a.push(toParent(v))); return a; }
    const o=new P.Object(); for(const k of Object.keys(x)) o[k]=toParent(x[k]); return o;
  };
  /* stand-ins over empty targets: the API's objects are frozen, and a proxy over a frozen object must return its own values */
  const member=(v,k)=>{
    const x=Reflect.get(v,k);
    if(typeof x==="function") return function(...a){ return wrap(x.apply(v,a.map(toParent))); };
    if(Array.isArray(x)) return x.map(wrap);
    if(isObj(x) && k!=="data") return wrap(x);
    return x;
  };
  /* plain data (a document's fields) is copied into this page; API objects keep their methods behind a stand-in */
  const plain=v=>{ if(typeof v!=="object") return false; const p=Object.getPrototypeOf(v); return p===null || (Object.getPrototypeOf(p)===null && p.constructor && p.constructor.name==="Object" && !Object.values(v).some(x=>typeof x==="function")); };
  const wrap=v=>{
    if(v==null) return v;
    if(typeof v!=="object" && typeof v!=="function") return v;
    if(typeof v.then==="function") return Promise.resolve(v).then(wrap);
    if(Array.isArray(v)) return v.map(wrap);
    if(plain(v)){ try{ return structuredClone(v); }catch(e){} }
    const h={ get:(_,k)=>member(v,k), has:(_,k)=>k in v };
    if(typeof v==="function") h.apply=(_,th,a)=>wrap(v.apply(undefined,a.map(toParent)));
    return new Proxy(typeof v==="function"? function(){} : {}, h);
  };
  B={ use:n=>wrap(P.__cdUse? P.__cdUse(n) : P.claude.use(n)) };
})();
