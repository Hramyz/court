/* Qaziyya starts here, after every other file has arrived: loaded last, so that on a slow connection
   no page is opened with a part of the app still missing. */
"use strict";
Promise.all([loadRules().catch(()=>null),loadProc().catch(()=>null)]).finally(()=>{ initStore(); route(); });
