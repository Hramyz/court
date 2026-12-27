#!/usr/bin/env python3
"""Build app/proc.json: the procedure checklists Qaziyya gates each case stage on.

Usage: python3 -I tools/build_proc.py <app-folder>

Sources, in order of authority:
- rules.json SCRIPTS (criminal hearing steps, already in Dhivehi) and PROC checks
  (orders and detention; English, with the Dhivehi from dv.json);
- the Civil Procedure Act 32/2021 for the civil tracks, after Qaziyya's tracks;
- the Family Act 4/2000 and the Child Rights Protection Act 19/2019 for the family
  tracks. Those are drafts: they carry "unrev": true until the magistrate approves them.

Every check: {id, dv, en, cite, refs:[[law, article]]}. A law key is an act.json key
(crpc, reg, ja, con, pc, ea), "cpa" (civ/act.json) or a library law file ("4-2000").
"""
import json, os, re, sys

app = sys.argv[1]
rules = json.load(open(os.path.join(app, 'rules.json'), encoding='utf-8'))
DV = json.load(open(os.path.join(app, 'dv.json'), encoding='utf-8'))['dict']

# ---------- citations ----------
LAWDV = {'2026-R-60': 'މެޖިސްޓްރޭޓް ކޯޓުތަކުގެ ގަވާއިދު', '2022-G-26': 'ޢާއިލީ އިޖުރާއަތުގެ އުސޫލު', '2022-R-99': 'ޢާއިލާއާބެހޭ ގަވާއިދު', 'crpc': 'ގާނޫނު', 'reg': 'ގަވާއިދު', 'ja': 'ކޯޓުތަކުގެ ގާނޫނު', 'con': 'ގާނޫނުއަސާސީ',
         'cpa': 'މަދަނީ އިޖުރާއަތު', '4-2000': 'އާއިލާ', '19-2019': 'ކުޑަކުދިންގެ ހައްގު', '3-2012': 'ގެވެށި އަނިޔާ', '1-2002': 'ބިމުގެ ގާނޫނު', '9-68': 'ގާނޫނު 9/68:', '2022-R-105': 'ސިވިލް ކޯޓުގެ ގަވާއިދު'}
LAWEN = {'2026-R-60': 'Magistrate Courts Reg.', '2022-G-26': 'Family Procedure Rules', '2022-R-99': 'Family Reg.', 'crpc': 'CrPC', 'reg': 'Reg.', 'ja': 'Judicature Act', 'con': 'Constitution',
         'cpa': 'CPA', '4-2000': 'Family Act', '19-2019': 'Child Rights Act', '3-2012': 'Domestic Violence Act', '1-2002': 'Land Act', '9-68': 'Law 9/68', '2022-R-105': 'Civil Court Reg.'}


def refs_of(spec):
    """'crpc 58(ހ),(ނ); reg 9' -> [['crpc','58'],['reg','9']]"""
    out = []
    for part in re.split(r';\s*', spec or ''):
        m = re.match(r'(crpc|reg|ja|con|cpa|fam|crp|dva|mcr|mfr|freg|land|tra|ccr)\s+(.*)$', part.strip())
        if not m:
            continue
        law = {'fam': '4-2000', 'crp': '19-2019', 'dva': '3-2012', 'mcr': '2026-R-60', 'mfr': '2022-G-26', 'freg': '2022-R-99', 'land': '1-2002', 'tra': '9-68', 'ccr': '2022-R-105'}.get(m.group(1), m.group(1))
        for n in re.findall(r'(\d+)(?:-(\d+))?', m.group(2)):
            a, b = int(n[0]), int(n[1]) if n[1] else None
            if b and b > a and b - a <= 12:
                out += [[law, str(i)] for i in range(a, b + 1)]
            elif b:   # "198-3": a section numbered with a hyphen, not a range
                out.append([law, '%d-%d' % (a, b)])
            else:
                out.append([law, str(a)])
    seen, res = set(), []
    for r in out:
        if tuple(r) not in seen:
            seen.add(tuple(r)); res.append(r)
    return res


def cite_dv(spec):
    parts = []
    for part in re.split(r';\s*', spec or ''):
        m = re.match(r'(crpc|reg|ja|con|cpa|fam|crp|dva|mcr|mfr|freg|land|tra|ccr)\s+(.*)$', part.strip())
        if m:
            law = {'fam': '4-2000', 'crp': '19-2019', 'dva': '3-2012', 'mcr': '2026-R-60', 'mfr': '2022-G-26', 'freg': '2022-R-99', 'land': '1-2002', 'tra': '9-68', 'ccr': '2022-R-105'}.get(m.group(1), m.group(1))
            parts.append(LAWDV[law] + ' ' + m.group(2).replace(',', '،'))
        elif part.strip() == 'see the order\'s section':
            parts.append('އަމުރުގެ ބާވަތަށް ގުޅޭ މާއްދާ')
        elif part.strip():
            parts.append(part.strip())
    return '؛ '.join(parts)


def cite_en(spec):
    parts = []
    for part in re.split(r';\s*', spec or ''):
        m = re.match(r'(crpc|reg|ja|con|cpa|fam|crp|dva|mcr|mfr|freg|land|tra|ccr)\s+(.*)$', part.strip())
        if m:
            law = {'fam': '4-2000', 'crp': '19-2019', 'dva': '3-2012', 'mcr': '2026-R-60', 'mfr': '2022-G-26', 'freg': '2022-R-99', 'land': '1-2002', 'tra': '9-68', 'ccr': '2022-R-105'}.get(m.group(1), m.group(1))
            parts.append(LAWEN[law] + ' ' + m.group(2))
        elif part.strip():
            parts.append(part.strip())
    return '; '.join(parts)


# ---------- criminal: SCRIPTS steps (Dhivehi cites "ގާނޫނު 58؛ ގަވާއިދު 9") ----------
def refs_dv(cite):
    out = []
    for part in re.split(r'[؛;]\s*', cite or ''):
        law = None
        if part.startswith('ގާނޫނުލްއުގޫބާތު'):   # the Penal Code, before the bare "ގާނޫނު" (the CrPC)
            law = 'pc'
        elif part.startswith('ގާނޫނު'):
            law = 'crpc'
        elif part.startswith('ގަވާއިދު'):
            law = 'reg'
        if not law:
            continue
        for n in re.findall(r'(\d+)(?:[–-](\d+))?', part):
            a, b = int(n[0]), int(n[1]) if n[1] else None
            if b and b > a and b - a <= 12:
                out += [[law, str(i)] for i in range(a, b + 1)]
            elif b:   # "198-3": a section numbered with a hyphen, not a range
                out.append([law, '%d-%d' % (a, b)])
            else:
                out.append([law, str(a)])
    return out


# where a step names a period, the section that sets it is added to the step's cite
CITE_ADD = {'ގަވާއިދު 113–114': 'ގަވާއިދު 113–114، 117',                       # 15 days for pre-trial submissions: reg 117(ހ)
            'ގާނޫނު 158؛ ގަވާއިދު 137، 142': 'ގާނޫނު 158، 198-3؛ ގަވާއިދު 137، 142'}   # 60 days to appeal a judgment: s.198-3(ހ)


def from_script(key, stage, prefix):
    sc = rules['SCRIPTS'][key]
    out = []
    for i, s in enumerate(sc['steps']):
        cite = CITE_ADD.get(s[2], s[2])
        out.append({'id': '%s%d' % (prefix, i + 1), 'stage': stage, 'dv': s[0] + ': ' + s[1], 'en': '', 'cite': cite,
                    'refs': refs_dv(cite)})
    return out


# ---------- orders: PROC checks, English with Dhivehi ----------
MISSING = {
    "The accused, the surety and any depositor sign their undertakings (Schedules 06-08)":
        "ތުހުމަތުކުރެވޭ ފަރާތާއި، ޒާމިނާއި، ފައިސާ ޖަމާކުރާ ފަރާތް އެމީހެއްގެ އެއްބަސްވުމުގައި ސޮއިކުރުން (ޖަދުވަލު 06-08)",
    "The order is sealed and signed by you; the original goes to the applicant (Reg. 49)":
        "އަމުރުގައި ކޯޓުގެ ތައްގަނޑު ޖަހައި ފަނޑިޔާރު ސޮއިކުރުން؛ އަސްލު އެދުނު ފަރާތަށް (ގަވާއިދު 49)",
    "He denied the charge or did not attend (s.107(ހ))":
        "ދައުވާއަށް އިންކާރުކުރުން ނުވަތަ ހާޒިރުނުވުން (ގާނޫނު 107(ހ))",
}
ORDER_STAGES = {
    'remand': ['app', 'app', 'hear', 'hear', 'hear', 'hear', 'decided', 'decided', 'decided', 'decided', 'decided'],
    'bail': ['hear', 'hear', 'decided', 'decided', 'decided', 'decided'],
    'review': ['app', 'app', 'hear', 'decided'],
    'order': ['app', 'app', 'app', 'decided', 'decided', 'decided'],
    'habeas': ['app', 'hear', 'hear', 'decided', 'decided'],
    'property': ['app', 'hear', 'decided', 'decided', 'decided'],
    'nocase': ['app', 'app', 'hear', 'decided', 'decided', 'decided'],
    'ptm': ['app', 'app', 'app', 'hear', 'decided'],
    'contempt': ['hear', 'hear', 'hear', 'decided', 'decided', 'decided'],
}
ORD_APPEAL = {'id': 'ap1', 'stage': 'appeal', 'dv': 'އަމުރާމެދު ނުވަތަ ނިންމުމާމެދު އިސްތިއުނާފުކުރުމުގެ ހައްގާއި 10 ދުވަހުގެ މުއްދަތު ފަރާތްތަކަށް އެންގުން',
              'en': 'The parties are told of the right of appeal and the 10-day period', 'cite': 'ގާނޫނު 198-3', 'refs': [['crpc', '198-3']]}

# steps the court's own list does not have, from a later judgment: 2026/HC-B12/34 (paras 57-64) for remand
ORDER_ADD = {'remand': [('o9', {'id': 'o12', 'stage': 'decided',
    'dv': 'ނުރައްކާ، ޝަރުތުތަކަކުން ނުވަތަ ކަފާލަތުން ފުދޭވަރަކަށް ކޮންޓްރޯލްކުރެވިދާނެތޯ ބަލައި، ޖަވާބު އަމުރުގައި ލިޔެފައި (ބަންދަކީ އެންމެ ފަހު ފިޔަވަޅެވެ)',
    'en': 'Whether conditions or bail would control the risk well enough was considered, and the answer is in the order (detention is the last resort)',
    'cite': 'ގާނޫނު 60، 61-1، 66؛ 2026/HC-B12/34', 'cite_en': 'CrPC 60, 61-1, 66; 2026/HC-B12/34', 'refs': [['crpc', '60'], ['crpc', '61-1'], ['crpc', '66']]})]}


def _step(i, dv, en, spec):
    return {'id': i, 'stage': 'decided', 'dv': dv, 'en': en, 'cite': cite_dv(spec), 'cite_en': cite_en(spec), 'refs': refs_of(spec), 'soft': True}   # soft: informs, never holds a case back


# what the attachment syllabus asks the judge to weigh: evidence pointing away from the person (remand), and link, evidence and need (other orders)
ORDER_ADD['remand'].append(('o12', _step('o13', 'އޭނާ ކުށް ނުކުރިކަމަށް ދައްކުވައިދޭ ހެއްކެއް އޮތްތޯ އަހައި، އެއަށް ބަލާފައި، އެކަން އަމުރުގައި ލިޔެފައި',
    'Evidence pointing away from the person was asked about and weighed, and the order says so', 'crpc 59, 60')))
ORDER_ADD['order'] = [
    ('o4', _step('o7', 'މައްސަލަ އެ މީހަކާ ނުވަތަ އެ ތަނަކާ ގުޅޭ މިންވަރު ބަލައި، އަމުރުގައި ލިޔެފައި',
        'How far the matter is connected to this person or place was weighed, and the order says so', 'crpc 31, 32, 40, 41')),
    ('o7', _step('o8', 'ހުށަހެޅި ހެކި، އެކަށީގެންވާ ސަބަބަކަށް ވާވަރުތޯ ބަލާފައި. ބޭނުންނަމަ އޮފިސަރާ ސުވާލުކޮށްފައި',
        'The evidence put forward amounts to a reasonable ground; the officer was questioned where needed', 'crpc 31, 32, 40')),
    ('o8', _step('o9', 'އަމުރު ކޮންމެހެން ނެރެންޖެހޭތޯ، އެހެން ގޮތަކުން އެ މަގުސަދު ހާސިލުވޭތޯ ބަލާފައި',
        'Whether the order is really needed, or another way would do, was considered', 'crpc 32')),
]

def from_proc(key):
    P = rules['PROC'][key]
    out = []
    for i, (txt, cite) in enumerate(P['checks']):
        dv = DV.get(txt) or MISSING.get(txt)
        if not dv:
            raise SystemExit('no Dhivehi for: ' + txt)
        out.append({'id': 'o%d' % (i + 1), 'stage': ORDER_STAGES[key][i], 'dv': dv, 'en': txt,
                    'cite': cite_dv(cite), 'cite_en': cite_en(cite), 'refs': refs_of(cite)})
    for after, extra in ORDER_ADD.get(key, []):
        out.insert(next(i for i, x in enumerate(out) if x['id'] == after) + 1, extra)
    return out + [ORD_APPEAL]


# ---------- civil: Civil Procedure Act 32/2021 ----------
def C(i, stage, dv, en, spec):
    return {'id': i, 'stage': stage, 'dv': dv, 'en': en, 'cite': cite_dv(spec), 'cite_en': cite_en(spec), 'refs': refs_of(spec)}


CIV_FILED = [
    C('f1', 'filed', 'ދައުވާ ފޯމުގައި ހިމަނަންޖެހޭ ތަފްސީލުތައް ހިމެނިފައިވޭތޯ ބެލުން (ފައިސާގެ ދައުވާއެއްނަމަ ފައިސާގެ ތަފްސީލު)', 'The claim form has the required particulars (money claims: the sums)', 'cpa 91, 92'),
    C('f2', 'filed', 'ދައުވާކުރާ ފަރާތުން ފުރިހަމަކުރަންޖެހޭ ކަންކަން ފުރިހަމަވެފައިވޭތޯ ބެލުން', 'The claimant has done what the claimant must', 'cpa 93'),
    C('f3', 'filed', 'ދައުވާ ހުށަހެޅުމުގެ މުއްދަތު ހަމަވެފައި ނުވޭތޯ ބެލުން', 'The claim is within the limitation period', 'cpa 59, 60'),
    C('f4', 'filed', 'ޚަސްމަކަށް ވެވޭ ހައިސިއްޔަތާއި ދައުވާ އުފުލުމުގެ މަސްލަހަތު', 'Standing to sue and an interest in the claim', 'cpa 75, 76'),
    C('f5', 'filed', 'ދައުވާ ހުށަހެޅުމުން ކޯޓުން ފުރިހަމަކުރަންޖެހޭ އިޖުރާއަތު', 'The court\'s own steps on filing', 'cpa 99'),
]
CIV_SERVED = [
    C('s1', 'served', 'ދައުވާ ލިބޭ ފަރާތަށް ދައުވާ ރައްދުކުރުން', 'The claim is served on the defendant', 'cpa 100'),
    C('s2', 'served', 'ދައުވާ ފޯމާއެކު ފޮނުވަންޖެހޭ ލިޔެކިޔުން ފޮނުވިކަން', 'The papers that go with the claim form were sent', 'cpa 101'),
    C('s3', 'served', 'ދައުވާ ފޯމާ ހަވާލުވިކަން އަންގައިދޭ ލިޔުން ލިބި، ދައުވާކުރާ ފަރާތަށް އެންގުން', 'The acknowledgment of service is in and the claimant told', 'cpa 106, 107, 109'),
]
CIV_REPLY = [
    C('r1', 'reply', 'ރައްދުދޭންޖެހޭ މުއްދަތާއި ލިބުނު ރައްދު ރެކޯޑުކުރުން', 'The time to reply and the reply received are recorded', 'cpa 102, 103'),
    C('r2', 'reply', 'ދައުވާއަށް އެއްބަސްވިތޯ ނުވަތަ ދިފާއު ހުށަހެޅިތޯ ބެލުން', 'Whether the claim is admitted or defended', 'cpa 104, 105'),
    C('r3', 'reply', 'ދިފާއުގެ މުއްދަތާއި ދިފާއުގައި ހިމަނަންޖެހޭ ކަންކަން', 'The defence: its period and contents', 'cpa 139, 142'),
    C('r4', 'reply', 'ރައްދު ދައުވާއެއް ނުވަތަ އިތުރު ދައުވާއެއް ހުށަހެޅިފައިވޭތޯ ބެލުން', 'Any counterclaim or additional claim', 'cpa 145, 154, 155, 156, 157'),
    C('r5', 'reply', 'ދިފާއުގެ ރައްދުގައި ޖަވާބު', 'The reply to the defence', 'cpa 146, 147'),
    C('r6', 'reply', 'ރައްދު ނުދީފިނަމަ ނުވަތަ ދިފާއު ހުށަނާޅައިފިނަމަ، ކުރިއަށް ގެންދާނެ ގޮތް', 'If no reply or no defence: how the case goes on', 'cpa 111, 141, 150'),
]
CIV_HEAR = [
    C('h1', 'hear', 'އިބްތިދާއީ އަޑުއެހުން', 'The preliminary hearing', 'cpa 185'),
    C('h2', 'hear', 'ކޯޓުން ބޭރުގައި ނުވަތަ ކޯޓު މަރުހަލާގައި މައްސަލަ ހައްލުކުރުމަށް އެދޭތޯ ބެލުން', 'Whether the parties want to settle in or out of court', 'cpa 186, 187, 188'),
    C('h3', 'hear', 'ޓްރެކް ކަނޑައެޅުމާއި ނޯޓިސް', 'The track is allocated and notice given', 'cpa 181, 182, 183'),
]
CIV_TRACK = {
    'small': [C('h4', 'hear', 'ކުދި މައްސަލަތަކުގެ ޓްރެކް: ޝަރީއަތަށް ތައްޔާރުވުމާއި ޚަސްމުންނަށް އިރުޝާދު', 'Small claims: preparation and directions', 'cpa 178, 208, 209')],
    'fast': [C('h4', 'hear', 'އަވަސްނިޔާގެ ޓްރެކް: އިރުޝާދާއި ޝަރީއަތުގެ ކުރީގެ ތާވަލު', 'Fast track: directions and the pre-trial timetable', 'cpa 179, 216, 217'),
             C('h5', 'hear', 'ޝަރީއަތުގެ ކުރީގެ މަރުހަލާގެ ޗެކްލިސްޓު', 'The pre-trial checklist', 'cpa 221, 222')],
    'multi': [C('h4', 'hear', 'ބޮޑެތި މައްސަލަތަކުގެ ޓްރެކް: މައްސަލަ ތަރުތީބުކުރުމުގެ ބައްދަލުވުން', 'Multi-track: case management conference', 'cpa 180, 226, 227'),
              C('h5', 'hear', 'ޝަރީއަތުގެ ކުރީގެ ތާވަލާއި ޗެކްލިސްޓު', 'Pre-trial timetable and checklist', 'cpa 228, 230'),
              C('h6', 'hear', 'ޝަރީއަތުގެ ކުރީގެ މަރުހަލާގެ މުރާޖައާއާއި ޝަރީއަތުގެ ތާވަލު', 'Pre-trial review and trial timetable', 'cpa 231, 232')],
}
CIV_EVID = [
    C('e1', 'evid', 'ހެކި ހާމަކުރުމާއި ހެއްކާ ގުޅޭ ނިންމުން', 'Disclosure and rulings on evidence', 'cpa 201'),
    C('e2', 'evid', 'ހެކިބަސް ނެގުން', 'Witness evidence taken', 'cpa 202'),
    C('e3', 'evid', 'ފަހު ބަޔާނާއި ޝަރީއަތުގެ އަޑުއެހުންތައް ނިންމާލުން', 'Closing statements and the close of hearings', 'cpa 203'),
]
CIV_JUDG = [
    C('j1', 'judg', 'ކޮންމެ ކަމަކާމެދު ނިންމާ ނިންމުން ބަޔާންކުރުން', 'Every issue decided and stated', 'cpa 265'),
    C('j2', 'judg', 'ހުކުމެއްގައި ފުރިހަމަވާންޖެހޭ މައިގަނޑު ކަންކަން (ފައިސާ ދައްކަން ކަނޑައަޅާނަމަ 262)', 'What every judgment must contain (money: s.262)', 'cpa 261, 262'),
    C('j3', 'judg', 'ޝަރީއަތުގެ ޚަރަދު', 'Costs', 'cpa 270, 272'),
    C('j4', 'judg', 'ހުކުމް އިއްވުން', 'Judgment delivered', 'cpa 260'),
    C('j5', 'judg', 'ޝަރީއަތް ނިމުނު ގޮތުގެ ރިޕޯޓު', 'The report of how the trial ended', 'cpa 269'),
]
CIV_APPEAL = [
    C('a1', 'appeal', 'އިސްތިއުނާފުކުރުމުގެ އިޖުރާއަތު ބަޔާންކޮށްދިނުން', 'The appeal procedure explained', 'cpa 268'),
    C('a2', 'appeal', 'ހައިކޯޓަށް އިސްތިއުނާފުކުރުމުގެ މުއްދަތު', 'The period to appeal to the High Court', 'cpa 283'),
    C('a3', 'appeal', 'ހުކުމް ތަންފީޒުކޮށް ނިންމަންޖެހޭ ތާރީހު', 'The date by which the judgment must be carried out', 'cpa 264'),
]
CIV_DEFAULT_REPLY = [
    C('d1', 'reply', 'ގައިރު ހާޒިރުގައި ހުކުމްކޮށްދިނުމަށް އެދި ހުށަހެޅުން (ހުށަނޭޅޭނެ ހާލަތްތައް ބެލުން)', 'Application for judgment in default (and when it is barred)', 'cpa 113, 114'),
    C('d2', 'reply', 'ގައިރު ހާޒިރުގައި ހުކުމްކުރުމުގެ ޝަރުތުތަކާއި ހުކުމް ނުކުރެވޭނެ ހާލަތްތައް', 'Conditions for default judgment and when it may not be given', 'cpa 115, 116'),
    C('d3', 'reply', 'ހުށަހަޅާއިރު ފުރިހަމަކުރަންޖެހޭ ކަންކަމާއި އިޖުރާއަތު', 'What the application needs and the procedure', 'cpa 117, 118'),
]
CIV_ADMIT_REPLY = [
    C('m1', 'reply', 'ދައުވާއަށް އެއްބަސްވުމާއި އެއްބަސްވުމުގެ މުއްދަތު', 'Admission of the claim and its period', 'cpa 125, 126'),
    C('m2', 'reply', 'ހުކުމްކޮށްދިނުމަށް ކޯޓުގައި އެދުން', 'Request for judgment on the admission', 'cpa 127, 128, 129'),
    C('m3', 'reply', 'އެއްބަސްނުވާ ބައިތައް ޝަރީއަތަށް ފޮނުވުން', 'The parts not admitted go to trial', 'cpa 132'),
    C('m4', 'reply', 'ފައިސާ ދައްކާނެ ގޮތާއި ވަގުތު ކަނޑައެޅުން', 'How and when the money is to be paid', 'cpa 133, 134, 135'),
]
CIV_SUMMARY = [
    C('y1', 'hear', 'ޝަރީއަތް ހިންގުމަކާ ނުލައި މައްސަލަ ނިންމޭނެ ހާލަތެއްތޯ ބެލުން', 'Whether the case can be decided without a trial', 'cpa 164'),
    C('y2', 'hear', 'އިޖުރާއަތާއި ހުށަހަޅާ ހެކި', 'The procedure and the evidence filed', 'cpa 165, 166'),
    C('y3', 'judg', 'ކޯޓުގެ ނިންމުމާއި ސަބަބު', 'The court\'s decision and reasons', 'cpa 167'),
]

# ---------- orders under the Civil Procedure Act ----------
CIVORD = [
    C('c1', 'app', 'ކޯޓު އަމުރަށް އެދޭ ފޯމު ފުރިހަމަވެފައިވޭތޯ ބެލުން', 'The application form is complete', 'cpa 235, 236'),
    C('c2', 'app', 'އަމުރަށް އެދޭ ފޯމު ރައްދުކުރުން', 'The application is served', 'cpa 237'),
    C('c3', 'hear', 'އަޑުއެހުމަކާ ނުލައި ނިންމާނަމަ ނުވަތަ ގައިރު ހާޒިރުގައި ކުރިއަށް ގެންދާނަމަ، އެކަމުގެ ސަބަބު', 'If decided without a hearing or in absence: why', 'cpa 238, 239'),
    C('c4', 'hear', 'ވަގުތީ އަމުރަކަށް އެދޭނަމަ، އެދެވޭނެ ވަގުތާއި ގޮތް', 'Interim orders: when and how they are sought', 'cpa 242, 243, 244'),
    C('c5', 'decided', 'އަމުރާމެދު ނިންމުމާއި ސަބަބު (އަސާސެއް ނެތް ހުށަހެޅުމެއްނަމަ 241)', 'The decision and reasons (no basis: s.241)', 'cpa 240, 241'),
    C('c6', 'appeal', 'އިސްތިއުނާފުގެ ހައްގާއި މުއްދަތު އެންގުން: ވަގުތީ އަމުރެއްނަމަ 7 ދުވަސް، އެހެން އަމުރެއްނަމަ 30 ދުވަސް', 'Right of appeal and period told: 7 days for an interim order, 30 for any other', 'cpa 268, 280, 283'),
]

# ---------- family: Family Act 4/2000, Child Rights Protection Act 19/2019 (drafts) ----------
def F(i, stage, dv, en, spec):
    x = C(i, stage, dv, en, spec); x['unrev'] = True; return x


FAM_MAINT_CUSTODY = [
    F('x1', 'hear', 'ދަރިންގެ ޚަރަދާއި އަނބިމީހާގެ ޚަރަދާ ބެހޭ ގޮތް ކަނޑައެޅުން (ވަރިކުރުމުގެ ހުއްދަ ދިނުމުގެ ކުރިން)', 'Maintenance of the wife and children settled before the divorce is granted', 'fam 35, 36'),
    F('x2', 'hear', 'ވަގުތީ ގޮތުން ޚަރަދު ދޭނެ ގޮތެއް ކަނޑައަޅަން ޖެހޭތޯ ބެލުން', 'Whether interim maintenance is needed', 'fam 37'),
    F('x3', 'hear', 'ކުދިންގެ ހަޟާނަތު ހަވާލުކުރުން (ކުއްޖާގެ މަސްލަހަތަށް)', 'Custody of the children, in their best interests', 'fam 40; crp 8'),
    F('x4', 'hear', 'ކާވެނީގެ މުއްދަތުގައި ގުޅިގެން ހާސިލުކުރި މުދާ ބެހުމަށް އެދިފައިވާނަމަ، ބަހާނެ ގޮތް', 'If asked: fair division of property acquired during the marriage', 'fam 32'),
]
FAM_APPEAL = [F('p1', 'appeal', 'އިސްތިއުނާފުގެ ހައްގާއި މުއްދަތު ފަރާތްތަކަށް އެންގުން', 'Parties told of the right of appeal and its period', 'cpa 268, 283')]
FAM = {
    'fam-talaq': [
        F('t1', 'filed', 'ފިރިމީހާ ވަރިކުރުމަށް ހުށަހެޅުމުގައި ގަވާއިދުގައިވާ މައުލޫމާތު ހިމެނިފައިވޭތޯ ބެލުން', 'The husband\'s application has the information the regulation requires', 'fam 23'),
        F('t2', 'served', 'ދެމަފިރިން ކޯޓަށް ހާޒިރުކުރުން', 'Both spouses brought before the court', 'fam 23'),
        F('t3', 'recon', 'އަނބިމީހާ ކާވެނީގައި ދެމިހުންނަން ބޭނުންވޭތޯ އެހުން؛ ބޭނުންނަމަ ސުލްހަކުރުމަށް ފޮނުވުން', 'Ask whether the wife wishes to stay married; if so, refer for reconciliation', 'fam 23'),
        F('t4', 'recon', 'ސުލްހަ ކުރުމުގެ މަސައްކަތް: ދެމަފިރިންނާއި ތިމާގެ މީހުންގެ ތެރެއިން މައުލޫމާތު ލިބިފައިވާ ބައެއް ހާޒިރުގައި', 'Reconciliation with relatives who know the matter present', 'fam 25'),
        F('t5', 'recon', 'ސުލްހަ ވިކަން ނުވަތަ ނުވިކަން އާއިލީ މައްސަލަތައް ހައްލުކުރާ ބައިން އެންގުން', 'The family section reports whether reconciliation succeeded', 'fam 23, 25'),
        *FAM_MAINT_CUSTODY,
        F('t6', 'judg', 'ވަރިކުރުމުގެ ހުއްދަ ދިނުމާމެދު ނިންމުމާއި ސަބަބު', 'The decision on permission to divorce, with reasons', 'fam 23'),
        F('t7', 'judg', 'ސުލްހަނުވެގެން ހުއްދަ ދޭނަމަ: ރުޖޫއަކުރެވޭ ވަރިއަކުން ވަރިކުރުމަށް ފިރިމީހާއަށް އެންގުން. ނުކޮށްފިނަމަ، ކާވެނި ތަފްރީގުކުރުން', 'If permission follows failed reconciliation: the husband told to divorce with a divorce he can take back; if he does not, the court separates them', 'fam 23; freg 41'),
        *FAM_APPEAL,
    ],
    'fam-wife': [
        F('w1', 'filed', 'އަނބިމީހާ ވަރިވުމަށް އެދެނީ 24(ހ) ގައިވާ ސަބަބުތަކުން ކޮން ސަބަބަކަށްތޯ ބެލުން', 'Which ground under s.24(ހ) the wife relies on', 'fam 24'),
        F('w2', 'served', 'ދެމަފިރިން ކޯޓަށް ހާޒިރުކުރުން', 'Both spouses brought before the court', 'fam 24'),
        F('w3', 'recon', 'ސުލްހަކުރުމަށް ފޮނުވުމާއި ސުލްހަ ވިކަން ނުވަތަ ނުވިކަން އެންގުން', 'Referral for reconciliation and its result', 'fam 24, 25'),
        F('w4', 'hear', 'ސަބަބު ސާބިތުވޭތޯ ހެކި ބެލުން', 'Evidence of the ground', 'fam 24'),
        *FAM_MAINT_CUSTODY,
        F('w5', 'judg', 'ވަރިކޮށްދިނުމާމެދު ނިންމުމާއި ސަބަބު', 'The decision on the divorce, with reasons', 'fam 24'),
        F('w6', 'judg', 'ވަރިކޮށްދޭނަމަ: ޚުލްއު ވަރިއަކުން ވަރިކުރުމަށް ފިރިމީހާއަށް އެންގުން. ނުކޮށްފިނަމަ، ކާވެނި ތަފްރީގުކުރުން. މި ވަރިއެއް ރުޖޫއައެއް ނުކުރެވޭ', 'If granted: the husband told to divorce with a khul\' divorce; if he does not, the court separates them. It cannot be taken back', 'fam 24, 26; freg 41'),
        *FAM_APPEAL,
    ],
    'fam-khul': [
        F('k1', 'filed', 'އަނބިމީހާ ފިރިމީހާއަށް ދޭ އެއްޗާއި ހުށަހެޅުމުގެ މައުލޫމާތު', 'What the wife gives and the application details', 'fam 27'),
        F('k2', 'hear', 'ފިރިމީހާއާއި އަނބިމީހާ ޚުލްއު ވަރިއަށް އެއްބަސްވިކަން ކަށަވަރުކުރުން', 'Both spouses\' agreement to khul\' confirmed', 'fam 27'),
        *FAM_MAINT_CUSTODY,
        F('k3', 'judg', 'ޚުލްއު ވަރިކޮށްދިނުމާމެދު ނިންމުން', 'The decision on khul\'', 'fam 27'),
        *FAM_APPEAL,
    ],
    'fam-fasakh': [
        F('z1', 'filed', 'ކާވެނި ފަސްޚުކުރަން އެދެނީ 28 ވަނަ މާއްދާގެ ކޮން ސަބަބަކަށްތޯ ބެލުން', 'Which ground under s.28 is relied on', 'fam 28'),
        F('z2', 'filed', 'ސުލްހައަށް ނުފޮނުވާ (28 ވަނަ މާއްދާ)', 'Not referred for reconciliation (s.28)', 'fam 28'),
        F('z3', 'served', 'ފިރިމީހާއަށް އެންގުމާއި ހާޒިރުކުރުން، ނުވަތަ ވީތަނެއް ނޭނގޭކަން ސާބިތުކުރުން', 'The husband notified and summoned, or his whereabouts shown unknown', 'fam 28'),
        F('z4', 'hear', 'ސަބަބު ސާބިތުވޭތޯ ހެކި ބެލުން (ޚަރަދުގެ ސަބަބުން ނަމަ ކުރިން ދެފަހަރު ހުށަހެޅިކަން)', 'Proof of the ground (maintenance ground: the two earlier claims)', 'fam 28'),
        *FAM_MAINT_CUSTODY,
        F('z5', 'judg', 'ކާވެނި ފަސްޚުކުރުމާމެދު ނިންމުމާއި ސަބަބު', 'The decision on fasakh, with reasons', 'fam 28'),
        *FAM_APPEAL,
    ],
    'fam-custody': [
        F('u1', 'filed', 'ކުއްޖާގެ ނުވަތަ ކުދިންގެ މައުލޫމާތާއި އުމުރު', 'The child or children and their ages', 'fam 40, 44'),
        F('u2', 'served', 'މައިންބަފައިން ނުވަތަ ހަޟާނަތަށް އެދޭ ފަރާތްތައް ހާޒިރުކުރުން', 'Parents or other claimants to custody summoned', 'fam 40'),
        F('u3', 'hear', 'ހަޟާނަތުގެ އިސްކަމުގެ ތަރުތީބު', 'The order of priority for custody', 'fam 40'),
        F('u4', 'hear', 'ހަޟާނަތު ހަވާލުކުރެވޭ މީހާގެ ޝަރުތުތައް', 'The conditions the custodian must meet', 'fam 41'),
        F('u5', 'hear', 'ހަޟާނަތުގެ ހައްގު ގެއްލޭ ސަބަބެއް އެބަހުރިތޯ', 'Any ground on which custody is lost', 'fam 42'),
        F('u6', 'hear', 'ކުއްޖާގެ ރައުޔު އެހުން (ރައުޔު އުފައްދާ އުމުރުގައިނަމަ)', 'The child\'s views heard, where able to form them', 'crp 9'),
        F('u7', 'hear', 'ކުއްޖާގެ މަސްލަހަތު ވަޒަންކުރުން (8(ށ) ގެ 1-7)', 'The best-interest factors weighed (s.8(ށ)(1)-(7))', 'crp 8'),
        F('u8', 'judg', 'ހަޟާނަތު ހަވާލުކުރުމާއި ޝަރުތުތަކާއި ބައްދަލުކުރުމުގެ ގޮތް', 'Custody granted, its conditions and access', 'fam 40, 45; crp 24'),
        F('u9', 'judg', 'ރާއްޖެއިން ބޭރަށް ކުއްޖާ ގެންދިއުމާ ބެހޭ ގޮތް (ބޭނުންނަމަ)', 'Taking the child abroad, if it arises', 'fam 46'),
        *FAM_APPEAL,
    ],
    'fam-maint': [
        F('n1', 'filed', 'ޚަރަދަށް އެދޭ ފަރާތާއި ޚަރަދު ހައްގުވާ ފަރާތްތައް', 'Who claims and who is owed maintenance', 'fam 35'),
        F('n2', 'served', 'ޚަރަދު ދޭންޖެހޭ ފަރާތް ހާޒިރުކުރުން', 'The person liable summoned', 'fam 35'),
        F('n3', 'hear', 'ވަގުތީ ގޮތުން ޚަރަދު ދޭނެ ގޮތެއް ކަނޑައަޅަން ޖެހޭތޯ', 'Whether interim maintenance is needed', 'fam 37'),
        F('n4', 'hear', 'ޚަރަދުގެ މިންވަރާއި މުއްދަތު ގަވާއިދާ އެއްގޮތަށް ކަނޑައެޅުން', 'Amount and period set under the regulation', 'fam 36'),
        F('n5', 'judg', 'ޚަރަދު ދިނުމަށް އެންގުމާއި ދޭނެ ގޮތް', 'The order to pay and how it is paid', 'fam 35, 39'),
        *FAM_APPEAL,
    ],
    'fam-marriage': [
        F('g1', 'filed', 'ވަލީވެރިޔާގެ ވަލީ ނުލިބެނީ 9(ށ) ގެ ކޮން ސަބަބަކަށްތޯ ބެލުން', 'Which ground under s.9(ށ) the wali\'s consent is not available', 'fam 9'),
        F('g2', 'filed', 'ކާވެނިކުރާ ދެމީހުންގެ ރުހުމާއި އުމުރު', 'Both parties\' consent and age', 'fam 4, 9'),
        F('g3', 'hear', 'ސަބަބު ކޯޓަށް ސާބިތުވުން', 'The ground proved to the court', 'fam 9'),
        F('g4', 'judg', 'ހާކިމުގެ ވަލީ ދިނުމާމެދު ނިންމުން', 'The decision on the hakim\'s wali', 'fam 9'),
        *FAM_APPEAL,
    ],
    'fam-domviol': [
        F('v1', 'filed', 'އެދެނީ އަވަސް އަމުރަކަށްތޯ، ނުވަތަ ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހު ނެރޭ އަމުރަކަށްތޯ ބެލުން', 'Whether an urgent order is asked for, or an order after hearing both sides', 'dva 18, 37'),
        F('v2', 'filed', 'އެދޭ ފަރާތާއި އަނެއް ފަރާތާ ދެމެދުގައި ގެވެށި ގުޅުމެއް އޮތްކަން ބެލުން', 'There is a domestic relationship between the two sides', 'dva 3, 18'),
        F('v3', 'filed', 'އެދެވޭނެ ފަރާތެއްތޯ ބެލުން (އަނިޔާލިބޭ މީހާ، ކުއްޖަކަށްޓަކައި މައިންބަފައިން ނުވަތަ ބެލެނިވެރިޔާ، ނުވަތަ ތިންވަނަ ފަރާތެއް)', 'The applicant is someone who can apply (the victim; for a child, a parent, guardian or other person; or a third party)', 'dva 19, 21, 22, 23'),
        F('v4', 'filed', 'ތިންވަނަ ފަރާތެއްނަމަ: 23(ރ) ގައިވާ 5 ކަންތައް ކަށަވަރުކުރުން', 'If a third party applies: the five points in s.23(ރ) confirmed', 'dva 23'),
        F('v5', 'filed', 'ނަންތަކާއި ކުދިންގެ މައުލޫމާތު ކަމާނުބެހޭ ފަރާތަކަށް ނޭނގޭނެ ގޮތް ހެދުން', 'Names and the children\'s details kept from anyone not involved', 'dva 56'),
        F('v6', 'served', 'އަވަސް އަމުރެއްނަމަ: އަނެއް ފަރާތަކަށް ނާންގާނެ، އަދި ހާޒިރެއް ނުކުރާނެ. އާންމު އަމުރެއްނަމަ: އަނެއް ފަރާތަށް އަންގާނެ', 'Urgent order: the other side is not told or summoned. Ordinary order: the other side is told', 'dva 37'),
        F('v7', 'hear', 'މަޖިލިސް އާންމުކޮށް ނުހުޅުވާ ބާއްވަންތޯ ނިންމުން', 'Decide whether the hearing is closed to the public', 'dva 24'),
        F('v8', 'hear', 'އަނިޔާގެ އަމަލެއް ހިނގާފައިވޭތޯ، ހިނގަމުންދޭތޯ، ނުވަތަ ހިނގާފާނެތޯ ބެލުން (އެއް އަމަލުން ވެސް ފުދޭ)', 'Whether an act of violence happened, is happening or may happen (one act is enough)', 'dva 4, 17, 24'),
        F('v9', 'hear', 'އެދޭ ފަރާތް، ކުއްޖާ ނުވަތަ އާއިލާގެ މީހަކު ރައްކާތެރިކުރުމަށް އަމުރު ކޮންމެހެން ބޭނުންތޯ ބެލުން', 'Whether the order is necessary to protect the applicant, a child or a family member', 'dva 24'),
        F('v10', 'hear', 'އަވަސް އަމުރެއްނަމަ: 39 ގެ ހާލަތެއް އޮތްތޯ ބަލައި، 40 ގެ 3 ކަންތައް ވަޒަންކުރުން', 'For an urgent order: a situation in s.39 exists, and the three matters in s.40 are weighed', 'dva 39, 40'),
        F('v11', 'hear', 'ކުއްޖެއްގެ ބަސް އަހާނަމަ: އިޖުތިމާއީ ހިދުމަތްދޭ މުވައްޒަފެއްގެ ހާޒިރުގައި', 'If a child is heard: only with a social service officer present', 'dva 20'),
        F('v12', 'hear', 'އާންމު އަމުރެއްނަމަ، ނުވަތަ އަވަސް އަމުރެއް އަލުން ބަލާނަމަ: ދެފަރާތުގެ ވާހަކަ އެހުން', 'For an ordinary order, or when looking again at an urgent order: both sides heard', 'dva 37, 41, 42'),
        F('v13', 'judg', 'ޝަރުތުތައް ކިޔައިގެން އެނގޭވަރަށް ސާފުކޮށް ލިޔުން: މުއާމަލާތްނުކުރުން، ތަންތަން، ކުދިން', 'The conditions written plainly: no contact, places, children', 'dva 26, 28, 29'),
        F('v14', 'judg', 'ހަޒާނަތާއި ބައްދަލުކުރުމާއި ބަދަލު ހިމަނާނީ ދެފަރާތުގެ ވާހަކަ އެހުމަށްފަހު ނެރޭ އަމުރެއްގައި އެކަނި', 'Custody, visits and compensation only in an order made after hearing both sides', 'dva 31'),
        F('v15', 'judg', 'މުއްދަތު: އަވަސް އަމުރު އެންމެ ގިނަވެގެން 3 މަސް؛ އާންމު އަމުރު ފުރަތަމަ ފަހަރު އެންމެ ގިނަވެގެން 1 އަހަރު', 'Length: urgent order 3 months at most; first ordinary order 1 year at most', 'dva 32, 38'),
        F('v16', 'judg', 'އަމުރު ނިސްބަތްވާ ފަރާތަށް، ޚިލާފުވުމުގެ ނަތީޖާއާއި، ބަދަލުގެންނާނެ ގޮތާއި، އަވަސް އަމުރެއްނަމަ 41 ގެ ހައްގުތައް ކިޔައިދިނުން', 'The person bound told what follows a breach, how to have the order changed and, for an urgent order, their rights under s.41', 'dva 35, 41, 43'),
        F('v17', 'judg', 'އަމުރުގެ ކޮޕީ ފުލުހުންނަށާއި ފެމިލީ ޕްރޮޓެކްޝަން އޮތޯރިޓީއަށް ފޮނުވުން', 'A copy sent to the police and the Family Protection Authority', 'dva 44'),
        F('v18', 'appeal', 'އަވަސް އަމުރެއްނަމަ: 3 މަސް ހަމަވުމުގެ ކުރިން، އިއުތިރާޒެއް އޮތްތޯއާއި، ދެފަރާތުގެ ވާހަކަ އަހަންޖެހޭތޯ ބެލުން', 'For an urgent order: before the 3 months end, check for an objection and whether both sides should be heard', 'dva 38, 41, 42'),
        F('v19', 'appeal', 'އާންމު އަމުރެއްނަމަ: މުއްދަތު އިތުރުކުރަން އެދެންޖެހެނީ ހަމަވުމުގެ 7 ދުވަސްކުރިން', 'For an ordinary order: an extension has to be asked for 7 days before the end', 'dva 32'),
        F('v20', 'appeal', 'އިސްތިއުނާފުގެ ހައްގާއި މުއްދަތު އެންގުން (3/2012 ގައި ވަކި މުއްދަތެއް ނެތް: އަވަސް އަމުރަށް 7 ދުވަސް، އެހެން ނިންމުމަކަށް 30 ދުވަސް ގުނޭ)', 'Parties told of the right of appeal and its period (Act 3/2012 has none of its own: 7 days counted for an urgent order, 30 for other decisions)', 'dva 45; cpa 280, 283'),
    ],
    'fam-childprot': [
        F('y1', 'filed', 'ކޮން އަމުރަކަށް، ކޮން ފަރާތަކުން އެދޭކަން ބެލުން (އެސެސްމަންޓު އަމުރަކަށް އެދެވޭނީ ޗައިލްޑް އެންޑް ފެމިލީ ޕްރޮޓެކްޝަން ސަރވިސް ނުވަތަ ފުލުހުންނަށް؛ ދައުލަތުގެ ބެލުމުގެ ދަށަށް ގެނެސްފައިވާ ކުއްޖެއްގެ މައްސަލަ ހުށަހަޅަނީ ދައުލަތުން)', 'Which order is asked for, and by whom (assessment order: the Child and Family Protection Service or the police; a child taken into State care: the State)', 'crp 80, 89'),
        F('y2', 'filed', 'މި ކޯޓަށް މައްސަލަ ބެލޭތޯ ބެލުން (ކުއްޖާގެ މައްޗަށް އުފުލޭ ކުށުގެ ދައުވާއެއް ނޫންކަން ކަށަވަރުކުރުން)', 'This court can hear the case, and it is not a charge against the child', 'crp 133'),
        F('y3', 'filed', 'ކުއްޖާގެ ނަމާއި އުމުރާއި، މިހާރު ހުރި ތަނާއި، ކުއްޖާ ބަލަހައްޓަމުންދާ ފަރާތް', 'The child\'s name and age, where the child is now, and who is caring for the child', 'crp 80, 88'),
        F('y4', 'filed', 'މުއްދަތު ބެލުން: ކުއްޖާ ގެނައިތާ 5 ދުވަހުގެ ތެރޭގައި ހުށަހަޅަންވާނެ؛ ހުށަހެޅިތާ 7 ދުވަހުގެ ތެރޭގައި ކޯޓުން ނިންމަންވާނެ', 'Time limits checked: application within 5 days of taking the child, and the court\'s decision within 7 days of the application', 'crp 89'),
        F('y5', 'filed', 'ކުއްޖާގެ ވެލްފެއަރ ރިޕޯޓެއް ހުށަހެޅުމަށް އެންގުން', 'Child welfare report asked for', 'crp 127'),
        F('y6', 'served', 'މައިންބަފައިންނަށް ނުވަތަ ބެލެނިވެރިންނަށް އެންގުން. ނާންގައި ބެލޭނީ އެސެސްމަންޓު އަމުރެއް އެކަންޏެވެ؛ އޭގެ ސަބަބު ލިޔުން', 'Parents or guardians told. Only an assessment order can be heard without telling them, and the reason is recorded', 'crp 78, 81, 94'),
        F('y7', 'hear', 'މައިންބަފައިންނަށް ނުވަތަ ބެލެނިވެރިންނަށް ޖަވާބުދާރީވުމުގެ ފުރުސަތު ދިނުން', 'Parents or guardians given a chance to answer', 'crp 94'),
        F('y8', 'hear', 'ކުއްޖާގެ ރައުޔު އެހުން (ރައުޔު އުފައްދާ އުމުރެއްގައިނަމަ)', 'The child\'s views heard, where able to form them', 'crp 9'),
        F('y9', 'hear', 'ކުއްޖާގެ މަސްލަހަތު ވަޒަންކުރުން', 'The best-interest factors weighed', 'crp 8'),
        F('y10', 'hear', 'އެސެސްމަންޓު އަމުރެއްނަމަ: އަމުރަކާ ނުލައި ތަހުގީގު އެދެވޭ ގޮތެއްގައި ކުރިއަށް ނުގެންދެވޭނެކަން ސާބިތުވޭތޯ ބެލުން', 'For an assessment order: whether it is shown that the inquiry cannot properly go ahead without one', 'crp 79, 81'),
        F('y11', 'hear', 'ރައްކާތެރިކުރުމުގެ އަމުރެއްނަމަ: ކުއްޖާއަކީ އަޅާލުމާއި ރައްކާތެރިކަން ބޭނުންވާ ކުއްޖެއްތޯއާއި، އުޅެމުންދިޔަ ތަނުގައި ބަހައްޓައިފިނަމަ އިތުރު ގެއްލުމެއް ލިބިދާނެތޯ ބެލުން', 'For a protection order: whether the child needs care and protection, and whether further harm is likely if the child stays where they were living', 'crp 89, 90'),
        F('y12', 'hear', 'ކުއްޖާ ގޭގައި ބަހައްޓައިގެން، ސުޕަވިޒަން އަމުރަކުން ފުދޭތޯ ބެލުން', 'Whether a supervision order, with the child staying at home, is enough', 'crp 93, 97'),
        F('y13', 'hear', 'ވެލްފެއަރ ރިޕޯޓަށް ރިއާޔަތްކުރުން', 'The welfare report considered', 'crp 127'),
        F('y14', 'hear', 'ކުއްޖާ ވަކިކުރާނަމަ: ފުރަތަމަ އާއިލާގެ އެހެން ފަރާތެއް، ދެން ފޮސްޓަރ ފަރާތެއް، އެންމެ ފަހުން އެހެން މަރުކަޒެއް', 'If the child is placed away: another family member first, then a foster carer, a care facility last', 'crp 97'),
        F('y15', 'hear', 'މައިންބަފައިންނާ ބައްދަލުކުރުމުގެ އިންތިޒާމު ބަލައި، ދެފަރާތުގެ ހިޔާލު ހޯދުން', 'Arrangements for contact with the parents looked at, and the parties\' views heard', 'crp 92'),
        F('y16', 'judg', 'އަމުރުގައި ސަބަބާއި، ކުރެވޭނެ ކަންކަމާއި، މުއްދަތު ބަޔާންކުރުން (އެސެސްމަންޓު އަމުރެއްގެ މުއްދަތު 5 ދުވަހަށްވުރެ ދިގެއް ނުވާނެ)', 'The order gives its reasons, what may be done and how long it lasts (an assessment order: no more than 5 days)', 'crp 82, 83, 90, 93'),
        F('y17', 'judg', 'އަމުރުގެ ކޮޕީ މައިންބަފައިންނަށް ދީ، އަމުރުގެ މާނައާއި އިސްތިއުނާފުގެ ހައްގު ކިޔައިދިނުން', 'Parents given a copy, and told what the order means and that they may appeal', 'crp 86, 94'),
        F('y18', 'appeal', 'އެސެސްމަންޓު އަމުރެއްނަމަ: ހަމަވާ ދުވަސް ބެލުން. އިތުރުކުރެވޭނީ އެންމެ ގިނަވެގެން 5 ދުވަހަށް', 'For an assessment order: watch the day it ends. It can be extended by no more than 5 days', 'crp 83, 84'),
        F('y19', 'appeal', 'ސުޕަވިޒަން އަމުރެއްނަމަ: މޮނިޓަރކުރާ ފަރާތުން ކޯޓަށް ރިޕޯޓުކުރޭތޯ ބެލުން', 'For a supervision order: check that the supervising service reports to the court', 'crp 93'),
        *FAM_APPEAL,
    ],
    'fam-paternity': [
        F('q1', 'filed', 'ނަސަބު ސާބިތުކުރަން ނުވަތަ ނަފީކުރަން އެދޭ ސަބަބާއި މައުލޫމާތު', 'What is sought (to prove or deny paternity) and why', 'fam 54'),
        F('q2', 'served', 'މައިންބަފައިން ހާޒިރުކުރުން', 'The parents summoned', 'fam 54'),
        F('q3', 'hear', 'ދަރި ލެއްވުމުގެ އެންމެ ކުރު އަދި އެންމެ ދިގު މުއްދަތު', 'The shortest and longest periods of gestation', 'fam 52'),
        F('q4', 'hear', 'ލިއާންކުރުމަށް އެދޭނަމަ، ޝަރުއީ ގޮތުގެ މަތިން', 'Li\'an, if sought, by the Shari\'a', 'fam 52'),
        F('q5', 'judg', 'ނަސަބާމެދު ނިންމުމާއި ސަބަބު', 'The decision on paternity, with reasons', 'fam 52, 54'),
        *FAM_APPEAL,
    ],
}

# ---------- assemble ----------
def stamp(track, checks):
    """ids unique within the track"""
    seen = set()
    for c in checks:
        if c['id'] in seen:
            raise SystemExit('duplicate id %s in %s' % (c['id'], track))
        seen.add(c['id'])
    return checks


TR = {}
TR['crim-trial'] = {'g': 'crim', 'dv': 'ޖިނާއީ ދައުވާ · އިންކާރުކުރާ މައްސަލަ', 'en': 'Criminal trial · denied',
                    'checks': from_script('charge', 'filed', 'f') + from_script('prelim', 'prelim', 'p') + from_script('s115', 'disc', 'd')
                    + from_script('ptm', 'ptm', 'm') + from_script('trial', 'trial', 't') + from_script('judg', 'judg', 'j') + from_script('appeal', 'appeal', 'a')}
TR['crim-adm'] = {'g': 'crim', 'dv': 'ޖިނާއީ ދައުވާ · އިއުތިރާފުވާ މައްސަލަ (އަވަސް ނިޔާ)', 'en': 'Criminal trial · admitted (expedited)',
                  'checks': from_script('charge', 'filed', 'f') + from_script('prelim', 'prelim', 'p') + from_script('exp', 'trial', 'x')
                  + from_script('judg', 'judg', 'j') + from_script('appeal', 'appeal', 'a')}
for k in ORDER_STAGES:
    P = rules['PROC'][k]
    TR['ord-' + k] = {'g': 'ord', 'dv': DV.get(P['en']) or P['dv'], 'en': P['en'], 'checks': from_proc(k)}
# Contempt (Chapter 8 of the Courts Act as Law 27/2026 replaced it): appeal to the higher court under s.88
TR['ord-contempt']['checks'][-1] = {'id': 'ap1', 'stage': 'appeal', 'dv': 'މަތީ ކޯޓަށް އާންމު އުސޫލުން އިސްތިއުނާފުކުރުމުގެ ހައްގު ފަރާތަށް އެންގުން',
    'en': 'He is told he may appeal to the higher court under the general rules', 'cite': 'ކޯޓުތަކުގެ ގާނޫނު 88؛ ގާނޫނު 198-3',
    'cite_en': 'Judicature Act 88; CrPC 198-3', 'refs': [['ja', '88'], ['crpc', '198-3']]}
TR['ord-civorder'] = {'g': 'ord', 'dv': 'މަދަނީ ކޯޓު އަމުރު', 'en': 'Civil court order', 'checks': CIVORD}
for t, dv, en in (('small', 'ކުދި މައްސަލަތަކުގެ ޓްރެކް', 'small claims'), ('fast', 'އަވަސްނިޔާގެ ޓްރެކް', 'fast track'), ('multi', 'ބޮޑެތި މައްސަލަތަކުގެ ޓްރެކް', 'multi-track')):
    TR['civ-' + t] = {'g': 'civ', 'dv': 'މަދަނީ ދައުވާ · ' + dv, 'en': 'Civil claim · ' + en,
                      'checks': CIV_FILED + CIV_SERVED + CIV_REPLY + CIV_HEAR + CIV_TRACK[t] + CIV_EVID + CIV_JUDG + CIV_APPEAL}
TR['civ-default'] = {'g': 'civ', 'dv': 'މަދަނީ ދައުވާ · ގައިރު ހާޒިރުގައި ހުކުމް', 'en': 'Civil claim · judgment in default',
                     'checks': CIV_FILED + CIV_SERVED + CIV_DEFAULT_REPLY + CIV_JUDG + CIV_APPEAL}
TR['civ-admit'] = {'g': 'civ', 'dv': 'މަދަނީ ދައުވާ · ދައުވާއަށް އެއްބަސްވުން', 'en': 'Civil claim · admitted',
                   'checks': CIV_FILED + CIV_SERVED + CIV_ADMIT_REPLY + CIV_JUDG + CIV_APPEAL}
TR['civ-summary'] = {'g': 'civ', 'dv': 'މަދަނީ ދައުވާ · ޝަރީއަތް ނުހިންގާ ނިންމުން', 'en': 'Civil claim · decided without trial',
                     'checks': CIV_FILED + CIV_SERVED + CIV_REPLY + CIV_SUMMARY + CIV_JUDG + CIV_APPEAL}
# A sale or a gift of land or a building: filed as an uncontested matter (Civil Procedure Act Ch.15). Drafts until the magistrate approves them.
XFER_FILED = [
    F('x1', 'filed', 'ފޯމުގައި، އެދޭ ގޮތާއި، އެކަމުގެ ސަބަބާއި، ގާނޫނީ އަސާސް ބަޔާންކޮށްފައިވޭތޯ', 'The form states what is asked, why, and the law it rests on', 'cpa 169'),
    F('x2', 'filed', 'ރަޖިސްޓަރީގައި އޮތީ ދޭ ނުވަތަ ވިއްކާ ފަރާތުގެ ނަމުގައިކަން، އަދި އެހެން ހިއްސާދާރަކު ހުރިތޯ ބެލުން', 'The registry is in the name of the person selling or giving; any other co-owner is known', 'tra 1; cpa 81'),
    F('x3', 'filed', 'ބަންޑާރަ ގޯއްޗެއްތޯ، އަމިއްލަ ގޯއްޗެއްތޯ، ފްލެޓެއްތޯ، ކައުންސިލުގެ ލިޔުމުން ކަށަވަރުކުރުން', 'State plot, private plot or flat: confirmed from the council\'s paper', 'land 19, 25'),
    F('x4', 'filed', 'ކޯޓަށް ނާދެވޭ ފަރާތަކުން އެހެން މީހަކު ކަނޑައަޅާފައިވާނަމަ، އެ ލިޔުމުގައި ސޮއިކުރި މީހުންނާއި ހެކިން ބެލުން', 'If someone comes in a party\'s place: the signed paper and its witnesses checked', 'tra 1'),
]
XFER_SERVED = [
    F('x5', 'served', 'އަނެއް ފަރާތަށާއި، އިއުތިރާޒުކުރުމުގެ ހައްގު އޮތް ހުރިހާ މީހުންނަށް އެންގުން (ޖަވާބަށް 14 ދުވަސް)', 'The other side, and everyone with a right to object, told (14 days to answer)', 'cpa 81, 170'),
    F('x6', 'served', 'އާންމުކޮށް އިއުލާންކޮށް، ލިބުނު އިއުތިރާޒުތައް ރެކޯޑުކުރުން (މަސައްކަތު 7 ދުވަސް: ސިވިލް ކޯޓުގެ ގޮތް)', 'Public announcement made and any answers recorded (7 working days: the Civil Court\'s rule)', 'ccr 107'),
]
XFER_COMMON = [
    F('x11', 'hear', 'ރަހުނާއި، ކުއްޔަށް ދީފައި އޮތުމާއި، ސާބިތުވެފައިވާ ދަރަނިތަކާއި، އެހެން މައްސަލަތައް ބެލުން', 'Mortgage, lease, proved debts and other cases about the place looked at', 'ccr 107, 108'),
    F('x12', 'hear', 'ދެފަރާތުގެ އެދުމާއި ގަބޫލުވުން، މަޖިލީހުގައި އެމީހުންގެ ބަހުން އަޑުއަހައި މަހުޒަރުގައި ޖެހުން', 'Both sides say in court, in their own words, that they ask and accept; written in the record', 'tra 1'),
    F('x13', 'hear', 'ހިލާފެއް އުފެދިއްޖެނަމަ: އާންމު ދައުވާއެއްގެ ގޮތުގައި ބަލަންޖެހޭތޯ ނިންމައި، ދެފަރާތަށް އެންގުން', 'If a dispute comes up: decide whether it goes on as an ordinary claim, and tell the parties', 'cpa 172, 175'),
]
XFER_END = [
    F('x14', 'judg', 'ނިންމުމުގައި: ތަން، ދެފަރާތް، ޝަރުތުތައް ފުރިހަމަވި ގޮތް، އަދި ސަބަބު', 'The decision states the place, the two sides, how each condition is met, and the reasons', 'cpa 260, 265'),
    F('x15', 'judg', 'ޝަރީއަތް ނިމުމާއެކު، ދެފަރާތަށް ރިޕޯޓު ދިނުން', 'The report given to both sides as soon as the case ends', 'tra 3; cpa 269'),
    F('x16', 'judg', 'ރަޖިސްޓަރީ ބަދަލުކުރުމަށް ކައުންސިލަށް ލިޔުން ފޮނުވުން', 'The paper sent to the council, to change the registry', 'land 24'),
    F('x17', 'appeal', 'އިސްތިއުނާފުގެ ހައްގާއި މުއްދަތު އެންގުން (30 ދުވަސް)', 'Told of the right to appeal and the period (30 days)', 'cpa 283'),
]
XFER_SALE = [
    F('x7', 'filed', 'ބަންޑާރަ ގޯއްޗެއްނަމަ: ވިއްކުމުގެ ކުރިން، އޭގެ ބިން ގަނެފައިވޭތޯ ބެލުން', 'A State plot: its land was bought before the sale', 'land 16, 18'),
    F('x8', 'hear', 'ވިއްކާ މީހާއާއި، އޭނާ ޝަރުއީގޮތުން ބަލަންޖެހޭ މީހުންނަށް، ދިރިއުޅޭނެ އެހެން ތަނެއް ހަގީގަތުގައިވެސް އޮތްކަން ކަށަވަރުކުރުން', 'The seller, and those the seller must by law support, really have another place to live', 'land 18, 19'),
    F('x9', 'hear', 'ގަންނަ ފަރާތަކީ ދިވެއްސެއް ނުވަތަ 100% ދިވެހި ކުންފުންޏެއްކަން ބެލުން', 'The buyer is Maldivian, or a 100% Maldivian body', 'land 18, 19'),
    F('x10', 'hear', 'އަގާއި، ވިއްކާ ފަރާތުން ދައްކަންޖެހޭ 15% ޓެކްސް، ނުވަތަ އިސްތިސްނާ ބެލުން', 'The price, and the 15% tax the seller pays, or an exemption', 'land 18, 19'),
]
XFER_GIFT = [
    F('x7', 'hear', 'ލިބޭ ފަރާތަކީ 17(ހ) ނުވަތަ (ށ) ގައިވާ މީހެއްކަން، އަދި ދިވެއްސެއްކަން ބެލުން', 'The receiver is someone in s.17(ހ) or (ށ), and Maldivian', 'land 17'),
    F('x8', 'hear', 'ދޭ މީހާއާއި، އޭނާ ޝަރުއީގޮތުން ބަލަންޖެހޭ މީހުންނަށް، ދިރިއުޅޭނެ އެހެން ތަނެއް އޮތްކަން ކަށަވަރުކުރުން', 'The giver, and those the giver must by law support, have another place to live', 'land 17'),
    F('x9', 'hear', '17(ހ) ގައިވާ އެހެން މީހުންގެ ބިމުގެ ތަނަވަސްކަން ނުވަތަ އެއްބަސްވުން ބެލުން. ބިމެއް ނެތް ކުއްޖަކު އިއުތިރާޒުކުރާކަމަށް ބެލެވޭ', 'The others in s.17(ހ) have enough land, or do not object; a child without land is treated as objecting', 'land 17; ccr 105, 106'),
    F('x10', 'hear', 'ބަންޑާރަ ގޯއްޗެއްނަމަ: ބެލުން ޝަރުތުކޮށްގެން ދެނީ ނޫންކަން ކަށަވަރުކުރުން', 'A State plot: it is not given on condition of being cared for', 'land 20'),
]
TR['civ-sale'] = {'g': 'civ', 'dv': 'ބިމާއި އިމާރާތް ވިއްކުން', 'en': 'Sale of land or a building', 'unrev': True,
                  'checks': XFER_FILED + XFER_SALE[:1] + XFER_SERVED + XFER_SALE[1:] + XFER_COMMON + XFER_END}
TR['civ-gift'] = {'g': 'civ', 'dv': 'ހިބައިން ދިނުން', 'en': 'Gift of land or a building (hiba)', 'unrev': True,
                  'checks': XFER_FILED + XFER_SERVED + XFER_GIFT + XFER_COMMON + XFER_END}
XFER_WILL = [
    F('x7', 'filed', 'މިއީ ވަސިއްޔަތެއް ކުރުމަކަށްތޯ، ތަންފީޒުކުރުމަކަށްތޯ، ނުވަތަ އަނބުރާ ގެންދިއުމަކަށްތޯ ބެލުން', 'Whether this is to make a will, to carry one out, or to take one back', 'cpa 169; land 17'),
    F('x8', 'filed', 'ތަންފީޒުކުރުމަކަށްނަމަ: މަރުވިތާ 60 ދުވަހުގެ ތެރޭގައި ދައުވާ ހުށަހަޅާފައިވޭތޯ ބެލުން', 'To carry out a will: the claim was filed within 60 days of the death', 'cpa 68'),
    F('x9', 'hear', 'ލިބޭ ފަރާތަކީ 17 ވަނަ މާއްދާގައިވާ މީހެއްކަން، އަދި ދިވެއްސެއްކަން ބެލުން (ބިމެއް ނުވަތަ އިމާރާތެއްނަމަ)', 'For land or a building: the receiver is someone in s.17, and Maldivian', 'land 17'),
    F('x10', 'hear', 'ވަސިއްޔަތުން ދެނީ މުޅި މުދަލުގެ 1/3 އަށްވުރެ ގިނަތޯ ބެލުން؛ ގިނަނަމަ ވާރިސުންގެ އިއުތިރާޒެއް އޮތްތޯ އެހުން', 'Whether the will gives more than one-third of all the property; if so, whether any heir objects', 'land 17; cpa 172'),
    F('x18', 'hear', '17 ވަނަ މާއްދާގެ ދަށުން އިއުތިރާޒުކުރުމުގެ ހައްގު އޮތް އެންމެންގެ ބަސް ހޯދުން (ނުކިޔާ ހުރުމަކީ އެއްބަސްވުމެއް ނޫން)', 'The word of everyone who may object under s.17 obtained (silence is not consent)', 'land 17; ccr 105, 106'),
]
XFER_SWAP = [
    F('x7', 'filed', 'ދެ ތަނުގެ ރަޖިސްޓަރީ ހުށަހެޅިފައިވާކަމާއި، ދެ ތަނުގެ ހުރިހާ ހިއްސާދާރުން އެނގޭކަން', 'The registry of both places is filed, and every co-owner of both is known', 'tra 1; cpa 81'),
    F('x8', 'served', 'ރަޖިސްޓަރީ ދިން ފަރާތުގެ އިއުތިރާޒެއް ނެތްކަމުގެ ލިޔުން، ނިންމުމުގެ ކުރިން ހޯދުން', 'The registry office\'s paper of no objection obtained before the decision', 'tra 1; ccr 109'),
    F('x9', 'hear', 'ދެ ތަނުގެ ބޮޑުމިނާއި، ބާވަތާއި، އިމާރާތްތަކާއި، އަގުގެ ތަފާތު ބެލުން (ތަފާތަށް ފައިސާ ދެނީތޯ އެހުން)', 'The size, kind, buildings and value of the two places compared (ask whether money is paid for the difference)', 'land 2'),
    F('x10', 'hear', 'ދެ ފަރާތުންވެސް އަނެއްކާގެ ތަން، އެ ހުރި ގޮތަކަށް ގަބޫލުކުރާކަން މަޖިލީހުގައި އެހުން', 'Each owner says in court that they take the other place as it stands', 'tra 1'),
]
XFER_DIV = [
    F('x7', 'filed', 'ކުރީގެ ވެރިމީހާ މަރުވެފައިވާނަމަ: ތަރިކަ ނިމި، ރަޖިސްޓަރީ ވާރިސުންގެ ނަމުގައި އޮތްތޯ ބެލުން', 'If the earlier owner has died: the estate is finished and the registry is in the heirs\' names', 'land 15; ccr 100'),
    F('x8', 'filed', 'އިންތަކާއި، މިންތަކާއި، ކޮންމެ ބަޔަކަށް ވަންނަ މަގު ދައްކުވައިދޭ ޗާޓު ހޯދުން', 'The chart obtained: limits, measurements and the way into each part', 'ccr 102'),
    F('x9', 'hear', 'ޗާޓު ކޮންމެ ބެހެނިވެރިއަކަށް ދައްކައި، އެމީހެއްގެ ބަސް ހޯދުން', 'The chart shown to every owner, and the word of each obtained', 'ccr 101, 102'),
    F('x10', 'hear', 'އެއްބަސްވާނަމަ އެ ގޮތަކަށް؛ ނުވާނަމަ، ސަބަބާއެކު ކޯޓުން ކަނޑައެޅުން', 'If they agree, as agreed; if not, the court decides and gives its reasons', 'ccr 101'),
    F('x18', 'hear', 'ކަނޑައެޅި މިންގަނޑަށްވުރެ ކުޑަ ބައެއް އެބައޮތްތޯ، އަދި ކޮންމެ ބަޔަކަށް މަގެއް އޮތްތޯ ބެލުން', 'Whether any part is smaller than the size set, and whether each part has a way in', 'land 15'),
]
for k, own, dv, en in (('will', XFER_WILL, 'ވަސިއްޔަތް', 'Will (wasiyya)'), ('swap', XFER_SWAP, 'ލާޖެއްސުން (ދެ ތަން ބަދަލުކުރުން)', 'Swap of two places (lajessun)'), ('divide', XFER_DIV, 'ގޯތި ބައިކުރުން', 'Division of a plot among its owners')):
    st = lambda *z: [c for c in own if c['stage'] in z]
    TR['civ-' + k] = {'g': 'civ', 'dv': dv, 'en': en, 'unrev': True,
                      'checks': [dict(c) for c in XFER_FILED + st('filed') + (XFER_SERVED[:1] if k == 'divide' else XFER_SERVED) + st('served') + st('hear') + XFER_COMMON + XFER_END]}
FAM['fam-divproof'] = [
    F('d1', 'filed', 'ވަރިކުރި، ނުވަތަ އެ އިބާރާތް ބުނެވުނު ތާރީހާއި، ތަނާއި، ބުނެވުނު ބަސް', 'When, where and in what words the divorce was given', 'mcr 84; freg 37, 38'),
    F('d2', 'filed', 'ހުށަހަޅަނީ އެ ކާވެނީގެ ފިރިމީހާ ނުވަތަ އަންހެންމީހާކަން ބެލުން (ވާރިސަކަށް ނުހުށަހެޅޭ)', 'The person filing is the husband or the wife of that marriage (an heir cannot)', 'mcr 84; freg 37'),
    F('d3', 'served', 'އަނެއް ފަރާތަށް އެންގުން. މިއީ ފުރަތަމަ ގިންތީގެ މައްސަލައެއްކަން ފާހަގަކުރުން', 'The other side told. Marked as a first-category (urgent) case', 'mfr 40'),
    F('d4', 'hear', 'އެންމެ ފުރަތަމަ އަޑުއެހުމުގައި، މި މައްސަލަ އަނބުރާ ނުގެންދެވޭނެކަން، އަދި ކޯޓުން ބޭރުން ސުލްހައެއް ނުވެވޭނެކަން ކިޔައިދިނުން', 'Told that this case cannot be withdrawn, nor settled outside court', 'mfr 42, 75'),
    F('d5', 'hear', 'އިބާރާތް: ސާފު ބަހެއްތޯ، ކުރިއަށް އޮތް ކަމަކާ ގުޅުވައިފައިތޯ، އަދި ކިހާފަށަކުންތޯ (އެއްފަށެއްގެ ގޮތުގައި ބެލެވޭނީ)', 'The words: plain or not, tied to a future event or not, and how many times (counted as one)', 'fam 29'),
    F('d6', 'hear', 'އަނެއް ފަރާތުގެ އިއުތިރާފު ނުވަތަ އިންކާރު ރެކޯޑުކުރުން', 'The other side\'s admission or denial recorded', 'mfr 60'),
    F('d7', 'hear', 'އިންކާރުކުރާނަމަ: ހެކިންގެ ހެކިބަހާއި، މެސެޖާއި، ލިޔުން ބެލުން', 'If denied: witnesses, messages and papers heard and looked at', 'mfr 60'),
    F('d8', 'hear', 'އިއްދަ ފެށުނު ދުވަހާއި، އިއްދައިގެ ހަރަދާއި، ކުދިންގެ ހަރަދު ބެލުން', 'The day the waiting period began, its maintenance, and the children\'s maintenance looked at', 'mcr 88, 92'),
    F('d9', 'judg', 'ވަރި ހިނގި ދުވަހާއި، އެއީ ރުޖޫއަކުރެވޭ ވަރިއެއްތޯ، ނިންމުމުގައި ބަޔާންކުރުން', 'The decision states the day of the divorce and whether it can be taken back', 'fam 26, 29; mfr 76'),
    F('d10', 'judg', 'ކޯޓަށް ލަސްވެގެން އެންގުމުގެ ޖޫރިމަނާއެއް އެބައޮތްތޯ، އަދި ހުއްދަ ނެތި ކޯޓުން ބޭރުގައި ވަރިކުރިތޯ ބެލުން', 'Whether there is a fine for telling the court late, or for divorcing outside court without permission', 'mcr 84'),
    F('d11', 'judg', 'ވަރީގެ ސެޓުފިކެޓު: 7 ދުވަހުގެ ތެރޭގައި އެދެން، 10 ދުވަހުގެ ތެރޭގައި ދޫކުރުން', 'Divorce certificate: asked for within 7 days, issued within 10', 'mcr 87'),
    F('d12', 'judg', 'ވަރީގެ ދަފްތަރުގައި ޖެހުން', 'Entered in the divorce register', 'mcr 86'),
    *FAM_APPEAL,
]
FAM['fam-ruju'] = [
    F('r1', 'filed', 'ރުޖޫއަކުރުމުގެ ފޯމު، އިއްދަ ނިމުމުގެ ކުރިން، ކޯޓަށް ވަގުތު ލިބޭނެހެން ހުށަހަޅާފައިވޭތޯ ބެލުން', 'The ruju form was filed before the waiting period ends, leaving the court time', 'mcr 89, 90'),
    F('r2', 'filed', 'އެއީ ރަޖުއީ ވަރިއެއްކަން ބެލުން (24، 27، 28 ގެ ދަށުން ހިނގި ވަރިއެއް ނޫންކަން)', 'It is a divorce that can be taken back (not one under ss.24, 27 or 28)', 'fam 26; mcr 89'),
    F('r3', 'served', 'އަނެއް ފަރާތް، އިއްދަ ނިމުމުގެ ކުރިން ހާޒިރުކުރުން', 'The other side brought to court before the waiting period ends', 'mcr 90'),
    F('r4', 'hear', 'އަންހެންމީހާގެ ބަސް އެހުން. އެއްބަސްނުވާނަމަ، އެއީ މަގުބޫލު ޝަރުއީ ސަބަބެއްތޯ ބެލުން', 'The wife heard. If she objects, whether it is for a good Sharia reason', 'fam 26'),
    F('r5', 'hear', 'ގާނޫނާ ހިލާފަށް ވަރިކުރުމުގެ ޖޫރިމަނާއެއް ކަނޑައަޅާފައިވާނަމަ، އެ ދައްކާފައިވޭތޯ ބެލުން', 'If a fine was ordered for an unlawful divorce, that it has been paid', 'mcr 91'),
    F('r6', 'hear', 'އިއްދައިގެ ހަރަދާއި، ކުދިންގެ ހަރަދާމެދު ގޮތެއް ނިންމުން (ނުދެއްކުމަކީ ރުޖޫއައަށް ހުރަހެއް ނޫން)', 'Waiting-period and children\'s maintenance decided (its being unpaid does not stop ruju)', 'mcr 91, 92'),
    F('r7', 'judg', 'ރުޖޫއަކުރި ކާވެނީގެ މައުލޫމާތު، ކާވެނީގެ ރެޖިސްޓްރާރަށް ފޮނުވުން', 'The information sent to the marriage registrar', 'fam 26'),
    F('r8', 'judg', 'ރުޖޫއަކުރެވޭކަށް ނެތްނަމަ: އާ ކާވެންޏެއްގެ މަގު ކިޔައިދިނުން', 'If ruju is not possible: the way of a new marriage explained', 'fam 26'),
    *FAM_APPEAL,
]
FAM['fam-guardian'] = [
    F('b1', 'filed', 'ކުއްޖާގެ އުމުރާއި، މުދަލާއި، ގާނޫނީ ބަލަދުވެރިޔަކަށް އެދޭ ސަބަބު', 'The child\'s age and property, and why a legal guardian is asked for', 'fam 47, 48'),
    F('b2', 'filed', 'ޝަރުއީ ބަލަދުވެރިން، ތަރުތީބުން ބަލައި، އެއްވެސް މީހަކު ނެތްކަން ކަށަވަރުކުރުން', 'The Sharia guardians gone through in order, and that there is none', 'fam 48; freg 67, 70'),
    F('b3', 'served', 'މަންމައާއި، ގާތް ތިމާގެ މީހުންނަށް އެންގުން', 'The mother and near relatives told', 'fam 51; freg 69'),
    F('b4', 'hear', 'ހަތަރު ޝަރުތު: މުސްލިމެއްކަން، ބާލިގުކަން، ބުއްދިހަމަކަން، އަމާނާތްތެރިކަން', 'The four conditions: Muslim, of age, of sound mind, trustworthy', 'fam 49'),
    F('b5', 'hear', 'ކުއްޖާގެ މަސްލަހަތު: އުމުރާއި، އެމީހެއްގެ އަޚްލާގާއި، ގާތްކަމާއި، ކުރިން މުދަލާމެދު އަމަލުކުރި ގޮތް', 'The child\'s interest: age, the person\'s character and closeness, and past dealings with the property', 'freg 68; crp 8'),
    F('b6', 'hear', 'ނިންމޭ ވަރުގެ ކުއްޖެއްނަމަ، ކުއްޖާ އެދޭ ފަރާތް އެހުން', 'If the child can judge well: whom the child would choose', 'freg 68; crp 9'),
    F('b7', 'judg', 'އަމުރުގައި ޝަރުތުތައް: މުދާ ވިއްކުމާއި، ދިނުމާއި، ރަހުނުކުރުމަށް ކޯޓުގެ ހުއްދަ ހޯދުން', 'The order\'s limits: the court\'s permission before property is sold, given or mortgaged', 'fam 50; freg 69'),
    F('b8', 'judg', 'މަހަކު 1,000 ރުފިޔާއަށްވުރެ ގިނައިން ހަރަދުކުރުމަށް ކޯޓުގެ ހުއްދަ ހޯދަންޖެހޭކަން ކިޔައިދިނުން', 'Told that spending over MVR 1,000 a month needs the court\'s permission', 'freg 69'),
    *FAM_APPEAL,
]
FAMDV = {'fam-divproof': ('ވަރި ސާބިތުކުރުން، ނުވަތަ ވަރިއާމެދު ޝައްކެއް', 'Proof of a divorce, or a doubt about one'),
         'fam-ruju': ('ކާވެނި ރުޖޫއަކުރުން', 'Going back to the marriage (ruju)'),
         'fam-guardian': ('ގާނޫނީ ބަލަދުވެރިޔަކު އައްޔަނުކުރުން', 'Appointing a legal guardian'),
         'fam-talaq': ('ވަރިކުރުން · ފިރިމީހާ ހުށަހަޅާ (23)', 'Divorce · husband\'s application (s.23)'),
         'fam-wife': ('ވަރިވުން · އަނބިމީހާ ހުށަހަޅާ (24)', 'Divorce · wife\'s application (s.24)'),
         'fam-khul': ('ޚުލްއު ވަރި (27)', 'Khul\' (s.27)'),
         'fam-fasakh': ('ކާވެނި ފަސްޚުކުރުން (28)', 'Fasakh (s.28)'),
         'fam-custody': ('ހަޟާނަތާއި ބައްދަލުކުރުން', 'Custody and access'),
         'fam-maint': ('ޚަރަދު (ނަފަގާ)', 'Maintenance (nafaqa)'),
         'fam-marriage': ('ކާވެނި · ހާކިމުގެ ވަލީ (9)', 'Marriage · hakim\'s wali (s.9)'),
         'fam-paternity': ('ނަސަބު', 'Paternity'),
         'fam-childprot': ('ކުޑަކުދިން ރައްކާތެރިކުރުމުގެ އަމުރު', 'Child protection order'),
         'fam-domviol': ('ގެވެށި އަނިޔާއިން ރައްކާތެރިކުރުމުގެ އަމުރު', 'Domestic violence protection order')}
for k, checks in FAM.items():
    TR[k] = {'g': 'fam', 'dv': FAMDV[k][0], 'en': FAMDV[k][1], 'unrev': True, 'checks': checks}

# ---------- the gazette's procedure rules for magistrate courts, cited beside the Acts ----------
# (added to the citations only: the checks themselves do not change)
FAM_FILED = 'mfr 18, 19, 20, 22'
FAM_SERVED = 'mfr 25, 27, 37, 38'
FAM_RECON = 'mfr 47, 49, 50, 51, 54'
FAM_JUDG = 'mfr 76, 77, 78'
EXTRA = {
    'fam-*': {'t1': FAM_FILED, 'w1': FAM_FILED, 'k1': FAM_FILED, 'z1': FAM_FILED, 'u1': FAM_FILED, 'n1': FAM_FILED, 'g1': FAM_FILED, 'q1': FAM_FILED,
              't2': FAM_SERVED, 'w2': FAM_SERVED, 'z3': FAM_SERVED, 'u2': FAM_SERVED, 'n2': FAM_SERVED, 'q2': FAM_SERVED,
              't3': FAM_RECON, 't4': FAM_RECON, 't5': FAM_RECON, 'w3': FAM_RECON,
              'x2': 'mfr 71, 72', 'n3': 'mfr 71, 72', 'x3': 'mfr 52, 53', 'u3': 'mfr 52, 53', 'u7': 'mfr 52, 53',
              'w4': 'mfr 60, 62', 'z4': 'mfr 60, 62', 'g3': 'mfr 60, 62',
              't6': FAM_JUDG, 'w5': FAM_JUDG, 'k3': FAM_JUDG, 'z5': FAM_JUDG, 'u8': FAM_JUDG, 'n5': FAM_JUDG, 'g4': FAM_JUDG, 'q5': FAM_JUDG,
              'p1': 'mfr 80, 81'},
    'fam-marriage': {'g1': 'mcr 71, 72; freg 19', 'g4': 'mcr 72; freg 19'},
    'fam-talaq': {'t1': 'freg 36', 't3': 'freg 40, 41, 42', 't4': 'freg 40, 41, 42', 't5': 'freg 73'},
    'fam-wife': {'w1': 'freg 36', 'w3': 'freg 40, 41, 42, 73'},
    'fam-khul': {'k1': 'freg 45', 'k3': 'freg 46'},
    'fam-fasakh': {'z1': 'freg 47, 48, 49', 'z4': 'freg 52'},
    'fam-maint': {'n1': 'freg 50, 53', 'n3': 'freg 56', 'n4': 'freg 51, 52, 57', 'n5': 'freg 54, 55'},
    'fam-custody': {'u3': 'freg 59, 60', 'u4': 'freg 61', 'u7': 'freg 68', 'u8': 'freg 61, 62, 63, 65'},
    'fam-paternity': {'q3': 'freg 71, 72'},
    'civ-*': {'f5': 'mcr 9, 11, 12', 's1': 'mcr 27, 28, 30, 31, 32, 37', 'r6': 'mcr 40, 46, 47',
              'h1': 'mcr 48, 49, 50', 'j3': 'mcr 51, 52', 'j5': 'mcr 54'},
    'ord-remand': {'o1': 'mcr 20, 21'},
    'ord-order': {'o4': 'mcr 17, 18', 'o6': 'mcr 19'},
    'ord-civorder': {'c5': 'mcr 17, 18, 19'},
}
# judgment within 30 days of the last hearing (criminal has it in t10); the attachment syllabus asks for it in every kind of case
for k, t in TR.items():
    if k.startswith('civ-') or (k.startswith('fam-') and k not in ('fam-childprot', 'fam-domviol')):
        at = next(i for i, c in enumerate(t['checks']) if c['stage'] == 'judg')
        t['checks'].insert(at, dict(C('j30', 'judg', 'އެންމެ ފަހުގެ އަޑުއެހުމުން 30 ދުވަހުގެ ތެރޭގައި ހުކުމްކޮށް، އެދުވަހު ސޮއިކޮށް، ނިމުނު ގޮތް ދެފަރާތަށް ދިނުން',
            'Judgment given within 30 days of the last hearing, signed that day, and the outcome handed to both sides',
            'cpa 259, 269; mcr 54' if k.startswith('civ-') else 'mfr 76, 81; mcr 54'), soft=True))

for k, t in TR.items():
    for pat, add in EXTRA.items():
        if pat == k or (pat.endswith('*') and k.startswith(pat[:-1])):
            for c in t['checks']:
                spec = add.get(c['id'])
                if not spec: continue
                if cite_dv(spec) in (c['cite'] or '').split('؛ '): continue   # a check object shared by several tracks is stamped once
                for r in refs_of(spec):
                    if r not in c['refs']: c['refs'].append(r)
                c['cite'] = (c['cite'] + '؛ ' if c['cite'] else '') + cite_dv(spec)
                c['cite_en'] = (c.get('cite_en', '') + '; ' if c.get('cite_en') else '') + cite_en(spec)

for k, t in TR.items():
    stamp(k, t['checks'])

# which tracks each case type may use; the first is the default
TYPE_TRACKS = {
    'trial': ['crim-trial', 'crim-adm'],
    'remand': ['ord-remand'], 'bail': ['ord-bail'], 'review': ['ord-review'], 'order': ['ord-order'], 'habeas': ['ord-habeas'],
    'property': ['ord-property'], 'nocase': ['ord-nocase'], 'ptm': ['ord-ptm'], 'contempt': ['ord-contempt'], 'civorder': ['ord-civorder'],
    'civil': ['civ-fast', 'civ-small', 'civ-multi', 'civ-default', 'civ-admit', 'civ-summary'],
    'sale': ['civ-sale'], 'gift': ['civ-gift'], 'will': ['civ-will'], 'swap': ['civ-swap'], 'divide': ['civ-divide'],
    'inherit': ['civ-fast', 'civ-small', 'civ-multi', 'civ-default', 'civ-admit', 'civ-summary'],
    # two applications: the husband's (Family Act s.23) and the wife's (s.24, s.28); either may ask for khul' (Family Regulation art. 45)
    'divh': ['fam-talaq', 'fam-khul'], 'divw': ['fam-wife', 'fam-fasakh', 'fam-khul'],
    'custody': ['fam-custody', 'fam-guardian'], 'maint': ['fam-maint'], 'marriage': ['fam-marriage'], 'paternity': ['fam-paternity'], 'divproof': ['fam-divproof', 'fam-ruju'],
    'childprot': ['fam-childprot'], 'domviol': ['fam-domviol'],
}
out = {'version': 1, 'tracks': TR, 'types': TYPE_TRACKS}
with open(os.path.join(app, 'proc.json'), 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
print({k: len(v['checks']) for k, v in TR.items()})
