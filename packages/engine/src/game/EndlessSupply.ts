// Nekonečný režim: dosah zásobování a nejlepší pevnost v okolí dlaždice.
//
// Zásobování: dlaždice je zásobená, když je v dosahu hlavního města (místa,
// kde stát vznikl, dokud ho drží), města, přístavu nebo továrny (nádraží).
// Útoky a obrana se ptají na každou dobývanou dlaždici, proto se odpověď
// drží pro čtverec 8×8 dlaždic po dobu jednoho vyhodnocovacího okna
// (ENDLESS.unrest.evalEveryTicks). Hodnota se počítá pro střed čtverce, takže
// nezávisí na tom, kterou dlaždicí se kdo zeptal první.

import { SupplyRoad } from "@openfront/engine-api/game/Endless";
import { TileRef } from "@openfront/engine-api/game/GameMap";
import { UnitType } from "@openfront/engine-api/game/GameTypes";
import {
  ENDLESS,
  fortressRange,
  roadRange,
  segmentDist2,
  supplyRanges,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { countryMap } from "@openfront/engine-lib/game/Countries";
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
  /** Funkční zásobovací cesty hráče (podle smallID). */
  roads: Map<number, SupplyRoad[]>;
}

const caches = new WeakMap<Game, SupplyCache>();

function cacheFor(game: Game): SupplyCache {
  const window = Math.floor(game.ticks() / ENDLESS.unrest.evalEveryTicks);
  let c = caches.get(game);
  if (c === undefined || c.window !== window) {
    c = { window, supplied: new Map(), levels: new Map(), roads: new Map() };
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

/**
 * Funguje cesta? Stát musí držet její začátek a aspoň minOwnedShare bodů
 * podél ní (dobytý úsek cestu přeruší).
 */
export function isRoadActive(
  game: Game,
  player: Player,
  road: SupplyRoad,
): boolean {
  const me = player.smallID();
  if (game.ownerID(road.a) !== me) return false;
  const ax = game.x(road.a);
  const ay = game.y(road.a);
  const bx = game.x(road.b);
  const by = game.y(road.b);
  const n = 10;
  let owned = 0;
  for (let i = 0; i <= n; i++) {
    const t = game.ref(
      Math.round(ax + ((bx - ax) * i) / n),
      Math.round(ay + ((by - ay) * i) / n),
    );
    if (game.ownerID(t) === me) owned++;
  }
  return owned / (n + 1) >= ENDLESS.roads.minOwnedShare;
}

function onActiveRoad(
  game: Game,
  c: SupplyCache,
  player: Player,
  tile: TileRef,
): boolean {
  if (player.roads().length === 0) return false;
  let active = c.roads.get(player.smallID());
  if (active === undefined) {
    active = player.roads().filter((r) => isRoadActive(game, player, r));
    c.roads.set(player.smallID(), active);
  }
  if (active.length === 0) return false;
  const range = roadRange(player, game.numLandTiles());
  const r2 = range * range;
  const px = game.x(tile);
  const py = game.y(tile);
  for (const r of active) {
    const d2 = segmentDist2(
      px,
      py,
      game.x(r.a),
      game.y(r.a),
      game.x(r.b),
      game.y(r.b),
    );
    if (d2 <= r2) return true;
  }
  return false;
}

/** Je dlaždice v dosahu zásobování hráče? */
/** Pole domovského státu hráče: to je zásobené vždy. */
export function isCoreTile(game: Game, player: Player, tile: TileRef): boolean {
  const core = player.coreCountry();
  if (core === 0) return false;
  return countryMap(game.map())?.countryAt(tile) === core;
}

export function isTileSupplied(
  game: Game,
  player: Player,
  tile: TileRef,
): boolean {
  if (isCoreTile(game, player, tile)) return true;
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
  if (game.hasUnitNearby(tile, r.airport, UnitType.Airport, id)) return true;
  if (onActiveRoad(game, c, player, tile)) return true;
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
