#!/usr/bin/env python3
"""Scan SF property managers' own AppFolio listing pages (homes often not on Zillow).

Prints JSON candidates that are in a target neighborhood, $5k-$12k, and 750+ sq ft
(or sq ft not listed), with laundry/parking/availability hints from the detail page.
Photos and final judgment are done by hand afterwards.

Usage: python3 tools/offzillow_scan.py [area_id ...]   (default: the 62+ areas)
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANAGERS = {  # AppFolio subdomain -> display name
    "gaetanirealestate": "Gaetani Real Estate",
    "trinityproperties": "Trinity Properties",
    "baypropertygroup": "Bay Property Group",
    "chandlerproperties": "Chandler Properties",
    "skyline": "Skyline Realty",
}
DEFAULT_AREAS = ("potrero_n bernal innerrich telegraph duboce noe castro missiondolores mbay dogpatch "
                 "cole glenpark chinatown pacheights presheights alamo lonemtn doloresheights valencia").split()
UA = {"User-Agent": "Mozilla/5.0 (Macintosh) rental-explorer/1.0"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def load_areas():
    js = (ROOT / "data/geo.js").read_text()
    return json.loads(js[js.index("{"):js.rindex("}") + 1])["areas"]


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


def money(s):
    m = re.search(r"\$([\d,]+)", s or "")
    return int(m.group(1).replace(",", "")) if m else None


def text(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def scan_manager(sub):
    base = f"https://{sub}.appfolio.com"
    page = get(base + "/listings")
    m = re.search(r"markers:\s*(\[.*?\])\s*,\s*\n", page, re.S)
    markers = json.loads(m.group(1)) if m else []
    cards = {}
    for blk in re.split(r'<div class="listing-item result', page)[1:]:
        href = re.search(r'href="(/listings/detail/[0-9a-f-]+)"', blk)
        if not href:
            continue
        def box(label):
            mm = re.search(r'detail-box__label">\s*' + label + r'\s*</dt>\s*<dd class="detail-box__value[^"]*">(.*?)</dd>', blk, re.S)
            return text(mm.group(1)) if mm else ""
        title = re.search(r'js-listing-title">\s*<a[^>]*>(.*?)</a>', blk, re.S)
        addr = re.search(r'js-listing-address">(.*?)</span>', blk, re.S)
        cards[text(addr.group(1)) if addr else href.group(1)] = {
            "url": base + href.group(1), "title": text(title.group(1)) if title else "",
            "sqft": box("Square Feet"), "avail": box("Available"), "bb": box("Bed / Bath"), "rent": box("RENT"),
        }
    out = []
    for mk in markers:
        c = cards.get(mk.get("address"), {})
        out.append({"src": MANAGERS[sub], "addr": mk.get("address"), "lat": mk.get("latitude"), "lng": mk.get("longitude"),
                    "rent": money(mk.get("rent_range")) or money(c.get("rent")), "specs": mk.get("unit_specs") or c.get("bb"),
                    "sqft": int(re.sub(r"\D", "", c["sqft"])) if c.get("sqft", "").strip().replace(",", "").isdigit() else None,
                    "avail": c.get("avail"), "title": c.get("title"), "url": c.get("url"),
                    "photo": mk.get("default_photo_url")})
    return out


def detail_hints(url):
    t = text(get(url)).lower()
    hint = lambda pats: next((p for p in pats if p in t), "")
    return {
        "laundry": hint(["in-unit washer", "washer/dryer in unit", "in unit washer", "washer and dryer in unit",
                         "w/d in unit", "in-unit laundry", "washer & dryer in unit", "washer/dryer", "laundry in unit",
                         "shared laundry", "coin laundry", "laundry on-site", "laundry on site"]),
        "parking": hint(["garage parking", "parking included", "1 car garage", "one car garage", "garage", "parking space",
                         "parking available", "parking option", "no parking", "street parking"]),
        "sqft_text": (re.search(r"(\d[\d,]{2,5})\s*(?:sq\.?\s*ft|square feet)", t) or [None, None])[1],
    }


def main():
    want = sys.argv[1:] or DEFAULT_AREAS
    areas = load_areas()
    found = []
    for sub in MANAGERS:
        try:
            items = scan_manager(sub)
        except Exception as e:  # one site failing should not stop the rest
            print(f"# {sub}: {e}", file=sys.stderr)
            continue
        for it in items:
            if it["lat"] is None or not it["rent"] or not (5000 <= it["rent"] <= 12000):
                continue
            if it["sqft"] is not None and it["sqft"] < 750:
                continue
            area = next((a for a in want if any(pip(it["lat"], it["lng"], r) for r in areas[a]["poly"])), None)
            if not area:
                continue
            it["area"] = area
            try:
                it.update(detail_hints(it["url"]))
                time.sleep(0.5)
            except Exception as e:
                it["detail_error"] = str(e)
            found.append(it)
        print(f"# {sub}: {len(items)} listings scanned", file=sys.stderr)
    print(json.dumps(found, indent=1))


if __name__ == "__main__":
    main()
