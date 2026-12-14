import { TileRef } from "@openfront/engine-api/game/GameMap";
import {
  MessageType,
  PlayerType,
  UnitType,
} from "@openfront/engine-api/game/GameTypes";
import {
  ENDLESS,
  roadCost,
  segmentDist2,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { renderNumber } from "@openfront/engine-lib/Format";
import { zInt, zPlayerRef } from "@openfront/engine-lib/snapshot/SnapshotType";
import { z } from "zod";
import { isTileSupplied } from "../game/EndlessSupply";
import { Execution, Game, Player } from "../game/Game";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";
import { ConstructionExecution } from "./ConstructionExecution";
import { UpgradeStructureExecution } from "./UpgradeStructureExecution";

/**
 * Nástroje tažením (nekonečný režim):
 *  - "fortify": obranné posty podél vlastní hranice kolem tažené čáry,
 *  - "road": zásobovací cesta z `from` do `to`.
 */
export class DragToolExecution implements Execution {
  constructor(
    private player: Player,
    private tool: "fortify" | "road",
    private from: TileRef,
    private to: TileRef,
  ) {}

  init(mg: Game, ticks: number): void {
    const reason =
      this.tool === "fortify"
        ? fortifyLine(mg, this.player, this.from, this.to)
        : buildRoad(mg, this.player, this.from, this.to);
    if (reason !== null) console.warn(`[DragToolExecution] ${reason}`);
  }

  tick(ticks: number): void {
    return;
  }

  isActive(): boolean {
    return false;
  }

  activeDuringSpawnPhase(): boolean {
    return false;
  }

  snapshot(w: SnapshotWriter): ExecRecord {
    return DragToolExecutionSnapshot.write({
      player: w.player(this.player),
      tool: this.tool,
      from: this.from,
      to: this.to,
    });
  }

  restoreSnapshot(s: DragToolState, r: SnapshotReader): void {
    this.player = r.player(s.player);
    this.tool = s.tool;
    this.from = s.from;
    this.to = s.to;
  }
}

/**
 * Postaví obranné posty na vlastní hranici v pásu kolem úsečky (po
 * fortify.spacingTiles podél ní) a jednou vylepší posty, které tam už stojí.
 */
export function fortifyLine(
  mg: Game,
  player: Player,
  from: TileRef,
  to: TileRef,
): string | null {
  if (!mg.config().isEndless()) return "not an endless game";
  if (!player.isAlive()) return "player is dead";
  if (!mg.isValidRef(from) || !mg.isValidRef(to)) return "invalid tile";
  const f = ENDLESS.fortify;
  const ax = mg.x(from);
  const ay = mg.y(from);
  const bx = mg.x(to);
  const by = mg.y(to);
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  const snap2 = f.snapTiles * f.snapTiles;

  // Vlastní hraniční dlaždice v pásu, seřazené podél čáry.
  const strip: { tile: TileRef; t: number }[] = [];
  for (const tile of player.borderTiles()) {
    const px = mg.x(tile);
    const py = mg.y(tile);
    if (segmentDist2(px, py, ax, ay, bx, by) > snap2) continue;
    const t = len2 === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / len2;
    strip.push({ tile, t: Math.max(0, Math.min(1, t)) });
  }
  if (strip.length === 0) return "no own border near the line";
  strip.sort((p, q) => p.t - q.t || p.tile - q.tile);

  // Posty, které už v pásu stojí, se vylepší.
  const len = Math.sqrt(len2);
  const existing = player
    .units(UnitType.DefensePost)
    .filter(
      (u) =>
        segmentDist2(mg.x(u.tile()), mg.y(u.tile()), ax, ay, bx, by) <=
        snap2 * 2,
    );
  for (const post of existing) {
    mg.addExecution(new UpgradeStructureExecution(player, post.id()));
  }

  // Nové posty po spacingTiles; mezery u stávajících postů se vynechají.
  const spacing2 = f.spacingTiles * f.spacingTiles;
  const placed: TileRef[] = existing.map((u) => u.tile());
  let built = 0;
  const steps = Math.max(1, Math.round(len / f.spacingTiles));
  for (let i = 0; i <= steps && built < f.maxPosts; i++) {
    const target = steps === 0 ? 0 : i / steps;
    let best: TileRef | null = null;
    let bestD = Infinity;
    for (const s of strip) {
      const d = Math.abs(s.t - target);
      if (d < bestD) {
        bestD = d;
        best = s.tile;
      }
    }
    if (best === null) continue;
    if (
      placed.some((p) => mg.euclideanDistSquared(p, best!) < spacing2 * 0.5)
    ) {
      continue;
    }
    if (player.canBuild(UnitType.DefensePost, best) === false) continue;
    placed.push(best);
    mg.addExecution(
      new ConstructionExecution(player, UnitType.DefensePost, best),
    );
    built++;
  }
  if (built === 0 && existing.length === 0) return "nothing to build";
  return null;
}

/** Postaví zásobovací cestu; vrací důvod, proč to nejde (null = hotovo). */
export function buildRoad(
  mg: Game,
  player: Player,
  from: TileRef,
  to: TileRef,
): string | null {
  if (!mg.config().isEndless()) return "not an endless game";
  if (!player.isAlive()) return "player is dead";
  if (!mg.isValidRef(from) || !mg.isValidRef(to)) return "invalid tile";
  const r = ENDLESS.roads;
  if (player.roads().length >= r.maxRoads) return "too many roads";
  if (mg.ownerID(from) !== player.smallID()) return "road must start at home";
  if (!isTileSupplied(mg, player, from)) return "road must start supplied";
  const length = Math.min(
    r.maxLength,
    Math.sqrt(mg.euclideanDistSquared(from, to)),
  );
  if (length < 3) return "road too short";
  // Delší tah se zkrátí na maxLength ve směru tahu.
  let end = to;
  const full = Math.sqrt(mg.euclideanDistSquared(from, to));
  if (full > length) {
    const k = length / full;
    end = mg.ref(
      Math.round(mg.x(from) + (mg.x(to) - mg.x(from)) * k),
      Math.round(mg.y(from) + (mg.y(to) - mg.y(from)) * k),
    );
  }
  const cost = roadCost(length);
  if (player.gold() < cost) return "not enough gold";
  player.removeGold(cost);
  player.setRoads([...player.roads(), { a: from, b: end }]);
  if (player.type() === PlayerType.Human) {
    mg.displayMessage(
      "endless.msg.road_built",
      MessageType.RESEARCH,
      player.id(),
      undefined,
      { gold: renderNumber(cost), tiles: Math.round(length) },
    );
  }
  return null;
}

const DragToolStateSchema = z.object({
  player: zPlayerRef(),
  tool: z.enum(["fortify", "road"]),
  from: zInt(),
  to: zInt(),
});
type DragToolState = z.infer<typeof DragToolStateSchema>;

export const DragToolExecutionSnapshot = execSnapshotType({
  name: "DragTool",
  version: 1,
  schema: DragToolStateSchema,
  cls: () => DragToolExecution,
});
