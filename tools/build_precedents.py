"""Build caselaw-more.json: criminal SC/HC judgments from lib-data, loaded behind the checked list in caselaw.json."""
import json
import re
from pathlib import Path
from urllib.parse import quote


def build(app):
    library = app / "lib-data"
    rows = json.loads((library / "index.json").read_text())["cases"]
    shards = {}
    cases = []
    for row in rows:
        if row[5] != "ޖިނާއީ":
            continue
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
                          url="https://saeedlex.com/c/" + quote(cid, safe="") + "/",
                          pdf=row[17], status="unverified",
                          later="Appeal pending" if row[18] else "Verify subsequent treatment"))
    if not cases:
        raise ValueError("No classified criminal judgments in the source index")
    (app / "caselaw-more.json").write_text(json.dumps(cases, ensure_ascii=False, separators=(",", ":")))


if __name__ == "__main__":
    build(Path(__file__).resolve().parents[1] / "app")
