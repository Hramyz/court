/* Qaziyya: a will (type "will"), a swap of two places, lajessun (type "swap"), and dividing a place among its owners (type "divide").
   They go through the same steps as a sale and a gift (transfer.js); what is particular to each is here, in TRC, TRN, TRK and CIV_SCRIPTS.
   - Will: Land Act 1/2002 s.17 for a plot or a building; Civil Procedure Act s.68 (60 days from the death); no more than one-third unless the heirs do not object
     (2014/HC-A/176, 2020/HC-A/303). Three matters: making it, carrying it out after the death, taking it back.
   - Swap: no law of its own. Law 9/68 s.1(ކ) and Civil Court Reg. s.109: the registry office's paper of no objection comes first (2016/HC-A/194, 2016/HC-S-A/87, 2021/HC-A/356).
   - Division: first the estate, then the land (Land Act s.15; 2024/HC-A/260; Civil Court Reg. ss.100-103). The chart is what the owners saw and agreed (2022/HC-A/405, 2024/HC-A/81).
   The Civil Court's own regulation (2022/R-105) is a guide here, not this court's rule. */
"use strict";

/* ---------- the hearings ---------- */
CIV_SCRIPTS.will={t:"ވަސިއްޔަތުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ފެށުން","ހުށަހެޅި ފަރާތާއި، ލިބޭ ފަރާތާއި، ވާރިސުން ހާޒިރުތޯ ބެލުން.","މަދަނީ އިޖުރާއަތު 168، 169، 173"],
  ["ވަސިއްޔަތާއި މުދާ","ވަސިއްޔަތުގެ ލިޔުމާއި، މިލްކުވެރިކަމާއި، ދޭ މިންވަރު.","ކޯޓުތަކުގެ ގާނޫނު ޖަދުވަލު 5؛ ބިމުގެ ގާނޫނު 17"],
  ["ލިބޭ ފަރާތާއި ޝަރުތުތައް","ލިބޭ މީހާއާ އޮންނަ ގުޅުމާއި، ދިވެއްސެއްކަމާއި، އެހެން ދިރިއުޅޭނެ ތަނެއް.","ބިމުގެ ގާނޫނު 17، 25"],
  ["ވާރިސުންގެ ބަސް","މުދަލުގެ 1/3 އާއި، އިއުތިރާޒުކުރުމުގެ ހައްގު އޮތް މީހުންގެ ބަސް.","ބިމުގެ ގާނޫނު 17؛ މަދަނީ އިޖުރާއަތު 172"],
  ["އެދުމާއި ގަބޫލުވުން","ވަސިއްޔަތްކުރާ މީހާގެ އެދުން، ނުވަތަ ލިބޭ މީހާގެ ގަބޫލުވުން އެހުން.","ގާނޫނު 9/68: 1"],
  ["ނިންމުން","ނިންމުން އިއްވައި، ރިޕޯޓު ދިނުމާއި، މިލްކުވެރިކަން ބަދަލުވާނަމަ ކައުންސިލަށް އެންގުން.","ގާނޫނު 9/68: 3؛ ބިމުގެ ގާނޫނު 24"]]};
CIV_SCRIPTS.swap={t:"ލާޖެއްސުމުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ފެށުން","ދެ ތަނުގެ ވެރިން ހާޒިރުތޯ، ނުވަތަ ކަނޑައެޅި މީހެއްގެ ލިޔުން ހުރިތޯ ބެލުން.","ގާނޫނު 9/68: 1؛ މަދަނީ އިޖުރާއަތު 168، 169"],
  ["ދެ ތަނުގެ މިލްކުވެރިކަން","ދެ ރަޖިސްޓަރީއާއި، އެހެން ހިއްސާދާރުން.","ގާނޫނު 9/68: 1"],
  ["ދެ ތަން އަޅާކިޔުން","ބޮޑުމިން، ބަންޑާރަ ނުވަތަ އަމިއްލަ، އިމާރާތްތައް، އަގުގެ ތަފާތު.","ބިމުގެ ގާނޫނު 2، 17، 25"],
  ["ރަޖިސްޓަރީ ދިން ފަރާތާއި އިއުތިރާޒު","އިއުތިރާޒެއް ނެތްކަމުގެ ލިޔުން، އިއުލާން، ރަހުނު، ދަރަނި، ކުލި.","ގާނޫނު 9/68: 1؛ ސިވިލް ކޯޓުގެ ގަވާއިދު 107، 108، 109"],
  ["ލާޖެއްސުމަށް އެއްބަސްވުން","ދެފަރާތުން އަނެއްކާގެ ތަން ގަބޫލުކުރާކަން މަޖިލީހުގައި އެހުން.","ގާނޫނު 9/68: 1"],
  ["ނިންމުން","ނިންމުން އިއްވައި، ދެފަރާތަށް ރިޕޯޓު ދިނުމާއި ކައުންސިލަށް އެންގުން.","ގާނޫނު 9/68: 3؛ ބިމުގެ ގާނޫނު 24"]]};
CIV_SCRIPTS.divide={t:"ގޯތި ބައިކުރުމުގެ އަޑުއެހުން",steps:[
  ["މަޖިލިސް ފެށުން","ހުރިހާ ބެހެނިވެރިން ހާޒިރުތޯ ބެލުން.","މަދަނީ އިޖުރާއަތު 168، 169، 173"],
  ["މިލްކުވެރިކަމާއި ތަރިކަ","ތަރިކަ ނިމިފައިވޭތޯ، ރަޖިސްޓަރީގައި ތިބީ ކޮންބައެއްތޯ.","ބިމުގެ ގާނޫނު 15؛ ސިވިލް ކޯޓުގެ ގަވާއިދު 100"],
  ["ޗާޓު","އިންތަކާއި މިންތަކާއި ވަދެނިކުންނަ މަގު ދައްކުވައިދޭ ޗާޓު.","ސިވިލް ކޯޓުގެ ގަވާއިދު 102"],
  ["ކޮންމެ ބެހެނިވެރިއެއްގެ ބަސް","އެދޭ ގޮތާއި، އެއްބަސްނުވާ ކަންކަން.","ސިވިލް ކޯޓުގެ ގަވާއިދު 101، 103"],
  ["ބަހާ ގޮތް","އެއްބަސްވުން، ގުރުއަތުލުން، ނުވަތަ ކޯޓުން ކަނޑައެޅުން.","ސިވިލް ކޯޓުގެ ގަވާއިދު 101"],
  ["ނިންމުން","ކޮންމެ ބައެއްގެ އިންތަކާއި މިންތައް ކިޔައި، ނިންމުން އިއްވުން.","މަދަނީ އިޖުރާއަތު 260، 265؛ ބިމުގެ ގާނޫނު 24"]]};

/* ---------- the papers to the council: draft wording until the magistrate approves it ---------- */
ORDER_TPL.regswap={only:"swap",dv:"ލާޖެއްސުމުން މިލްކުވެރިކަން ބަދަލުވިކަން ކައުންސިލަށް އެންގުން",en:"Telling the council that two places have been swapped",to:true,toDef:"ރަށު ކައުންސިލް",
  f:[["plot","ފުރަތަމަ ތަނާއި ރަޖިސްޓަރީ ނަންބަރު","text",c=>(c.trf||{}).plot||BLANK,"First place and its registry number"],["from","އޭގެ ކުރީގެ ވެރިފަރާތް","text",c=>partiesOf(c,"a").map(p=>p.name).filter(Boolean).join("، ")||BLANK,"Its owner before"],["plot2","ދެވަނަ ތަނާއި ރަޖިސްޓަރީ ނަންބަރު","text",c=>(c.trf||{}).plot2||BLANK,"Second place and its registry number"],["owner","އޭގެ ކުރީގެ ވެރިފަރާތް","text",c=>partiesOf(c,"b").map(p=>p.name).filter(Boolean).join("، ")||BLANK,"Its owner before"],["refDate","ނިންމި ތާރީހު","d",null,"Date of the decision"]],
  body:"މި ކޯޓުން {{refDate}} ގައި މި މައްސަލަ ނިންމިގޮތުން، {{plot}} އާއި {{plot2}} ލާޖެހިއްޖެއެވެ. އެގޮތުން، {{from}} ގެ މިލްކުގައިވި {{plot}} ގެ މިލްކުވެރިކަން {{owner}} އަށާއި، {{owner}} ގެ މިލްކުގައިވި {{plot2}} ގެ މިލްކުވެރިކަން {{from}} އަށް ބަދަލުވިއެވެ. އެހެންކަމުން، އެގޮތަށް ދެ ރަޖިސްޓަރީ ބަދަލުކުރުމަށް {{to}} އަށް އަންގަމެވެ."};
ORDER_TPL.regdiv={only:"divide",dv:"ގޯތި ބައިކުރި ގޮތް ކައުންސިލަށް އެންގުން",en:"Telling the council how a place has been divided",to:true,toDef:"ރަށު ކައުންސިލް",
  f:[["plot","ގޯއްޗާއި ރަޖިސްޓަރީ ނަންބަރު","text",c=>(c.trf||{}).plot||BLANK,"The plot and its registry number"],["chart","ޗާޓުގެ ނަންބަރާއި ތާރީހު","text",c=>(c.trf||{}).chartNo||BLANK,"Number and date of the chart"],["shares","ކޮންމެ ބަޔާއި، އެ ބައި ލިބޭ ފަރާތާއި، އިންތަކާއި މިންތައް","area",c=>[...partiesOf(c,"a"),...partiesOf(c,"b")].map((p,i)=>(i+1)+". "+(p.name||BLANK)+": "+BLANK).join("\n"),"Each part, who gets it, its boundaries and measurements"],["refDate","ނިންމި ތާރީހު","d",null,"Date of the decision"]],
  body:"މި ކޯޓުން {{refDate}} ގައި މި މައްސަލަ ނިންމިގޮތުން، {{plot}}، {{chart}} ޗާޓުގައިވާ ގޮތަށް ތިރީގައިވާ ބައިތަކަށް ބައިކުރެވިއްޖެއެވެ.\n{{shares}}\nއެހެންކަމުން، އެގޮތަށް ކޮންމެ ބަޔަކަށް ވަކި ރަޖިސްޓަރީއެއް ހެދުމަށް {{to}} އަށް އަންގަމެވެ. މި ލިޔުމާއެކު އެ ޗާޓުގެ ކޮޕީއެއް އެބަހުއްޓެވެ."};

/* ---------- the choices in the details ---------- */
const WL_KIND=[["make","ވަސިއްޔަތެއް ކުރުން (ވަސިއްޔަތްކުރާ މީހާ ހަޔާތުގައި)","Making a will (the maker is alive)"],["exec","ވަސިއްޔަތެއް ތަންފީޒުކުރުން (މަރުވުމަށްފަހު)","Carrying out a will (after the death)"],["revoke","ވަސިއްޔަތެއް އަނބުރާ ގެންދިއުން","Taking back a will"]];
const WL_PLOT=[["state","ބަންޑާރަ ގޯއްޗެއްގައިވާ އިމާރާތެއް","A building on a State plot"],["private","އަމިއްލަ ގޯއްޗެއް ނުވަތަ އެތާގައިވާ އިމާރާތެއް","A private plot, or a building on it"],["flat","ފްލެޓެއް ނުވަތަ އެއްމެދު އިމާރާތެއް","A flat or condominium"],["other","ބިމެއް ނުވަތަ އިމާރާތެއް ނޫން މުދަލެއް","Something other than land or a building"]];
const WL_SHARE=[["third","މުޅި މުދަލުގެ 1/3 ނުވަތަ އެއަށްވުރެ މަދު","One-third of all the property, or less"],["more","1/3 އަށްވުރެ ގިނަ","More than one-third"]];
const WL_HEIRS=[["agree","ހުރިހާ ވާރިސުން އެއްބަސް","All the heirs agree"],["object","ވާރިސަކު އިއުތިރާޒުކުރޭ","An heir objects"],["none","ވާރިސަކު ނެތް","There are no heirs"]];
const WL_MADE=[["given","ސައްހަ ވަސިއްޔަތެއްކަމަށް ކަނޑައަޅައިފި","The will is valid"],["refused","ވަސިއްޔަތް ގަބޫލުނުކުރަން ނިންމި","The will was refused"]];
const WL_BACK=[["given","ވަސިއްޔަތް އަނބުރާ ގެންގޮއްސި","The will is taken back"],["refused","އެދުން ގަބޫލުނުކުރަން ނިންމި","The request was refused"]];
const SW_PLOT=[["state","ބަންޑާރަ ގޯއްޗެއް","State plot"],["private","އަމިއްލަ ގޯއްޗެއް","Private plot"],["flat","ފްލެޓެއް ނުވަތަ އެއްމެދު އިމާރާތެއް","Flat or condominium"],["office","ދައުލަތުގެ އިދާރާއެއްގެ މުދަލެއް","Property of a State office"]];
const SW_SIZE=[["same","ގާތްގަނޑަކަށް އެއްވަރު","About the same"],["diff","ބޮޑުމިން ނުވަތަ އަގު ތަފާތު","Different in size or value"]];
const DV_PLOT=[["state","ބަންޑާރަ ގޯއްޗެއް","State plot"],["private","އަމިއްލަ ގޯއްޗެއް","Private plot"]];
const DV_ESTATE=[["done","މަރުވި މީހެއްގެ ގޯއްޗެއް: ތަރިކަ ނިމި، ރަޖިސްޓަރީ ވާރިސުންގެ ނަމުގައި","A deceased's plot: the estate is decided, and the registry is in the heirs' names"],["noreg","ތަރިކަ ނިމިފައި، ރަޖިސްޓަރީ އަދި ބަދަލުނުކުރޭ","The estate is decided, but the registry is not changed yet"],["open","ތަރިކަ އަދި ނުނިމޭ","The estate is not decided yet"],["no","މިއީ ތަރިކައެއް ނޫން: ދިރިތިބި ވެރިންގެ އެއްމެދު ގޯއްޗެއް","Not an estate: living owners share the plot"]];
const DV_HOW=[["agree","ހުރިހާ ބެހެނިވެރިން އެއްޗާޓަކަށް އެއްބަސް","All the owners agree on one chart"],["lot","އެއްބަސްވެގެން ގުރުއަތުލުން","They agree to draw lots"],["court","އެއްބަސްވެވޭގޮތެއް ނުވޭ: ކޯޓުން ކަނޑައަޅަން","They cannot agree: the court decides"]];
const DV_DONE=[["given","ބައިކުރަން ނިންމި","The place is divided"],["refused","ބައިނުކުރަން ނިންމި","Division refused"]];
const wlLand=x=>!!x.plotKind&&x.plotKind!=="other";
/* the last day a claim on a will can come to court: 60 days from the death */
const wlLast=d=>D(d.deathAt)?addD(D(d.deathAt),60):null;

/* ---------- a will ---------- */
TRN.will={dv:"ވަސިއްޔަތް",en:"Will",det:["ވަސިއްޔަތުގެ ތަފްސީލު","Details of the will"],enter:["ވަސިއްޔަތުގެ ތަފްސީލު ލިޔުން","Enter the details of the will"],form:["ފޯމު 18 އިން؛ ތަންފީޒުކުރުމެއްނަމަ ފޯމު 48 އިންނެވެ. ގާނޫނީ ހުރަހެއް އޮތްނަމަ، ލިޔާއިރު އެނގޭނެއެވެ","From form 18, or form 48 for carrying one out. Anything the law does not allow is shown as you fill it in"],tell:["ލިބޭ ފަރާތަށާއި، އިއުތިރާޒުކުރެވޭ މީހުންނަށް އެންގުން","Tell the receiver, and those who may object"]};
TRC.will={
  results:c=>({make:WL_MADE,revoke:WL_BACK}[(c.trf||{}).wk]||TR_RESULT),
  paper:c=>{ const x=c.trf||{}; return x.wk==="exec"&&wlLand(x)?"registry":""; },
  announce:c=>(c.trf||{}).wk==="exec",
  place:true,
  need:(c,x)=>x.wk==="revoke"?["wk","plot","maker"]:x.wk==="exec"?["wk","plotKind","paper","dead","share","heirs"].concat(wlLand(x)?["rel","buyer"]:[]):["wk","plotKind","owner","maker","share"].concat(wlLand(x)?["rel","home","buyer","others"]:[]),
  warn(c,x,stop,mind){
    const d=c.dates||{}, land=wlLand(x), exec=x.wk==="exec";
    if(x.wk==="revoke"){ if(x.maker==="n") stop("ވަސިއްޔަތެއް އަނބުރާ ގެންދެވޭނީ، އެކަން ކުރި މީހާގެ އަމިއްލަ އެދުމަކުންނެވެ (2017/HC-A/419).","Only the person who made the will can take it back (2017/HC-A/419)."); return; }
    if(!exec&&x.maker==="n") stop("ވަސިއްޔަތްކުރާ މީހާގެ ބުއްދި ފުރިހަމަވެ، އަމިއްލަ އިހްތިޔާރުގައި އެދެންޖެހެއެވެ.","The maker must be of sound mind and ask of their own free will.");
    if(exec){
      if(x.paper==="n") stop("ގާނޫނީ އުސޫލުތައް ފުރިހަމަކޮށްފައިވާ ލިޔުމެއް ނެތްނަމަ، ވަސިއްޔަތެއް އޮތްކަމަކަށް ނުބެލެވެއެވެ (2019/HC-A/236، ޕެރެގްރާފް 40).","Without a paper that meets the legal rules, there is no will (2019/HC-A/236, para 40).");
      if(x.dead==="n") stop("ވަސިއްޔަތެއް ތަންފީޒުކުރެވޭނީ، އެކަން ކުރި މީހާ މަރުވުމަށްފަހުގައެވެ (2020/HC-A/303).","A will is carried out only after the maker has died (2020/HC-A/303).");
      const last=wlLast(d); if(last&&D(d.filedOn)&&D(d.filedOn)>last) stop("މަރުވިތާ 60 ދުވަސް ފާއިތުވުމަށްފަހު ހުށަހަޅާފައިވާތީ، ގާނޫނުން ބަލާނީ އެފަދަ ވަސިއްޔަތެއް ތަންފީޒުކުރަން އެދޭ މީހަކު ނެތީކަމަށެވެ (މަދަނީ އިޖުރާއަތު 68).","It was filed more than 60 days after the death. The law then takes it that nobody asks for the will to be carried out (Civil Procedure Act s.68).");
      if(!d.deathAt) mind("މަރުވި ތާރީހު ޖައްސަވާށެވެ: ވަސިއްޔަތުގެ ދައުވާ ކުރަންޖެހެނީ މަރުވިތާ 60 ދުވަހުގެ ތެރޭގައެވެ (މަދަނީ އިޖުރާއަތު 68).","Enter the date of death: a claim on a will has to be made within 60 days of it (Civil Procedure Act s.68).");
      if(!x.heirs) mind("ވަސިއްޔަތްކުރިއިރު އިއުތިރާޒެއް ނެތްނަމަވެސް، ތަންފީޒުކުރާއިރު ވާރިސުންގެ ބަސް އަލުން ހޯދަންޖެހެއެވެ. ވާރިސެއްގެ ވަކީލު ނުވަތަ ބަދަލުގައި އަންނަ މީހާގެ އިއުތިރާޒަކީވެސް އިއުތިރާޒެކެވެ (2020/HC-A/303).","Even if nobody objected when it was made, ask the heirs again now. An objection made by someone sent in an heir's place counts (2020/HC-A/303).");
    }
    if(x.share==="more") x.heirs==="agree"||x.heirs==="none"?null:exec&&x.heirs==="object"?mind("ވާރިސަކު އިއުތިރާޒުކުރާތީ، ވަސިއްޔަތް ހިނގާނީ މުޅި މުދަލުގެ 1/3 އާ ހަމައަށެވެ. މުޅި ވަސިއްޔަތެއް ބާތިލެއް ނުވެއެވެ (2020/HC-A/303؛ 2014/HC-A/176).","An heir objects, so the will is carried out up to one-third of all the property. The whole will does not fall (2020/HC-A/303; 2014/HC-A/176)."):mind("1/3 އަށްވުރެ ގިނަ މިންވަރު ސައްހަވާނީ، ވާރިސުން އިއުތިރާޒުނުކުރާނަމައެވެ. އެކަން ނިންމޭނީ މަރުވުމަށްފަހުގައެވެ (2014/HC-A/176؛ 2020/HC-A/303).","The part above one-third is valid only if the heirs do not object, and that is settled after the death (2014/HC-A/176; 2020/HC-A/303).");
    if(land){
      if(x.rel==="other") stop("ގޯއްޗެއް ނުވަތަ އިމާރާތެއް ވަސިއްޔަތުން ދެވޭނީ 17(ހ) ނުވަތަ (ށ) ގައިވާ މީހަކަށެވެ (2019/HC-A/103؛ 2021/HC-A/064).","A plot or a building can be left only to someone in s.17(ހ) or (ށ) (2019/HC-A/103; 2021/HC-A/064).");
      if(x.buyer==="no"||x.buyer==="co") stop("ލިބޭ ފަރާތަކީ ދިވެހި ރައްޔިތަކަށް ވާންޖެހެއެވެ (17(ޅ)).","The receiver must be a Maldivian citizen (s.17(ޅ)).");
      if(!exec&&x.home==="n") stop("ދޭ މީހާއާއި، އެ މީހަކު ޝަރުއީގޮތުން ބަލަންޖެހޭ މީހުންނަށް، ދިރިއުޅޭނެ އެހެން ތަނެއް ހަމަޖެހިފައި އޮންނަންޖެހެއެވެ (17(ބ)).","The giver, and those the giver must by law support, need another place to live (s.17(ބ)).");
      if(x.rel==="kin") mind("17(ށ) ގެ ދަށުން ދެވޭނީ، 17(ހ) ގައިވާ މީހަކު އިއުތިރާޒުނުކުރާނަމައެވެ. އަދި ލިބޭ މީހާގެ ނަމުގައި އެހެން ގޯއްޗެއް، ގޯއްޗެއްގެ ބައެއް ނުވަތަ ފްލެޓެއް އޮތްނަމަ ނުދެވޭނެއެވެ (2022/HC-A/92).","Under s.17(ށ) it can be left only if nobody in s.17(ހ) objects, and not to someone who already has a plot, part of a plot or a flat in their name (2022/HC-A/92).");
      if(x.others==="object") (x.rel==="kin"?stop:mind)(...(x.rel==="kin"?["17(ހ) ގައިވާ މީހަކު އިއުތިރާޒުކުރުމުން، އެހެން ތިމާގެ މީހަކަށް ނުދެވޭނެއެވެ (17(ށ)).","When someone in s.17(ހ) objects, it cannot be left to another relative (s.17(ށ))."]:["އިއުތިރާޒުކުރި މީހާގެ ބިމުގެ ތަނަވަސްކަން ބައްލަވާށެވެ. ތަނަވަސްކަން ނެތްނަމަ، އެއީ ހުރަހެކެވެ (17(ރ)). ވަސިއްޔަތުން ލިބޭ މީހަކު އިއުތިރާޒެއް ނުކުރެވޭނެއެވެ (2021/HC-A/064).","Look at whether the person who objects has enough land. If not, it stops the will (s.17(ރ)). Someone who receives under the will cannot object to it (2021/HC-A/064)."]));
      if(x.others==="minor") mind("ބިމެއް ނެތް ކުއްޖަކު ނުވަތަ ބުއްދި ފުރިހަމަނޫން މީހަކު ހުރުމުން، އެ މީހަކު އިއުތިރާޒުކުރާކަމަށް ބެލެވެއެވެ (ހިބައިގެ މައްސަލައެއްގައި: 2023/HC-A/224).","A child, or a person without capacity, who has not enough land is treated as objecting (said about a gift: 2023/HC-A/224).");
    }
  },
  fields(c,q,S,draw){ const land=wlLand(q), W=q.wk;
    return [S("wk","މިއީ","This is about",WL_KIND,true),
      fld(t("ވަސިއްޔަތުން ދޭ މުދާ، އަދި ރަޖިސްޓަރީ ނަންބަރު","What the will gives, with its registry number"),inp(q.plot,v=>q.plot=v),true),
      W==="revoke"?null:S("plotKind","މުދަލުގެ ބާވަތް","Kind of property",WL_PLOT),
      W==="exec"?null:S("maker",W==="revoke"?"އެދެނީ ވަސިއްޔަތްކުރި މީހާ އަމިއްލައަށް":"ވަސިއްޔަތްކުރާ މީހާގެ ބުއްދި ފުރިހަމަ، އަދި އަމިއްލަ އިހްތިޔާރުގައި އެދެނީ",W==="revoke"?"The maker of the will is asking in person":"The maker is of sound mind and asks freely",TR_YN),
      W==="make"?S("owner","މުދަލަކީ ވަސިއްޔަތްކުރާ މީހާގެ މިލްކެއް","The property belongs to the maker",TR_YN):null,
      W==="exec"?S("paper","ކޯޓުން ކުރިން ބެލި ނުވަތަ ރަޖިސްޓަރީކޮށްފައިވާ ވަސިއްޔަތެއް އެބައޮތް","There is a will that a court dealt with or registered",TR_YN):null,
      W==="exec"?S("dead","މަރުވިކަމުގެ ލިޔުން އެބައޮތް","The death is proved by a paper",TR_YN):null,
      W==="exec"?fld(t("މަރުވި ދުވަސް","Died on"),inp(q.deathAt,v=>{ q.deathAt=v; draw(); },{type:"date"})):null,
      W&&W!=="revoke"?S("share","ވަސިއްޔަތުން ދޭ މިންވަރު","How much the will gives",WL_SHARE):null,
      W==="exec"?S("heirs","ވާރިސުންގެ ބަސް","What the heirs say",WL_HEIRS):null,
      W&&W!=="revoke"&&land?S("rel","ލިބޭ މީހާއަކީ","The receiver is the maker's",TR_REL,true):null,
      W==="make"&&land?S("home","ވަސިއްޔަތްކުރާ މީހާއާއި އޭނާ ބަލަންޖެހޭ މީހުންނަށް އެހެން ތަނެއް އެބައޮތް","Another home for the maker and dependants",TR_YN):null,
      W&&W!=="revoke"&&land?S("buyer","ލިބޭ ފަރާތް","The receiver",TR_BUYER):null,
      W&&W!=="revoke"&&land?S("others","17(ހ) ގައިވާ އެހެން މީހުން","The others named in s.17(ހ)",TR_OTHERS,true):null]; }
};

/* ---------- a swap of two places ---------- */
TRN.swap={dv:"ލާޖެއްސުން",en:"Swap",det:["ލާޖެއްސުމުގެ ތަފްސީލު","Details of the swap"],enter:["ލާޖެއްސުމުގެ ތަފްސީލު ލިޔުން","Enter the details of the swap"],form:["ފޯމު 22 އިންނެވެ. ގާނޫނީ ހުރަހެއް އޮތްނަމަ، ލިޔާއިރު އެނގޭނެއެވެ","From form 22. Anything the law does not allow is shown as you fill it in"],tell:["އަނެއް ތަނުގެ ވެރިފަރާތަށް އެންގުން","Tell the owner of the other place"]};
TRC.swap={
  paper:()=>"regswap", announce:()=>true,
  need:()=>["plotKind","plot2Kind","owner","coown","noobj","size","island"],
  warn(c,x,stop,mind){
    if(x.noobj==="n") stop("ރަޖިސްޓަރީ ބަލަހައްޓާ ފަރާތުގެ އިއުތިރާޒެއް ނެތްކަމުގެ ލިޔުން، ނިންމުމުގެ ކުރިން ލިބެންޖެހެއެވެ (9/68 ގެ 1(ކ)؛ 2016/HC-A/194؛ ސިވިލް ކޯޓުގެ ގަވާއިދު 109).","The paper of no objection from the office that keeps the registry has to come before the decision (Law 9/68 s.1(ކ); 2016/HC-A/194; Civil Court Reg. s.109).");
    if(x.coown==="n") stop("ރަޖިސްޓަރީގައިވާ ހުރިހާ ވެރިންގެ ބަހެއް ނޯވެ، ލާޖެއްސުމެއް ނުނިންމޭނެއެވެ (2016/HC-A/194).","A swap cannot be decided without hearing every registered owner (2016/HC-A/194).");
    if((x.plotKind==="state")!==(x.plot2Kind==="state")&&x.plotKind&&x.plot2Kind&&x.size==="diff") mind("ބަންޑާރަ ގޯއްޗަކާއި އަމިއްލަ ގޯއްޗެއް، އަދި ބޮޑުމިންވެސް ތަފާތެވެ. ހިބަ ނުވަތަ ވަސިއްޔަތުން ދެވޭ މީހުންގެ މެދުގައި ނޫންނަމަ، ބަންޑާރަ ބިން ހިލޭ ބަދަލުވުމަކީ ގާނޫނު ނުދަންނަ ގޮތެކެވެ (2021/HC-A/356، ޕެރެގްރާފް 24 އިން 26).","A State plot for a private one, and of different size. Except between people who could give it to each other, State land passing for nothing is not a way the law knows (2021/HC-A/356, paras 24–26).");
    else if(x.size==="diff") mind("ތަފާތު އަދާކުރާނެ ގޮތެއްގައި ދެފަރާތް އެއްބަސްވެފައިވޭތޯ އައްސަވައި، މަހުޒަރުގައި ޖައްސަވާށެވެ.","Ask how the difference is to be made up, and put it in the record.");
    if(x.plotKind==="office"||x.plot2Kind==="office") mind("ދައުލަތުގެ މުދަލެއް ލާޖެއްސޭނީ ކަމާބެހޭ މިނިސްޓްރީގެ ލިޔުމުން ދޭ ހުއްދައަކާއެކުގައެވެ (2023/R-158 ގެ 12.17).","State property can be swapped only with the Ministry's written permission (2023/R-158 art. 12.17).");
    if(x.island==="n") mind("އެއް ތަން އޮތީ މި ކޯޓުގެ ދާއިރާއިން ބޭރުގައެވެ. އިހްތިސާސް ކަށަވަރުކުރައްވާށެވެ (ޖަދުވަލު 5 ގެ 3(ހ)؛ 2016/HC-S-A/87).","One of the places is outside this court's district. Confirm jurisdiction (Sch.5 s.3(ހ); 2016/HC-S-A/87).");
    if(x.lease==="y") mind("ކުއްޔަށް ހިފާފައިވާ މީހާގެ ހައްގު، ލާޖެއްސުމުގެ ސަބަބުން ނުކެނޑެއެވެ (2019/HC-A/399).","The tenant's right does not end because of the swap (2019/HC-A/399).");
  },
  fields:(c,q,S)=>[fld(t("ފުރަތަމަ ތަނާއި ރަޖިސްޓަރީ ނަންބަރު","The first place and its registry number"),inp(q.plot,v=>q.plot=v),true),S("plotKind","އޭގެ ބާވަތް","Its kind",SW_PLOT),
    fld(t("ދެވަނަ ތަނާއި ރަޖިސްޓަރީ ނަންބަރު","The second place and its registry number"),inp(q.plot2||"",v=>q.plot2=v),true),S("plot2Kind","އޭގެ ބާވަތް","Its kind",SW_PLOT),
    S("owner","ދެ ރަޖިސްޓަރީގައި ތިބީ މި ދެފަރާތް","Both registries are in these two parties' names",TR_YN),S("coown","އެހެން ހިއްސާދާރުން ތިބިނަމަ، އެންމެންގެ ބަސް އަހައިފިން (ނުވަތަ އެހެން ހިއްސާދާރަކު ނެތް)","Every other registered owner heard (or there is none)",TR_YN),
    S("noobj","ރަޖިސްޓަރީ ބަލަހައްޓާ ފަރާތުގެ އިއުތިރާޒެއް ނެތްކަމުގެ ލިޔުން ލިބިއްޖެ","Paper of no objection from the registry office received",TR_YN,true),
    S("size","ދެ ތަނުގެ ބޮޑުމިނާއި އަގު","Size and value of the two",SW_SIZE),S("island","ދެ ތަންވެސް އޮތީ މި ކޯޓުގެ ދާއިރާގައި","Both places are in this court's district",TR_YN)]
};

/* ---------- dividing a place ---------- */
TRN.divide={dv:"ބައިކުރުން",en:"Division",det:["ގޯތި ބައިކުރުމުގެ ތަފްސީލު","Details of the division"],enter:["ގޯތި ބައިކުރުމުގެ ތަފްސީލު ލިޔުން","Enter the details of the division"],form:["ފޯމު 17 އިންނެވެ. ގާނޫނީ ހުރަހެއް އޮތްނަމަ، ލިޔާއިރު އެނގޭނެއެވެ","From form 17. Anything the law does not allow is shown as you fill it in"],tell:["އެހެން ހުރިހާ ބެހެނިވެރިންނަށް އެންގުން","Tell all the other owners"]};
TRC.divide={
  paper:()=>"regdiv", announce:()=>false, results:()=>DV_DONE,
  need:()=>["plotKind","estate","chart","marks","heard","how"],
  warn(c,x,stop,mind){
    if(x.estate==="open") stop("ފުރަތަމަ ތަރިކަ ނިންމަންޖެހެއެވެ. ބިން ބަހަނީ އޭގެ ފަހުންނެވެ (2024/HC-A/260، ޕެރެގްރާފް 31، 33).","The estate has to be decided first; the land is divided after that (2024/HC-A/260, paras 31, 33).");
    if(x.estate==="noreg") mind("ރަޖިސްޓަރީ ފުރަތަމަ ވާރިސުންގެ ނަމަށް ބަދަލުކުރުމަކީ ރަނގަޅު ތަރުތީބެވެ (ސިވިލް ކޯޓުގެ ގަވާއިދު 100).","The right order is to change the registry into the heirs' names first (Civil Court Reg. s.100).");
    if(x.plotKind==="state"&&(x.estate==="done"||x.estate==="noreg")) mind("ބަންޑާރަ ބިމުގެ މައްޗަށް ތަރިކައިގެ ނިސްބަތެއް ނުހިނގައެވެ. ބިން ބަހަނީ ބިމުގެ ގާނޫނުގެ 15 އާ އެއްގޮތަށެވެ (2024/HC-A/260، ޕެރެގްރާފް 36، 46).","The fractions of the estate do not apply to State land. It is divided under s.15 of the Land Act (2024/HC-A/260, paras 36, 46).");
    if(x.gaveup==="y") mind("އިމާރާތުން އޭނާއަށް ލިބޭ ބައި، ޝަރުތެއްނެތި އެހެން ވާރިސުންނަށް ދޫކޮށްލި ވާރިސަކަށް، ބިމުން ބައެއް ނުލިބެއެވެ. ޝަރުތުކޮށްފައިވާ ދިނުމެއްނަމަ، އެ ދިނުން ސައްހައެއް ނުވެއެވެ (2025/HC-A/83).","An heir who gave away the share of the building without conditions gets no part of the land. If it was given on a condition, that gift is not valid (2025/HC-A/83).");
    if(x.chart==="n") stop("ގޮތެއް ނިންމުމުގެ ކުރިން، ބިމާބެހޭ ފަރާތުގެ ޗާޓު ލިބެންޖެހެއެވެ (ސިވިލް ކޯޓުގެ ގަވާއިދު 102؛ 2022/HC-A/405).","The land office's chart has to be here before deciding (Civil Court Reg. s.102; 2022/HC-A/405).");
    if(x.marks==="n") stop("ކޮންމެ ބައެއްގެ އިންތަކާއި، މިންތަކާއި، ވަދެނިކުންނާނެ މަގު، ޗާޓުން އެނގެންޖެހެއެވެ (2022/SC-A/34؛ 2022/HC-A/405).","The chart has to show the boundaries, the measurements and the way in and out of each part (2022/SC-A/34; 2022/HC-A/405).");
    if(x.heard==="n") stop("ހުށަހެޅި ފަރާތުގެ އެދުމަށް އެކަނި ބަލައިގެން ނުނިންމޭނެއެވެ. ހުރިހާ ބެހެނިވެރިންގެ ބަސް ހޯއްދަވާށެވެ (2022/HC-A/405؛ 2019/HC-A/236). އެކަށީގެންވާ މަސައްކަތްކޮށްގެންވެސް ނުލިބިއްޖެނަމަ، އެ މީހެއްގެ ހައްގު ދީގެން ނިންމިދާނެއެވެ (ސިވިލް ކޯޓުގެ ގަވާއިދު 106(ށ)).","It cannot be decided on the applicant's wish alone. Hear every owner (2022/HC-A/405; 2019/HC-A/236). If someone cannot be reached after a fair effort, decide and give them their share (Civil Court Reg. s.106(ށ)).");
    if(x.how==="agree"||x.how==="lot") mind("އެއްބަސްވި ޗާޓަކީ، ހަމަ އެންމެންނަށް ދައްކައި، ސޮއިކުރި ޗާޓެވެ. އެހެން ޗާޓެއްގެ މައްޗަށް ނިންމުމުން، ނިންމުން ބާތިލުވެއެވެ (2024/HC-A/81؛ 2022/HC-A/405).","The chart they agreed on is the one they were shown and signed. A decision that uses another chart is set aside (2024/HC-A/81; 2022/HC-A/405).");
    if(x.how==="court") mind("އާންމު ގޮތަކީ ގުރުއަތުލުމެވެ. އެއްބަސްވެވޭ ޗާޓެއް ނެތްނަމަ، ބެހެނިވެރިންގެ މަސްލަހަތު އެންމެ ރައްކާތެރިވާ، އެންމެ މަންފާކުރާ ޗާޓެއް ކޯޓުން ހޮވައި، ސަބަބު ލިޔަންޖެހެއެވެ (2019/HC-A/236).","The usual way is to draw lots. If no chart can be agreed, the court picks the one that best protects and serves the owners, and writes why (2019/HC-A/236).");
    if(x.alley==="y") mind("ގޯޅި ނެގޭނީ ހުރިހާ ބެހެނިވެރިންގެ ބަސް އެހުމަށްފަހުގައެވެ. ގޯޅީގެ ބިމުގައި އެމީހުންގެ ހައްގު ދެމިއޮންނާނެއެވެ (2020/SC-A/82، ޕެރެގްރާފް 19). ގޯޅިއަކީ އެއް މީހެއްގެ މިލްކެއް ނޫނެވެ (2021/HC-A/356).","An alley is taken only after hearing every owner, and they keep their rights in its land (2020/SC-A/82, para 19). It does not belong to one person (2021/HC-A/356).");
  },
  fields:(c,q,S)=>[fld(t("ގޯއްޗާއި ރަޖިސްޓަރީ ނަންބަރު","The plot and its registry number"),inp(q.plot,v=>q.plot=v),true),S("plotKind","ގޯތީގެ ބާވަތް","Kind of plot",DV_PLOT),
    S("estate","ގޯއްޗަކީ","The plot is",DV_ESTATE,true),
    S("chart","ބިމާބެހޭ ފަރާތުގެ ޗާޓު ލިބިއްޖެ","The land office's chart received",TR_YN),fld(t("ޗާޓުގެ ނަންބަރާއި ތާރީހު","Number and date of the chart"),inp(q.chartNo||"",v=>q.chartNo=v)),
    S("marks","ކޮންމެ ބައެއްގެ އިން، މިން، އަދި ވަދެނިކުންނަ މަގު ޗާޓުން އެނގޭ","The chart shows each part's boundaries, measurements and way in",TR_YN,true),
    S("heard","ހުރިހާ ބެހެނިވެރިންގެ ބަސް އަހައިފިން","Every owner heard",TR_YN),S("how","ބަހަނީ","How it will be divided",DV_HOW),
    S("alley","ގޯޅިއެއް ނަގަން ޖެހޭ","An alley has to be taken",TR_YN),
    q.estate==="done"||q.estate==="noreg"?S("gaveup","އިމާރާތުން ލިބޭ ބައި ދޫކޮށްލި ވާރިސަކު އެބަހުރި","An heir gave away a share of the building",TR_YN):null]
};

/* ---------- the steps shown on the case ---------- */
TRK.will=[["own","ވަސިއްޔަތުގެ ލިޔުމާއި މިލްކުވެރިކަން ބެލުން","Check the will and who owns the property"],["cond","ލިބޭ ފަރާތާއި ޝަރުތުތައް ބެލުން","Check the receiver and the conditions"],["obj","ވާރިސުންގެ ބަހާއި 1/3 ގެ މިންގަނޑު","What the heirs say, and the one-third limit"],["deal","އެދުމާއި ގަބޫލުވުން މަޖިލީހުގައި އެހުން","Hear the request and the acceptance in court"]];
TRK.swap=[["own","ދެ ތަނުގެ މިލްކުވެރިކަން ބެލުން","Check who owns the two places"],["cond","ދެ ތަން އަޅާކިޔުން: ބޮޑުމިން، ބާވަތް، އަގު","Compare the two: size, kind, value"],["obj","ރަޖިސްޓަރީ އޮފީހުގެ ލިޔުމާއި އިއުތިރާޒު ބެލުން","The registry office's paper, and any objection"],["deal","ދެފަރާތުގެ އެއްބަސްވުން މަޖިލީހުގައި އެހުން","Hear both sides agree in court"]];
TRK.divide=[["own","ތަރިކަ ނިމިފައިވޭތޯއާއި ރަޖިސްޓަރީ ބެލުން","Check that the estate is decided, and the registry"],["cond","ޗާޓު ހޯދައި، އިންތަކާއި މިންތައް ބެލުން","Get the chart; check boundaries and measurements"],["obj","ކޮންމެ ބެހެނިވެރިއެއްގެ ބަސް އެހުން","Hear each owner"],["deal","ބަހާ ގޮތް ކަނޑައެޅުން: އެއްބަސްވުން، ގުރުއަތުލުން ނުވަތަ ކޯޓުން","Settle how: agreement, lots or the court"]];
