import { MessageType, PlayerType } from "@openfront/engine-api/game/GameTypes";
import {
  calmUnrestCost,
  ENDLESS,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { renderNumber } from "@openfront/engine-lib/Format";
import { zPlayerRef } from "@openfront/engine-lib/snapshot/SnapshotType";
import { z } from "zod";
import { Execution, Game, Player } from "../game/Game";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";

/**
 * Nekonečný režim: hráč zaplatí (několik minut HDP) a nepokoje okamžitě
 * klesnou o ENDLESS.unrest.calmAction.amount bodů.
 */
export class CalmUnrestExecution implements Execution {
  constructor(private player: Player) {}

  init(mg: Game, ticks: number): void {
    const reason = canCalmUnrest(mg, this.player);
    if (reason !== null) {
      console.warn(`[CalmUnrestExecution] ${reason}`);
      return;
    }
    const cost = calmUnrestCost(this.player.gdp());
    this.player.removeGold(cost);
    this.player.setUnrest(
      this.player.unrest() - ENDLESS.unrest.calmAction.amount,
    );
    if (this.player.type() === PlayerType.Human) {
      mg.displayMessage(
        "endless.msg.calmed",
        MessageType.UNREST,
        this.player.id(),
        undefined,
        { gold: renderNumber(cost), value: ENDLESS.unrest.calmAction.amount },
      );
    }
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
    return CalmUnrestExecutionSnapshot.write({
      player: w.player(this.player),
    });
  }

  restoreSnapshot(s: CalmUnrestState, r: SnapshotReader): void {
    this.player = r.player(s.player);
  }
}

/** Proč uklidnění nejde (null = jde). */
export function canCalmUnrest(mg: Game, player: Player): string | null {
  if (!mg.config().isEndless()) return "not an endless game";
  if (!player.isAlive()) return "player is dead";
  if (player.unrest() <= 0) return "no unrest";
  if (player.gold() < calmUnrestCost(player.gdp())) return "not enough gold";
  return null;
}

const CalmUnrestStateSchema = z.object({
  player: zPlayerRef(),
});
type CalmUnrestState = z.infer<typeof CalmUnrestStateSchema>;

export const CalmUnrestExecutionSnapshot = execSnapshotType({
  name: "CalmUnrest",
  version: 1,
  schema: CalmUnrestStateSchema,
  cls: () => CalmUnrestExecution,
});
