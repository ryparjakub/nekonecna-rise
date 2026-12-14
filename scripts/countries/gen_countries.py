#!/usr/bin/env python3
"""Státy pro mapu World 4000 (Nekonečná říše).

Z hranic Natural Earth (ne_50m_admin_0_countries.geojson, public domain,
https://www.naturalearthdata.com/) udělá pro každé pole pevniny index státu
a zapíše do resources/maps/world4000/manifest.json:

  * `nations`: jeden národ za každý stát (jméno, vlajka, bod uvnitř státu),
  * `countries.raster`: base64 RLE indexů (0 = nikoho, i = nations[i-1]).

Projekce: rovnoběžková (equirectangular) napasovaná na terén mapy
(IoU pevniny 0,90): x = (lon - LON0) * SX, y = Y0 - lat[rad] * K.

Použití:
  python3 scripts/countries/gen_countries.py <geojson> [repo]
"""

import base64
import json
import math
import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

LON0 = -168.8671875
SX = 11.405750000000001
Y0 = 1059.375
K = 676.5937744414982

# Státy menší než tolik polí zůstanou volnou zemí.
MIN_TILES = 60
# Pobřeží, které hranice nepokryjí, dostane nejbližší stát do této vzdálenosti.
COAST_FILL = 10
# Na Antarktidě žádný stát není.
SKIP = {"Antarctica", "Fr. S. Antarctic Lands", "S. Geo. and the Is."}

# Kratší jména tam, kde je Natural Earth zbytečně dlouhý.
RENAME = {
    "Bosnia and Herz.": "Bosnia",
    "Central African Rep.": "Central African Republic",
    "Dem. Rep. Congo": "DR Congo",
    "Dominican Rep.": "Dominican Republic",
    "Eq. Guinea": "Equatorial Guinea",
    "Falkland Is.": "Falkland Islands",
    "S. Sudan": "South Sudan",
    "Solomon Is.": "Solomon Islands",
    "Turkey": "Türkiye",
    "United States of America": "United States",
    "W. Sahara": "Western Sahara",
    "N. Cyprus": "Northern Cyprus",
    "Somaliland": "Somaliland",
}


# Vlajky, které Natural Earth nemá pod ISO_A2.
ISO_FIX = {"Taiwan": "tw"}


def project(lon: float, lat: float) -> tuple[float, float]:
    return (lon - LON0) * SX, Y0 - math.radians(lat) * K


def polygons(geom):
    if geom["type"] == "Polygon":
        yield geom["coordinates"]
    elif geom["type"] == "MultiPolygon":
        yield from geom["coordinates"]


def ring_area(ring) -> float:
    a = 0.0
    for (x1, y1), (x2, y2) in zip(ring, ring[1:] + ring[:1]):
        a += x1 * y2 - x2 * y1
    return abs(a) / 2


def main() -> None:
    geojson = Path(sys.argv[1])
    repo = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(".")
    map_dir = repo / "resources/maps/world4000"
    manifest_path = map_dir / "manifest.json"
    manifest = json.loads(manifest_path.read_text())
    w, h = manifest["map"]["width"], manifest["map"]["height"]
    terrain = np.frombuffer((map_dir / "map.bin").read_bytes(), dtype=np.uint8)
    land = ((terrain & 0x80) != 0).reshape(h, w)
    wrap = 360 * SX

    feats = json.loads(geojson.read_text())["features"]
    feats = [f for f in feats if f["properties"]["NAME"] not in SKIP]
    # Velké státy první, aby enklávy (Lesotho, Vatikán…) zůstaly vidět.
    feats.sort(
        key=lambda f: -sum(ring_area(p[0]) for p in polygons(f["geometry"]))
    )

    img = Image.new("I", (w, h), 0)
    draw = ImageDraw.Draw(img)
    for i, f in enumerate(feats, start=1):
        for poly in polygons(f["geometry"]):
            outer = [project(lon, lat) for lon, lat in poly[0]]
            for shift in (0.0, wrap, -wrap):
                pts = [(x + shift, y) for x, y in outer]
                if max(x for x, _ in pts) < 0 or min(x for x, _ in pts) >= w:
                    continue
                draw.polygon(pts, fill=i)
                for hole in poly[1:]:
                    draw.polygon(
                        [(x + shift, y) for x, y in map(lambda p: project(*p), hole)],
                        fill=0,
                    )
    raster = np.array(img, dtype=np.int32)
    raster[~land] = 0

    # Pobřeží mimo hranice: nejbližší stát po souši.
    dist = np.full((h, w), -1, dtype=np.int32)
    q: deque = deque()
    ys, xs = np.nonzero(raster)
    dist[ys, xs] = 0
    q.extend(zip(ys.tolist(), xs.tolist()))
    while q:
        y, x = q.popleft()
        d = dist[y, x]
        if d >= COAST_FILL:
            continue
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            ny, nx = y + dy, (x + dx) % w
            if 0 <= ny < h and land[ny, nx] and dist[ny, nx] < 0:
                dist[ny, nx] = d + 1
                raster[ny, nx] = raster[y, x]
                q.append((ny, nx))

    counts = np.bincount(raster.ravel(), minlength=len(feats) + 1)
    flags = {p.stem for p in (repo / "resources/flags").glob("*.svg")}

    nations = []
    remap = np.zeros(len(feats) + 1, dtype=np.int32)
    for i, f in enumerate(feats, start=1):
        if counts[i] < MIN_TILES:
            continue
        props = f["properties"]
        name = RENAME.get(props["NAME"], props["NAME"])
        iso = props["ISO_A2_EH"] if props["ISO_A2"] == "-99" else props["ISO_A2"]
        iso = ISO_FIX.get(props["NAME"], str(iso).lower())
        # Bod uvnitř: pole, které po opakovaném „okusování“ zbude poslední.
        mask = raster == i
        ys, xs = np.nonzero(mask)
        y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
        m = mask[y0:y1, x0:x1].copy()
        while True:
            e = m.copy()
            e[1:, :] &= m[:-1, :]
            e[:-1, :] &= m[1:, :]
            e[:, 1:] &= m[:, :-1]
            e[:, :-1] &= m[:, 1:]
            e[0, :] = e[-1, :] = False
            e[:, 0] = e[:, -1] = False
            if not e.any():
                break
            m = e
        cy, cx = np.argwhere(m)[len(np.argwhere(m)) // 2]
        nation = {
            "coordinates": [int(cx + x0), int(cy + y0)],
            "name": name,
        }
        if iso in flags:
            nation["flag"] = iso
        nations.append(nation)
        remap[i] = len(nations)
    raster = remap[raster]

    # RLE: (hodnota, délka) jako varinty, pak base64.
    flat = raster.ravel()
    out = bytearray()

    def varint(v: int) -> None:
        while True:
            b = v & 0x7F
            v >>= 7
            if v:
                out.append(b | 0x80)
            else:
                out.append(b)
                return

    change = np.flatnonzero(np.diff(flat)) + 1
    starts = np.concatenate(([0], change))
    ends = np.concatenate((change, [len(flat)]))
    for s, e in zip(starts.tolist(), ends.tolist()):
        varint(int(flat[s]))
        varint(e - s)

    manifest["nations"] = nations
    manifest.pop("additionalNations", None)
    manifest["countries"] = {"raster": base64.b64encode(bytes(out)).decode()}
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
    owned = int((raster > 0).sum())
    print(
        f"{len(nations)} států, {owned}/{int(land.sum())} polí pevniny přiděleno,"
        f" RLE {len(out)} B"
    )


if __name__ == "__main__":
    main()
