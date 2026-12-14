// Skutečné státy na mapě (Nekonečná říše). Manifest mapy může nést mřížku,
// která každému poli pevniny přiřadí stát (index do `nations` + 1, 0 = nikdo),
// viz scripts/countries/gen_countries.py. Mřížka patří k mapě, takže ji
// engine i klient najdou podle objektu GameMap.

import { GameMap, TileRef } from "@openfront/engine-api/game/GameMap";

export class CountryMap {
  private tilesByCountry: TileRef[][] | null = null;
  private byName: Map<string, number>;

  constructor(
    /** Index státu pro každé pole mapy (0 = žádný). */
    readonly raster: Uint8Array,
    /** Jména států; stát i má jméno names[i - 1]. */
    readonly names: readonly string[],
  ) {
    this.byName = new Map(names.map((n, i) => [n, i + 1]));
  }

  countryAt(tile: TileRef): number {
    return this.raster[tile] ?? 0;
  }

  /** Index státu podle jména národa (0 = takový stát není). */
  indexOf(name: string): number {
    return this.byName.get(name) ?? 0;
  }

  nameOf(country: number): string | undefined {
    return this.names[country - 1];
  }

  /** Všechna pole státu, vzestupně podle TileRef. */
  tilesOf(country: number): readonly TileRef[] {
    if (this.tilesByCountry === null) {
      const lists: TileRef[][] = this.names.map(() => []);
      const r = this.raster;
      for (let t = 0; t < r.length; t++) {
        const c = r[t];
        if (c !== 0) lists[c - 1].push(t);
      }
      this.tilesByCountry = lists;
    }
    return this.tilesByCountry[country - 1] ?? [];
  }
}

const maps = new WeakMap<GameMap, CountryMap>();

/** Státy mapy, nebo null, když mapa žádné nemá. */
export function countryMap(map: GameMap): CountryMap | null {
  return maps.get(map) ?? null;
}

export function setCountryMap(map: GameMap, countries: CountryMap): void {
  maps.set(map, countries);
}

function decodeBase64(s: string): Uint8Array {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

/** Rozbalí RLE (hodnota, délka jako varinty) na mřížku `size` polí. */
export function decodeCountryRaster(rle: string, size: number): Uint8Array {
  const b = decodeBase64(rle);
  const out = new Uint8Array(size);
  let i = 0;
  let p = 0;
  const varint = (): number => {
    let v = 0;
    let mul = 1;
    for (;;) {
      const c = b[i++];
      v += (c & 0x7f) * mul;
      if (c < 0x80) return v;
      mul *= 128;
    }
  };
  while (i < b.length) {
    const value = varint();
    const len = varint();
    out.fill(value, p, Math.min(size, p + len));
    p += len;
  }
  if (p !== size) {
    throw new Error(`country raster has ${p} tiles, the map ${size}`);
  }
  return out;
}

/**
 * Mřížka pro poloviční (Compact) mapu: pole (x, y) je pole (2x, 2y) plné
 * mapy, a když tam žádný stát není, kterékoli ze zbylých tří.
 */
export function halveCountryRaster(
  full: Uint8Array,
  width: number,
  height: number,
): Uint8Array {
  const w = Math.floor(width / 2);
  const h = Math.floor(height / 2);
  const out = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const a = 2 * y * width + 2 * x;
      out[y * w + x] =
        full[a] || full[a + 1] || full[a + width] || full[a + width + 1];
    }
  }
  return out;
}
