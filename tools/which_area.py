#!/usr/bin/env python3
"""Which neighborhood is each point in? Marks points in the 62+ neighborhoods with KEEP.

  python3 tools/which_area.py points.json            # [{"id":..,"lat":..,"lng":..}, ...]
  python3 tools/which_area.py --geocode addrs.json   # [{"id":..,"address":"123 Main St"}, ...] (OpenStreetMap, 1/sec)
"""
import json, sys, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOP = set(("potrero_n bernal innerrich telegraph duboce noe castro missiondolores mbay dogpatch "
           "cole glenpark chinatown pacheights presheights alamo lonemtn doloresheights valencia").split())


def pip(lat, lng, rings):
    inside = False
    for r in rings:
        j = len(r) - 1
        for i in range(len(r)):
            (yi, xi), (yj, xj) = r[i], r[j]
            if (yi > lat) != (yj > lat) and lng < (xj - xi) * (lat - yi) / (yj - yi) + xi:
                inside = not inside
            j = i
    return inside


def geocode(address):
    q = urllib.parse.urlencode({"q": address + ", San Francisco, CA", "format": "json", "limit": 1})
    req = urllib.request.Request("https://nominatim.openstreetmap.org/search?" + q, headers={"User-Agent": "rental-explorer-script/1.0"})
    r = json.load(urllib.request.urlopen(req, timeout=20))
    time.sleep(1.1)
    return (float(r[0]["lat"]), float(r[0]["lon"])) if r else (None, None)


def main():
    args = sys.argv[1:]
    geo = args and args[0] == "--geocode"
    pts = json.loads(Path(args[-1]).read_text())
    js = (ROOT / "data/geo.js").read_text()
    areas = json.loads(js[js.index("{"):js.rindex("}") + 1])["areas"]
    for p in pts:
        if geo:
            p["lat"], p["lng"] = geocode(p["address"])
        if p.get("lat") is None:
            print(f"NOGEO {p['id']}")
            continue
        hit = next((k for k, v in areas.items() if any(pip(p["lat"], p["lng"], r) for r in v["poly"])), None)
        print(f"{'KEEP' if hit in TOP else 'SKIP'} {p['id']} {hit} {p['lat']:.5f},{p['lng']:.5f}")


if __name__ == "__main__":
    main()
