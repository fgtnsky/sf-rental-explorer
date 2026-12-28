"""Fetch GoatCounter visitor counts by country and write data/visits.js.

Run by .github/workflows/visits.yml once a day. Needs GOATCOUNTER_TOKEN
(an API token with read-only stats permission).
"""
import csv, json, os, time, urllib.error, urllib.request
from datetime import datetime, timezone
from pathlib import Path

SITE = "https://fgtnsky.goatcounter.com"
START = "2026-12-21T00:00:00Z"  # when tracking began
ROOT = Path(__file__).resolve().parent.parent

token = (os.environ.get("GOATCOUNTER_TOKEN") or "").strip()
if not token:
    raise SystemExit("GOATCOUNTER_TOKEN is not set")

now = datetime.now(timezone.utc)
centroids = {r["country"]: r for r in csv.DictReader(open(ROOT / "tools/country_centroids.csv"))}

def get(url, tries=5):
    """GoatCounter sometimes answers 404 for a valid request; retry a few times."""
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json", "User-Agent": "sf-rental-explorer-visits/1"})
    for i in range(tries):
        try:
            return json.load(urllib.request.urlopen(req))
        except urllib.error.HTTPError as e:
            msg = f"GoatCounter said {e.code}: {e.read().decode()[:300]}"
            if e.code in (401, 403) or i == tries - 1:
                raise SystemExit(msg)
            print(msg, "- retrying in 60s")
            time.sleep(60)

rows, offset = [], 0
while True:
    url = f"{SITE}/api/v0/stats/locations?start={START}&limit=100" + (f"&offset={offset}" if offset else "")
    data = get(url)
    for s in data.get("stats") or []:
        c = centroids.get(s.get("id", ""))
        if c and s["count"]:
            rows.append([s["id"], c["name"], s["count"], float(c["latitude"]), float(c["longitude"])])
    offset += len(data.get("stats") or [])
    if not data.get("more") or not data.get("stats"):
        break

out = {"since": START[:10], "updated": now.strftime("%Y-%m-%d"), "countries": rows}
(ROOT / "data/visits.js").write_text("window.VISITS=" + json.dumps(out, ensure_ascii=False) + ";\n")
print(f"{len(rows)} countries, {sum(r[2] for r in rows)} visitors")
