import { Garrison } from "@openfront/engine-api/game/Endless";
import { TileRef } from "@openfront/engine-api/game/GameMap";
import { ENDLESS } from "@openfront/engine-lib/configuration/EndlessRules";
import {
  zInt,
  zNum,
  zPlayerRef,
} from "@openfront/engine-lib/snapshot/SnapshotType";
import { z } from "zod";
import { Execution, Game, Player } from "../game/Game";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";

/**
 * Nekonečný režim: nastaví posádku v ohrožené oblasti na `troops` vojáků
 * (0 = rozpustit). Novou posádku jde postavit jen v oblasti, které hrozí
 * odtržení; přidaní vojáci odejdou z armády, ubraní se vrátí.
 */
export class GarrisonExecution implements Execution {
  constructor(
    private player: Player,
    private tile: TileRef,
    private troops: number,
  ) {}

  init(mg: Game, ticks: number): void {
    const reason = setGarrison(mg, this.player, this.tile, this.troops);
    if (reason !== null) console.warn(`[GarrisonExecution] ${reason}`);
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
    return GarrisonExecutionSnapshot.write({
      player: w.player(this.player),
      tile: this.tile,
      troops: this.troops,
    });
  }

  restoreSnapshot(s: GarrisonState, r: SnapshotReader): void {
    this.player = r.player(s.player);
    this.tile = s.tile;
    this.troops = s.troops;
  }
}

function within(mg: Game, a: TileRef, b: TileRef, radius: number): boolean {
  return mg.euclideanDistSquared(a, b) <= radius * radius;
}

/** Nastaví posádku; vrací důvod, proč to nejde (null = hotovo). */
export function setGarrison(
  mg: Game,
  player: Player,
  tile: TileRef,
  troops: number,
): string | null {
  if (!mg.config().isEndless()) return "not an endless game";
  if (!player.isAlive()) return "player is dead";
  if (!mg.isValidRef(tile)) return "invalid tile";
  const want = Math.max(0, Math.floor(troops));
  const list: Garrison[] = player.garrisons().map((g) => ({ ...g }));
  let g = list.find((x) => within(mg, x.tile, tile, x.radius));
  if (g === undefined) {
    if (want === 0) return "no garrison here";
    if (list.length >= ENDLESS.garrison.maxGarrisons) {
      return "too many garrisons";
    }
    const risk = player
      .secessionRisks()
      .find(
        (r) =>
          within(mg, r.tile, tile, r.radius) &&
          mg.ownerID(r.tile) === player.smallID(),
      );
    if (risk === undefined) return "no revolt threatens here";
    g = { tile: risk.tile, radius: risk.radius, troops: 0 };
    list.push(g);
  }
  let delta = want - g.troops;
  if (delta > 0) {
    // Armáda nesmí klesnout na nulu.
    delta = Math.min(delta, Math.max(0, Math.floor(player.troops()) - 1));
    if (delta <= 0 && g.troops === 0) return "not enough troops";
    player.removeTroops(delta);
  } else if (delta < 0) {
    player.addTroops(-delta);
  }
  g.troops += delta;
  player.setGarrisons(list.filter((x) => x.troops > 0));
  return null;
}

/**
 * Posádky na ztraceném území se rozpustí a vojáci se vrátí do armády.
 * Volá EndlessExecution při každém vyhodnocení hráče.
 */
export function disbandLostGarrisons(mg: Game, player: Player): void {
  const list = player.garrisons();
  if (list.length === 0) return;
  const kept = list.filter((g) => mg.ownerID(g.tile) === player.smallID());
  if (kept.length === list.length) return;
  for (const g of list) {
    if (!kept.includes(g)) player.addTroops(g.troops);
  }
  player.setGarrisons([...kept]);
}

const GarrisonStateSchema = z.object({
  player: zPlayerRef(),
  tile: zInt(),
  troops: zNum(),
});
type GarrisonState = z.infer<typeof GarrisonStateSchema>;

export const GarrisonExecutionSnapshot = execSnapshotType({
  name: "Garrison",
  version: 1,
  schema: GarrisonStateSchema,
  cls: () => GarrisonExecution,
});
