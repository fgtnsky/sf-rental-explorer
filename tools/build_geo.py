"""Build data/geo.js from the official SF Find Neighborhoods boundaries.

Groups the city's 117 neighborhood shapes into the explorer's areas, splits a few
large shapes along real streets, removes internal borders so each area gets one
clean outline, and picks a label point inside each area.

Run from anywhere:  python3 tools/build_geo.py
"""
import json, math, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "data", "sf_find_neighborhoods.geojson")
OUT = os.path.join(ROOT, "data", "geo.js")

# Lines are (lat, lng) pairs. A clip keeps the part of a shape on the same side
# of the line as the "keep" point.
MISSION_ST = ((37.7720, -122.4200), (37.7460, -122.4179))
SOMA_4TH = ((37.7853, -122.4058), (37.7766, -122.3946))
SOMA_8TH = ((37.7778, -122.4153), (37.7690, -122.4041))
LAT_20TH = ((37.7590, -122.50), (37.7590, -122.30))
POTRERO_22ND = ((37.7565, -122.50), (37.7565, -122.30))

AREAS = {
    "mbay": ["Mission Bay"],
    "dogpatch": ["Dogpatch", "Central Waterfront"],
    "showplace": ["Showplace Square"],
    "potrero_n": [("Potrero Hill", [(POTRERO_22ND, (37.7620, -122.40))])],
    "potrero_s": [("Potrero Hill", [(POTRERO_22ND, (37.7520, -122.40))])],
    "southbeach": ["South Beach"],
    "rincon": ["Rincon Hill"],
    "soma_e": [("South of Market", [(SOMA_4TH, (37.7820, -122.3960))])],
    "soma_c": [("South of Market", [(SOMA_4TH, (37.7780, -122.4100)), (SOMA_8TH, (37.7790, -122.4070))])],
    "soma_w": [("South of Market", [(SOMA_8TH, (37.7720, -122.4180))])],
    "fidi": ["Financial District"],
    "union": ["Downtown / Union Square"],
    "tenderloin": ["Tenderloin"],
    "civic": ["Civic Center"],
    "lowernob": ["Lower Nob Hill"],
    "nob": ["Nob Hill"],
    "polk": ["Polk Gulch"],
    "russian": ["Russian Hill"],
    "northbeach": ["North Beach"],
    "telegraph": ["Telegraph Hill"],
    "chinatown": ["Chinatown"],
    "wharf": ["Fishermans Wharf", "Northern Waterfront"],
    "marina": ["Marina", "Aquatic Park / Ft. Mason"],
    "cowhollow": ["Cow Hollow", "Union Street"],
    "pacheights": ["Pacific Heights"],
    "lowerpac": ["Lower Pacific Heights"],
    "presheights": ["Presidio Heights", "Laurel Heights / Jordan Park", "Presidio Terrace"],
    "japantown": ["Japantown", "Cathedral Hill"],
    "westernadd": ["Western Addition"],
    "alamo": ["Alamo Square"],
    "lonemtn": ["Lone Mountain", "Anza Vista"],
    "hayes": ["Hayes Valley"],
    "lowerhaight": ["Lower Haight"],
    "haight": ["Haight Ashbury", "Panhandle"],
    "cole": ["Cole Valley", "Parnassus Heights", "Ashbury Heights", "Buena Vista"],
    "duboce": ["Duboce Triangle", "Mint Hill"],
    "castro": ["Castro", "Eureka Valley", "Upper Market", "Corona Heights"],
    "doloresheights": ["Dolores Heights"],
    "missiondolores": ["Mission Dolores"],
    "valencia": [("Mission", [(MISSION_ST, (37.7600, -122.4215))])],
    "nemission": [("Mission", [(MISSION_ST, (37.7600, -122.4120)), (LAT_20TH, (37.7650, -122.4120))])],
    "calle24": [("Mission", [(MISSION_ST, (37.7600, -122.4120)), (LAT_20TH, (37.7520, -122.4120))])],
    "noe": ["Noe Valley"],
    "bernal": ["Bernal Heights", "Holly Park", "Peralta Heights"],
    "glenpark": ["Glen Park", "Fairmount"],
    "sunnyside": ["Sunnyside", "Westwood Park"],
    "twinpeaks": ["Clarendon Heights", "Diamond Heights", "Midtown Terrace", "Forest Knolls"],
    "westportal": ["West Portal", "Forest Hill", "St. Francis Wood", "Laguna Honda"],
    "miraloma": ["Miraloma Park", "Westwood Highlands", "Sherwood Forest", "Monterey Heights",
                 "Mt. Davidson Manor", "Balboa Terrace", "Ingleside Terraces"],
    "innersunset": ["Inner Sunset", "Golden Gate Heights"],
    "outersunset": ["Outer Sunset"],
    "parkside": ["Parkside"],
    "lakeshore": ["Lakeshore", "Stonestown", "Parkmerced", "Merced Manor"],
    "innerrich": ["Inner Richmond"],
    "outerrich": ["Outer Richmond", "Sutro Heights"],
    "seacliff": ["Lake Street", "Seacliff"],
    "excelsior": ["Excelsior", "Outer Mission", "Crocker Amazon", "Mission Terrace", "Cayuga"],
    "ingleside": ["Ingleside", "Oceanview", "Merced Heights"],
    "portola": ["Portola", "University Mound", "St. Marys Park"],
    "vizvalley": ["Visitacion Valley", "Sunnydale", "Little Hollywood"],
    "bayview": ["Bayview", "Silver Terrace", "Apparel City", "Bret Harte"],
    "hunters": ["Hunters Point", "India Basin"],
    "treasure": ["Treasure Island", "Yerba Buena Island"],
}
PARKS = ["Golden Gate Park", "Presidio National Park", "McLaren Park",
         "Lincoln Park / Ft. Miley", "Candlestick Point SRA"]
OTHER = ["Produce Market"]  # industrial, no housing


def side(line, p):
    (y1, x1), (y2, x2) = line
    return (x2 - x1) * (p[0] - y1) - (y2 - y1) * (p[1] - x1)


def clip_ring(ring, line, keep):
    """Sutherland-Hodgman clip of one ring (list of (lat,lng)) against a half-plane."""
    s_keep = side(line, keep)
    inside = lambda p: side(line, p) * s_keep >= 0
    out = []
    n = len(ring)
    for i in range(n):
        cur, prev = ring[i], ring[i - 1]
        ci, pi = inside(cur), inside(prev)
        if ci != pi:
            a, b = side(line, prev), side(line, cur)
            t = a / (a - b)
            out.append((prev[0] + t * (cur[0] - prev[0]), prev[1] + t * (cur[1] - prev[1])))
        if ci:
            out.append(cur)
    return out


def r5(p):
    return (round(p[0], 5), round(p[1], 5))


def to_polys(geom):
    """GeoJSON (Multi)Polygon -> list of polygons, each a list of (lat,lng) rings without closing point."""
    coords = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
    polys = []
    for poly in coords:
        rings = []
        for ring in poly:
            pts = [r5((lat, lng)) for lng, lat in ring]
            if pts[0] == pts[-1]:
                pts = pts[:-1]
            rings.append(pts)
        polys.append(rings)
    return polys


def ring_area_centroid(ring):
    a = cx = cy = 0.0
    for i in range(len(ring)):
        y0, x0 = ring[i - 1]
        y1, x1 = ring[i]
        f = x0 * y1 - x1 * y0
        a += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f
    if abs(a) < 1e-14:
        return 0.0, ring[0]
    return a / 2, (cy / (3 * a), cx / (3 * a))


def pip(p, rings):
    inside = False
    for ring in rings:
        n = len(ring)
        for i in range(n):
            (yi, xi), (yj, xj) = ring[i], ring[i - 1]
            if (yi > p[0]) != (yj > p[0]) and p[1] < (xj - xi) * (p[0] - yi) / (yj - yi) + xi:
                inside = not inside
    return inside


def seg_dist(p, a, b):
    k = math.cos(math.radians(37.77))
    px, py, ax, ay, bx, by = p[1] * k, p[0], a[1] * k, a[0], b[1] * k, b[0]
    dx, dy = bx - ax, by - ay
    t = 0 if dx == dy == 0 else max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - ax - t * dx, py - ay - t * dy)


def label_point(polys):
    """Point well inside the largest polygon, near its centroid."""
    big = max(polys, key=lambda pl: abs(ring_area_centroid(pl[0])[0]))
    _, c = ring_area_centroid(big[0])
    lats = [p[0] for p in big[0]]; lngs = [p[1] for p in big[0]]
    best, bs = c, -1e9
    for i in range(41):
        for j in range(41):
            p = (min(lats) + (max(lats) - min(lats)) * i / 40, min(lngs) + (max(lngs) - min(lngs)) * j / 40)
            if not pip(p, big):
                continue
            d = min(seg_dist(p, r[k], r[k - 1]) for r in big for k in range(len(r)))
            score = d - 0.35 * math.hypot(p[0] - c[0], (p[1] - c[1]) * 0.79)
            if score > bs:
                best, bs = p, score
    return [round(best[0], 5), round(best[1], 5)]


def outline(polys):
    """Edges used once across all rings = the area's outer border (shared edges cancel)."""
    verts = {p for pl in polys for ring in pl for p in ring}
    count = {}
    for pl in polys:
        for ring in pl:
            for i in range(len(ring)):
                a, b = ring[i - 1], ring[i]
                if a == b:
                    continue
                # split at other shapes' corners lying on this edge (T-junctions)
                lo_y, hi_y = min(a[0], b[0]) - 1e-5, max(a[0], b[0]) + 1e-5
                lo_x, hi_x = min(a[1], b[1]) - 1e-5, max(a[1], b[1]) + 1e-5
                mids = [v for v in verts if v != a and v != b and lo_y <= v[0] <= hi_y
                        and lo_x <= v[1] <= hi_x and seg_dist(v, a, b) < 1e-5]
                L2 = (b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2
                mids.sort(key=lambda v: ((v[0] - a[0]) * (b[0] - a[0]) + (v[1] - a[1]) * (b[1] - a[1])) / L2)
                pts = [a] + mids + [b]
                for u, w in zip(pts, pts[1:]):
                    key = (min(u, w), max(u, w))
                    count[key] = count.get(key, 0) + 1
    edges = [k for k, v in count.items() if v == 1]
    adj = {}
    for a, b in edges:
        adj.setdefault(a, []).append(b)
        adj.setdefault(b, []).append(a)
    used, lines = set(), []
    for a, b in edges:
        if (a, b) in used:
            continue
        used.add((a, b))
        line = [a, b]
        cur = b
        while True:
            nxt = None
            for c in adj[cur]:
                k = (min(cur, c), max(cur, c))
                if k not in used:
                    nxt = c; used.add(k); break
            if nxt is None:
                break
            line.append(nxt); cur = nxt
        lines.append([list(p) for p in line])
    return lines


def main():
    src = {f["properties"]["name"]: to_polys(f["geometry"]) for f in json.load(open(SRC))["features"]}
    used = set()
    out = {"areas": {}, "parks": {}, "other": {}}
    for aid, members in AREAS.items():
        polys = []
        for m in members:
            name, clips = (m, []) if isinstance(m, str) else m
            used.add(name)
            for pl in src[name]:
                rings = pl
                for line, keep in clips:
                    rings = [clip_ring(r, line, keep) for r in rings]
                    rings = [[r5(p) for p in r] for r in rings if len(r) >= 3]
                if rings and len(rings[0]) >= 3:
                    polys.append(rings)
        assert polys, aid
        out["areas"][aid] = {"poly": [[[list(p) for p in r] for r in pl] for pl in polys],
                             "line": outline(polys), "c": label_point(polys)}
    for kind, names in (("parks", PARKS), ("other", OTHER)):
        for n in names:
            used.add(n)
            polys = src[n]
            out[kind][n] = {"poly": [[[list(p) for p in r] for r in pl] for pl in polys], "c": label_point(polys)}
    missing = set(src) - used
    assert not missing, f"unassigned neighborhoods: {sorted(missing)}"
    with open(OUT, "w") as f:
        f.write("/* Generated by tools/build_geo.py from DataSF 'SF Find Neighborhoods' (public domain). Do not edit. */\n")
        f.write("const GEO = " + json.dumps(out, separators=(",", ":")) + ";\n")
    print(f"wrote {OUT}: {len(out['areas'])} areas, {os.path.getsize(OUT)//1024} KB")


if __name__ == "__main__":
    main()
