/* Qaziyya: sample cases, one or more of every kind, for trying the system out.
   Every name, ID number and fact here is made up. Each sample is marked (c.sample) and its title starts
   with "ނަމޫނާ", numbers are S-01/2026 and so on, so they never take a court number; Settings removes them all at once.
   Dates are set from today, so the time limits, tasks and the remand list show what the system does with them. */
"use strict";
const SAMPLE_PRE="ނަމޫނާ · ";
const isSample=c=>!!(c&&c.sample);
const sampleCount=()=>Store.cases.filter(isSample).length;

function sampleDefs(){
  const T0=today0(), now=new Date();
  const dD=n=>isoD(addD(T0,n));                                  /* a date n days from today */
  const dT=(n,hh,mm)=>{ const d=addD(T0,n); d.setHours(hh||10,mm||0,0,0); return isoDT(d); };
  const hA=n=>isoDT(addH(now,-n));                                /* n hours ago */
  let k=0; const id=()=>"A"+String(900100+(++k));                 /* made-up ID card numbers */
  const ORG=/ޕޮލިސް|ޕްރޮސިކިއުޓަރ|ކޯޓު$|ކުންފުނި/;                 /* institutions get no ID card or home address */
  const P=(role,name,x)=>Object.assign(newParty(role,name),ORG.test(name)?{}:{idNo:id(),address:"ބ. އޭދަފުށި، ނަމޫނާގެ"},x||{});
  const PG="ޕްރޮސިކިއުޓަރ ޖެނެރަލްގެ އޮފީސް", MPS="މޯލްޑިވްސް ޕޮލިސް ސަރވިސް";
  const C=(text,law,arts,x)=>Object.assign(newCharge(text,law),{arts:arts||""},x||{});
  const E=(kind,label,folio,status,x)=>Object.assign({id:uid(),kind,label,folio,by:"a",charges:[],status:status||"pend",at:"",note:""},x||{});
  const H=(at,kind,status,minutes,outcome)=>({id:uid(),at,kind,status:status||"sched",minutes:minutes||"",outcome:outcome||"",checks:{}});
  const A=(kind,by,filedAt,text,x)=>Object.assign({id:uid(),kind,by,filedAt,text,response:"",status:"pend",decidedAt:"",reasons:""},x||{});
  const L=[];
  const S=(n,type,stage,o)=>L.push(Object.assign({n,type,stage},o));

  /* ---- criminal ---- */
  S(1,"trial","disc",{created:dT(-24,9),title:"ވައްކަންކުރުން (ގެއަކުން ފޯނެއް)",
    parties:[P("a",PG),P("b","އަހުމަދު ސާމިރު",{dob:"1998-03-14",sex:"m",lawyer:"ނަމޫނާ ލީގަލް (ހިޔާލީ ވަކީލު)",custody:true,custodyWhere:"ފުލުހުންގެ ބަންދު",custodyUntil:dT(5,23,59)})],
    charges:[C("ގެއަކަށް ވަދެ ފޯނެއް ވަގަށް ނެގުން","9/2014","211(ހ)",{plea:"deny"}),C("މުދަލަށް ގެއްލުންދިނުން (ދޮރު ހަލާކުކުރުން)","9/2014","220",{plea:"deny"})],
    evidence:[E("doc","ފުލުހުންގެ ތަހުގީގު ރިޕޯޓު","3-9","heard"),E("wit","ހެކިވެރިޔާ 1: ގޭގެ ވެރިޔާ","12-14","heard"),E("wit","ހެކިވެރިޔާ 2: ތަހުގީގުކުރި ފުލުހު","15","pend"),E("av","ސީސީޓީވީ ފުޓޭޖް","20","pend")],
    hearings:[H(dT(-10,10),"prelim","held","ދައުވާ ކިޔައިދީ ދައުވާ ލިބޭ ފަރާތުން ސުވާލުކުރުމުން ދެވަނަ ދައުވާއަށް ވެސް އިންކާރުކުރި. ހެކި ހާމަކުރުމަށް ތާރީހު ކަނޑައެޅި.","ހެކި ހާމަކުރުމަށް"),H(dT(2,10),"s115")],
    apps:[A("bail","b",dD(-2),"ޝަރީއަތް ނިމެންދެން ޝަރުތުކޮށް ބަންދުން ދޫކޮށްދިނުމަށް. ދައުވާ ލިބޭ ފަރާތަކީ ދަރިއަކު ބަލަހައްޓާ މީހެކެވެ.")],
    dates:{papersServed:dD(-20),prelimAt:dT(-10,10),ptmBy:dD(4),detainOrderAt:dD(-25)},
    doc:["ދައުވާ ޝީޓު","ދައުވާ: 9/2014 ގެ 211(ހ) ވަނަ މާއްދާ. ހިޔާލީ ދައުވާއެކެވެ. ދައުވާ ލިބޭ ފަރާތް، ނަމޫނާގެ ނަމަކަށް ކިޔާ ގެއަކަށް ރޭގަނޑު ވަދެ ފޯނެއް ވަގަށް ނެގިކަމަށް."]});
  S(2,"trial","prelim",{created:dT(-6,9),title:"ހަމަލާދިނުން",
    parties:[P("a",PG),P("b","އިބްރާހީމް ނާފިއު",{dob:"2001-11-02",sex:"m"})],
    charges:[C("މީހަކަށް ހަމަލާދިނުން","9/2014","130(ހ)",{plea:"admit"})],
    evidence:[E("exp","ޑޮކްޓަރުގެ ރިޕޯޓު","6","pend")],
    hearings:[H(dT(-2,11),"prelim","held","ދައުވާ ކިޔައިދިނުމުން ދައުވާ ލިބޭ ފަރާތުން ކުށަށް އިއުތިރާފުވި. އަވަސްނިޔާ ފަށާނެ ތާރީހު ކަނޑައެޅި.","އިއުތިރާފުވި")],
    dates:{papersServed:dD(-5),prelimAt:dT(-2,11),prelimConfessed:1}});

  /* ---- court orders and detention ---- */
  S(3,"remand","app",{created:hA(2),title:"ބަންދަށް އެދުން: ވައްކަމުގެ ތުހުމަތު",
    parties:[P("a",MPS),P("b","މުހައްމަދު ޝާހިދު",{dob:"1995-06-21",sex:"m"})],charges:[C("ވައްކަންކުރުން (ތުހުމަތު)","9/2014","211")],
    dates:{arrestedAt:hA(20),courtAt:hA(2)},hearings:[H(isoDT(addH(now,1)),"remand")]});
  S(4,"bail","app",{created:dT(-2,14),title:"ކަފާލަތުގެ ދަށުން ދޫކުރުމަށް އެދުން",
    parties:[P("a","ހިޔާލީ ވަކީލު (ދައުވާ ލިބޭ ފަރާތުގެ ބަދަލުގައި)"),P("b","އަލީ ވަހީދު",{custody:true,custodyWhere:"ފުލުހުންގެ ބަންދު"})],charges:[C("ޖެހުން","9/2014","120")],
    dates:{appliedAt:dD(-2)},hearings:[H(dT(1,13),"ordh")]});
  S(5,"review","hear",{created:dT(-3,9),title:"ޝަރީއަތް ނިމެންދެން ބަންދުކުރުމުގެ އަމުރު މުރާޖައާކުރުން",
    parties:[P("a",PG),P("b","ހަސަން ފަރުހާދު",{custody:true,custodyWhere:"ޖަލު",custodyUntil:dT(3,23,59)})],charges:[C("ފޭރުން","9/2014","213")],
    dates:{lastOrderAt:dD(-27)},hearings:[H(dT(2,9),"review")]});
  S(6,"order","app",{created:hA(6),title:"ރާއްޖެއިން ބޭރަށް ފުރުން މަނާކުރުމަށް އެދުން",
    parties:[P("a",MPS),P("b","ޖޭމްސް ސާމްޕަލް",{nat:"ބިދޭސީ",idNo:"P0000000"})],charges:[C("މަކަރާއި ހީލަތުން މުދާ ނިގުޅައިގަތުން (ތުހުމަތު)","9/2014","212")],
    dates:{appliedAt:hA(6),travelBan:1}});
  S(7,"habeas","app",{created:dT(0,8),title:"ހޭބިއަސް ކޯޕަސް",
    parties:[P("a","މަރިޔަމް ރަޝީދާ (ބަންދުގައިވާ މީހާގެ މަންމަ)"),P("b",MPS)],dates:{appliedAt:dD(0)}});
  S(8,"property","decided",{created:dT(-6,10),title:"ހިފަހައްޓާފައިވާ ދޯނި އަނބުރާ ހޯދުމަށް",
    parties:[P("a","ހުސައިން ނަސީމް"),P("b",MPS)],dates:{appliedAt:dD(-6),orderAt:dD(-2)},
    hearings:[H(dT(-3,10),"ordh","held","ދޯނިއަކީ މައްސަލައާ ގުޅުމެއްނެތް މުދަލެއްކަން ފުލުހުން ގަބޫލުކުރި.","ދޫކުރަން ނިންމި")]});
  S(9,"trial","disc",{created:dT(-30,9),title:"ބިރުދެއްކުން: ދައުވާ ކުރިއަށް ގެންދާނެ ތަނެއް އޮތްތޯ (115)",
    parties:[P("a",PG),P("b","ހަސަން ޒާހިރު",{dob:"1990-06-21",sex:"m",lawyer:"ހިޔާލީ ވަކީލު"})],charges:[C("ބިރުދެއްކުން","9/2014","122",{plea:"deny"})],
    hearings:[H(dT(-14,10),"prelim","held","ދައުވާއަށް އިންކާރުކުރި.","އިންކާރުކުރި"),H(dT(0,14),"s115")],
    dates:{acceptedAt:dD(-30),papersServed:dD(-27),prelimAt:dT(-14,10),ptmBy:dD(1)}});
  S(10,"trial","ptm",{created:dT(-40,9),title:"ވައްކަންކުރުން: ހެއްކެއް ބާތިލުކުރުމަށް ކުރިން ހުށަހަޅާ ހުށަހެޅުން",
    parties:[P("a",PG),P("b","އަލީ ނަޝީދު",{dob:"1995-01-09",sex:"m",lawyer:"ހިޔާލީ ވަކީލު"})],charges:[C("ވައްކަންކުރުން","9/2014","211",{plea:"deny"})],
    hearings:[H(dT(-25,10),"prelim","held","ދައުވާއަށް އިންކާރުކުރި.","އިންކާރުކުރި"),H(dT(-8,10),"s115","held","ދައުވާ ކުރިއަށް ގެންދާނެ ތަނެއް އޮތްކަމަށް ނިންމި.","ކުރިއަށް")],
    apps:[A("ptm","b",dD(-3),"ފުލުހުން ނެގި ބަޔާން ވަކީލެއް ނެތި ނެގި ބަޔާނެއްކަމުން، ހެއްކެއްގެ ގޮތުގައި ގަބޫލުނުކުރުމަށް (ގަވާއިދު 117)")],
    dates:{acceptedAt:dD(-40),papersServed:dD(-37),prelimAt:dT(-25,10),ptmBy:dD(-2),s115At:dD(-8)}});
  S(11,"contempt","app",{created:dT(-1,11),title:"ކޯޓުގެ ހުރުމަތް ކެނޑުން",
    parties:[P("a","ކޯޓު"),P("b","ޝިފާނާ ރިޔާޒް")],dates:{appliedAt:dD(-1)}});
  S(12,"civtemp","app",{created:dT(-2,10),title:"ބޭންކް އެކައުންޓު ހިފަހައްޓަން އެދުން",
    parties:[P("a","ނަމޫނާ ޓްރޭޑިންގ (ހިޔާލީ ކުންފުނި)"),P("b","ރިފާއު އަހުމަދު")],dates:{appliedAt:dD(-2)},hearings:[H(dT(1,10),"orcivtemp")]});

  /* ---- civil ---- */
  S(13,"civil","reply",{created:dT(-45,9),title:"ދަރަނި ހޯދުން (45,000 ރުފިޔާ)",
    parties:[P("a","ފާތިމަތު ނަސްރީނާ"),P("b","އަބްދުﷲ ރިޔާސް",{lawyer:"ހިޔާލީ ވަކީލު"})],
    charges:[C("ދަރަންޏަށް ދިން 45,000 ރުފިޔާ އަނބުރާ ހޯދުން","","")],
    evidence:[E("doc","ދަރަނީގެ އެއްބަސްވުން","4-5","pend"),E("doc","ބޭންކް ޓްރާންސްފަރ ސްލިޕް","6","pend"),E("wit","ހެކިވެރިޔާ: އެއްބަސްވުމުގައި ސޮއިކުރި މީހާ","","pend")],
    dates:{filedOn:dD(-30),servedOn:dD(-12),ackAt:dD(-9)},hearings:[H(dT(6,10),"civfirst")],
    doc:["ދައުވާ ފޯމު","ދައުވާކުރާ ފަރާތުން ދަރަންޏަށް ދިން 45,000 ރުފިޔާ އަނބުރާ ދައްކަން ނިންމައިދިނުމަށް އެދި ހުށަހަޅާ ހިޔާލީ ދައުވާއެކެވެ."]});
  S(14,"inherit","hear",{created:dT(-60,9),title:"ތަރިކަ ބެހުން: ހިޔާލީ ތަރިކައެއް",
    parties:[P("a","ޒަކަރިއްޔާ ޖަމީލް (ފިރިހެން ދަރިފުޅު)"),P("b","އާމިނަތު ހަލީމާ (އަނބިމީހާ)"),P("b","ޝަހުމާ ޖަމީލް (އަންހެން ދަރިފުޅު)")],
    charges:[C("މަރުވި މީހާގެ ގެއާއި ބޭންކް އެކައުންޓު ވާރިސުންނަށް ބެހުން","","")],
    evidence:[E("doc","މަރުވިކަމުގެ ސެޓްފިކެޓު","3","heard"),E("doc","ގޭގެ ރަޖިސްޓަރީ","4-6","heard"),E("doc","ބޭންކް ސްޓޭޓްމަންޓު","7","pend")],
    dates:{filedOn:dD(-60),servedOn:dD(-50),defenceAt:dD(-38),defenceCopyAt:dD(-36),trackAt:dD(-30),finalAt:dD(25)},hearings:[H(dT(-7,10),"civfirst","held","ވާރިސުން ހާޒިރުވި. ގެ ބެހުމާމެދު ދެބަސްވުމެއް އުފެދިފައި.",""),H(dT(8,10),"civev")]});

  /* ---- family ---- */
  S(15,"divw","recon",{created:dT(-95,9),title:"ފަސްހު: ނަފަގާ ނުދިނުން",track:"fam-fasakh",
    parties:[P("a","ހައްވާ ނަޒީމާ",{sex:"f"}),P("b","މޫސާ ޝަރީފް",{sex:"m"})],
    dates:{filedOn:dD(-95),servedOn:dD(-88),reconFrom:dD(-86)},hearings:[H(dT(-80,10),"famfirst","held","ދެފަރާތް ހާޒިރުވި. ސުލްހައަށް ފޮނުވި.",""),H(dT(4,10),"famrecon")]});
  S(16,"custody","filed",{created:dT(-20,9),title:"ކުއްޖާގެ ހަޒާނަތް",
    parties:[P("a","ސަމީރާ އިސްމާއިލް",{sex:"f"}),P("b","ނާޒިމް ހަމީދު",{sex:"m"}),P("o","ކުއްޖާ (8 އަހަރު)",{dob:"2018-04-09"})],dates:{filedOn:dD(-20)}});
  S(17,"maint","served",{created:dT(-12,9),title:"ކުދިންގެ ނަފަގާ",
    parties:[P("a","ރަޝީދާ އަބްދުލް ގަނީ",{sex:"f"}),P("b","އިސްމާއިލް ފައިސަލް",{sex:"m"})],dates:{filedOn:dD(-12),servedOn:dD(-5)}});
  S(18,"marriage","filed",{created:dT(-3,9),title:"ހާކިމުގެ ވަލީކަމުގައި ކާވެނި",
    parties:[P("a","ނަސީމާ އަހުމަދު",{sex:"f",dob:"1999-08-30"}),P("o","ހުށަހެޅި ފިރިހެން މީހާ: ހިޔާލީ ނަމެއް",{sex:"m"})],dates:{filedOn:dD(-3)}});
  S(19,"paternity","hear",{created:dT(-60,9),title:"ނަސަބު ސާބިތުކުރުން",
    parties:[P("a","ފާތުމަތު ސުހާ",{sex:"f"}),P("b","ވިސާމް ރަޝީދު",{sex:"m"})],
    evidence:[E("exp","ޑީއެންއޭ ޓެސްޓުގެ ރިޕޯޓު","","pend"),E("doc","ކާވެނީގެ ސެޓްފިކެޓު","3","heard")],
    dates:{filedOn:dD(-60),servedOn:dD(-52)},hearings:[H(dT(-14,10),"famfirst","held","ދައުވާލިބޭ ފަރާތުން ނަސަބަށް އިންކާރުކުރި. ޑީއެންއޭ ޓެސްޓު ހެދުމަށް އަމުރުކުރި.","")]});
  S(20,"childprot","served",{created:dT(-2,9),title:"ކުއްޖެއްގެ ރައްކާތެރިކަން",
    parties:[P("a","ޗައިލްޑް އެންޑް ފެމިލީ ޕްރޮޓެކްޝަން ސަރވިސް"),P("b","ޝިފާނާ މަހުމޫދު",{sex:"f"}),P("o","ކުއްޖާ (7 އަހަރު)",{dob:"2019-05-12"})],
    evidence:[E("doc","އަވަށު ސިއްހީ މަރުކަޒުގެ ރިޕޯޓު","3","pend")],
    dates:{askedKind:"protect",takenAt:dD(-5),filedOn:dD(-2),servedOn:dD(-1),reportAskedAt:dD(-1)},hearings:[H(dT(2,10),"famprot")]});
  S(21,"domviol","appeal",{created:dT(-20,9),title:"ރައްކާތެރިކުރުމުގެ އަވަސް އަމުރު",
    parties:[P("a","ނަޝްވާ އިބްރާހީމް",{sex:"f"}),P("b","އާދިލް މޫސާ",{sex:"m"})],
    dates:{askedKind:"urgent",via:"self",filedOn:dD(-20),judgedAt:dD(-20),orderKind:"urgent",untilAt:isoD(dvCap("urgent",dD(-20))),copyAt:dD(-20),toldAt:dD(-19),askedAt:dD(-3),askedWhat:"object"},hearings:[H(dT(-20,10),"famdv","held","އެދޭ ފަރާތުގެ ވާހަކަ އަޑުއެހި. އަވަސް އަމުރު ނެރުނީ.",""),H(dT(4,10),"famdv")]});
  S(22,"sale","hear",{created:dT(-16,9),title:"ގޯއްޗެއް ވިއްކުން: ރީތިގެ",
    parties:[P("a","މޫސާ ރިޔާޒް",{sex:"m"}),P("b","އާމިނަތު ޝަހުމާ",{sex:"f"})],charges:[C("އަމިއްލަ ގޯއްޗެއްގެ މިލްކުވެރިކަން ވިއްކުމުގެ ގޮތުން ބަދަލުކުރުން","1/2002","18, 25")],
    evidence:[E("doc","ގޯތީގެ ރަޖިސްޓަރީ","2","heard"),E("doc","އަނެއް ގޭގެ ކުލީގެ އެއްބަސްވުން","4","pend")],
    trf:{plot:"ރީތިގެ، ރަޖިސްޓަރީ 112",plotKind:"private",owner:"y",home:"y",deps:"އަނބިމީހާއާއި 2 ކުދިން",buyer:"mv",price:"600000",taxPaid:"n",mort:"n",lease:"n",debt:"n",case:"n",dispute:"n",apart:"n"},trk:{own:dD(-3)},
    dates:{filedOn:dD(-16),servedOn:dD(-14),ackAt:dD(-10),annAt:dD(-9)},hearings:[H(dT(-3,10),"trsale","held","މިލްކުވެރިކަމުގެ ލިޔުންތައް ބެލި. ޓެކްސް ދެއްކިކަމުގެ ލިޔުން ހުށަހެޅުމަށް އެންގި.",""),H(dT(5,11),"trsale")]});
  S(23,"gift","served",{created:dT(-6,9),title:"އިމާރާތެއްގެ ބައެއް ދަރިއަކަށް ހިބައިން ދިނުން",
    parties:[P("a","އާއިޝަތު ނަޖީބާ",{sex:"f"}),P("b","ޔޫސުފް ނާޝިދު",{sex:"m"}),P("o","މަރިޔަމް ނާޝިދާ",{sex:"f"})],charges:[C("އިމާރާތެއްގެ އެއްބައި ހިބައިން ދިނުން","1/2002","17")],
    evidence:[E("doc","ގޯތީގެ ރަޖިސްޓަރީ","2","pend")],
    trf:{plot:"ނަމޫނާގެ، ރަޖިސްޓަރީ 87",plotKind:"state",owner:"y",rel:"near",home:"y",deps:"ނެތް",buyer:"mv",others:"object",toKids:"n",care:"n"},
    dates:{filedOn:dD(-6),servedOn:dD(-4)},hearings:[H(dT(8,10),"trgift")]});
  S(24,"will","hear",{created:dT(-18,9),title:"ވަސިއްޔަތެއް ތަންފީޒުކުރުން",
    parties:[P("a","ހަސަން ޒާހިރު",{sex:"m"}),P("b","އާއިޝަތު ޝިފާ",{sex:"f"}),P("o","އާދަމް ޒާހިރު",{sex:"m"})],charges:[C("ވަސިއްޔަތުން ދީފައިވާ އިމާރާތެއްގެ މިލްކުވެރިކަން ބަދަލުކުރުން","1/2002","17")],
    evidence:[E("doc","ވަސިއްޔަތުގެ ލިޔުން","2","heard"),E("doc","މަރުގެ ސެޓުފިކެޓު","1","heard")],
    trf:{wk:"exec",plot:"ސޯސަންގެ، ރަޖިސްޓަރީ 45",plotKind:"state",paper:"y",dead:"y",share:"more",heirs:"object",rel:"near",buyer:"mv",others:"agree"},trk:{own:dD(-4)},
    dates:{deathAt:dD(-50),filedOn:dD(-18),servedOn:dD(-15),ackAt:dD(-10),annAt:dD(-12)},hearings:[H(dT(-4,10),"trwill","held","ވަސިއްޔަތުގެ ލިޔުން ބެލި. ވާރިސެއްގެ އިއުތިރާޒު ރެކޯޑުކުރެވިއްޖެ.",""),H(dT(6,10),"trwill")]});
  S(25,"swap","served",{created:dT(-7,9),title:"ދެ ގޯއްޗެއް ލާޖެއްސުން",
    parties:[P("a","މުހައްމަދު ނާޒިމް",{sex:"m"}),P("b","ފާތިމަތު ރަޝީދާ",{sex:"f"})],charges:[C("ދެ ގޯއްޗެއްގެ މިލްކުވެރިކަން ބަދަލުކުރުން","9/68","1")],
    evidence:[E("doc","ދެ ގޯތީގެ ރަޖިސްޓަރީ","4","pend")],
    trf:{plot:"ފިނިފެންމާގެ، ރަޖިސްޓަރީ 60",plotKind:"private",plot2:"ގުލްޒާރުގެ، ރަޖިސްޓަރީ 61",plot2Kind:"private",owner:"y",coown:"y",noobj:"n",size:"diff",island:"y"},
    dates:{filedOn:dD(-7),servedOn:dD(-5)},hearings:[H(dT(9,11),"trswap")]});
  S(26,"divide","hear",{created:dT(-22,9),title:"ގޯއްޗެއް ތިން ވާރިސުންގެ މެދުގައި ބައިކުރުން",
    parties:[P("a","އަލީ ޝަމީމް",{sex:"m"}),P("b","މަރިޔަމް ޝަމީމާ",{sex:"f"}),P("b","އިބްރާހީމް ޝަމީމް",{sex:"m"})],charges:[C("ގޯތި ބައިކޮށް ވަކި ރަޖިސްޓަރީ ހެއްދުން","1/2002","15")],
    evidence:[E("doc","ކައުންސިލުގެ ޗާޓު","1","heard")],
    trf:{plot:"ހުސްނުހީނާގެ، ރަޖިސްޓަރީ 19",plotKind:"state",estate:"done",chart:"y",chartNo:"ޗާޓު 7",marks:"y",heard:"n",how:"lot",alley:"y"},trk:{own:dD(-6)},
    dates:{filedOn:dD(-22),servedOn:dD(-19),ackAt:dD(-12)},hearings:[H(dT(-6,10),"trdivide","held","ޗާޓު ދެއްކި. އެއް ބެހެނިވެރިއަކު ހާޒިރެއް ނުވި.",""),H(dT(3,10),"trdivide")]});
  S(27,"divproof","served",{created:dT(-5,9),title:"ކޯޓުން ބޭރުގައި ކުރި ވަރިއެއް ސާބިތުކުރުން",
    parties:[P("a","ޝަހީދާ އަލީ",{sex:"f"}),P("b","އަހުމަދު ޖަލީލް",{sex:"m"})],evidence:[E("doc","ފޯނު މެސެޖުގެ ޕްރިންޓެއް","1","pend")],
    dates:{dpKind:"prove",saidAt:dD(-12),knownAt:dD(-12),filedOn:dD(-5),servedOn:dD(-3)},hearings:[H(dT(2,10),"famproof")]});
  S(28,"divh","served",{created:dT(-9,9),title:"ފިރިމީހާ ވަރިކުރުމަށް އެދުން",track:"fam-talaq",
    parties:[P("a","އާދަމް ޒާހިރު",{sex:"m"}),P("b","ފާތިމަތު ލީޒާ",{sex:"f"})],
    dates:{filedOn:dD(-9),servedOn:dD(-4)},hearings:[H(dT(3,10),"famfirst")]});
  /* ---- the matters that were once part of another kind of case ---- */
  S(29,"arrest","app",{created:hA(3),title:"ހައްޔަރުކުރުމުގެ އަމުރަކަށް އެދުން: ވައްކަން",
    parties:[P("a",MPS),P("b","ނާއިފް ޒަރީރު",{sex:"m"})],charges:[C("ވައްކަންކުރުން (ތުހުމަތު)","9/2014","211")],dates:{appliedAt:hA(3)},hearings:[H(isoDT(addH(now,2)),"orarrest")]});
  S(30,"search","app",{created:hA(4),title:"ގުދަނެއް ފާސްކުރުމުގެ އަމުރަކަށް އެދުން",
    parties:[P("a",MPS),P("b","ގުދަންގެ ވެރިފަރާތް: ޝަމްއޫން އަލީ",{sex:"m"})],charges:[C("ވައްކަންކުރުން (ތުހުމަތު)","9/2014","211")],dates:{appliedAt:hA(4)},hearings:[H(isoDT(addH(now,3)),"orsearch")]});
  S(31,"civorder","app",{created:dT(-3,10),title:"ލިޔެކިޔުން ހާމަކުރުމުގެ އަމުރަކަށް އެދުން",
    parties:[P("a","ރަޝާދު އަލީ"),P("b","ހިޔާލީ ކުންފުންޏެއް")],dates:{appliedAt:dD(-3)},hearings:[H(dT(2,10),"orciv")]});
  S(32,"childchoice","served",{created:dT(-10,9),title:"ކުއްޖާ އުޅެން އިހްތިޔާރުކުރާ ފަރާތް ކަނޑައެޅުން",
    parties:[P("a","ޝިމްރާން އާދަމް",{sex:"m"}),P("b","ހަފުސާ އިބްރާހީމް",{sex:"f"}),P("o","ކުއްޖާ (9 އަހަރު)",{dob:"2017-08-02"})],dates:{filedOn:dD(-10),servedOn:dD(-6)},hearings:[H(dT(3,11),"famchoice")]});
  S(33,"guardian","filed",{created:dT(-7,9),title:"ޔަތީމު ކުއްޖެއްގެ މުދަލަށް ގާނޫނީ ބަލަދުވެރިއެއް",
    parties:[P("a","ސާރާ މަހުމޫދު (މަންމަ)",{sex:"f"}),P("o","ކުއްޖާ (10 އަހަރު)",{dob:"2016-03-14"})],dates:{filedOn:dD(-7)}});
  S(34,"famtemp","filed",{created:hA(5),title:"ކުއްޖާ ރާއްޖެއިން ބޭރަށް ނުގެންދިއުމުގެ ވަގުތީ އަމުރެއް",
    parties:[P("a","ރިޔާޒާ ހަމީދު",{sex:"f"}),P("b","ސަލްމާން ވަޖީހު",{sex:"m"})],dates:{filedOn:dD(0)}});
  S(35,"divdoubt","served",{created:dT(-6,9),title:"ބުނެވުނު އެއްޗަކީ ވަރިއެއްތޯ ޝައްކުވެގެން",
    parties:[P("a","މާޖިދު ހަސަން",{sex:"m"}),P("b","އީމާން ސައީދު",{sex:"f"})],dates:{saidAt:dD(-8),knownAt:dD(-8),filedOn:dD(-6),servedOn:dD(-4)},hearings:[H(dT(1,11),"famdoubt")]});
  S(36,"ruju","served",{created:dT(-4,9),title:"ކާވެނި ރުޖޫއަކުރުން",
    parties:[P("a","ޖުނައިދު އަހުމަދު",{sex:"m"}),P("b","ރަޒީނާ އުމަރު",{sex:"f"})],dates:{saidAt:dD(-30),dpHow:"revocable",iddahEnd:dD(40),filedOn:dD(-4),servedOn:dD(-2)},hearings:[H(dT(2,11),"famruju")]});
  S(37,"dvperm","served",{created:dT(-5,9),title:"ގެވެށި އަނިޔާ: ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހު ނެރޭ އަމުރު",
    parties:[P("a","ސުނިއްޔާ ނާޒިރު",{sex:"f"}),P("b","ފަޒްލުން މުހައްމަދު",{sex:"m"})],dates:{via:"self",filedOn:dD(-5),servedOn:dD(-3)},hearings:[H(dT(2,12),"famdvperm")]});
  return L;
}

/* a made-up case the magistrate registers and works through by hand: numbered after the ready-made samples */
function asPractice(c){
  const y=new Date().getFullYear(), n=Math.max(50,...Store.cases.map(x=>{ const m=/^S-(\d+)\/(\d{4})$/.exec(x.no||""); return m&&+m[2]===y?+m[1]:0; }))+1;
  c.sample=true; c.no="S-"+n+"/"+y; delete c.noTemp;
  return c;
}

async function loadSamples(){
  if(!PROC) await loadProc();
  const made=[];
  for(const o of sampleDefs()){
    const c=newCase(o.type);
    c.sample=true; c.no="S-"+String(o.n).padStart(2,"0")+"/"+new Date().getFullYear();
    c.title=SAMPLE_PRE+o.title; c.created=o.created;
    c.timeline=[{at:o.created,text:"މައްސަލަ ރަޖިސްޓަރީކުރީ (ނަމޫނާ)"}];
    c.parties=o.parties||[]; c.charges=o.charges||[]; c.evidence=o.evidence||[]; c.apps=o.apps||[];
    c.hearings=o.hearings||[]; Object.assign(c.dates,o.dates); if(o.trf) c.trf=o.trf; if(o.trk) c.trk=o.trk; c.manualDl=o.manualDl||[];
    if(o.track) c.proc.track=o.track;
    c.hearings.forEach(x=>c.timeline.push({at:x.at,text:(x.status==="held"?"އަޑުއެހުން ބޭއްވި: ":"އަޑުއެހުން ތާވަލުކުރި: ")+DVU((HK[x.kind]||[x.kind])[0])}));
    /* the stages before the one the case is at are done; their checklist is marked from the sample */
    const st=stagesOf(c), at=st.findIndex(s=>s[0]===o.stage);
    for(let i=0;i<at;i++) checksFor(c,st[i][0]).forEach(x=>markCheck(c,x,{at:o.created,note:"ނަމޫނާ"}));
    c.stage=o.stage; c.proc.from=st[0][0];
    syncAB(c);
    await saveCase(c);
    if(o.doc) await newDocFromText(c,o.doc[0],"source",o.doc[1],false);
    made.push(c);
  }
  toast(t(made.length+" ނަމޫނާ މައްސަލަ އިތުރުކުރެވިއްޖެ.",made.length+" sample cases added."));
  return made;
}
async function removeSamples(){
  const L=Store.cases.filter(isSample);
  for(const c of L){ for(const d of (c.docs||[])) await dropDocText(d.id); await deleteCase(c.id); }
  for(const it of Store.inbox.filter(x=>L.some(c=>c.id===x.caseId))) await inboxDrop(it.id);
  toast(t(L.length+" ނަމޫނާ މައްސަލަ ފުހެލެވިއްޖެ.",L.length+" sample cases removed."));
}
function samplesPanel(){
  const n=sampleCount();
  const add=h("button",{class:"btn sm",type:"button"},I("plus"),t("ނަމޫނާ މައްސަލަތައް އިތުރުކުރުން","Add sample cases"));
  add.onclick=async()=>{ add.disabled=true; await loadSamples(); location.hash="#cases"; };
  const del=h("button",{class:"btn sm ghost red",type:"button"},t("ނަމޫނާ މައްސަލަތައް ފުހެލުން","Remove sample cases"));
  del.onclick=async()=>{ if(!confirm(t("ހުރިހާ ނަމޫނާ މައްސަލައެއް ފުހެލަންތޯ؟ ފަނޑިޔާރުގެ މައްސަލަތަކަށް އަސަރެއް ނުކުރާނެއެވެ.","Remove every sample case? Your own cases are not touched."))) return; del.disabled=true; await removeSamples(); };
  return panel("folder",t("ނަމޫނާ މައްސަލަތައް","Sample cases"),null,
    h("p",{class:"sm mut",style:"margin:0 0 8px"},t("ކޮންމެ ބާވަތެއްގެ ހިޔާލީ މައްސަލައެއް (37)، ނިޒާމު ޓެސްޓުކުރުމަށް. ނަމާއި އައިޑީ ނަންބަރާއި ހާދިސާތައް ހުރީ ހަދާފައެވެ. ނަންބަރު ފެށެނީ S- އިން، ކޯޓުގެ ނަންބަރެއް ނުނެގޭނެއެވެ.","A made-up case of every kind (37), for trying the system. Names, ID numbers and facts are invented. Numbers start with S- and never use a court number.")),
    n? h("div",{class:"bar"},h("span",{class:"sm"},t("މިހާރު "+n+" ނަމޫނާ މައްސަލަ.",n+" sample cases now.")),del): add);
}
