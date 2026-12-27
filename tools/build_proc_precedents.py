"""Link precedents to the procedure steps: app/proc-prec.json.

Each step in app/proc.json cites law sections in its refs (["crpc","107"], ["cpa","58"], ...).
This finds the Supreme Court and High Court judgments in the precedent lists whose headnotes
(or keywords) cite the same section of the same law, and records which headnote sentence does so.
The app shows those as the step's leading cases, with that sentence as the rule.

Out: {"built": date, "crim": {"crpc:107": [[id, hn index], ...]}, "civ": {...}, "tracks": {track: {"crim"|"civ": [[id, hn], ...]}}}
Lists are ranked: checked list first, Supreme Court before High Court, newer first.
Judgments marked set aside are left out. Run after build_precedents (tools/sync_saeedlex.py does both).
"""
import json
import re
from datetime import date
from pathlib import Path

DOT = str.maketrans({"ޢ": "އ", "ޙ": "ހ", "ޤ": "ގ", "ޠ": "ތ", "ޞ": "ސ", "ޘ": "ސ", "ޟ": "ޒ", "ޛ": "ޒ", "ޡ": "ޒ", "ޜ": "ޒ", "ޥ": "ވ"})
IJ = r"އިޖ[ުް]?ރާއ[ަާ]ތުގެ\s*"
# law key -> pattern on the undotted text. Only laws whose section numbers the steps cite, plus the Constitution.
LAWS = [
    ("const", r"ގާނޫނުއަސާސީ"),
    ("crpc", r"ޖިނާއީ\s*" + IJ + r"ގާނޫނު"),
    ("reg", r"ޖިނާއީ\s*" + IJ + r"ގަވާއިދު"),
    ("cpa", r"މަދަނީ\s*" + IJ + r"ގާނޫނު"),
    ("ja", r"ކޯޓުތަކުގެ\s*ގާނޫނު"),
    ("4-2000", r"އާއިލާ\s*ގާނޫނު"),
    ("19-2019", r"ކުޑަކުދިންގެ\s*ހައްގުތައް\s*ހިމާޔަތްކުރުމުގެ\s*ގާނޫނު"),
    ("pc", r"ޖިނާއީ\s*ހަމަތައް\s*ބަޔާންކުރ(?:ުމުގެ|ާ)\s*ގާނޫނު"),
]
# the regulation the steps cite (2021-SC-REG-01) took effect in 2021: earlier judgments cite another numbering
SINCE = {"reg": 2021, "crpc": 2017, "cpa": 2022}
# the curated lists' headnotes are in English: "Courts Act 22/2010 s.66", "CPA ss. 57 and 58", "Constitution art. 49"
LAWS_EN = [
    ("const", r"Constitution"),
    ("crpc", r"Criminal Procedure (?:Act|Code)|CrPC"),
    ("reg", r"Criminal (?:Trial )?Procedure Regulation"),
    ("cpa", r"Civil Procedure Act|\bCPA\b"),
    ("ja", r"(?:Courts|Judicature) Act(?! 4/2011)"),
    ("4-2000", r"Family Act"),
    ("19-2019", r"Child Rights Protection Act"),
    ("pc", r"Penal Code"),
]
SEC = re.compile(r"(\d+)\s*ވަނަ\s*މާއްދާ|\b(?:ss?|arts?|sections?|reg)\.?\s*(\d+)((?:\s*(?:,|and|&)\s*\d+(?![/\d]))*)")
SAME = re.compile(r"އެ\s*(ގާނޫނު|ގަވާއިދު)")
# the Constitution articles each kind of case turns on (shown for the whole list, not one step)
TRACK_CONST = {
    "crim": ["42", "51", "52", "53"],
    "ord-remand": ["45", "46", "48", "49"], "ord-review": ["45", "48", "49"], "ord-bail": ["49"],
    "ord-habeas": ["45", "46", "48"], "ord-order": ["41", "46"], "ord-arrest": ["45", "46"], "ord-search": ["47"], "ord-property": ["47"],
    "civ": ["42"], "fam": ["42"],
}
# chosen by hand: no judgment in the lists is on these orders themselves, and a search by section finds only
# judgments on appeal time limits. [2026] SC 06 is on the child's best interests (Act 19/2019 s.8) in a custody case.
# fam-domviol: the High Court judgments on orders under Act 3/2012, each with the point that matters most here.
TRACK_PICKED = {
    "civ-sale": [["sc2026-a-13", 4], ["hc2021-a-425", 4], ["sc2025-a-87", 4], ["2021HCA06_06062023115048", 3], ["hc2015-a-45", 0], ["sc2009-a-33", 2], ["2017-221", 2], ["2022HCA317_08032023123812", 3]],
    "civ-gift": [["hc2023-a-224", 1], ["2022HCA354_07032024092333", 0], ["2022HCA317_08032023123812", 1], ["sc2025-a-87", 4], ["hc2015-a-135", 0]],
    "civ-will": [["2020HCA303_20032023153247", 2], ["2014-176_mohamed_rasheed_vs._aishath_waheeda", 6], ["2020HCA303_20032023153247", 3], ["2017.hc-a.419._nizar_....__wasiyyai", 3], ["2022HCA92_18072023131424", 0]],
    "civ-swap": [["hc2017-2016-hc-a-194", 3], ["hc2016-hcsa-87", 5], ["2021HCA356_29022024120137", 4]],
    "civ-divide": [["2024HCA260_16122026150213", 2], ["2022HCA405_25012024143135", 2], ["hc2025-a-236", 2], ["2024HCA81_17052026125050", 0], ["2025HCA83_21092026104935", 2], ["2021HCA356_29022024120137", 5]],
    "fam-divproof": [["2025HCA70_10122025104800", 3], ["2022HCA144_06022024152031", 0]],
    "fam-ruju": [["SC_2010-sc-a-31", 1]],
    "fam-guardian": [["2020HCA39_13122021055109", 1], ["2019-37", 1], ["2019-37", 3]],
    "fam-childprot": [["SC_3229c11c-4878-4326-b42c-f262ab250452", 0]],
    "fam-domviol": [["2022HCA169_05072022101017", 2], ["2024HCA205_22122025150548", 0], ["2024HCA35_21062026092717", 3], ["hc2023-b-48", 0]],
    "fam-dvperm": [["2026HCA60_10082026140454", 2], ["2022HCA169_05072022101017", 2], ["2017-_105", 2]],
    "fam-childchoice": [["SC_2022-sc-a-41s", 2], ["2019-hc-a-516_fathimath_nadha_vs_husain_naeem", 1], ["2022HCA358_20112023160626", 1], ["2023HCA138_10012024105558", 0], ["2019HCA832019HCA82_24022022063516", 5], ["2023HCA217_30012024135854", 3]],
    "fam-famtemp": [["2026HCA103_10092026140749", 0], ["2023HCA112_17052023141345", 1], ["2022HCA353_20102022052555", 2], ["2026HCA103_10092026140749", 7]],
    "fam-divdoubt": [["2022HCA144_06022024152031", 0], ["2025HCA70_10122025104800", 3]],
}
# put first, by hand: a new judgment that decides the step itself, which the ranking (checked list, then age) would leave out
FIRST = {"id": "user-2026-hc-b12-34", "lib": "crim", "secs": {"crpc:60": 3, "crpc:66": 3}, "tracks": {"ord-remand": 1}}
# the subjects each kind of case turns on: topics of the checked lists, or words in a family judgment
TRACK_TOPICS = {
    "crim-trial": ["Charge and fair trial", "Proof and evidence"], "crim-adm": ["Confessions", "Sentencing"],
    "ord-remand": ["Detention and pre-trial"], "ord-review": ["Detention and pre-trial"], "ord-bail": ["Detention and pre-trial"],
    "ord-habeas": ["Detention and pre-trial"], "ord-nocase": ["Proof and evidence"], "ord-ptm": ["Charge and fair trial"],
    "ord-civtemp": ["Interim orders"], "civ-default": ["Pleadings and admissions"], "civ-admit": ["Pleadings and admissions"],
    "civ-summary": ["Pleadings and admissions", "Evidence and burden"],
    "civ": ["Procedure and appeal", "Evidence and burden"],
}
FAM_WORDS = re.compile(r"ވަރި|ޚުލުއު|ފަސްޚު|ނަފަގާ|ހަޟާނަތު|ހަސާނަތު|ބެލެނިވެރިކަމު|ކައިވެނި|ނަސަބު|އާއިލާ|ޢާއިލާ")
MONTHS = {m: i for i, m in enumerate("Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(), 1)}


def year_of(d):
    m = re.search(r"(19|20)\d\d", str(d or ""))
    return int(m.group(0)) if m else 0


def sort_date(d):
    d = str(d or "")
    m = re.match(r"(\d{4})-(\d\d)-(\d\d)", d)
    if m:
        return int(m.group(1) + m.group(2) + m.group(3))
    m = re.match(r"(\d{1,2})\s+(\w{3})\w*\s+(\d{4})", d)
    if m:
        return int(m.group(3)) * 10000 + MONTHS.get(m.group(2), 0) * 100 + int(m.group(1))
    return year_of(d) * 10000


def cites(text, year):
    """the (law, section) pairs a text cites, in order"""
    text = text.translate(DOT)
    laws = []
    for key, pat in LAWS + LAWS_EN:
        for m in re.finditer(pat, text):
            laws.append((m.start(), m.end(), key))
    for m in SAME.finditer(text):
        laws.append((m.start(), m.end(), "same:" + m.group(1)))
    laws.sort()
    out, last, prev_end, prev_law = [], {}, -1, None
    for m in SEC.finditer(text):
        p = m.start()
        before = [x for x in laws if x[1] <= p]
        law = None
        if before and p - before[-1][1] <= 40:
            law = before[-1][2]
            if law.startswith("same:"):
                kind = law[5:]
                law = last.get(kind)
        elif (after := [x for x in laws if 0 <= x[0] - m.end() <= 15 and not x[2].startswith("same:")]):
            law = after[0][2]  # "s.66 of the Courts Act"
        elif prev_law and 0 <= p - prev_end <= 30:
            law = prev_law  # "N ވަނަ މާއްދާއާއި M ވަނަ މާއްދާ"
        if law:
            if year and year < SINCE.get(law, 0):
                law = None
        nums = [m.group(1)] if m.group(1) else [m.group(2)] + re.findall(r"\d+", m.group(3) or "")
        if law:
            out.extend((law, n) for n in nums)
            last["ގަވާއިދު" if law == "reg" else "ގާނޫނު"] = law
        prev_end, prev_law = m.end(), law
    return out


def load(app, lib):
    base = app / ("civ" if lib == "civ" else "")
    checked = json.loads((base / "caselaw.json").read_text())
    more_f = base / "caselaw-more.json"
    more = json.loads(more_f.read_text()) if more_f.exists() else []
    key = lambda x: re.sub(r"\s+", "", str(x.get("no") or x.get("cite") or "")).upper()
    have = {key(c) for c in checked if key(c)}
    cases = [dict(c, _checked=c.get("status") == "ok") for c in checked]
    for c in more:
        q = key(c)
        if q and q not in have:
            have.add(q)
            cases.append(dict(c, _checked=False))
    return cases


def on_subject(k, g, c):
    if g == "fam":
        return bool(FAM_WORDS.search(" ".join(str(x) for x in (c.get("t") or [])) + " " + str(c.get("question") or "")))
    topics = TRACK_TOPICS.get(k, TRACK_TOPICS.get(g, []))
    return any(x in topics for x in (c.get("t") or []))


def rank(c):
    return (0 if c["_checked"] else 1, 0 if c.get("court") == "SC" else 1, -sort_date(c.get("date")))


def index(cases):
    sec = {}
    for c in sorted(cases, key=rank):
        if c.get("status") == "setaside" or c.get("court") not in ("SC", "HC"):
            continue
        year = year_of(c.get("date"))
        seen = set()
        for i, h in enumerate(c.get("hn") or []):
            text = h[1] if isinstance(h, list) else (h or {}).get("t", "")
            for law, n in cites(text or "", year):
                k = law + ":" + n
                if k not in seen:
                    seen.add(k)
                    sec.setdefault(k, []).append([c["id"], i])
        kw = " ".join(x for x in (c.get("t") or [])[2:] if isinstance(x, str))
        for law, n in cites(kw, year):
            k = law + ":" + n
            if k not in seen:
                seen.add(k)
                sec.setdefault(k, []).append([c["id"], 0])
    return sec


def put_first(out):
    for sec, hn in FIRST["secs"].items():
        cur = out[FIRST["lib"]].get(sec, [])
        out[FIRST["lib"]][sec] = [[FIRST["id"], hn]] + [x for x in cur if x[0] != FIRST["id"]][:29]
    for tr, hn in FIRST["tracks"].items():
        cur = out["tracks"][tr][FIRST["lib"]]
        out["tracks"][tr][FIRST["lib"]] = [[FIRST["id"], hn]] + [x for x in cur if x[0] != FIRST["id"]][:14]


def build(app):
    proc = json.loads((app / "proc.json").read_text())
    out = {"built": date.today().isoformat()}
    for lib in ("crim", "civ"):
        out[lib] = index(load(app, lib))
    # the cases for a whole list: the Constitution articles it turns on and its steps' sections (cases citing
    # more of them first), then the leading cases on its subjects from the checked list and the Supreme Court
    out["tracks"] = {}
    pools = {lib: sorted(load(app, lib), key=rank) for lib in ("crim", "civ")}
    for k, tr in proc["tracks"].items():
        if k in TRACK_PICKED:
            out["tracks"][k] = {"civ": [x for x in TRACK_PICKED[k]]}
            continue
        lib = "civ" if tr["g"] in ("civ", "fam") or k in ("ord-civorder", "ord-civtemp") else "crim"
        S = out[lib]
        keys = ["const:" + a for a in TRACK_CONST.get(k, TRACK_CONST.get(tr["g"], []))]
        keys += sorted({r[0] + ":" + r[1] for x in tr["checks"] for r in x.get("refs", []) if r[0] + ":" + r[1] in S},
                       key=lambda q: -len(S[q]))
        score = {}
        for q in keys:
            for rnk, (cid, hn) in enumerate(S.get(q, [])[:40]):
                s = score.setdefault(cid, [0, hn, 10**6])
                s[0] += 1
                s[2] = min(s[2], rnk)
        top = [[cid, s[1]] for cid, s in sorted(score.items(), key=lambda x: (-x[1][0], x[1][2]))[:8]]
        have = {x[0] for x in top}
        for c in pools[lib]:
            if len(top) >= 15:
                break
            if c["id"] in have or c.get("status") == "setaside" or not (c["_checked"] or c.get("court") == "SC"):
                continue
            if on_subject(k, tr["g"], c):
                top.append([c["id"], 0])
                have.add(c["id"])
        out["tracks"][k] = {lib: top}
    # keep only the sections some step cites, and the Constitution
    want = {r[0] + ":" + r[1] for tr in proc["tracks"].values() for x in tr["checks"] for r in x.get("refs", [])}
    for lib in ("crim", "civ"):
        out[lib] = {k: v[:30] for k, v in out[lib].items() if k in want}
    put_first(out)
    (app / "proc-prec.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")))
    return out


if __name__ == "__main__":
    o = build(Path(__file__).resolve().parents[1] / "app")
    for lib in ("crim", "civ"):
        print(lib, len(o[lib]), "sections,", sum(len(v) for v in o[lib].values()), "links")
