#!/usr/bin/env python3
"""Collect MPS borough-level recorded crime from the London Datastore and
write src/data/live-crime.json. Uses only the Python standard library.

Source: MPS Recorded Crime: Geographic Breakdown (London Datastore),
published under the Open Government Licence.
"""

import csv
import io
import json
import re
import sys
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

DATASET_PAGE = "https://data.london.gov.uk/dataset/mps-recorded-crime-geographic-breakdown-exy3m"
FALLBACK_FILE = (
    "https://data.london.gov.uk/download/exy3m/3xb/"
    "MPS%20Borough%20Level%20Crime%20(most%20recent%2024%20months).csv"
)
OUT_FILE = Path(__file__).resolve().parent.parent / "src" / "data" / "live-crime.json"
USER_AGENT = "ldnfirst-collector/1.0 (+https://github.com/iconrealestate77/ldnfirst)"
STABLE_BAND = 2.0  # changes smaller than this many percent count as "stable"

BOROUGHS = {
    "Barking and Dagenham", "Barnet", "Bexley", "Brent", "Bromley", "Camden",
    "Croydon", "Ealing", "Enfield", "Greenwich", "Hackney",
    "Hammersmith and Fulham", "Haringey", "Harrow", "Havering", "Hillingdon",
    "Hounslow", "Islington", "Kensington and Chelsea", "Kingston upon Thames",
    "Lambeth", "Lewisham", "Merton", "Newham", "Redbridge",
    "Richmond upon Thames", "Southwark", "Sutton", "Tower Hamlets",
    "Waltham Forest", "Wandsworth", "Westminster",
}

# Each indicator: id, label, and a rule that says which rows belong to it.
INDICATORS = [
    {"id": "total", "label": "Total recorded crime",
     "match": lambda g, s: True},
    {"id": "robbery", "label": "Robbery",
     "match": lambda g, s: "ROBBERY" in g},
    {"id": "theft_person", "label": "Theft from the person",
     "match": lambda g, s: "THEFT" in g and "PERSON" in s},
    {"id": "burglary_residential", "label": "Residential burglary",
     "match": lambda g, s: "RES BURGLARY" in s},
    {"id": "weapons", "label": "Weapons possession",
     "match": lambda g, s: "WEAPON" in g},
    {"id": "violence", "label": "Violence against the person",
     "match": lambda g, s: "VIOLENCE" in g},
    {"id": "violence_injury", "label": "Violence with injury",
     "match": lambda g, s: s == "VIOLENCE WITH INJURY"},
    {"id": "vehicle", "label": "Vehicle offences",
     "match": lambda g, s: "VEHICLE" in g},
]


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read().decode("utf-8-sig")


def month_columns(fieldnames):
    return sorted(c for c in fieldnames if c and re.fullmatch(r"\d{6}", c))


def find_candidates():
    try:
        html = fetch(DATASET_PAGE)
    except Exception as exc:  # noqa: BLE001
        print("WARNING: could not read the dataset page:", exc)
        return []
    found = []
    for href in re.findall(r'href="([^"]+)"', html):
        href = href.replace("&amp;", "&")
        decoded = urllib.parse.unquote(href).lower()
        if (
            "/download/exy3m/" in decoded
            and decoded.endswith(".csv")
            and "borough level crime" in decoded
            and "most recent" in decoded
        ):
            url = urllib.parse.urljoin(DATASET_PAGE, href)
            if url not in found:
                found.append(url)
    return found


def choose_file():
    candidates = find_candidates()
    print("Candidate files found on the dataset page:", len(candidates))
    if not candidates:
        print("WARNING: using the fallback file address (it may be out of date).")
        candidates = [FALLBACK_FILE]
    best = None
    for url in candidates[:4]:
        try:
            text = fetch(url)
        except Exception as exc:  # noqa: BLE001
            print("WARNING: could not download", url, exc)
            continue
        reader = csv.DictReader(io.StringIO(text))
        months = month_columns(reader.fieldnames or [])
        if len(months) < 24:
            continue
        if best is None or months[-1] > best[0]:
            best = (months[-1], url, text)
    if best is None:
        sys.exit("ERROR: no usable crime file could be downloaded.")
    return best[1], best[2]


def to_int(value):
    try:
        return int(float(value))
    except (TypeError, ValueError):
        return 0


def month_label(m):
    return m[:4] + "-" + m[4:]


def summarise(values):
    last12 = sum(values[-12:])
    prev12 = sum(values[-24:-12])
    change = None if prev12 == 0 else round((last12 - prev12) / prev12 * 100, 1)
    return last12, prev12, change


def direction(change):
    if change is None:
        return "unknown"
    if abs(change) < STABLE_BAND:
        return "stable"
    return "improving" if change < 0 else "worsening"  # lower crime is better


def main():
    file_url, text = choose_file()
    reader = csv.DictReader(io.StringIO(text))
    months = month_columns(reader.fieldnames or [])
    months = months[-24:]
    n = len(months)

    series = {i["id"]: [0] * n for i in INDICATORS}
    by_borough = {i["id"]: {} for i in INDICATORS}
    matched = {i["id"]: set() for i in INDICATORS}
    excluded = {}
    boroughs_seen = set()

    for row in reader:
        borough = (row.get("BOCU") or "").strip()
        if borough not in BOROUGHS:
            excluded[borough] = excluded.get(borough, 0) + 1
            continue
        boroughs_seen.add(borough)
        group = (row.get("Group") or "").strip().upper()
        sub = (row.get("SubGroup") or "").strip().upper()
        values = [to_int(row.get(m)) for m in months]
        for ind in INDICATORS:
            if not ind["match"](group, sub):
                continue
            matched[ind["id"]].add(group + " / " + sub)
            for k in range(n):
                series[ind["id"]][k] += values[k]
            per = by_borough[ind["id"]].setdefault(borough, [0] * n)
            for k in range(n):
                per[k] += values[k]

    print()
    print("Months in file:", month_label(months[0]), "to", month_label(months[-1]))
    print("Boroughs matched:", len(boroughs_seen), "of", len(BOROUGHS))
    missing = sorted(BOROUGHS - boroughs_seen)
    if missing:
        print("WARNING: boroughs NOT found in the file:", ", ".join(missing))
    print("Units left out (not boroughs):", excluded if excluded else "none")
    print()

    results = []
    for ind in INDICATORS:
        iid = ind["id"]
        last12, prev12, change = summarise(series[iid])
        boroughs = {}
        for name, vals in sorted(by_borough[iid].items()):
            b_last, b_prev, b_change = summarise(vals)
            boroughs[name] = {"last12": b_last, "prev12": b_prev,
                              "change_pct": b_change}
        results.append({
            "id": iid,
            "label": ind["label"],
            "lower_is_better": True,
            "matched_categories": sorted(matched[iid]),
            "series": series[iid],
            "last12": last12,
            "prev12": prev12,
            "change_pct": change,
            "direction": direction(change),
            "boroughs": boroughs,
        })

    print("{:<30} {:>10} {:>10} {:>9}  {}".format(
        "Indicator", "Last 12m", "Prev 12m", "Change", "Direction"))
    for r in results:
        change = "n/a" if r["change_pct"] is None else "{:+.1f}%".format(r["change_pct"])
        print("{:<30} {:>10,} {:>10,} {:>9}  {}".format(
            r["label"], r["last12"], r["prev12"], change, r["direction"]))

    print()
    print("Crime categories counted in each indicator:")
    for r in results:
        cats = r["matched_categories"]
        shown = "; ".join(cats[:6]) + (" ..." if len(cats) > 6 else "")
        print("-", r["label"], "(" + str(len(cats)) + "):", shown if cats else "NOTHING MATCHED")

    output = {
        "source": {
            "name": "Metropolitan Police Service via London Datastore",
            "dataset": "MPS Recorded Crime: Geographic Breakdown",
            "dataset_page": DATASET_PAGE,
            "file": file_url,
            "licence": "Open Government Licence v2",
            "retrieved_utc": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        },
        "first_month": month_label(months[0]),
        "latest_month": month_label(months[-1]),
        "months": [month_label(m) for m in months],
        "stable_band_pct": STABLE_BAND,
        "indicators": results,
    }
    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(json.dumps(output, indent=2, ensure_ascii=False), encoding="utf-8")
    print()
    print("Wrote", OUT_FILE)


if __name__ == "__main__":
    main()
