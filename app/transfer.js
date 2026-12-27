/* Qaziyya: moving ownership of land or a building through the court: a sale (type "sale") and a gift, hiba (type "gift").
   land.js adds a will, a swap and a division to the same steps: what differs for each is in TRC there and in TRN here.
   Both are filed as uncontested matters (Civil Procedure Act 32/2021, Ch.15), on forms 20 and 18.
   - Law 9/68: ownership passes only through the court; the owner comes and asks, the other side comes and accepts; both get the report at once.
   - Land Act 1/2002: s.18 (sale of a plot), s.19 (building, flat), s.17 (gift); s.25 puts private land under ss.17 and 18 too.
   - A dispute that needs a trial makes it an ordinary claim: s.175(ނ).
   - The announcement of 7 working days and the check for debts come from the Civil Court's own regulation (2022/R-105, ss.105-109): a guide here.
   Kept here: the steps of the hearing, the details window with its warnings, the next step, and the paper to the council.
   The dates and time limits are in core.js; the checklist is in proc.json; the words to say are in scripts-data.js. */
"use strict";

/* ---------- the hearings: the titles match the scripts, which put the words to say under each step ---------- */
CIV_SCRIPTS.sale={t:"ބިމާއި އިމާރާތް ވިއްކުމުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ފެށުން","ދެފަރާތް ހާޒިރުތޯ، ނުވަތަ ކަނޑައެޅި މީހެއްގެ ލިޔުން ހުރިތޯ ބެލުން.","ގާނޫނު 9/68: 1؛ މަދަނީ އިޖުރާއަތު 168، 169"],
  ["މިލްކުވެރިކަމާއި ގޯތި","ރަޖިސްޓަރީ، ގޯތީގެ ބާވަތް، އަދި ވިއްކަނީ މުޅި ތަންތޯ ބައެއްތޯ.","ގާނޫނު 9/68: 1؛ ބިމުގެ ގާނޫނު 16، 18، 19، 25"],
  ["ވިއްކުމުގެ ޝަރުތުތައް","ދިރިއުޅޭނެ އެހެން ތަނެއް، ގަންނަ ފަރާތް، އަގާއި ޓެކްސް.","ބިމުގެ ގާނޫނު 18، 19"],
  ["އިއުލާނާއި އިއުތިރާޒު","އިއުލާން، ރަހުނު، ކުއްޔަށް ދޫކުރުން، ދަރަނި، އެހެން މައްސަލަތައް.","މަދަނީ އިޖުރާއަތު 172، 175"],
  ["ވިއްކުމާއި ގަތުން","ވިއްކާ ފަރާތުގެ އެދުމާއި، ގަންނަ ފަރާތުގެ ގަބޫލުވުން މަޖިލީހުގައި އެހުން.","ގާނޫނު 9/68: 1"],
  ["ނިންމުން","ނިންމުން އިއްވައި، ދެފަރާތަށް ރިޕޯޓު ދިނުމާއި ކައުންސިލަށް އެންގުން.","ގާނޫނު 9/68: 3؛ ބިމުގެ ގާނޫނު 24"]]};
CIV_SCRIPTS.gift={t:"ހިބައިން ދިނުމުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ފެށުން","ދެފަރާތް ހާޒިރުތޯ، ނުވަތަ ކަނޑައެޅި މީހެއްގެ ލިޔުން ހުރިތޯ ބެލުން.","ގާނޫނު 9/68: 1؛ މަދަނީ އިޖުރާއަތު 168، 169"],
  ["މިލްކުވެރިކަމާއި ދޭ ބައި","ދެނީ އަމިއްލަ މިލްކުގެ އެއްޗެއްތޯ، އަދި ކިހާ ބައެއްތޯ.","ގާނޫނު 9/68: 1؛ ބިމުގެ ގާނޫނު 17، 25"],
  ["ލިބޭ ފަރާތާއި ޝަރުތުތައް","ދެމެދުގައި އޮންނަ ގުޅުން، ދިރިއުޅޭނެ އެހެން ތަނެއް، ދިވެއްސެއްކަން.","ބިމުގެ ގާނޫނު 17، 20"],
  ["އެހެން ފަރާތްތަކުގެ އިއުތިރާޒު","އަނބި، ފިރި، ދަރިން، މައިންބަފައިންގެ ބަހާއި، އެމީހުންގެ ބިމުގެ ތަނަވަސްކަން.","ބިމުގެ ގާނޫނު 17؛ މަދަނީ އިޖުރާއަތު 172، 175"],
  ["ދިނުމާއި ބަލައިގަތުން","ދޭ ފަރާތުގެ އަމިއްލަ އިހްތިޔާރުގައި ދިނުމާއި، ލިބޭ ފަރާތުން ބަލައިގަތުން.","ގާނޫނު 9/68: 1"],
  ["ނިންމުން","ނިންމުން އިއްވައި، ދެފަރާތަށް ރިޕޯޓު ދިނުމާއި ކައުންސިލަށް އެންގުން.","ގާނޫނު 9/68: 3؛ ބިމުގެ ގާނޫނު 24"]]};

/* ---------- the paper that lets the council change the registry: draft wording until the magistrate approves it ---------- */
ORDER_TPL.registry={only:"sale gift will",dv:"މިލްކުވެރިކަން ބަދަލުވިކަން ކައުންސިލަށް އެންގުން",en:"Telling the council that ownership has changed",to:true,toDef:"ރަށު ކައުންސިލް",
  f:[["plot","ގޯއްޗާއި ރަޖިސްޓަރީ ނަންބަރު","text",c=>(c.trf||{}).plot||BLANK,"The plot and its registry number"],["from","ކުރީގެ ވެރިފަރާތް","text",c=>partiesOf(c,"a").map(p=>p.name).filter(Boolean).join("، ")||BLANK,"Owner before"],["owner","އައު ވެރިފަރާތް","text",c=>partiesOf(c,"b").map(p=>p.name).filter(Boolean).join("، ")||BLANK,"New owner"],["refDate","ނިންމި ތާރީހު","d",null,"Date of the decision"]],
  body:"މި ކޯޓުން {{refDate}} ގައި މި މައްސަލަ ނިންމިގޮތުން، {{plot}} ގެ މިލްކުވެރިކަން {{from}} ގެ ކިބައިން {{owner}} އަށް ބަދަލުވެއްޖެއެވެ. އެހެންކަމުން، އެގޮތަށް ރަޖިސްޓަރީ ބަދަލުކުރުމަށް {{to}} އަށް އަންގަމެވެ."};

/* ---------- what the details say, checked against the law ---------- */
const TR_PLOT=[["state","ބަންޑާރަ ގޯއްޗެއް، ބިން ނުގަނެ","State plot, land not yet bought"],["bought","ބަންޑާރަ ގޯއްޗެއް، ބިން ގަނެފައި (16)","State plot, land already bought (s.16)"],["private","އަމިއްލަ ގޯއްޗެއް","Private plot"],["flat","ފްލެޓެއް ނުވަތަ އެއްމެދު އިމާރާތެއް","Flat or condominium"]];
const TR_YN=[["y","އާނ","Yes"],["n","ނޫން","No"]], trOpt=L=>[["",t("އަދި ނުބެލޭ","Not checked yet")]].concat(L.map(o=>[o[0],t(o[1],o[2])]));
const TR_BUYER=[["mv","ދިވެހި ރައްޔިތެއް","Maldivian citizen"],["co","100% ދިވެހި ކުންފުންޏެއް، ޕާޓްނަރޝިޕެއް، ކޯޕަރޭޓިވެއް ނުވަތަ ޖަމިއްޔާއެއް","100% Maldivian company, partnership, co-operative or association"],["no","އެނޫން ފަރާތެއް","Neither"]];
const TR_REL=[["near","އަނބި، ފިރި، ދަރި، މަންމަ، ބައްޕަ، ނުވަތަ މަރުވި ދަރިއެއްގެ ދަރިއެއް (17(ހ))","Wife, husband, child, mother, father, or a deceased child's child (s.17(ހ))"],["kin","ހަޔާތުގައިވާ ދަރިއެއްގެ ދަރިއެއް، ނުވަތަ އެހެން ތިމާގެ މީހެއް (17(ށ))","A living child's child, or another relative (s.17(ށ))"],["other","ތިމާގެ މީހެއް ނޫން","Not a relative"]];
const TR_OTHERS=[["none","އެފަދަ އެހެން މީހަކު ނެތް","There is no one else in that group"],["land","އެ އެންމެންގެ ބިމުގެ ތަނަވަސްކަން އެބަހުރި","They all have enough land"],["agree","އެއްވެސް މީހަކު އިއުތިރާޒެއް ނުކުރޭ","None of them objects"],["object","އެއިން މީހަކު އިއުތިރާޒުކުރޭ","One of them objects"],["minor","ބިމެއް ނެތް، 18 އަހަރުން ދަށުގެ ކުއްޖަކު ނުވަތަ ބުއްދި ފުރިހަމަނޫން މީހަކު އެބަހުރި","One is under 18 or lacks capacity, and has not enough land"]];
const TR_RESULT=[["given","މިލްކުވެރިކަން ބަދަލުކުރަން ނިންމި","Ownership transferred"],["refused","މިލްކުވެރިކަން ބަދަލުނުކުރަން ނިންމި","Transfer refused"]];
const trMoney=n=>Number(n||0).toLocaleString("en-US",{maximumFractionDigits:2});
const trSale=c=>c.type==="sale";
/* what is particular to a will, a swap and a division (land.js fills it in) */
const TRC={}, trc=c=>TRC[c.type];
/* the names and first steps of each kind */
const TRN={
  sale:{dv:"ވިއްކުން",en:"Sale",det:["ވިއްކުމުގެ ތަފްސީލު","Details of the sale"],enter:["ވިއްކުމުގެ ތަފްސީލު ލިޔުން","Enter the details of the sale"],form:["ފޯމު 20 އިންނެވެ. ގާނޫނީ ހުރަހެއް އޮތްނަމަ، ލިޔާއިރު އެނގޭނެއެވެ","From form 20. Anything the law does not allow is shown as you fill it in"],tell:["ގަންނަ ފަރާތަށް އެންގުން","Tell the buyer"]},
  gift:{dv:"ހިބަ",en:"Gift",det:["ހިބައިގެ ތަފްސީލު","Details of the gift"],enter:["ހިބައިގެ ތަފްސީލު ލިޔުން","Enter the details of the gift"],form:["ފޯމު 18 އިންނެވެ. ގާނޫނީ ހުރަހެއް އޮތްނަމަ، ލިޔާއިރު އެނގޭނެއެވެ","From form 18. Anything the law does not allow is shown as you fill it in"],tell:["ލިބޭ ފަރާތަށް އެންގުން","Tell the receiver"]}};
/* the paper to the council that goes with the decision; none where nothing changes in the registry */
const trPaper=c=>trc(c)?trc(c).paper(c):"registry", trResults=c=>trc(c)&&trc(c).results?trc(c).results(c):TR_RESULT, trAnnounced=c=>!trc(c)||trc(c).announce(c);
/* 15% of the price, by the seller: s.18(ރ) for a plot, s.19(ބ) for a flat, with the two exemptions for flats in s.19(ކ), (އ) */
const trTax=x=>x.plotKind==="flat"&&x.taxFree==="y"?0:Math.round((+x.price||0)*15)/100;
/* [stop = the law does not allow it as recorded, else a caution; Dhivehi; English] */
function trWarnings(c){
  const x=c.trf||{}, W=[], stop=(dv,en)=>W.push([1,dv,en]), mind=(dv,en)=>W.push([0,dv,en]);
  if(trc(c)) trc(c).warn(c,x,stop,mind);
  if(x.owner==="n") stop("ދެވޭނީ ނުވަތަ ވިއްކޭނީ އަމިއްލަ މިލްކެއް އެކަންޏެވެ (9/68 ގެ 1(ހ)).","Only the owner can sell or give it (Law 9/68 s.1(ހ)).");
  if(trc(c)); else if(trSale(c)){
    if(x.plotKind==="state") stop("ބަންޑާރަ ގޯއްޗެއް ވިއްކޭނީ، އެ ގޯތީގެ ބިން ގަތުމަށްފަހުގައެވެ (16، 18).","A State plot can be sold only after its holder has bought the land (ss.16, 18).");
    if(x.home==="n") stop("ވިއްކާ މީހާއާއި، އެ މީހަކު ޝަރުއީގޮތުން ބަލަންޖެހޭ މީހުންނަށް، ދިރިއުޅޭނެ އެހެން ތަނެއް ހަމަޖެހިފައި އޮންނަންޖެހެއެވެ (18(ހ)).","The seller, and those the seller must by law support, need another place to live (s.18(ހ)).");
    if(x.buyer==="no") stop("ގަންނަ ފަރާތަކީ ދިވެހި ރައްޔިތެއް ނުވަތަ ރާއްޖޭގައި ރަޖިސްޓަރީކޮށްފައިވާ 100% ދިވެހި ފަރާތަކަށް ވާންޖެހެއެވެ (18(ށ)).","The buyer must be Maldivian, or a 100% Maldivian body registered in the Maldives (s.18(ށ)).");
    if(x.apart==="y"&&x.plotKind!=="flat") stop("އިމާރާތެއް ބިމާ ވަކިން ނުވިއްކޭނެއެވެ (19(ހ)).","A building cannot be sold apart from its land (s.19(ހ)).");
    if(+x.price&&trTax(x)&&x.taxPaid!=="y") mind("ވިއްކާ ފަރާތުން ދައްކަންޖެހޭ 15% ޓެކްސް: "+trMoney(trTax(x))+" ރުފިޔާ (18(ރ)، 19(ބ)).","Tax the seller must pay, 15%: MVR "+trMoney(trTax(x))+" (ss.18(ރ), 19(ބ)).");
    if(x.debt==="y") mind("ދައުލަތަށް ނުވަތަ އެހެން ފަރާތަކަށް ދައްކަންޖެހޭ، ހުކުމަކުން ސާބިތުވެފައިވާ ދަރަންޏެއް ހުރިނަމަ، ވިއްކުން ނިންމުމުގެ ކުރިން އެކަން ބައްލަވާށެވެ. އަދި ނުނިމޭ ދައުވާއެއް އޮތުމަކުން އެކަނި ވިއްކުމެއް ނުހުއްޓެއެވެ (2019/HC-A/425).","Look at money due to the State, or a debt already proved by a judgment, before the sale is completed. A pending claim alone does not stop it (2019/HC-A/425).");
  }else{
    if(x.rel==="other") stop("ހިބައިން ދެވޭނީ 17(ހ) ނުވަތަ (ށ) ގައިވާ މީހަކަށެވެ.","It can be given only to someone in s.17(ހ) or (ށ).");
    if(x.home==="n") stop("ދޭ މީހާއާއި، އެ މީހަކު ޝަރުއީގޮތުން ބަލަންޖެހޭ މީހުންނަށް، ދިރިއުޅޭނެ އެހެން ތަނެއް ހަމަޖެހިފައި އޮންނަންޖެހެއެވެ (17(ބ)).","The giver, and those the giver must by law support, need another place to live (s.17(ބ)).");
    if(x.buyer==="no"||x.buyer==="co") stop("ލިބޭ ފަރާތަކީ ދިވެހި ރައްޔިތަކަށް ވާންޖެހެއެވެ (17(ޅ)).","The receiver must be a Maldivian citizen (s.17(ޅ)).");
    if(x.rel==="kin") mind("17(ށ) ގެ ދަށުން ދެވޭނީ، 17(ހ) ގައިވާ އެއްވެސް މީހަކު އިއުތިރާޒުނުކުރާނަމަ، ނުވަތަ އެއިން އެއްވެސް މީހަކު ދުނިޔޭގައި ނެތްނަމައެވެ. އަދި 11(ހ) ގެ އުސޫލުތަކަށްވެސް ފެތެންޖެހެއެވެ (17(ށ)، (ނ)).","Under s.17(ށ) it can be given only if nobody in s.17(ހ) objects, or none of them is alive. The rules of s.11(ހ) must be met too (s.17(ށ), (ނ)).");
    const kids=x.toKids==="y"&&x.rel==="near";
    if(x.others==="object"||x.others==="minor") (kids&&x.others==="object"?mind:stop)(...(x.others==="minor"?["ބިމެއް ނެތް ކުއްޖަކު ނުވަތަ ބުއްދި ފުރިހަމަނޫން މީހަކު ހުރުމުން، އެ މީހަކު އިއުތިރާޒުކުރާކަމަށް ބެލެވެއެވެ (2023/HC-A/224، ޕެރެގްރާފް 16، 17).","A child, or a person without capacity, who has not enough land is treated as objecting (2023/HC-A/224, paras 16, 17)."]:kids?["ދަރިންނަށް ދޭއިރު، އަނބި، ފިރި، މަންމަ ނުވަތަ ބައްޕަ އިއުތިރާޒުކުރުމަކުން ނުހުއްޓެއެވެ (17(ރ)). އިއުތިރާޒުކުރަނީ އެހެން ދަރިއެއްނަމަ، އެއީ ހުރަހެކެވެ.","When it is given to children, an objection by the wife, husband, mother or father does not stop it (s.17(ރ)). An objection by another child does."]:x.rel==="kin"?["17(ހ) ގައިވާ މީހަކު އިއުތިރާޒުކުރުމުން، އެހެން ތިމާގެ މީހަކަށް ނުދެވޭނެއެވެ (17(ށ)).","When someone in s.17(ހ) objects, it cannot be given to another relative (s.17(ށ))."]:["އެ މީހެއްގެ ބިމުގެ ތަނަވަސްކަން ނެތްނަމަ، އެ އިއުތިރާޒަކީ ހުރަހެކެވެ (17(ރ)).","Unless that person already has enough land, the objection stops the gift (s.17(ރ))."]));
    if(x.care==="y"&&x.plotKind!=="private") (x.plotKind==="flat"?mind:stop)("ބަންޑާރަ ގޯއްޗެއް ނުވަތަ އެތާގައިވާ އިމާރާތެއް، ބެލުން ޝަރުތުކޮށެއް ނުދެވޭނެއެވެ (20(ހ)).","A State plot, or a building on it, cannot be given on condition of being cared for (s.20(ހ)).");
  }
  if(!trSale(c)&&x.debt==="y") mind("ދައުލަތަށް ނުވަތަ އެހެން ފަރާތަކަށް ދައްކަންޖެހޭ ދަރަންޏެއް އެބައޮތެވެ. މިލްކުވެރިކަން ބަދަލުކުރުމުގެ ކުރިން އެކަން ބައްލަވާށެވެ (ސިވިލް ކޯޓުގެ ގަވާއިދު 108).","There is a debt due to the State or to someone else. Look at it before ownership passes (Civil Court Reg. s.108).");
  if(x.mort==="y") mind("ރަހުނެއް އެބައޮތެވެ. ރަހުނުގެ ހައްގު ގޯއްޗާއެކު ދެމިއޮންނާނެތީ، ރަހުނުބަހައްޓާ ފަރާތުގެ ލިޔުމެއް ހޯއްދަވާށެވެ.","There is a mortgage. It stays on the plot, so get a letter from the mortgage holder.");
  if(x.lease==="y") mind("ކުއްޔަށް ދީފައި އޮތުމަކުން މިކަން ނުހުއްޓެއެވެ. އެކަން އަނެއް ފަރާތަށް އެންގިފައިވޭތޯ އައްސަވާށެވެ (2019/HC-A/425).","A lease does not stop it. Ask whether the other side was told of it (2019/HC-A/425).");
  if(x.case==="y") mind("މި ތަނާ ގުޅޭ އެހެން މައްސަލައެއް އެބަހިނގައެވެ. ކުރިއަށް ދިއުމުގެ ކުރިން އެ މައްސަލަ ބައްލަވާށެވެ.","Another case about this place is under way. Look at it before going on.");
  if(x.dispute==="y") stop("މިލްކުވެރިކަމާމެދު ނުވަތަ ވާގިއާއަކާމެދު ހިލާފެއް އެބައޮތެވެ. އާންމު ދައުވާއެއްގެ ގޮތުގައި ބެލުން އެކަށީގެންވެއެވެ (175(ނ)).","There is a dispute about ownership or the facts. It fits better as an ordinary claim (s.175(ނ)).");
  return W;
}
/* what still has to be asked before deciding */
const trMissing=c=>{ const x=c.trf||{}; return (trc(c)?trc(c).need(c,x):trSale(c)?["plotKind","owner","home","buyer","price"]:["plotKind","owner","rel","home","buyer","others"]).filter(k=>!x[k]); };
const trWarnBox=c=>{ const W=trWarnings(c), miss=trMissing(c).length; return h("div",{class:"tr-warn",style:"display:flex;flex-direction:column;gap:6px"},
  W.map(([s,dv,en])=>h("div",{class:"note",style:s?"border-inline-start:3px solid #9b1c1c":""},s?h("b",null,t("ހުރަހެއް: ","Stops it: ")):null,t(dv,en))),
  miss?h("div",{class:"sm mut"},t("އަދި ނުބަލާ މުހިއްމު ކަންކަން: ","Main points not checked yet: ")+miss):W.some(z=>z[0])?null:h("div",{class:"note"},t("ލިޔެފައިވާ ގޮތުން، ގާނޫނީ ހުރަހެއް ނުފެނެއެވެ. ހެކިން ކަށަވަރުކުރައްވާށެވެ.","Nothing recorded here stops it. Confirm each point from the papers."))); };

/* ---------- the details window ---------- */
const trPlace=(S,sale)=>[h("h3",{style:"margin:4px 0 0;font-size:14px"},t("ތަނާ ގުޅޭ އެހެން ކަންކަން","Other things about the place")),
  h("div",{class:"fgrid"},S("mort","ރަހުނުކޮށްފައި","Mortgaged",TR_YN),S("lease","ކުއްޔަށް ދީފައި","Leased out",TR_YN),S("debt","ހުކުމަކުން ސާބިތު ނުވަތަ ދައުލަތަށް ދައްކަންޖެހޭ ދަރަންޏެއް","A debt proved by a judgment, or due to the State",TR_YN),S("case","މި ތަނާމެދު އެހެން މައްސަލައެއް ހިނގަމުންދޭ","Another case about it is under way",TR_YN),S("dispute","މިލްކުވެރިކަމާމެދު ނުވަތަ ވާގިއާއަކާމެދު ހިލާފެއް އެބައޮތް","Ownership or a fact is disputed",TR_YN))];
function trDetails(c){
  const x=c.trf=c.trf||{}, q=Object.assign({plot:"",plotKind:"",price:"",deps:""},x), sale=trSale(c), will=c.type==="will", box=h("div",{style:"display:flex;flex-direction:column;gap:12px"}), warn=h("div");
  if(will) q.deathAt=c.dates.deathAt||"";
  const now={type:c.type,trf:q,dates:c.dates}, see=()=>{ if(will) now.dates=Object.assign({},c.dates,{deathAt:q.deathAt}); R(warn,trWarnBox(now)); }, S=(k,dv,en,L,full)=>fld(t(dv,en),sel(q[k]||"",trOpt(L),v=>{ q[k]=v; draw(); }),full);
  const draw=()=>{ if(trc(c)){ R(box,h("div",{class:"fgrid"},trc(c).fields(now,q,S,draw)),trc(c).place===false?null:trPlace(S,false),warn); see(); return; }
    R(box,h("div",{class:"fgrid"},
      fld(t("ގޯއްޗާއި ރަޖިސްޓަރީ ނަންބަރު","The plot and its registry number"),inp(q.plot,v=>q.plot=v),true),
      S("plotKind","ގޯތީގެ ބާވަތް","Kind of plot",TR_PLOT),
      S("owner",sale?"ރަޖިސްޓަރީގައި އޮތީ ވިއްކާ މީހާގެ ނަމުގައި":"ރަޖިސްޓަރީގައި އޮތީ ދޭ މީހާގެ ނަމުގައި",sale?"Registered in the seller's name":"Registered in the giver's name",TR_YN),
      sale?null:S("rel","ލިބޭ މީހާއަކީ","The receiver is the giver's",TR_REL,true),
      S("home",sale?"ވިއްކާ މީހާއާއި އޭނާ ބަލަންޖެހޭ މީހުންނަށް އެހެން ތަނެއް އެބައޮތް":"ދޭ މީހާއާއި އޭނާ ބަލަންޖެހޭ މީހުންނަށް އެހެން ތަނެއް އެބައޮތް",sale?"Another home for the seller and dependants":"Another home for the giver and dependants",TR_YN),
      fld(t("ޝަރުއީގޮތުން ބަލަންޖެހޭ މީހުން (18 އަހަރުން ދަށުގެ ކުދިންވެސް)","People who must be supported by law (children under 18 too)"),inp(q.deps,v=>q.deps=v)),
      S("buyer",sale?"ގަންނަ ފަރާތް":"ލިބޭ ފަރާތް",sale?"The buyer":"The receiver",TR_BUYER),
      sale?fld(t("އަގު (ރުފިޔާ)","Price (MVR)"),inp(q.price,v=>{ q.price=v; draw(); },{type:"number",min:"0"})):null,
      sale&&q.plotKind==="flat"?S("taxFree","ޓެކްސް ނުނަގާ ހާލަތެއް: ގަންނަ މީހާގެ ފުރަތަމަ ފްލެޓް، ނުވަތަ ސޯޝަލް ހައުސިންގ (19(ކ)، (އ))","Tax-free: the buyer's first flat, or social housing (s.19(ކ), (އ))",TR_YN,true):null,
      sale&&trTax(q)?S("taxPaid","15% ޓެކްސް ("+trMoney(trTax(q))+" ރުފިޔާ) ދައްކައިފި","15% tax (MVR "+trMoney(trTax(q))+") paid",TR_YN):null,
      sale&&q.plotKind!=="flat"?S("apart","ވިއްކަނީ ބިން ނުހިމަނައި، އިމާރާތް އެކަނި","Only the building is being sold, not the land",TR_YN):null,
      sale?null:S("others","17(ހ) ގައިވާ އެހެން މީހުން","The others named in s.17(ހ)",TR_OTHERS,true),
      sale||q.others!=="object"||q.rel!=="near"?null:S("toKids","ލިބެނީ ދޭ މީހާގެ ދަރިންނަށް، އަދި އިއުތިރާޒުކުރަނީ އަނބި، ފިރި، މަންމަ ނުވަތަ ބައްޕަ","Given to the giver's children, and the objection is by the wife, husband, mother or father",TR_YN,true),
      sale?null:S("care","ދެނީ ބެލުން ޝަރުތުކޮށް","Given on condition of being cared for",TR_YN)),
    trPlace(S,sale),
    warn); see(); };
  draw();
  openModal(mhead(t(...TRN[c.type].det),c.no),box,h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
    if(will){ c.dates.deathAt=q.deathAt; delete q.deathAt; } Object.assign(x,q); logEv(c,TRN[c.type].det[0]+" ލިޔެވިއްޖެ"); closeModal(); await saveCase(c); toast(t("ރައްކާކުރެވިއްޖެ.","Saved.")); }},t("ރައްކާކުރުން","Save")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}

/* ---------- recording the decision ---------- */
function trDecide(c){
  const q={r:"",on:c.dates.judgedAt||isoD(new Date())};
  openModal(mhead(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),c.no),h("div",{style:"display:flex;flex-direction:column;gap:12px"},trWarnBox(c),h("div",{class:"fgrid"},
      fld(t("ނިންމުން","Decision"),sel("",[["",t("ނިންމުން ހޮއްވާ","Choose a decision")]].concat(trResults(c).map(o=>[o[0],t(o[1],o[2])])),v=>q.r=v)),fld(t("ނިންމި ދުވަސް","Decided on"),inp(q.on,v=>q.on=v,{type:"date"})))),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{
      if(!q.r||!D(q.on)){ toast(t("ނިންމުމާއި ތާރީހު ހޮއްވާ.","Choose the decision and its date.")); return; }
      Object.assign(c.dates,{trResult:q.r,judgedAt:q.on,closedAt:c.dates.closedAt||q.on}); logEv(c,"ނިންމުން: "+trResults(c).find(o=>o[0]===q.r)[1]); closeModal(); await saveCase(c); if(stageIdx(c,"appeal")>stageIdx(c,c.stage)) await moveStage(c,"appeal"); }},t("ރެކޯޑުކުރުން","Record")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
/* s.175(ނ): the special procedure does not fit, so it goes on as an ordinary claim under Ch.7; the parties are told */
function trToClaim(c){
  openModal(mhead(t("އާންމު ދައުވާއަކަށް ބަދަލުކުރުން","Turn it into an ordinary claim"),c.no),h("p",null,t("އިހްތިލާފެއްނެތް މައްސަލައެއްގެ އިޖުރާއަތުން މި މައްސަލައެއް ނުބެލޭނެނަމަ، އާންމު ދައުވާއެއްގެ ގޮތުގައި ބަލައި، އެކަން ދެފަރާތަށް އަންގަންވާނެއެވެ (175(ނ)). މިއީ އަނބުރާ ނުގެންދެވޭނެ ބަދަލެކެވެ.","If the procedure for undisputed matters does not fit, treat it as an ordinary claim and tell the parties (s.175(ނ)). This cannot be undone here.")),
    h("div",{class:"bar"},h("button",{class:"btn dk",type:"button",onclick:async()=>{ trClaimNow(c); closeModal(); await saveCase(c); viewCase(c.id); toast(t("މިހާރު މިއީ އާންމު ދައުވާއެއް. ދެފަރާތަށް އަންގާ.","It is now an ordinary claim. Tell the parties.")); }},t("ބަދަލުކުރުން","Change it")),h("button",{class:"btn",type:"button",onclick:closeModal},t("ބާތިލުކުރުން","Cancel"))));
}
function trClaimNow(c,at){
  c.type="civil"; c.dates.uncontested=""; if(c.proc) delete c.proc.track;
  (c.hearings||[]).forEach(y=>{ if(y.status==="sched"&&isTrKind(y.kind)) y.kind="civfirst"; });
  c.timeline.push({at:at||isoDT(new Date()),text:"އިހްތިލާފެއްނެތް މައްސަލައެއްގެ އިޖުރާއަތް މި މައްސަލައަކާ ނުގުޅޭތީ، އާންމު ދައުވާއެއްގެ ގޮތުގައި ބެލުމަށް ނިންމި (175(ނ))"});
}

/* ---------- the next step ---------- */
const TRK={sale:[["own","މިލްކުވެރިކަމާއި ގޯތި ބެލުން","Check ownership and the plot"],["cond","ޝަރުތުތައް ބެލުން: އެހެން ތަނެއް، ގަންނަ ފަރާތް، ޓެކްސް","Check the conditions: other home, buyer, tax"],["obj","އިއުލާނާއި އިއުތިރާޒު ބެލުން","The announcement and any objection"],["deal","ވިއްކުމާއި ގަތުން މަޖިލީހުގައި އެހުން","Hear the offer and the acceptance in court"]],
  gift:[["own","މިލްކުވެރިކަމާއި ދޭ ބައި ބެލުން","Check ownership and the part given"],["cond","ޝަރުތުތައް ބެލުން: ގުޅުން، އެހެން ތަނެއް، ދިވެއްސެއްކަން","Check the conditions: relation, other home, citizenship"],["obj","އެހެން ފަރާތްތަކުގެ އިއުތިރާޒު ބެލުން","The others' objections"],["deal","ދިނުމާއި ބަލައިގަތުން މަޖިލީހުގައި އެހުން","Hear the gift and its acceptance in court"]]};
function transferStep(c,K){
  const {R0,nsBtn,nextOr,n}=K, x=c.dates, T=c.trk=c.trk||{}, name=TRN[c.type], kind="tr"+c.type, now=()=>isoD(new Date());
  const set=(k,ev)=>async()=>{ x[k]=now(); logEv(c,ev); await saveCase(c); }, find=k=>deadlines(c).find(d=>d.key===k&&!d.done);
  const det=cls=>nsBtn(t("ތަފްސީލާއި ޝަރުތުތައް","Details and conditions"),()=>trDetails(c),cls), claim=nsBtn(t("ހިލާފެއް އެބައޮތް · އާންމު ދައުވާއަކަށް (175(ނ))","Disputed · make it an ordinary claim (s.175(ނ))"),()=>trToClaim(c));
  if(x.judgedAt&&!x.trResult) return R0(t("ނިންމީ ކިހިނެއްކަން ރެކޯޑުކުރުން","Record how it was decided"),"",[nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>trDecide(c),"dk")]);
  if(x.judgedAt){
    const tpl=trPaper(c), given=x.trResult!=="refused"&&!!tpl, written=(c.orders||[]).some(o=>o.tpl===tpl);
    if(x.reportAt&&(x.regAt||!given)) return null;
    return R0(t("ނިންމުމަށްފަހު ކުރަންޖެހޭ ކަންކަން","After the decision"),[!x.reportAt?t("ދެފަރާތަށް ރިޕޯޓު ދޭންޖެހެނީ ޝަރީއަތް ނިމުމާއެކުގައެވެ (9/68 ގެ 3)","Both sides get the report as soon as the case ends (Law 9/68 s.3)"):"",given&&!x.regAt?t("ރަޖިސްޓަރީ ބަދަލުކުރަނީ ކޯޓުގެ ލިޔުމުގެ މައްޗަށް ކައުންސިލުންނެވެ (1/2002 ގެ 24(ނ))","The council changes the registry on the court's paper (Land Act s.24(ނ))"):""].filter(Boolean).join(" · "),
      [!x.reportAt?nsBtn(t("ދެފަރާތަށް ރިޕޯޓު ދީފި","Report given to both sides"),set("reportAt","ދެފަރާތަށް ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު ދީފި (9/68: 3)"),"dk"):null,
       given&&!written?nsBtn(t("ކައުންސިލަށް ސިޓީ ލިޔުން","Write the paper to the council"),()=>orderForm(c,null,{tpl,fields:{refDate:x.judgedAt}}),x.reportAt?"dk":""):null,
       given&&!x.regAt?nsBtn(t("ކައުންސިލަށް އަންގައިފި","Council told"),set("regAt","ރަޖިސްޓަރީ ބަދަލުކުރުމަށް ކައުންސިލަށް އަންގައިފި (1/2002: 24)"),x.reportAt&&written?"dk":""):null]);
  }
  if(!(c.trf&&(c.trf.plotKind||c.trf.wk))) return R0(t(...name.enter),t(...name.form),[det("dk")]);
  if(!x.servedOn) return R0(t(...name.tell),t("ފޯމު ރައްދުކުރުމުން، 14 ދުވަހުގެ ތެރޭގައި ޖަވާބުދޭންވާނެއެވެ (170). އިއުތިރާޒުކުރުމުގެ ހައްގު އޮތް ފަރާތްތަކަށްވެސް އަންގަންވާނެއެވެ","Served with the form, they answer within 14 days (s.170). Anyone with a right to object must be told too"),
    [nsBtn(t("މަސައްކަތެއް ރެކޯޑުކުރުން","Record a service attempt"),()=>{ const p=partiesOf(c,"b")[0]; recordService(c,p?{to:p.id}:{}); },"dk"),nsBtn(t("ދެފަރާތުން އެކީގައި ހުށަހެޅީ","Both sides filed together"),async()=>{ x.servedOn=x.ackAt=now(); logEv(c,"ދެފަރާތުން އެކީގައި މައްސަލަ ހުށަހެޅި"); await saveCase(c); }),det("")]);
  if(!x.annAt&&trAnnounced(c)) return R0(t("އާންމުކޮށް އިއުލާންކުރުން","Make the public announcement"),t("މަސައްކަތު 7 ދުވަސް. މިއީ ސިވިލް ކޯޓުގެ ގަވާއިދުގެ ގޮތެވެ (2022/R-105، 107). މި ކޯޓުގެ އަމަލަކީ ކޮބައިކަން ކަށަވަރުކުރައްވާށެވެ","7 working days. This is the Civil Court's rule (2022/R-105 s.107); confirm what this court does"),
    [nsBtn(t("މިއަދު އިއުލާންކޮށްފި","Announced today"),async()=>{ await set("annAt","އާންމުކޮށް އިއުލާންކޮށްފި")(); if(stageIdx(c,"hear")>stageIdx(c,c.stage)&&canMoveTo(c,"hear").ok) await moveStage(c,"hear"); },"dk"),nextOr(kind,t("އަޑުއެހުން ތާވަލުކުރުން","Schedule the hearing"),{kind}),det("")]);
  const L=TRK[c.type], i=L.findIndex(s=>!T[s[0]]), W=trWarnings(c), block=W.find(z=>z[0]), ann=find("trAnn"), why=[block?t(block[1],block[2]):"",ann?ann.title+": "+fD(ann.due):""].filter(Boolean).join(" · ");
  if(i<0) return R0(t("ނިންމުން","Decide"),why,[nsBtn(t("ނިންމުން ރެކޯޑުކުރުން","Record the decision"),()=>trDecide(c),"dk"),n?K.openH(n):null,det(""),claim]);
  const s=L[i];
  return R0(t(name.dv,name.en)+": "+(i+1)+"/"+L.length+" · "+t(s[1],s[2]),why,[n?K.openH(n):K.hearBtn(kind,t("އަޑުއެހުން ތާވަލުކުރުން","Schedule the hearing"),{}),nsBtn(t("ފުރިހަމަވި","Done"),async()=>{ T[s[0]]=now(); logEv(c,name.dv+": "+s[1]); await saveCase(c); }),det(""),claim]);
}

/* ---------- record buttons in the hearing ---------- */
function transferHearingQuick(c,x,Q,then){
  if(!isTrKind(x.kind)) return;
  if(!c.dates.annAt&&trAnnounced(c)) Q(t("އިއުލާންކުރުމަށް އެންގީ","Announcement ordered"),()=>{ c.dates.annAt=isoD(D(x.at)); c.timeline.push({at:x.at,text:"އާންމުކޮށް އިއުލާންކުރުމަށް އެންގީ"}); });
  Q(t("ހިލާފެއް އުފެދިއްޖެ · އާންމު ދައުވާއަކަށް (175(ނ))","A dispute came up · ordinary claim (s.175(ނ))"),()=>trClaimNow(c,x.at),"hear");
  if(!c.dates.judgedAt) Q(t("ނިންމައިފި","Decided"),()=>{ TRK[c.type].forEach(s=>{ c.trk=c.trk||{}; c.trk[s[0]]=c.trk[s[0]]||isoD(D(x.at)); }); then(()=>trDecide(c)); },"judg");
}
