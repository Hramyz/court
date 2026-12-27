/* Qaziyya starts here, after every other file has arrived: loaded last, so that on a slow connection
   no page is opened with a part of the app still missing. */
"use strict";
Promise.allSettled([loadRules(),loadProc()]).then(L=>{
  initStore(); route();
  if(L.every(x=>x.status==="fulfilled")) return;
  /* the sentencing rules or the procedure steps did not arrive: the pages that need them would wait for ever */
  L.forEach(x=>x.reason&&console.warn(x.reason));
  document.body.appendChild(h("div",{id:"partload",role:"alert"},h("div",null,h("b",null,t("އެޕުގެ ބައެއް ލޯޑެއް ނުވި.","A part of the app did not load."))," ",t("ގުޅުން (އިންޓަރނެޓު) ބައްލަވައިފައި އަލުން ލޯޑުކުރައްވާ.","Check the connection, then load it again.")),
    h("button",{class:"btn sm",type:"button",onclick:()=>location.reload()},t("އަލުން ލޯޑުކުރުން","Load again"))));
});
