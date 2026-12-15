import type { Garrison, ResearchId, Stewardship } from "./Endless";
import { GameMap, TileRef } from "./GameMap";
import {
  Gold,
  PlayerID,
  PlayerType,
  TerraNullius,
  UnitType,
} from "./GameTypes";

/*
 * Read-only views of game state that rules code (Config, UnitGrid,
 * execution/NukeAlliance) runs on. The engine's Player/Unit/Game and the client's
 * PlayerView/UnitView/GameView both satisfy them, so the same rules run on
 * either side without the rules importing the engine or the client.
 *
 * Each interface lists exactly the members rules code calls. Add a member
 * only when a rule needs it, and implement it on both sides.
 */

export interface PlayerLike {
  id(): PlayerID;
  smallID(): number;
  isPlayer(): boolean;
  type(): PlayerType;
  isLobbyCreator(): boolean;
  numTilesOwned(): number;
  troops(): number;
  gold(): Gold;
  units(type: UnitType): readonly UnitLike[];
  /** Nekonečný režim: úroveň výzkumu (0 mimo nekonečný režim). */
  researchLevel(id: ResearchId): number;
  /** Nekonečný režim: nepokoje 0–100 (0 mimo nekonečný režim). */
  unrest(): number;
  /** Nekonečný režim: přetížení správy (0 = v kapacitě). */
  overextension(): number;
  /** Nekonečný režim: nejvyšší dosažená éra rozvoje (0 mimo něj). */
  era(): number;
  /** Nekonečný režim: válečná únava 0–100. */
  warWeariness(): number;
  /** Nekonečný režim: mírová prosperita 0–1. */
  peace(): number;
  /** Nekonečný režim: posádky v ohrožených oblastech (mimo armádu). */
  garrisons?(): readonly Garrison[];
  /** Nekonečný režim: úkoly, události a jejich dočasné vlivy na příjem. */
  stewardship?(): Stewardship;
}

export interface UnitLike {
  type(): UnitType;
  owner(): PlayerLike;
  tile(): TileRef;
  lastTile(): TileRef;
  isActive(): boolean;
  isUnderConstruction(): boolean;
  level(): number;
}

export interface GameLike extends GameMap {
  owner(ref: TileRef): PlayerLike | TerraNullius;
  isSpawnImmunityActive(): boolean;
  isNationSpawnImmunityActive(): boolean;
  anyUnitNearby(
    tile: TileRef,
    searchRange: number,
    types: readonly UnitType[],
    predicate: (unit: UnitLike) => boolean,
    playerId?: PlayerID,
    includeUnderConstruction?: boolean,
  ): boolean;
  nearbyUnits(
    tile: TileRef,
    searchRange: number,
    types: UnitType | readonly UnitType[],
    predicate?: UnitPredicate,
  ): Array<{ unit: UnitLike; distSquared: number }>;
}

/**
 * The read surface of TileSet, mirroring the parts of ReadonlySet that
 * simulation code uses. A native Set<TileRef> also satisfies this interface.
 */
export interface ReadonlyTileSet {
  readonly size: number;
  has(tile: TileRef): boolean;
  forEach(
    callback: (tile: TileRef, tile2: TileRef, set: ReadonlyTileSet) => void,
  ): void;
  values(): IterableIterator<TileRef>;
  [Symbol.iterator](): IterableIterator<TileRef>;
}

export type UnitPredicate = (value: {
  unit: UnitLike;
  distSquared: number;
}) => boolean;
