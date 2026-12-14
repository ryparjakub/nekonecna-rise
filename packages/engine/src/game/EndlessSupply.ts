// Nekonečný režim: dosah zásobování a nejlepší pevnost v okolí dlaždice.
//
// Zásobování: dlaždice je zásobená, když je v dosahu hlavního města (místa,
// kde stát vznikl, dokud ho drží), města, přístavu nebo továrny (nádraží).
// Útoky a obrana se ptají na každou dobývanou dlaždici, proto se odpověď
// drží pro čtverec 8×8 dlaždic po dobu jednoho vyhodnocovacího okna
// (ENDLESS.unrest.evalEveryTicks). Hodnota se počítá pro střed čtverce, takže
// nezávisí na tom, kterou dlaždicí se kdo zeptal první.

import { TileRef } from "@openfront/engine-api/game/GameMap";
import { UnitType } from "@openfront/engine-api/game/GameTypes";
import {
  ENDLESS,
  fortressRange,
  supplyRanges,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { Game, Player } from "./Game";

const CELL_SHIFT = 3;
const CELL_HALF = 4;

interface PlayerLevels {
  maxCityLevel: number;
  maxPostLevel: number;
}

interface SupplyCache {
  window: number;
  supplied: Map<number, boolean>;
  levels: Map<number, PlayerLevels>;
}

const caches = new WeakMap<Game, SupplyCache>();

function cacheFor(game: Game): SupplyCache {
  const window = Math.floor(game.ticks() / ENDLESS.unrest.evalEveryTicks);
  let c = caches.get(game);
  if (c === undefined || c.window !== window) {
    c = { window, supplied: new Map(), levels: new Map() };
    caches.set(game, c);
  }
  return c;
}

function levelsOf(c: SupplyCache, player: Player): PlayerLevels {
  let l = c.levels.get(player.smallID());
  if (l === undefined) {
    let maxCityLevel = 0;
    for (const u of player.units(UnitType.City)) {
      if (!u.isUnderConstruction() && u.level() > maxCityLevel) {
        maxCityLevel = u.level();
      }
    }
    let maxPostLevel = 0;
    for (const u of player.units(UnitType.DefensePost)) {
      if (!u.isUnderConstruction() && u.level() > maxPostLevel) {
        maxPostLevel = u.level();
      }
    }
    l = { maxCityLevel, maxPostLevel };
    c.levels.set(player.smallID(), l);
  }
  return l;
}

/** Je dlaždice v dosahu zásobování hráče? */
export function isTileSupplied(
  game: Game,
  player: Player,
  tile: TileRef,
): boolean {
  const c = cacheFor(game);
  const cx = game.x(tile) >> CELL_SHIFT;
  const cy = game.y(tile) >> CELL_SHIFT;
  // smallID < 2^16, cx a cy < 2^14: klíč se vejde do 2^46.
  const key = (player.smallID() * 16384 + cy) * 16384 + cx;
  const hit = c.supplied.get(key);
  if (hit !== undefined) return hit;
  const center = game.ref(
    Math.min(game.width() - 1, (cx << CELL_SHIFT) + CELL_HALF),
    Math.min(game.height() - 1, (cy << CELL_SHIFT) + CELL_HALF),
  );
  const v = computeSupplied(game, c, player, center);
  c.supplied.set(key, v);
  return v;
}

function computeSupplied(
  game: Game,
  c: SupplyCache,
  player: Player,
  tile: TileRef,
): boolean {
  const r = supplyRanges(player, game.numLandTiles());
  const capital = player.spawnTile();
  if (
    capital !== undefined &&
    game.ownerID(capital) === player.smallID() &&
    game.euclideanDistSquared(capital, tile) <= r.capital * r.capital
  ) {
    return true;
  }
  const id = player.id();
  if (game.hasUnitNearby(tile, r.city(1), UnitType.City, id)) return true;
  if (game.hasUnitNearby(tile, r.port, UnitType.Port, id)) return true;
  if (game.hasUnitNearby(tile, r.factory, UnitType.Factory, id)) return true;
  const { maxCityLevel } = levelsOf(c, player);
  if (maxCityLevel > 1) {
    const near = game.nearbyUnits(
      tile,
      r.city(maxCityLevel),
      UnitType.City,
      ({ unit }) => unit.owner() === player,
    );
    for (const { unit, distSquared } of near) {
      const range = r.city(unit.level());
      if (distSquared <= range * range) return true;
    }
  }
  return false;
}

/**
 * Úroveň nejlepší pevnosti (obranného postu) obránce, která na dlaždici
 * dosáhne; 0 = žádná.
 */
export function bestFortressLevel(
  game: Game,
  defender: Player,
  tile: TileRef,
): number {
  const c = cacheFor(game);
  const { maxPostLevel } = levelsOf(c, defender);
  if (maxPostLevel === 0) return 0;
  const base = game.config().defensePostRange();
  const maxRange = fortressRange(base, maxPostLevel, defender);
  if (
    !game.hasUnitNearby(tile, maxRange, UnitType.DefensePost, defender.id())
  ) {
    return 0;
  }
  let best = 0;
  const near = game.nearbyUnits(
    tile,
    maxRange,
    UnitType.DefensePost,
    ({ unit }) => unit.owner() === defender,
  );
  for (const { unit, distSquared } of near) {
    const range = fortressRange(base, unit.level(), defender);
    if (distSquared <= range * range && unit.level() > best) {
      best = unit.level();
    }
  }
  return best;
}
