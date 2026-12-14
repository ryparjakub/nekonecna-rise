// Nerostná ložiska nekonečného režimu: malé skvrny na pevnině, kde továrna
// vydělává mnohonásobně víc. Rozmístění je dané jen rozměry mapy, takže engine
// i klient dostanou stejná ložiska bez přenosu dat.

import { GameMap, TileRef } from "@openfront/engine-api/game/GameMap";
import { ENDLESS } from "../configuration/EndlessRules";
import { PseudoRandom } from "../PseudoRandom";

export class MineralMap {
  constructor(
    /** 1 = ložisko, 0 = nic; jedna hodnota na dlaždici. */
    public readonly raster: Uint8Array,
    /** Středy ložisek. */
    public readonly centers: readonly TileRef[],
  ) {}

  isDeposit(tile: TileRef): boolean {
    return this.raster[tile] === 1;
  }
}

const cache = new WeakMap<GameMap, MineralMap>();

/** Ložiska mapy (spočtená při prvním dotazu, pak z mezipaměti). */
export function mineralMap(map: GameMap): MineralMap {
  let m = cache.get(map);
  if (m === undefined) {
    m = generateMinerals(map);
    cache.set(map, m);
  }
  return m;
}

function generateMinerals(map: GameMap): MineralMap {
  const c = ENDLESS.minerals;
  const w = map.width();
  const h = map.height();
  const raster = new Uint8Array(w * h);
  const centers: TileRef[] = [];
  // Měřítko: menší (Compact) mapa má menší skvrny i rozestupy.
  const scale = Math.max(0.5, Math.min(1, w / 4000));
  const gap = c.minGap * scale;
  const want = Math.max(
    4,
    Math.round(map.numLandTiles() / (c.landTilesPerDeposit * scale * scale)),
  );
  const random = new PseudoRandom(w * 7919 + h * 104729 + 17);
  for (
    let attempt = 0;
    attempt < want * 30 && centers.length < want;
    attempt++
  ) {
    const x = random.nextInt(0, w);
    const y = random.nextInt(0, h);
    const center = map.ref(x, y);
    if (!map.isLand(center)) continue;
    if (centers.some((o) => map.euclideanDistSquared(o, center) < gap * gap)) {
      continue;
    }
    const r = Math.max(
      2,
      Math.round(random.nextInt(c.minRadius, c.maxRadius + 1) * scale),
    );
    let tiles = 0;
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const tx = x + dx;
        const ty = y + dy;
        if (tx < 0 || ty < 0 || tx >= w || ty >= h) continue;
        // Nepravidelný okraj: odchylka podle souřadnic, ne podle náhody.
        const wobble = ((tx * 73 + ty * 151) % 7) / 7 - 0.5;
        if (dx * dx + dy * dy > (r + wobble) * (r + wobble)) continue;
        const t = map.ref(tx, ty);
        if (!map.isLand(t)) continue;
        raster[t] = 1;
        tiles++;
      }
    }
    if (tiles > 0) centers.push(center);
  }
  return new MineralMap(raster, centers);
}
