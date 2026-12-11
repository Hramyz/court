/* Qaziyya: the official forms of the Criminal Procedure Regulation (schedules 01–47) and the court's other criminal formats.
   The original Word files in forms/ are filled in from the case: each blank after a "label:", the empty cell beside a label,
   the "(date)" placeholders and the dotted lines. The magistrate checks every value before the file is made. */

const WNS="http://schemas.openxmlformats.org/wordprocessingml/2006/main";
/* [key, schedule, Dhivehi title, English title, kind, relevance(c) → 2 now · 1 this case · 0 no] */
const FK={ord:["ކޯޓުން ނެރޭ","Issued by the court"],dec:["ނިންމުން","Decision"],app:["ހުށަހަޅާ ފޯމު","Application"],und:["އިގްރާރު","Undertaking"],rec:["ޝަރީއަތުގެ ރެކޯޑު","Hearing record"],note:["އެންގުން","Notice"]};
const isCrim=c=>c.group==="crim"||c.group==="ord";
const dx=c=>c.dates||{};
const nextH=c=>(c.hearings||[]).filter(y=>y.status==="sched").sort((a,b)=>D(a.at)-D(b.at))[0];
const inCust=c=>partiesOf(c,"b").some(p=>p.custody)||!!c.inCustody;
const judged=c=>!!dx(c).judgedAt;
const hasFine=c=>(c.charges||[]).some(x=>/ޖޫރިމަނާ|ޖުރިމަނާ/.test(x.sentence||""))||/ޖޫރިމަނާ|ޖުރިމަނާ/.test(c.sentence||"");
const pendPTM=c=>(c.apps||[]).some(a=>a.kind==="ptm"&&a.status==="pend");
const decided=c=>c.stage==="decided"||!!dx(c).orderAt;
const ALLC=c=>isCrim(c)?1:0;
/* a civil claim already served: the response forms went with it */
const CIVSENT=c=>!!((c.dates||{}).servedOn)||c.status==="closed";
const FORMS=[
 /* remand: CrPC s.58-60 */
 ["j01","01","ބަންދާމެދު ގޮތެއް ނިންމުމަށް އެދި ހުށަހަޅާ ފޯމު","Remand application","app",c=>c.type==="remand"?1:0],
 ["j01-special","01","ހާއްސަ ގާނޫނަކުން ބަންދާމެދު ގޮތެއް ނިންމުމަށް އެދި ހުށަހަޅާ ފޯމު","Remand application under a special law","app",c=>c.type==="remand"?1:0],
 ["j02","02","ތަހުގީގުކުރާ ފަރާތުގެ އިގްރާރު","Investigator's undertaking","und",c=>c.type==="remand"||c.type==="order"?1:0],
 ["j36","36","ބަންދުކުރުމުގެ އަމުރު","Remand order","ord",c=>c.type==="remand"?(decided(c)&&(dx(c).outcome||"detain")==="detain"?2:1):0],
 ["j36-01","36.01","ބަންދުކުރެވޭ މީހާއާ ހަވާލުވުމަށް އަންގާ އަމުރު","Order to receive the detainee","ord",c=>c.type==="remand"?(decided(c)&&(dx(c).outcome||"detain")==="detain"?2:1):0],
 ["j03","03","ކޯޓު އަމުރު: ބަންދުކުރުން / ބަންދުން ދޫކުރުން","Order: detain / release","ord",c=>c.type==="remand"||c.type==="review"||c.type==="habeas"?(decided(c)&&dx(c).outcome&&dx(c).outcome!=="detain"?2:1):0],
 ["j04","04","ބަންދުކޮށްފައިވާ މީހަކު ޝަރުތުކޮށް ދޫކުރުމުގެ އިގްރާރު","Undertaking on release on conditions","und",c=>(c.type==="remand"||c.type==="review")?(dx(c).outcome==="cond"?2:1):0],
 ["j15","15","ބަންދުގައި ބަހައްޓައިގެން ކޯޓަށް ހާޒިރުކުރުމުގެ އަމުރު","Order to produce from custody","ord",c=>isCrim(c)&&inCust(c)?(nextH(c)?2:1):0],
 /* bail */
 ["j05","05","ކަފާލަތުގެ ދަށުން ދޫކޮށްދިނުމަށް އެދޭ ފޯމު","Bail application","app",c=>c.type==="bail"?1:0],
 ["j06","06","ކަފާލަތުގެ ދަށުން ދޫކުރުމުގެ އިގްރާރު","Undertaking on bail","und",c=>c.type==="bail"||dx(c).outcome==="bail"?(decided(c)?2:1):0],
 ["j07","07","ޒާމިނުވާ މީހާގެ އިގްރާރު","Surety's undertaking","und",c=>c.type==="bail"||dx(c).outcome==="bail"?1:0],
 ["j08","08","ކަފާލަތު ފައިސާ ބަހައްޓާ މީހާގެ އިގްރާރު","Undertaking of the person depositing bail money","und",c=>c.type==="bail"||dx(c).outcome==="bail"?1:0],
 ["j09","09","ކަފާލަތުގެ ގޮތުގައި ބެހެއްޓޭ ފައިސާގެ މިންވަރު","Bail amounts (table)","note",c=>c.type==="bail"||dx(c).outcome==="bail"?1:0],
 ["j09-01","09.01","ކަފާލަތު ފައިސާ ދޫކުރުމުގެ އަމުރު","Order releasing bail money","ord",c=>c.type==="bail"?1:0],
 ["j09-02","09.02","ކަފާލަތު ފައިސާ ދައުލަތަށް ނެގުމުގެ އަމުރު","Order forfeiting bail money","ord",c=>c.type==="bail"?(((c.bail||{}).breaches||[]).length?2:1):0],
 /* review of an order or of detention */
 ["j37","37","ކޯޓު އަމުރު މުރާޖައާކޮށްދިނުމަށް އެދި ހުށަހަޅާ ފޯމު","Application to review an order","app",c=>c.type==="review"?1:0],
 ["j37-01","37.01","ކޯޓު އަމުރު މުރާޖައާކުރުމަށް ހުށަހެޅުމަށް ރައްދު ދޭ ފޯމު","Reply to an application for review","app",c=>c.type==="review"?1:0],
 ["j37-02","37.02","ބަންދު މުރާޖައާކޮށް ނިންމިގޮތް","Decision on detention review","dec",c=>c.type==="review"?(decided(c)?2:1):0],
 /* court orders: applications 10–10.10 and orders 11–11.10 */
 ["j10","10","ބަލާފާސްކުރުމުގެ އަމުރަށް އެދޭ ފޯމު","Search order application","app",c=>c.type==="order"?1:0],
 ["j11","11","ބަލާފާސްކުރުމުގެ އަމުރު","Search order","ord",c=>c.type==="order"?1:0],
 ["j10-01","10.01","ހައްޔަރުކުރުމުގެ އަމުރަށް އެދޭ ފޯމު","Arrest order application","app",c=>c.type==="order"?1:0],
 ["j11-01","11.01","ހައްޔަރުކުރުމުގެ އަމުރު","Arrest order","ord",c=>c.type==="order"?1:0],
 ["j10-02","10.02","މީހުން ހުއްޓުވާ ބަލާފާސްކުރުމުގެ އަމުރަށް އެދޭ ފޯމު","Stop-and-search order application","app",c=>c.type==="order"?1:0],
 ["j11-02","11.02","މީހުން ހުއްޓުވާ ބަލާފާސްކުރުމުގެ އަމުރު","Stop-and-search order","ord",c=>c.type==="order"?1:0],
 ["j10-03","10.03","ޖިންސީ ގުނަވަން ބަލާފާސްކުރުމަށް އަމުރަށް އެދޭ ފޯމު","Intimate search application","app",c=>c.type==="order"?1:0],
 ["j11-03","11.03","ޖިންސީ ގުނަވަން ބަލާފާސްކުރުމުގެ އަމުރު","Intimate search order","ord",c=>c.type==="order"?1:0],
 ["j10-04","10.04","ހަށިގަނޑުން ބޭރުން ސާމްޕަލް ނެގުމުގެ އަމުރަށް އެދޭ ފޯމު","Sample-taking application","app",c=>c.type==="order"?1:0],
 ["j11-04","11.04","ހަށިގަނޑުން ބޭރުން ސާމްޕަލް ނެގުމުގެ އަމުރު","Sample-taking order","ord",c=>c.type==="order"?1:0],
 ["j10-05","10.05","ބޭންކް އެކައުންޓް މޮނިޓަރކުރުމުގެ އަމުރަށް އެދޭ ފޯމު","Account monitoring / freezing application","app",c=>c.type==="order"?1:0],
 ["j11-05","11.05","އެކައުންޓް މޮނިޓަރ، ހިފެހެއްޓުމުގެ އަމުރު","Account monitoring / freezing order","ord",c=>c.type==="order"?1:0],
 ["j10-06","10.06","އެކައުންޓުގައިވާ ފައިސާ ދޫކޮށްދިނުމަށް އެދޭ ފޯމު","Application to release account money","app",c=>c.type==="order"||c.type==="property"?1:0],
 ["j11-06","11.06","އެކައުންޓުގައިވާ ފައިސާ ދޫކުރުމުގެ އަމުރު","Order releasing account money","ord",c=>c.type==="order"||c.type==="property"?1:0],
 ["j10-07","10.07","ސަރވެލަންސް އަމުރަށް އެދޭ ފޯމު","Surveillance application","app",c=>c.type==="order"?1:0],
 ["j11-07","11.07","ސަރވެލަންސް އަމުރު","Surveillance order","ord",c=>c.type==="order"?1:0],
 ["j10-08","10.08","ޕާސްޕޯޓު ހިފެހެއްޓުމުގެ އަމުރަށް އެދޭ ފޯމު","Passport hold application","app",c=>c.type==="order"?(+dx(c).travelBan?2:1):0],
 ["j11-08","11.08","ޕާސްޕޯޓު ހިފެހެއްޓުމުގެ އަމުރު","Passport hold order","ord",c=>c.type==="order"?(+dx(c).travelBan&&decided(c)?2:1):0],
 ["j18","18","ފުރުން މަނާކުރާ އަމުރު","Travel ban order","ord",c=>c.type==="order"?(+dx(c).travelBan&&decided(c)?2:1):(c.type==="trial"?1:0)],
 ["j19","19","ޕާސްޕޯޓު / ޓްރެވަލް ޑޮކިއުމަންޓް ދޫކުރުން","Order releasing a passport","ord",c=>c.type==="order"||c.type==="trial"?1:0],
 ["j10-09","10.09","ހެކި ރައްކާތެރިކުރުމުގެ އަމުރަށް އެދޭ ފޯމު","Evidence preservation application","app",c=>c.type==="order"||c.type==="trial"?1:0],
 ["j11-09","11.09","ހެކި ރައްކާތެރިކުރުމުގެ އަމުރު","Evidence preservation order","ord",c=>c.type==="order"||c.type==="trial"?1:0],
 ["j10-10","10.10","ހެކި ހާމަކޮށްދިނުމަށް އެދި ހުށަހަޅާ ފޯމު","Disclosure application","app",c=>c.type==="trial"||c.type==="order"?1:0],
 ["j11-10","11.10","ހެކި ހާމަކުރުމުގެ އަމުރު","Disclosure order","ord",c=>c.type==="trial"?(c.stage==="disc"?2:1):(c.type==="order"?1:0)],
 ["j12","12","އެހެނިހެން ކޯޓު އަމުރަށް އެދި ހުށަހަޅާ ފޯމު","Other order: application","app",c=>c.type==="order"?1:0],
 ["j13","13","އެހެނިހެން ކޯޓު އަމުރު","Other order","ord",c=>c.type==="order"?1:0],
 ["j14","14","ކޯޓު އަމުރަށް އެދި ހުށަހަޅާ ފަރާތުގެ އިގްރާރު","Applicant's undertaking","und",c=>c.type==="order"?1:0],
 ["j35","35","ކޯޓު އަމުރު (މެޑިކަލް އިމްތިހާނެއް ހެދުމަށް)","Order for a medical examination","ord",c=>isCrim(c)?1:0],
 ["j16","16","އަމުރު ބާތިލުކުރާ އަމުރު","Order setting aside an order","ord",c=>isCrim(c)?1:0],
 /* habeas corpus and seized property */
 ["j23","23","ހޭބިއަސް ކޯޕަސް އަމުރަށް އެދި ހުށަހަޅާ ފޯމު","Habeas corpus application","app",c=>c.type==="habeas"?1:0],
 ["j21","21","މުދާ ހޯދުމަށް އެދި ހުށަހަޅާ ފޯމު","Application to recover property","app",c=>c.type==="property"?1:0],
 ["j22","22","މުދާ ހޯދުމަށް ހުށަހަޅާ ފަރާތުގެ އިގްރާރު","Undertaking of the property applicant","und",c=>c.type==="property"?(decided(c)?2:1):0],
 /* the charge: registering or returning it */
 ["j30","30","ދައުވާ ހުށަހަޅާ ފޯމު","Charge form","app",c=>c.type==="trial"?1:0],
 ["j31","31","ރަޖިސްޓްރާރގެ ނިންމުން (ދައުވާ ފޯމު އަނބުރާ ފޮނުވުން)","Registrar's decision returning the charge","dec",c=>c.type==="trial"?(/އަނބުރާ|Returned/.test(c.closedReason||"")?2:1):0],
 ["cc2","2","ދައުވާ ފޯމު އަނބުރާ ފޮނުވާލިކަން އަންގާ ލިޔުން","Notice that the charge form was returned","note",c=>c.type==="trial"?(/އަނބުރާ|Returned/.test(c.closedReason||"")?2:1):0],
 ["j31-01","31.01","ރަޖިސްޓްރާރގެ ނިންމުން އަލުން ބަލައިދިނުމަށް އެދޭ ފޯމު","Application to review the registrar's decision","app",c=>c.type==="trial"?1:0],
 /* summons and production */
 ["j24","24","ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު (ދައުވާ ލިބޭ ފަރާތަށް)","Summons to the accused","ord",c=>c.type==="trial"?(nextH(c)&&!inCust(c)?2:1):(isCrim(c)?1:0)],
 ["j24-01","24.01","ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު (ޕީޖީ އޮފީހަށް)","Summons to the PG's Office","ord",c=>c.type==="trial"?(nextH(c)?2:1):0],
 ["j24-02","24.02","ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު (ހެކިވެރިޔާ / އެހެން މީހަކަށް)","Summons to a witness or other person","ord",c=>c.type==="trial"?((c.evidence||[]).some(e=>e.kind==="wit"&&e.status==="pend")&&nextH(c)?2:1):(isCrim(c)?1:0)],
 ["j24-03","24.03","ކޯޓަށް ހާޒިރުވުމުގެ އަމުރު (މުއައްސަސާއެއްގެ ތެރެއިން)","Summons through an institution","ord",c=>isCrim(c)?1:0],
 ["j24-04","24.04","ކޯޓަށް ހާޒިރުކުރުމުގެ އަމުރު (ބަންދުގައި ތިބި މީހުން)","Order to bring persons held in custody","ord",c=>isCrim(c)&&inCust(c)?(nextH(c)?2:1):0],
 /* the preliminary hearing, plea agreements, motions */
 ["j32","32","ޝަރީއަތުގެ މަޖިލީހުގައި ލިބިގެންވާ ހައްގުތައް ބުނެދިނުން","Rights explained at the hearing","rec",c=>c.type==="trial"?(c.stage==="filed"||c.stage==="prelim"?2:1):0],
 ["pleadeal","","އިއުތިރާފުގެ އެއްބަސްވުން ޝަރީއަތަށް ބަލައިގަތުމާމެދު ނިންމި ނިންމުން","Decision on a plea agreement","dec",c=>c.type==="trial"?(dx(c).pleaDealAt?2:1):0],
 ["j33","33","ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުންތައް ހުށަހަޅާ ފޯމު","Pre-trial motion form","app",c=>c.type==="trial"?(c.stage==="ptm"||c.stage==="disc"?2:1):0],
 ["j33-01","33.01","ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުމަށް ރައްދު ދޭ ފޯމު","Reply to a pre-trial motion","app",c=>c.type==="trial"?(pendPTM(c)?2:1):0],
 ["j34","34","ޝަރީއަތުގެ ކުރިން ހުށަހަޅާ ހުށަހެޅުމާމެދު ނިންމި ނިންމުން","Decision on a pre-trial motion","dec",c=>c.type==="trial"?(pendPTM(c)?2:1):0],
 ["civstd","","މަދަނީ މިންގަނޑުން ބަލާއިރު މައްސަލަ ކުރިއަށް ނުގެންދެވޭނެކަމަށް ނިންމި ނިންމުން","Decision that the case cannot proceed (civil standard)","dec",c=>c.type==="trial"?(/115/.test(c.closedReason||"")?2:(c.stage==="disc"||c.stage==="ptm"?1:1)):0],
 ["j20","20","ހުކުމެއް ކުރެވެންދެން ބަންދުގައި ބެހެއްޓުމުގެ އަމުރު","Detention until judgment","ord",c=>c.type==="trial"?(inCust(c)&&!dx(c).detainOrderAt&&c.status!=="closed"?2:1):0],
 /* witnesses, interpreters, the record */
 ["bayaan1","1","މަހުޒަރު ބަޔާން (ނަމޫނާ 1)","Hearing record template 1","rec",c=>isCrim(c)&&(c.hearings||[]).length?1:0],
 ["bayaan2","2","މަހުޒަރު ބަޔާން (ނަމޫނާ 2: ގިނަ ފަރާތްތައް)","Hearing record template 2 (several parties)","rec",c=>isCrim(c)&&(c.hearings||[]).length?1:0],
 ["j29","29","ތަރުޖަމާނު ހަމަޖެއްސުމަށް އެދޭ ފޯމު","Application for an interpreter","app",ALLC],
 ["cc3","3","ތަރުޖަމާނުންގެ ގޮތުގައި ބަލައިގަތްކަން އަންގައިދޭ ލިޔުން","Notice accepting an interpreter","note",ALLC],
 ["interp-oath","3","ތަރުޖަމާނުގެ އިގްރާރު (ހެއްކާބެހޭ ގާނޫނު 95)","Interpreter's declaration (Evidence Act s.95)","rec",ALLC],
 ["oath-english","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: އިނގިރޭސި","Witness oath: English","rec",c=>c.type==="trial"?1:0],
 ["oath-bangladesh","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: ބަންގާޅީ","Witness oath: Bangla","rec",c=>c.type==="trial"?1:0],
 ["oath-hindhi","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: ހިންދީ","Witness oath: Hindi","rec",c=>c.type==="trial"?1:0],
 ["oath-thamalha","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: ދެމަޅަ","Witness oath: Tamil","rec",c=>c.type==="trial"?1:0],
 ["oath-malyalam","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: މަލަޔާޅަމް","Witness oath: Malayalam","rec",c=>c.type==="trial"?1:0],
 ["oath-telugu","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: ތެލުގޫ","Witness oath: Telugu","rec",c=>c.type==="trial"?1:0],
 ["oath-sinhala","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: ސިންހާލާ","Witness oath: Sinhala","rec",c=>c.type==="trial"?1:0],
 ["oath-urdu","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: އުރުދޫ","Witness oath: Urdu","rec",c=>c.type==="trial"?1:0],
 ["oath-thai","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: ތައި","Witness oath: Thai","rec",c=>c.type==="trial"?1:0],
 ["oath-portuguese","","ހެކިބަސް ދިނުމުގެ އިގްރާރު: ޕޯޗުގީޒް","Witness oath: Portuguese","rec",c=>c.type==="trial"?1:0],
 ["j27","27","މޫނު ބުރުގާ އަޅައިގެން ހާޒިރުވާ ފަރާތްތައް ކަށަވަރުކުރާ ފޯމު","Identifying a person with a face veil","rec",ALLC],
 ["j42","42","ސިއްރު ހެކިން ކަށަވަރުކުރުމުގެ ގޮތުން ނަގާ ބަޔާން","Statement identifying a protected witness","rec",c=>c.type==="trial"?1:0],
 ["j25","25","ކޯޓަށް ހުށަހަޅަންޖެހޭ މެޑިކަލް ފޯމު","Medical form for the court","app",ALLC],
 ["j26","26","ފުރައިގެން ދިއުމުގެ ހުއްދައަށް އެދި ހުށަހަޅާ ފޯމު","Application for permission to travel","app",c=>c.type==="trial"||c.type==="order"||c.type==="bail"?1:0],
 /* lawyers and others */
 ["j38","38","ވަކާލާތުކުރުމަށް އެދޭ ފޯމު","Lawyer's application to appear","app",ALLC],
 ["j39","39","މައްސަލައިން ތަނާޒުލުވުމަށް އެދި ވަކީލު ހުށަހަޅާ ފޯމު","Lawyer's application to withdraw","app",ALLC],
 ["trainee","","މައްސަލައިގައި ވަކީލުކަމުގެ ޓްރޭނީ ބައިވެރިކުރުމަށް އެދޭ ފޯމު","Application for a trainee lawyer to take part","app",ALLC],
 ["j46","46","ޝަރީއަތް އަޑުއަހަން ވަނުމަށް އެދި ހުށަހަޅާ ފޯމު","Application to attend a hearing","app",ALLC],
 ["j43","43","ރެކޯޑިންގ އަޑުއެހުމާއި ބަޔާން ބެލުމާއި ކޮޕީ ހެއްދުމަށް ހުށަހަޅާ ފޯމު","Application to hear a recording or copy a statement","app",ALLC],
 ["j47","47","މައްސަލައިގެ ލިޔުންތައް ހޯދުމަށް އެދޭ ފޯމު","Application for case documents","app",ALLC],
 ["j40","40","ޝަރީއަތް ނިމުނުގޮތުގެ ރިޕޯޓަށް އެދޭ ފޯމު","Application for the disposal report","app",c=>c.type==="trial"&&judged(c)?1:0],
 ["j41","41","ދުވަސްވީ ޝަރުއީ ލިޔުމަށް އެދޭ ފޯމު","Application for an old court record","app",c=>c.type==="trial"&&c.status==="closed"?1:0],
 ["cc4","4","މައްސަލައިން ތަނާޒުލުވުމަށް އެދި ހުށަހަޅާ ފޯމު","Application to withdraw the case","app",c=>c.type==="trial"&&c.status!=="closed"?1:0],
 ["cc5","5","ތަނާޒުލުވާ / ތަހުވީލުކުރާ / ނަގާ މައްސަލައިގެ މައުލޫމާތު ސާފުކުރާ ފޯމު","Details of a withdrawn or transferred case","note",c=>c.type==="trial"?1:0],
 /* civil: the forms of the Civil Procedure Act (32/2021) the parties file; the court sends the response forms with the claim (s.101) */
 ["civ01","01","އިޚްތިލާފު އޮންނަ ބާވަތުގެ ދަޢުވާ ހުށަހަޅާ ފޯމު","Claim form (contested claim)","app",c=>c.type==="civil"?1:0],
 ["civ03","03","ކޯޓުގެ އިޚްތިޞާޞާމެދު އިޢުތިރާޟުކުރާ ފޯމު","Challenge to the court's jurisdiction (s.110)","app",c=>c.type==="civil"?(CIVSENT(c)?1:2):0],
 ["civ04","04","މުޅި ދަޢުވާއަށް އެއްބަސްވާ ފޯމު","Admission of the whole claim","app",c=>c.type==="civil"?(CIVSENT(c)?1:2):0],
 ["civ06","06","ދަޢުވާގެ ބަޔަކަށް އެއްބަސްވާ ފޯމު","Admission of part of the claim","app",c=>c.type==="civil"?(CIVSENT(c)?1:2):0],
 ["civ07","07","ދަޢުވާގެ ދިފާޢު","Defence","app",c=>c.type==="civil"?(CIVSENT(c)?1:2):0],
 ["civ05","05","ޝަރީޢަތުގެ އަޑުއެހުމެއް ބޭއްވުމެއްނެތި ޙުކުމްކޮށްދިނުމަށް އެދޭ ފޯމު","Request for judgment without a hearing (default or admission)","app",c=>c.type==="civil"?1:0],
 ["civ08","08","ދިފާޢުގެ ޖަވާބު","Reply to the defence (s.146)","app",c=>c.type==="civil"?1:0],
 ["civ09","09","ދިފާޢުގެ ޖަވާބަށް ދޭ ރައްދު","Answer to the reply (with leave, s.148)","app",c=>c.type==="civil"?1:0],
 ["civ10","10","ރައްދު ދަޢުވާ ފޯމު","Counterclaim","app",c=>c.type==="civil"?1:0],
 ["civ13","13","އިތުރު ދަޢުވާ ފޯމު","Additional claim","app",c=>c.type==="civil"?1:0],
 ["civ11","11","ކޯޓުގެ ހުއްދައަށްއެދޭ ފޯމު","Application for the court's leave","app",c=>c.group==="civ"?1:0],
 ["civ12","12","ޚަޞްމަކު އިތުރުކުރުމަށް ނުވަތަ އުނިކުރުމަށް އެދޭ ފޯމު","Application to add or remove a party","app",c=>c.group==="civ"?1:0],
 ["civ14","14","ޖިސްމާނީ އަނިޔާއާގުޅޭ ދަޢުވާ ހުށަހަޅާ ފޯމު","Personal injury claim form","app",c=>c.type==="civil"?1:0],
 ["civ15","15","ޖުޑިޝަލް ރިވިއުގެ ދަޢުވާ ހުށަހަޅާ ފޯމު","Judicial review claim form","app",c=>c.type==="civil"?1:0],
 ["civ16","16","ތަރިކައިގެ ދަޢުވާ ހުށަހަޅާ ފޯމު","Inheritance (tharika) claim form","app",c=>c.type==="inherit"?1:0],
 ["civ17","17","ގޯއްޗާއި އިމާރާތް ބައިކުރުމުގެ މައްސަލަތައް ހުށަހަޅާ ފޯމު","Claim to divide land or a building","app",c=>c.group==="civ"?1:0],
 ["civ18","18","ހިބަ އާއި ވަސިއްޔަތުން ދިނުމުގެ މައްސަލަތައް ހުށަހަޅާ ފޯމު","Gift (hiba) and bequest (wasiyyah) claims","app",c=>c.group==="civ"?1:0],
 ["civ19","19","މިލްކުވެރިކަން ސާބިތުކުރުމުގެ މައްސަލަ ހުށަހަޅާ ފޯމު","Claim to establish ownership","app",c=>c.type==="civil"?1:0],
 ["civ20","20","ވިއްކުމާއި ބިމުގެ/ތަނުގެ މިލްކުވެރިކަން ބަދަލުކުރަން އެދޭ ފޯމު","Sale and transfer of ownership of land or a place","app",c=>c.type==="civil"?1:0],
 ["civ21","21","އެޑްމިނިސްޓްރޭޓަރަކު ނުވަތަ ރިސީވަރަކު ޢައްޔަން ކުރަން އެދޭ ފޯމު","Appointment of an administrator or receiver","app",c=>c.group==="civ"?1:0],
 ["civ22","22","އިޚްތިލާފެއް ނެތް ބާވަތުގެ ޢާންމު މައްސަލަތައް ހުށަހަޅާ ފޯމު","General uncontested matters (Ch.15)","app",c=>c.type==="civil"?1:0],
 ["civ23","23","ތަދައްޚުލުވުމަށް އެދި ހުށަހަޅާ ފޯމު","Application to intervene","app",c=>c.group==="civ"?1:0],
 ["civ31","31","ކޯޓު އަމުރަށް އެދޭ ފޯމު","Application for a court order","app",c=>c.group==="civ"?1:0],
 ["civ32","32","ވަގުތީ އަމުރަށް އެދޭ ފޯމު","Application for an interim order (Ch.22)","app",c=>c.group==="civ"?1:0],
 ["civ33","33","ޣައިރު ހާޟިރުގައި ނެރޭ އަމުރު މުރާޖަޢާ ކުރަން އެދޭ ފޯމު","Review of an order made in a party's absence","app",c=>c.group==="civ"?1:0],
 ["civ34","34","ދަޢުވާ ނުވަތަ ދަޢުވާއިން ބައެއް އަނބުރާ ގެނައުމަށްއެދި ހުށަހަޅާފޯމު","Withdrawal of the claim or part of it (Ch.23)","app",c=>c.group==="civ"&&c.status!=="closed"?1:0],
 ["civ42","42","ޙުކުމް ތަންފީޒުކުރުމަށް އެދި ހުށަހަޅާ ފޯމު","Application to enforce a judgment or order","app",c=>c.group==="civ"?(judged(c)?2:1):0],
 /* after judgment */
 ["j45","45","އިސްތިއުނާފުކުރުމަށް އެދި ހުށަހަޅާ ފޯމު","Appeal form","app",c=>isCrim(c)?(c.stage==="appeal"?2:(judged(c)||decided(c)?1:0)):0],
 ["j17","17","ހުކުމް ތަންފީޒުކުރުމުގެ އަމުރު","Order to enforce the judgment","ord",c=>c.type==="enforce"?(decided(c)&&dx(c).outcome!=="refuse"?2:1):c.type==="trial"&&judged(c)?(c.stage==="appeal"?2:1):0],
 ["disposal","","ޝަރީޢަތް ނިމުނު ގޮތުގެ ރިޕޯޓު","Disposal report (how the case was concluded)","dec",c=>c.type==="trial"?(c.stage==="judg"||judged(c)?2:1):0],
 ["enf-decision","","އަދަބު މުރާޖަޢާކޮށް ނިންމި ގޮތުގެ ރިޕޯޓު","Sentence review: decision report","dec",c=>c.type==="enforce"?(decided(c)?2:1):0],
 ["j17-01","17.01","ޖޫރިމަނާކުރިކަން އަންގާ ޗިޓު","Notice of a fine","note",c=>c.type==="enforce"?1:c.type==="trial"&&judged(c)?(hasFine(c)?2:1):0],
 ["j17-02","17.02","މި ދަރަނި ސާބިތުވެއްޖެ","Debt established (compensation)","note",c=>c.type==="trial"&&judged(c)?1:0],
 ["enf-notice","","އަދަބު ތަންފީޒުކުރަން ހުށަހެޅިކަން އަންގާ އެންގުން","Notice of an application to enforce a sentence","note",c=>c.type==="enforce"?(!dx(c).noticeAt?2:1):0]
];
const formByKey=k=>FORMS.find(f=>f[0]===k);
function formsFor(c){ return FORMS.map(f=>({f,r:(()=>{ try{ return f[5](c)||0; }catch(e){ return 0; } })()})).filter(x=>x.r>0); }

/* ---------- reading the Word file ---------- */
const COURT_ISLAND=()=>Store.settings.island||"ބ. އޭދަފުށި";
/* the footer line of the court's own forms */
const OLD_MAIL="b.eydhafushi@judiciary.gov.mv", COURT_MAIL=()=>Store.settings.courtMail||"info@b-eydhafushi.court.gov.mv";
const COURT_FOOT=()=>Store.settings.courtFoot||"މާޅޮސްމަޑުލު ދެކުނުބުރީ އޭދަފުށީ މެޖިސްޓްރޭޓް ކޯޓް، ދަންދިއްފަރުމަގު، ފޯނު ނަންބަރު: 6608313، އީމެއިލް: info@b-eydhafushi.court.gov.mv";
const JUDGE_TITLE=()=>Store.settings.judgeTitle||"މެޖިސްޓްރޭޓް";
const HMONTHS=["މުހައްރަމް","ސަފަރު","ރަބީއުލްއައްވަލް","ރަބީއުލްއާޚިރު","ޖުމާދަލްއޫލާ","ޖުމާދަލްއާޚިރާ","ރަޖަބު","ޝައުބާން","ރަމަޟާން","ޝައްވާލް","ޛުލްގައިދާ","ޛުލްހިއްޖާ"];
function hijriD(v){ const d=D(v)||new Date(); try{ const P=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric"}).formatToParts(d); const g=k=>+(P.find(p=>p.type===k)||{}).value; return g("day")+" "+HMONTHS[g("month")-1]+" "+g("year"); }catch(e){ return ""; } }
const wAnc=(n,name)=>{ for(let p=n.parentNode;p&&p.nodeType===1;p=p.parentNode){ if(p.localName===name) return p; } return null; };
const isOwn=(t,p)=>wAnc(t,"p")===p;
const ownTs=p=>[...p.getElementsByTagNameNS(WNS,"t")].filter(t=>isOwn(t,p));
const pTxt=p=>ownTs(p).map(t=>t.textContent).join("");
const cellTxt=tc=>[...tc.getElementsByTagNameNS(WNS,"p")].filter(p=>wAnc(p,"tc")===tc).map(pTxt).join(" ").trim();
const kids=(n,name)=>[...n.childNodes].filter(k=>k.nodeType===1&&k.localName===name);
function replaceInPara(p,start,end,txt){
  let pos=0, done=false;
  for(const t of ownTs(p)){ const s=t.textContent, a=pos, b=pos+s.length; pos=b;
    if(b<=start||a>=end&&done) continue;
    const from=Math.max(0,start-a), to=Math.min(s.length,end-a);
    if(!done){ t.textContent=s.slice(0,from)+txt+s.slice(to); t.setAttribute("xml:space","preserve"); done=true; }
    else if(a<end){ t.textContent=s.slice(to); } }
  return done;
}
function mkRun(doc,p,txt,bold){
  const r=doc.createElementNS(WNS,"w:r");
  const lastR=[...p.getElementsByTagNameNS(WNS,"r")].filter(x=>wAnc(x,"p")===p).pop();
  let rPr=lastR&&kids(lastR,"rPr")[0]? kids(lastR,"rPr")[0].cloneNode(true): null;
  if(!rPr){ const pp=kids(p,"pPr")[0], pr=pp&&kids(pp,"rPr")[0]; rPr=pr? pr.cloneNode(true): null; }
  if(!rPr){ rPr=doc.createElementNS(WNS,"w:rPr"); const f=doc.createElementNS(WNS,"w:rFonts"); ["ascii","hAnsi","cs"].forEach(a=>f.setAttributeNS(WNS,"w:"+a,"Faruma")); rPr.appendChild(f); ["sz","szCs"].forEach(k=>{ const e=doc.createElementNS(WNS,"w:"+k); e.setAttributeNS(WNS,"w:val","24"); rPr.appendChild(e); }); rPr.appendChild(doc.createElementNS(WNS,"w:rtl")); }
  ["u","i","iCs","color","highlight","shd","vanish"].forEach(k=>kids(rPr,k).forEach(e=>rPr.removeChild(e)));
  if(!bold) ["b","bCs"].forEach(k=>kids(rPr,k).forEach(e=>rPr.removeChild(e)));
  r.appendChild(rPr);
  String(txt).split("\n").forEach((line,i)=>{ if(i) r.appendChild(doc.createElementNS(WNS,"w:br")); const tt=doc.createElementNS(WNS,"w:t"); tt.setAttribute("xml:space","preserve"); tt.textContent=line; r.appendChild(tt); });
  return r;
}
function writeCell(doc,tc,txt){ let p=[...tc.getElementsByTagNameNS(WNS,"p")].filter(x=>wAnc(x,"tc")===tc)[0]; if(!p){ p=doc.createElementNS(WNS,"w:p"); tc.appendChild(p); }
  ownTs(p).forEach(t=>{ if(/^[\s\-–.…_]*$/.test(t.textContent)) t.textContent=""; }); p.appendChild(mkRun(doc,p,txt)); }

const SKIPTOK=/^(ސޮއި|ސިއްކަ|ސިއްކަ ޖެހުމަށް|އިނގިލީގެ ނިޝާން|ü ?|[ހ-ޥ]|\d+)$/;
const FILL=/[.…_]{4,}/;
const normL=s=>DVU(String(s||"").replace(/\([^)]*[)(]?/g," ").replace(/[:：]/g," ").replace(/\s+/g," ").trim());
const KNOWN=/ނަން|އެޑްރެސް|އައި\.?ޑީ|ޕާސްޕޯޓ|އުފަން|އުމުރު|ޢުމުރު|ޖިންސ|ގައުމ|ޤައުމ|ފޯނ|ގުޅޭނެ|ވަކީލ|މަގާމ|މަޤާމ|އިދާރާ|ސ\.ނ|ތާރީ|ނަންބަރ|ވަޒީފާ|ބާވަތ|ނިންމި ކޯޓ|ގަޑި|ހައިސިއްޔަތ/;
const SECT=/މައުލޫމާތު|މަޢުލޫމާތު|ފަރާތް(?:\/?ފަރާތްތައް|\(ތައް\))?[:：]?$|ފަރާތުގެ[:：؛]?$|މީހާގެ[:：]?$|ވެރިޔާގެ[:：؛]?$|ގަރަންޓަރ|ހާޒިރުވާންޖެހޭ|ޙާޟިރުވާންޖެހޭ/;
async function parseForm(key){
  if(!window.JSZip) await loadScript("lib/jszip.min.js");
  const zip=await formZip(key);
  const doc=new DOMParser().parseFromString(await zip.file("word/document.xml").async("string"),"application/xml");
  const body=doc.getElementsByTagNameNS(WNS,"body")[0];
  const ps=[...body.getElementsByTagNameNS(WNS,"p")].filter(p=>!wAnc(p,"Fallback")&&!wAnc(p,"txbxContent"));
  const slots=[], used=new Set(); let sect="", idx=0;
  const add=s=>{ s.i=slots.length; s.sect=s.sect==null?sect:s.sect; slots.push(s); };
  for(const p of ps){ idx++;
    const raw=pTxt(p), T=raw.trim(); if(!T) continue;
    const tc=wAnc(p,"tc"), tr=tc&&wAnc(tc,"tr"), cells=tr?kids(tr,"tc"):[], ci=tc?cells.indexOf(tc):-1;
    /* the box beside a label: in a right-to-left table it is the next cell, in a left-to-right one the cell before */
    const tbl=tr&&wAnc(tr,"tbl"), tp=tbl&&kids(tbl,"tblPr")[0], rtlT=!!(tp&&kids(tp,"bidiVisual").length);
    const side=tc?(rtlT?[ci+1,ci-1]:[ci-1,ci+1]).map(k=>cells[k]).filter(Boolean):[];
    const valCell=side.find(x=>{ const v=cellTxt(x); return v===""||v==="-"; })||null;
    /* the number line at the top */
    if(idx<40&&/^(ފޯމް|ފޯމު)?\s*ނަންބަރު?\s*[:：]/.test(T)&&!/ގަޒިއްޔާ|ޤަޟިއްޔާ|ދަޢުވާ|ރެފަރެ|ރިފަރަ/.test(T)){ const c0=raw.search(/[:：]/); add({kind:"num",p,label:"ނަންބަރު",start:c0+1,end:raw.length}); used.add(p); continue; }
    /* a whole-line placeholder "(...)" */
    const wm=T.match(/^\(([^()]+)\)[،.]?$/); if(wm&&!SKIPTOK.test(wm[1].trim())){ const a=raw.indexOf("("), b=raw.lastIndexOf(")")+1; add({kind:"tok",p,label:wm[1].trim(),start:a,end:b}); used.add(p); continue; }
    /* the signing title */
    if(/^(އިސް ޤާޟީ \/ ޤާޟީ|ޤާޟީ|ފަނޑިޔާރުގެ މަޤާމު|ފަނޑިޔާރު)$/.test(T)&&idx>8){ add({kind:"tok",p,label:"#title",start:raw.indexOf(T),end:raw.indexOf(T)+T.length}); used.add(p); continue; }
    /* a label ending in a colon */
    const lm=raw.match(/^(.*?[:：])([\s.…_\-–]*)$/);
    if(lm&&T.length<160){
      const next=valCell, nt=next?cellTxt(next):null;
      if(SECT.test(T)) sect=T;
      if(/މައުލޫމާތު|މަޢުލޫމާތު/.test(T)&&!valCell){ used.add(p); continue; }
      if(next&&(nt===""||nt==="-")&&!(tc&&kids(tc,"p").length>1&&cellTxt(tc).length>T.length+2)) add({kind:"cell",p,tc:next,label:lm[1]});
      else add({kind:"app",p,label:lm[1],start:lm[1].length,end:raw.length});
      used.add(p); continue;
    }
    if(SECT.test(T)&&T.length<150){ sect=T; }
    /* a one-cell question row with an empty one-cell row under it */
    if(tc&&cells.length===1&&T.length<200){ const rows=kids(wAnc(tr,"tbl"),"tr"), nr=rows[rows.indexOf(tr)+1], nc=nr?kids(nr,"tc"):[]; if(nc.length===1&&!cellTxt(nc[0])&&!SECT.test(T)){ add({kind:"cell",p,tc:nc[0],label:T}); used.add(p); continue; } }
    /* a label without a colon, with an empty cell beside it */
    if(tc&&T.length<45&&KNOWN.test(DVU(T))){ const next=valCell; if(next){ add({kind:"cell",p,tc:next,label:T}); used.add(p); continue; } }
    /* a heading row with empty rows below: one value per column */
    if(tc&&ci===0&&cells.length>=3&&cells.every(x=>cellTxt(x))&&!cells.some(x=>/[:：]$/.test(cellTxt(x)))){
      const rows=kids(wAnc(tr,"tbl"),"tr"), nr=rows[rows.indexOf(tr)+1];
      if(nr){ const nc=kids(nr,"tc"); if(nc.length===cells.length&&nc.filter(x=>cellTxt(x)&&!/^\d+$/.test(cellTxt(x))).length===0){ cells.forEach((x,k)=>{ if(/^(ސ\.ނ|#|\d+)$/.test(cellTxt(x))) return; add({kind:"cell",p:x,tc:nc[k],label:cellTxt(x),sect:"#row"}); }); continue; } }
    }
  }
  /* "(date)", "(reason)" and dotted blanks inside sentences */
  for(const p of ps){ if(used.has(p)) continue; const raw=pTxt(p); if(raw.trim().length<12||/^[\s_]+$/.test(raw)) continue;
    const toks=[]; let m; const re=/\(([^()]{3,90})\)|[.…_]{5,}/g;
    while((m=re.exec(raw))){ if(m[1]&&(SKIPTOK.test(m[1].trim())||!/ތާރީ|ނަން|ސަބަބ|ގަޑި|ބާވަތ|ނަންބަރ|year|މަގާމ|މަޤާމ|ކޯޓ|އެޑްރެ|ތަނ|މުއްދަތ|އަދަދ|ޢަދަދ|ފަރާތ/i.test(DVU(m[1]))||m[1].length>70)) continue;
      const before=raw.slice(0,m.index).trim().split(/\s+/).slice(-3).join(" ");
      toks.push({kind:"tok",p,label:m[1]?m[1].trim():"… "+before,start:m.index,end:m.index+m[0].length,sect:"",after:raw.slice(m.index+m[0].length,m.index+m[0].length+50)}); }
    toks.reverse().forEach(x=>{ x.inline=true; add(x); });
  }
  /* a case-number label in a text box, with an empty text box after it for the number */
  const tbs=[...body.getElementsByTagNameNS(WNS,"txbxContent")].filter(x=>!wAnc(x,"Fallback"));
  tbs.forEach((x,k)=>{ const nx=tbs[k+1]; if(!nx||!/^(ގަޟިއްޔާ|ގަޒިއްޔާ|ޤަޟިއްޔާ) ?ނަންބަރު$/.test(DVN(pTxt(x.getElementsByTagNameNS(WNS,"p")[0]||x)).trim())) return;
    const np=[...nx.getElementsByTagNameNS(WNS,"p")]; if(np.length!==1||pTxt(np[0]).trim()) return;
    const alt=wAnc(nx,"AlternateContent"), fb=alt&&[...alt.getElementsByTagNameNS(WNS,"txbxContent")].find(y=>wAnc(y,"Fallback"));
    add({kind:"boxp",p:np[0],p2:fb&&fb.getElementsByTagNameNS(WNS,"p")[0],label:"ގަޟިއްޔާ ނަންބަރު",sect:""}); });
  slots.sort((a,b)=>ps.indexOf(a.p)-ps.indexOf(b.p)||(a.start||0)-(b.start||0));
  slots.forEach((s,i)=>s.i=i);
  /* a label repeated in one section is the next person of that side */
  /* (only rows of boxes: a block starts at a name box, and the boxes after it belong to that person) */
  const seen={}; let blk=0, bsect=null; slots.forEach(s=>{ if(s.kind!=="cell"){ s.nth=0; return; } const L=normL(s.label);
    if(s.sect!==bsect){ bsect=s.sect; blk=0; }
    if(/^(ފުރިހަމަ ނަން|ނަން)$/.test(L)){ const k=(s.sect||"")+"|"+L; blk=seen[k]||0; seen[k]=blk+1; }
    s.nth=blk; });
  return {zip,doc,slots,ps};
}

/* ---------- what each blank should say ---------- */
function roleOf(s,c){
  const S=DVU(s.sect||""), L=normL(s.label);
  if(/ވަކީލ/.test(L)&&!/ނަން|އެޑްރެސް/.test(L)) return "lawyerB";
  const A=/އަރަނިވެރިޔާ|ދައުވާކުރާ|ހުށަހަޅާ ފަރާތ|ހުށަހެޅި ފަރާތ|އެދޭ ފަރާތ|އެދުނު ފަރާތ|ތަހުގީގ|ހުށަހަޅަނީ|އިދާރާ/.test(S), B=/ދަރަނިވެރިޔާ|ދައުވާލިބޭ|މައްސަލަ ރައްދުވާ|އަމުރު ރައްދުވާ|ތުހުމަތު|ބަންދު|ކުށްވެރި|ހާޒިރުވާންޖެހޭ|ހާޒިރުކުރެވޭ|ތަންފީޒު|ޖޫރިމަނާ|ހުއްދައަށް އެދޭ|ހޯދުމަށް އެދޭ/.test(S);
  if(/ދައުވާލިބޭ|ތުހުމަތުކުރެވޭ/.test(L)) return "b"; if(/ދައުވާކުރާ/.test(L)) return "a";
  if(/ބައްޕަ|މަންމަ|ޒާމިނ|ވެރިފަރާތ/.test(L)) return "x";
  if(s.fixedRole) return s.fixedRole;
  if(/ވަކީލުގެ|ވަކީލު/.test(S)) return "lawyer";
  if(/ގަރަންޓަރ|ރަހުނު|ހެކި|ތަރުޖަމާނ|ޓްރޭނީ|ޒާމިނ|ބަހައްޓާ|ދަރަނި ލިބެން|ބިދޭސީ/.test(S)) return "x";
  if(A&&B){ const tc=s.cell0||wAnc(s.p,"tc"); const tr=tc&&wAnc(tc,"tr"); return tr&&kids(tr,"tc").indexOf(tc)>0?"b":"a"; }
  if(A) return "a"; if(B||!S) return "b"; return /ފަރާތ|މީހާ|ތަނ/.test(S)?"x":"b";
}
function guessSlot(s,c,ctx){
  const L=normL(s.label), x=dx(c), now=new Date(), P=ctx.person||{}, A=partiesOf(c,"a")[0]||{name:c.partyA||""}, hn=ctx.hearing;
  const role=roleOf(s,c); let who=role==="a"?A:role==="b"?P:role==="lawyer"?{name:P.lawyer||""}:null;
  if(s.nth&&(role==="a"||role==="b")&&s.kind!=="tok") who=partiesOf(c,role)[s.nth]||{};
  const sexT=p=>p.sex==="m"?"ފިރިހެން":p.sex==="f"?"އަންހެން":"";
  if(s.kind==="num") return ctx.number||c.no||"";
  if(c.type==="enforce"){ const E=c.enf||{}, S=DVU(s.sect||"");
    if(/ތަންފީ[ޒޛ]ު? މައްސަލައަށް ދީފައިވާ/.test(L)) return c.no||"";
    if(/ގަޒިއްޔާ ނަންބަރ|ގަޝިއްޔާ ނަންބަރ|ގަޒިއްޔާގެ ފައިލު/.test(L)) return E.origNo||"";
    if(/ޕީޖީގެ ފޯމު|ޕީޖީ އޮފީހުގެ ރެފަރެންސް/.test(L)) return c.refNo||"";
    if(/ކުރިން ކަނޑައެޅުނު އަދަބު/.test(L)) return E.sentence||"";
    if(/ތަންފީ[ޒޛ]ުކުރެވުނު އަދަބުގެ/.test(L)) return E.served||"";
    if(/ތަންފީ[ޒޛ]ުކުރަންވީ ހުކުމް/.test(L)) return x.outcome==="revise"?(E.result||""):(E.sentence||"");
    if(/މުރާޖަ.*ނިންމި ސަބަބު/.test(L)) return (ENF_GROUND0.find(g=>g[0]===E.ground)||[])[1]||"";
    if(/މުރާޖަ.*ނިންމި ގޮތް/.test(L)) return E.result||"";
    if(/ހުކުމްކުރި ކޯޓ/.test(L)) return E.origCourt||Store.settings.court||"";
    if(/ހުކުމްކުރި ތާރީ/.test(L)) return E.judgedAt?fD(E.judgedAt):"";
    if(ctx.key==="enf-decision"){ if(/^ހުށަހެޅި ތާރީ/.test(L)) return fD(x.appliedAt||c.created); if(/^ނިމުނު ތާރީ/.test(L)) return x.orderAt?fD(x.orderAt):""; if(/^ނިޔާ ކަނޑައެޅި ގާޒީ$/.test(L)) return Store.settings.judge||""; }
    else { if(/^ހުށަހެޅ[ިު]ނ?ު? ?ތާރީ/.test(L)) return E.origFiled?fD(E.origFiled):""; if(/^ނިމުނު ތާރީ/.test(L)) return E.judgedAt?fD(E.judgedAt):""; }
  }
  if(s.label==="#title") return JUDGE_TITLE();
  if(/ހިޖުރީ ތާރީ/.test(L)) return hijriD(ctx.date);
  if(/މީލާދީ ތާ/.test(L)) return fD(ctx.date||now);
  if(/^(ފަނޑިޔާރުގެ ނަން|ގާޒީގެ ނަން|ނަން)$/.test(L)&&s.kind==="tok") return Store.settings.judge||"";
  if(/^year$/i.test(L)) return String(now.getFullYear());
  if(/ގަޒިއްޔާ ނަންބަރ|ގަޝިއްޔާ ނަންބަރ|ގަޒިއްޔާގެ ފައިލު/.test(L)) return c.no||"";
  if(/^… .*ނަންބަރު$/.test(L)) return c.regNo||c.no||"";
  if(/ދައުވާ ފޯމު? ނަންބަރ|ފޯމް ނަންބަރ|ހަވާލާދޭ ފޯމ/.test(L)) return c.regNo||"";
  if(/ރެފަރެންސް|ރިފަރަންސް|ރިފެރެންސް/.test(L)) return c.refNo||"";
  if(/ހުކުމްކުރި ކޯޓ/.test(L)) return Store.settings.court||"";
  if(/ދައުވާކުރި ފަރާތ|ދައުވާކުރާ ފަރާތް?$/.test(L)&&!/މައުލޫމާތު/.test(L)) return A.name||"";
  if(/ސާބިތުވި ކުށ/.test(L)) return (c.charges||[]).filter(y=>/ސާބިތު|guilty/i.test(y.outcome||"")).map(y=>y.text).join("، ")||c.offence||"";
  if(/ގަޒިއްޔާގެ ބާވަތ|މައްސަލައިގެ ބާވަތ|ދައުވާގެ ބާވަތ|^ބާވަތ/.test(L)) return c.offence||typeName(c);
  if(/ހުކުމްކުރި ތާރީ|ނިމުނު ތާރީ|ނިންމި ތާރީ|ނިންމުން ނިންމި/.test(L)) return fD(x.judgedAt||x.orderAt||now);
  if(/ހުށަހެޅ.*ތާރީ|ހުށަހަޅާ ތާރީ|ބަލައިގަތް|އެންޓްރީވި|ލިބުނު ތާރީ/.test(L)) return fD(x.acceptedAt||x.filedOn||x.appliedAt||x.courtAt||c.created);
  if(/ހާޒިރުވާނ.*ތާރީ|ހާޒިރުވާންވީ|ޝަރީއަތް ބާއްވާ ތާރީ/.test(L)&&hn) return fDT(hn.at);
  if(/ހާޒިރުކުރެވޭ ބޭނުން|ޝަރީއަތް ބާއްވާ ބޭނުން|ހާޒިރުވާ ބޭނުން|ހާޒިރުކުރުމުގެ ބޭނުން/.test(L)&&hn) return DVU((HK[hn.kind]||[hn.kind])[0]);
  if(/ބަންދުގައި ބަހައްޓަންވީ މުއްދަތ|ބަންދުގެ މުއްދަތު$|ބަންދުކުރާ މުއްދަތ/.test(L)) return x.basis==="60sh"?"ޝަރީއަތް ނިމެންދެން":(x.detainDays?x.detainDays+" ދުވަސް":"");
  if(/މުއްދަތު ފެށޭ|ފެށޭ ތާރީ|ފެށި ތާރީ/.test(L)) return fDT(x.detainFrom||"");
  if(/ހުރި ތަނ|ހުރިތަނ|ބަހައްޓަންޖެހޭ ތަނ/.test(L)) return P.custodyWhere||"";
  if(/އަމުރު ރައްދުވާ/.test(L)) return c.type==="order"?(A.name||""):"";
  if(/އަމުރަށް އެދުނު ފަރާތ|ހުށަހެޅި ފަރާތ|ހުށަހަޅާ ފަރާތ$|އެދުނު ފަރާތ/.test(L)) return A.name||"";
  if(/^(ގާޒީ|ފަނޑިޔާރު|ނިޔާ ކަނޑައެޅި ގާޒީ)$/.test(L)) return Store.settings.judge||"";
  if(/^ތާރީ(ހ|ޚ)[ުް]?$/.test(L)){ const af=DVU(s.after||""); if(/ފޮނުވާ|ހުށަހަޅާ|ހުށަހެޅި/.test(af)) return fD(x.acceptedAt||x.filedOn||c.created); if(s.inline&&hn) return fD(hn.at); return fD(now); }
  if(/^ސަބަބު$/.test(L)&&s.kind==="tok") return c.closedReason||"";
  if(/ހާޒިރުވާންޖެހޭ ކޯޓ/.test(L)) return Store.settings.court||"";
  if(/ފަނޑިޔާރުގެ މަގާމ|ގާޒީގެ މަގާމ/.test(L)) return JUDGE_TITLE();
  if(/ދައުވާގެ ނަން/.test(L)) return c.offence||"";
  if(/^ގަޑި$/.test(L)) return hn&&s.inline?fT(hn.at):fT(now);
  if(/ސެކްޝަނ|^ސ\.?ނ/.test(L)) return "";
  if(!who) return "";
  if(/ރަޖިސްޓްރީ ނަންބަރ|މަސްއޫލުވެރި|މަސްއޫލު ފަރާތ/.test(L)) return "";
  if(/ބައްޕަ|މަންމަ|އައި ބަދަލު|ބަދަލުވި/.test(L)) return "";
  if(/ނަމާއި އެޑްރެސް|ނަމާއި އެޑްރެހ|އެޑްރެހާއި ފުރިހަމަ ނަން/.test(L)) return [who.name,who.address].filter(Boolean).join("، ");
  if(/ފުރިހަމަ ނަން|^ނަން$|ފަރާތުގެ ނަން$/.test(L)) return who.name||"";
  if(/ދާއިމީ އެޑްރެސް|^އެޑްރެސް$/.test(L)) return who.address||"";
  if(/މިހާރު ?އުޅޭ|ދިރިއުޅޭ/.test(L)) return who.address2||who.address||"";
  if(/އައި\.?ޑީ|ދ\.ރ\.އ|ޕާސްޕޯޓ/.test(L)) return who.idNo||"";
  if(/އުފަން(ވީ)? ?ތާރީ/.test(L)) return who.dob?fD(who.dob)+(/އުމުރު|ޢުމުރު/.test(L)?" / "+ageOf(who.dob)+" އަހަރު":""):"";
  if(/^އުމުރު|^ޢުމުރު/.test(L)) return who.dob?ageOf(who.dob)+" އަހަރު":"";
  if(/ޖިންސ/.test(L)) return sexT(who);
  if(/ގައުމ/.test(L)) return who.nat||"";
  if(/ފޯނ|ގުޅޭނެ/.test(L)) return who.phone||"";
  if(/ވަކީލ/.test(L)) return role==="b"||role==="lawyer"?(P.lawyer||""):"";
  return "";
}

/* ---------- making the file ---------- */
async function buildForm(F,vals){
  const {zip,doc,slots,ps}=F;
  /* the values, last blank first so earlier positions stay right */
  slots.slice().sort((a,b)=>ps.indexOf(b.p)-ps.indexOf(a.p)||(b.start||0)-(a.start||0)).forEach(s=>{ const v=(vals[s.i]||"").trim(); if(!v) return;
    if(s.kind==="cell") writeCell(doc,s.tc,v);
    else if(s.kind==="boxp"){ [s.p,s.p2].filter(Boolean).forEach(q=>q.appendChild(mkRun(doc,q,v))); }
    else if(s.kind==="app"){ const raw=pTxt(s.p); if(s.end>s.start&&/[.…_\-–]/.test(raw.slice(s.start))) replaceInPara(s.p,s.start,s.end," "); s.p.appendChild(mkRun(doc,s.p," "+v)); }
    else replaceInPara(s.p,s.start,s.end,s.kind==="num"?" "+v:v); });
  const court=Store.settings.court||"", stem=court.replace(/ު$/,""), isl=COURT_ISLAND();
  const fix=d=>[...d.getElementsByTagNameNS(WNS,"p")].forEach(p=>{ const raw=pTxt(p), T=raw.trim();
    if(/criminalcourt\.gov\.mv|3332633|^\(ކޯޓުގެ ނަން\)،\s*\(އެޑްރެސް\)/i.test(T)) replaceInPara(p,0,raw.length,COURT_FOOT());
    else if(/^(ކްރިމިނަލް ކޯޓު|ކްރިމިނަލް ކޯޓް|\(ކޯޓުގެ ނަން\))$/.test(T)) replaceInPara(p,raw.indexOf(T),raw.indexOf(T)+T.length,court);
    else if(/^(މާލެ|\(ރަށް\))[،.]?$/.test(T)){ const m=T.match(/[،.]$/); replaceInPara(p,raw.indexOf(T),raw.indexOf(T)+T.length,isl+(m?m[0]:"")); }
    else { let r=pTxt(p), k, m;
      while((k=r.indexOf(OLD_MAIL))>=0){ replaceInPara(p,k,k+OLD_MAIL.length,COURT_MAIL()); r=pTxt(p); }
      while((k=r.indexOf("ކްރިމިނަލް ކޯޓ"))>=0){ replaceInPara(p,k,k+"ކްރިމިނަލް ކޯޓ".length,stem); r=pTxt(p); }
      while((k=r.indexOf("ކްރިމިނަލްކޯޓ"))>=0){ replaceInPara(p,k,k+"ކްރިމިނަލްކޯޓ".length,stem); r=pTxt(p); }
      if(court&&(m=r.match(/ކޯޓ[ުް]?\s*[\/،]\s*(މާލެ)(?=\s*[\/،]|\s*$)/))){ const k2=m.index+m[0].length-m[1].length; replaceInPara(p,k2,k2+m[1].length,isl); } }
    if(!Store.settings.formsDotted) ownTs(p).forEach(t=>{ const u=DVU(t.textContent); if(u!==t.textContent) t.textContent=u; }); });
  fix(doc);
  const ser=new XMLSerializer();
  zip.file("word/document.xml",ser.serializeToString(doc));
  for(const n of Object.keys(zip.files).filter(n=>/^word\/(header|footer)\d*\.xml$/.test(n))){ const d=new DOMParser().parseFromString(await zip.file(n).async("string"),"application/xml"); fix(d); zip.file(n,ser.serializeToString(d)); }
  if(zip.file("docProps/core.xml")){ let x=await zip.file("docProps/core.xml").async("string"); x=x.replace(/<dc:creator>[^<]*<\/dc:creator>/,"<dc:creator>"+court.replace(/&/g,"&amp;")+"</dc:creator>").replace(/<cp:lastModifiedBy>[^<]*<\/cp:lastModifiedBy>/,"<cp:lastModifiedBy>Qaziyya</cp:lastModifiedBy>"); zip.file("docProps/core.xml",x); }
  return zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
}
async function saveBlobAs(name,blob){
  const dl=window.claude&&window.claude.use? await cdUse("downloads").catch(()=>null):null;
  if(dl){ await dl.save({filename:name,data:blob}); toast(t("ޑައުންލޯޑުކުރެވިއްޖެ.","Downloaded.")); }
  else { const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; a.click(); }
}

/* ---------- the fill-in window ---------- */
const LONG=/ސަބަބ|ތަފްސީލ|ތަފްޞީލ|ފާހަގަކުރެވުނު|ނިންމުން|ނިންމިގޮތް|އެދުނު ގޮތް|އެދޭ ގޮތް|ހުލާސާ|ޚުލާޞާ|ބަޔާން|ތަޢާރަފް|ތައާރަފް|ޝަރުތު|ހުށަހެޅުން/;
async function openForm(c,key,ctx0){
  if(key==="disposal"&&typeof openDisposal==="function") return openDisposal(c);
  const f=formByKey(key); if(!f) return;
  openModal(mhead(t(DVU(f[2]),f[3]),(f[1]?t("ޖަދުވަލު ","Schedule ")+f[1]+" · ":"")+(c.no||"")),h("div",{class:"empty"},h("span",{class:"spin"})));
  let F; try{ F=await parseForm(key); }catch(e){ console.error(e); openModal(mhead(f[3],""),h("div",{class:"note"},t("ފޯމު ލޯޑެއް ނުވި.","The form did not load."))); return; }
  const WIT=/^oath-|^j42$/.test(key), NOBODY=/^(interp-oath|cc3|j46|trainee)$/.test(key);
  const wits=(c.evidence||[]).filter(e=>e.kind==="wit").map(e=>({name:e.name||String(e.title||"").replace(/^ހެކިވެރިޔާ\s*\d*\s*[:：]\s*/,""),wit:1,pend:e.status==="pend"}));
  const B=WIT? wits.sort((a,b)=>b.pend-a.pend).concat(partiesOf(c,"b")): partiesOf(c,"b");
  const ctx=Object.assign({key,person:WIT?(wits[0]||{}):NOBODY?{}:(B[0]||{}),hearing:nextH(c),date:new Date()},ctx0||{});
  if(WIT||NOBODY) F.slots.forEach(s=>{ if(!/ދައުވާލިބޭ|ތުހުމަތު/.test(DVU(s.sect||""))) s.fixedRole="b"; });
  const vals={}; const fillGuess=()=>F.slots.forEach(s=>{ vals[s.i]=guessSlot(s,c,ctx); });
  fillGuess();
  const list=h("div",{class:"fslots"}), prev=h("div");
  const draw=()=>{ let lastSect=null;
    R(list,F.slots.map(s=>{ const lab=s.label==="#title"?t("ފަނޑިޔާރުގެ މަގާމު","Title"):s.label.replace(/[:：]\s*$/,"");
      const long=LONG.test(normL(lab)); const e=long? area(vals[s.i],v=>vals[s.i]=v,3): inp(vals[s.i],v=>vals[s.i]=v);
      e.oninput=ev=>{ vals[s.i]=ev.target.value; };
      const head=s.sect&&s.sect!==lastSect&&s.sect!=="#row"? h("div",{class:"fsect"},DVU(s.sect.replace(/[:：]\s*$/,""))):null; if(s.sect&&s.sect!=="#row") lastSect=s.sect;
      return [head,h("label",{class:"fslot"+(vals[s.i]?" has":"")},h("span",null,DVU(lab)),e)]; })); };
  draw();
  const who=B.length>1||WIT? fld(WIT?t("ހެކިވެރިޔާ","Witness"):t("ފަރާތް","Person"),sel(B.indexOf(ctx.person)+"",[["-1","—"]].concat(B.map((p,i)=>[i+"",(p.name||"—")+(p.wit?"":" ("+t("ދައުވާ ލިބޭ ފަރާތް","accused")+")")])),v=>{ ctx.person=B[+v]||{}; fillGuess(); draw(); })):null;
  const hs=(c.hearings||[]).filter(y=>y.status==="sched"); const hsel=hs.length>1? fld(t("އަޑުއެހުން","Hearing"),sel(ctx.hearing?ctx.hearing.id:"",hs.map(y=>[y.id,fDT(y.at)+" · "+DVU((HK[y.kind]||[y.kind])[0])]),v=>{ ctx.hearing=hs.find(y=>y.id===v); fillGuess(); draw(); })):null;
  const name=()=>((f[1]?"ޖަދުވަލު "+f[1]+" ":"")+DVU(f[2])).replace(/[\\/:*?"<>|]/g," ").slice(0,90)+" "+(c.no||"").replace(/\//g,"-")+".docx";
  const make=async()=>buildForm(await parseForm(key),vals);
  const record=async(blob,stored)=>{ c.formsLog=(c.formsLog||[]).concat({key,at:isoDT(new Date()),person:(ctx.person||{}).name||"",stored:!!stored}); logEv(c,"ފޯމު: "+(f[1]?"ޖަދުވަލު "+f[1]+" · ":"")+DVU(f[2])); await saveCase(c); };
  const aiFill=aiBtn(t("ސަބަބާއި ތަފްސީލު އޭއައި ލިޔުން","Draft the reasons with AI"),async()=>{
    const want=F.slots.filter(s=>!vals[s.i]&&LONG.test(normL(s.label))); if(!want.length){ toast(t("ހުސްކޮށް ހުރި ސަބަބެއް ނެތް.","No empty reason fields.")); return; }
    const r=await askJSON("You are the clerk of a Maldives magistrate court filling in an official court form: "+f[3]+" ("+DVU(f[2])+"). From the case record below, write the text for each blank listed, in formal Dhivehi (Dhivehi Academy spelling, court words undotted). Use only facts in the record; where the record does not say, write an empty string. For reasons of a court decision, state the facts and the legal basis (article numbers) shortly; do not decide anything the record does not show was decided. Answer as JSON {\"<blank number>\":\"text\"}.\n\nBLANKS:\n"+want.map(s=>s.i+": "+normL(s.label)+(s.sect?" (under: "+DVU(s.sect)+")":"")).join("\n")+"\n\nCASE RECORD:\n"+caseRecord(c,{short:true}),{modelTier:"default"});
    Object.entries(r||{}).forEach(([k,v])=>{ if(v&&vals[+k]!==undefined&&!vals[+k]) vals[+k]=String(v); }); draw(); toast(t("އޭއައި ލިޔުނު ބައިތައް ވައިލެޓުކުލައިން. ބައްލަވާ.","Filled. Please check every line.")); });
  openModal(mhead(t(DVU(f[2]),f[3]),(f[1]?t("ޖަދުވަލު ","Schedule ")+f[1]+" · ":"")+(c.no||"")+" · "+t(FK[f[4]][0],FK[f[4]][1])),
    h("p",{class:"sm mut",style:"margin:0"},t("މައްސަލައިގެ ރެކޯޑުން ފުރި. ކޮންމެ ބައެއް ބައްލަވާ، ބަދަލުކުރެއްވޭނެ. ހުސްކޮށް ހުންނަ ބައިތައް ފޯމުގައި ހުސްކޮށް ހުންނާނެ.","Filled from the case record. Check each line; empty lines stay blank on the form.")),
    who||hsel? h("div",{class:"fgrid"},who,hsel):null, list,
    h("div",{class:"bar",style:"margin-top:8px"},
      h("button",{class:"btn dk",type:"button",onclick:async ev=>{ ev.target.disabled=true; try{ const b=await make(); await saveBlobAs(name(),b); await record(b,false); }catch(e){ console.error(e); toast(t("ފޯމު ނުހެދުނު.","Could not make the form.")); } ev.target.disabled=false; }},I("down"),t("ވޯޑް ފައިލު","Word file")),
      h("button",{class:"btn",type:"button",onclick:async ev=>{ ev.target.disabled=true; try{ const b=await make(); const fl=new File([b],name(),{type:b.type}); const o=await storeOriginal(c,fl); if(o){ o.sec=f[4]==="ord"||f[4]==="dec"?"ord":f[4]==="rec"?"stmt":"case"; o.src="court"; } await record(b,!!o); if(o) toast(t("މައްސަލައިގެ ލިޔެކިޔުމުގައި ރައްކާކުރެވިއްޖެ.","Saved to the case documents.")); }catch(e){ console.error(e); toast(t("ރައްކާ ނުކުރެވުނު.","Could not save.")); } ev.target.disabled=false; }},I("folder"),t("މައްސަލައިގައި ރައްކާކުރުން","Save to the case")),
      h("button",{class:"btn",type:"button",onclick:async()=>{ try{ if(!window.mammoth) await loadScript("lib/mammoth.browser.min.js"); const b=await make(); const r=await mammoth.convertToHtml({arrayBuffer:await b.arrayBuffer()}); const box=h("div",{class:"fprev",dir:"rtl"}); box.innerHTML=r.value; R(prev,box); box.scrollIntoView({behavior:"smooth"}); }catch(e){ console.error(e); toast(t("ބެލުމަށް ނުދައްކާލެވުނު.","No preview.")); } }},t("ބެލުން","Preview")),
      aiFill,
      h("button",{class:"btn",type:"button",onclick:closeModal},t("ނިންމާލުން","Close"))),prev);
}

/* ---------- the forms of a case ---------- */
function formBtn(c,f,ctx,cls){ return h("button",{class:"btn sm "+(cls||""),type:"button",title:f[3],onclick:()=>openForm(c,f[0],ctx)},I("doc"),(f[1]?f[1]+" · ":"")+t(DVU(f[2]),f[3])); }
function caseForms(c,body){
  const L=formsFor(c), now=L.filter(x=>x.r===2), here=L.filter(x=>x.r===1);
  const log=(c.formsLog||[]).slice().reverse();
  const q=h("input",{class:"inp",placeholder:t("ހުރިހާ ފޯމެއްގެ ތެރެއިން ހޯދުން…","Search every form…"),style:"flex:1 1 240px"});
  const all=h("div",{class:"list"});
  const drawAll=()=>{ const w=DVN(q.value).split(/\s+/).filter(Boolean); R(all,FORMS.filter(f=>!w.length||w.every(x=>DVN(f[1]+" "+f[2]+" "+f[3]).toLowerCase().includes(x.toLowerCase()))).map(f=>row(f))); };
  const row=f=>{ const n=(c.formsLog||[]).filter(y=>y.key===f[0]); return h("div",{class:"trow"},h("div",null,h("span",{class:"n mut"},f[1]?f[1]+" ":""),h("b",null,t(DVU(f[2]),f[3]))," ",h("span",{class:"chip"},t(FK[f[4]][0],FK[f[4]][1])),n.length?h("div",{class:"sm mut"},t("ފުރީ: ","Made: ")+fDT(n[n.length-1].at)+(n.length>1?" (×"+n.length+")":"")):null),h("button",{class:"btn sm dk",type:"button",onclick:()=>openForm(c,f[0])},t("ފުރުން","Fill"))); };
  q.oninput=drawAll; drawAll();
  R(body,
    now.length? panel("flag",t("މި މަރުހަލާއަށް ބޭނުންވާ ފޯމުތައް","Forms for this step"),null,h("div",{class:"list"},now.map(x=>row(x.f)))):null,
    panel("doc",t("މި މައްސަލައާ ގުޅޭ ފޯމުތައް","Forms for this case")+" · "+here.length,null,
      h("p",{class:"sm mut",style:"margin:0 0 6px"},t("ޖިނާއީ އިޖުރާއަތުގެ ގަވާއިދުގެ ޖަދުވަލުތަކުގެ އަސްލު ވޯޑް ފައިލުތައް، މައްސަލައިގެ ރެކޯޑުން ފުރިފައި.","The regulation's own Word forms, filled in from the case record.")),
      here.length? h("div",{class:"list"},here.map(x=>row(x.f))): h("div",{class:"mut sm"},"—")),
    log.length? panel("clock",t("ފުރި ފޯމުތައް","Forms made"),null,h("div",{class:"list"},log.slice(0,30).map(y=>{ const f=formByKey(y.key)||[y.key,"",y.key,y.key]; return h("div",{class:"trow"},h("span",null,(f[1]?f[1]+" · ":"")+t(DVU(f[2]),f[3])+(y.person?" · "+y.person:"")),h("span",{class:"sm n"},fDT(y.at)+(y.stored?" ✓":""))); }))):null,
    h("details",{class:"card"},h("summary",null,t("ހުރިހާ ފޯމެއް ("+FORMS.length+")","Every form ("+FORMS.length+")")),h("div",{class:"bar",style:"margin:8px 0"},q),all));
}
/* forms that belong to the hearing in hand */
function hearingForms(c,x){
  const L=[];
  if(x.kind==="prelim") L.push("j32");
  if(inCust(c)) L.push("j15");
  L.push("bayaan1");
  if(c.type==="trial") L.push("interp-oath","j27","j42");
  const oath=sel("",[["",t("ހެކިބަސް ދިނުމުގެ އިގްރާރު…","Witness oath…")]].concat(FORMS.filter(f=>/^oath-/.test(f[0])).map(f=>[f[0],t(DVU(f[2]).split(": ")[1]||f[2],f[3].replace("Witness oath: ",""))])),v=>{ if(v) openForm(c,v,{hearing:x}); });
  oath.style.maxWidth="220px";
  return h("div",{class:"bar",style:"gap:6px;flex-wrap:wrap"},h("span",{class:"sm mut"},t("ފޯމު:","Forms:")),L.map(k=>formBtn(c,formByKey(k),{hearing:x})),c.type==="trial"?oath:null);
}
/* the forms the next step needs, shown on the next-step card */
function stepForms(c){ const L=formsFor(c).filter(x=>x.r===2).slice(0,4); return L.length? h("div",{class:"bar",style:"margin-top:8px;gap:6px"},h("span",{class:"sm mut"},t("ފޯމު:","Forms:")),L.map(x=>formBtn(c,x.f))):null; }
