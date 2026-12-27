"""Build the generated precedent lists from lib-data, each loaded behind its checked list:
caselaw-more.json (criminal, behind caselaw.json) and civ/caselaw-more.json (civil and family, behind civ/caselaw.json)."""
import json
import re
import subprocess
from pathlib import Path
from urllib.parse import quote


CRIMINAL = {"ޖިނާއީ"}
CIVIL = {"މަދަނީ", "އާއިލީ", "ޢާއިލީ", "ފައިސާ ހޯދުން", "އާބިޓްރޭޝަން", "އިންޝުއަރެންސާ ބެހޭ", "ބެލެނިވެރިކަމުގެ އިހްތިޞާޞް"}


# Rows the source left without a category, or under a court heading only, are sorted by their subject and lower court.
# Employment, constitutional, election and tax cases are left out (no magistrate court jurisdiction), and so are the
# reports of withdrawn appeals, which decide nothing.
UNSORTED = {"", "އެހެނިހެން", "އިދާރީ", "އިސްތިއުނާފީ", "Appellate Matterއިސްތިއުނާފީ މައްސަލަ"}


# What later happened to a judgment, where another judgment in the library says so in terms.
LATER = {"2019HCA580_02022023060407": "Set aside by the Supreme Court: 2023/SC-A/13, [2026] SC 37 (11 October 2026)"}


def category(row):
    if row[5] not in UNSORTED:
        return row[5]
    subject, lower = row[9] or "", row[14] or ""
    if re.match("ޖިނާއީ|ބަންދު", subject) or lower.startswith("ކްރިމިނަލް"):
        kind = "ޖިނާއީ"
    elif re.match("ވަޒީފާ|ޤާނޫނުއަސާސީ|އިންތިޚާބު|ޓެކްސް", subject) or "ޓްރައިބިއުނަލް" in lower:
        return ""
    else:
        kind = "މަދަނީ"
    return "" if subject.startswith("ދައުވާ ފޯމް ބާތިލުކުރުން") else kind


def build(app):
    _build(app, CRIMINAL, app / "caselaw-more.json", "criminal")
    _build(app, CIVIL, app / "civ" / "caselaw-more.json", "civil")
    # the small list the pages load first, and the parts loaded when a judgment is opened
    subprocess.run(["node", str(Path(__file__).with_name("build_case_index.cjs")), str(app)], check=True)


def _build(app, cats, dest, what):
    library = app / "lib-data"
    rows = json.loads((library / "index.json").read_text())["cases"]
    shards = {}
    cases = []
    # a row the source left unsorted is used only when no list has that judgment already (joined cases carry several numbers)
    numbers = lambda text: set(re.findall(r"\d{4}/[HS]C-[A-Z0-9-]+/\d+", re.sub(r"\s", "", text)))
    known = set().union(*(numbers(c["no"]) for name in ("caselaw.json", "civ/caselaw.json") for c in json.loads((app / name).read_text())),
                        *(numbers(row[2]) for row in rows if row[5] in CRIMINAL | CIVIL))
    for row in rows:
        if category(row) not in cats:
            continue
        if row[5] not in cats:
            if numbers(row[2]) & known or not numbers(row[2]):
                continue
            known |= numbers(row[2])
        cid, cite, number, court, date = row[:5]
        if not court:
            court = "SC" if re.search(r"/SC[-/]|\bSC\b", number + " " + cite) else "HC" if "HC" in number + cite else ""
        if court not in {"HC", "SC"} or not (number or cite):
            continue
        shard = row[15]
        if shard not in shards:
            shards[shard] = json.loads((library / f"d-{shard:02d}.json").read_text())
        details = shards[shard][cid]
        notes = [("", note) for note in details.get("p", []) if isinstance(note, str) and note]
        if not notes and row[11]:
            notes = [("", row[11])]
        cases.append(dict(id=cid, cite=cite, no=number, court=court, date=date,
                          parties=" ވ. ".join(filter(None, row[6:8])), question=row[12],
                          outcome=row[10], t=[row[8], row[9], row[13]], hn=notes,
                          url="" if details.get("own") else "https://saeedlex.com/c/" + quote(cid, safe="") + "/",
                          pdf=row[17], status="unverified",
                          later=LATER.get(cid, "Verify subsequent treatment")))
    if not cases:
        raise ValueError("No classified %s judgments in the source index" % what)
    dest.write_text(json.dumps(cases, ensure_ascii=False, separators=(",", ":")))


if __name__ == "__main__":
    build(Path(__file__).resolve().parents[1] / "app")
