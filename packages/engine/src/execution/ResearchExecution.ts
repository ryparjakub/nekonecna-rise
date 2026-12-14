import { ResearchId } from "@openfront/engine-api/game/Endless";
import { MessageType, PlayerType } from "@openfront/engine-api/game/GameTypes";
import { researchTicks } from "@openfront/engine-lib/configuration/EndlessRules";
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
 * Nekonečný režim: hráč začne výzkum další úrovně. Zaplatí hned, výzkum
 * doběhne za researchTicks (dokončuje ho EndlessExecution). Najednou běží
 * nejvýš jeden výzkum.
 */
export class ResearchExecution implements Execution {
  constructor(
    private player: Player,
    private research: ResearchId,
  ) {}

  init(mg: Game, ticks: number): void {
    const reason = canStartResearch(mg, this.player, this.research);
    if (reason !== null) {
      console.warn(`[ResearchExecution] ${this.research}: ${reason}`);
      return;
    }
    startResearch(mg, this.player, this.research, ticks);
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
    return ResearchExecutionSnapshot.write({
      player: w.player(this.player),
      research: this.research,
    });
  }

  restoreSnapshot(s: ResearchState, r: SnapshotReader): void {
    this.player = r.player(s.player);
    this.research = s.research as ResearchId;
  }
}

/** Proč výzkum nejde začít (null = jde). */
export function canStartResearch(
  mg: Game,
  player: Player,
  research: ResearchId,
): string | null {
  if (!mg.config().isEndless()) return "not an endless game";
  if (!player.isAlive()) return "player is dead";
  if (player.activeResearch() !== null) return "research already running";
  const cost = mg.config().researchCostFor(player, research);
  if (player.gold() < cost) return "not enough gold";
  return null;
}

/** Zaplatí a spustí výzkum (volající ověří canStartResearch). */
export function startResearch(
  mg: Game,
  player: Player,
  research: ResearchId,
  ticks: number,
): void {
  const level = player.researchLevel(research);
  player.removeGold(mg.config().researchCostFor(player, research));
  player.startResearch(research, ticks, ticks + researchTicks(research, level));
  if (player.type() === PlayerType.Human) {
    const messageKey = `endless.msg.research_started.${research}`;
    mg.displayMessage(
      messageKey,
      MessageType.RESEARCH,
      player.id(),
      undefined,
      { level: level + 1 },
    );
  }
}

const ResearchStateSchema = z.object({
  player: zPlayerRef(),
  research: z.string(),
});
type ResearchState = z.infer<typeof ResearchStateSchema>;

export const ResearchExecutionSnapshot = execSnapshotType({
  name: "Research",
  version: 1,
  schema: ResearchStateSchema,
  cls: () => ResearchExecution,
});
