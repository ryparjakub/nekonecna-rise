import { EndlessModifier } from "@openfront/engine-api/game/Endless";
import {
  MessageType,
  PlayerType,
  UnitType,
} from "@openfront/engine-api/game/GameTypes";
import {
  choiceGold,
  ENDLESS,
  eventData,
  EVENTS,
  goalAt,
  goalProgress,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { mineralMap } from "@openfront/engine-lib/game/Minerals";
import { PseudoRandom } from "@openfront/engine-lib/PseudoRandom";
import { zInt, zPlayerRef } from "@openfront/engine-lib/snapshot/SnapshotType";
import { z } from "zod";
import { Execution, Game, Player } from "../game/Game";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";

/**
 * Správa země (nekonečný režim, jen hráči-lidé): úkoly státu s odměnou
 * a události s rozhodnutím. Volá se z EndlessExecution při každém
 * vyhodnocení hráče; volbu hráče přináší EventChoiceExecution.
 */
export function updateStewardship(
  mg: Game,
  p: Player,
  random: PseudoRandom,
): void {
  if (p.type() !== PlayerType.Human || mg.inSpawnPhase()) return;
  const now = mg.ticks();
  const ev = ENDLESS.events;
  let st = p.stewardship();

  // Prošlé vlivy událostí.
  if (st.modifiers.some((m) => m.until <= now)) {
    st = { ...st, modifiers: st.modifiers.filter((m) => m.until > now) };
    p.setStewardship(st);
  }

  // Úkol státu.
  const goal = goalAt(st.goal);
  const minerals = mineralMap(mg.map());
  if (goalProgress(p, goal, (t) => minerals.isDeposit(t)) >= goal.target) {
    p.addGold(BigInt(goal.reward));
    st = { ...p.stewardship(), goal: st.goal + 1 };
    p.setStewardship(st);
    mg.displayMessage(
      "endless.msg.goal_done",
      MessageType.ERA,
      p.id(),
      BigInt(goal.reward),
      { goal: goal.id },
    );
  }

  // Událost: po uplynutí času na rozhodnutí platí poslední volba.
  if (st.event !== null && now >= st.event.expiresAt) {
    const last = (eventData(st.event.id)?.choices.length ?? 1) - 1;
    if (chooseEvent(mg, p, last) !== null) {
      p.setStewardship({ ...p.stewardship(), event: null });
    }
    st = p.stewardship();
  }
  if (st.event !== null) return;
  if (st.nextEventAt < 0) {
    p.setStewardship({ ...st, nextEventAt: now + ev.firstAfterTicks });
    return;
  }
  if (now < st.nextEventAt) return;

  const eligible = EVENTS.filter((e) => {
    switch (e.requires) {
      case "factory":
        return p.units(UnitType.Factory).length > 0;
      case "airport":
        return p.units(UnitType.Airport).length > 0;
      case "research":
        return p.activeResearch() !== null;
      default:
        return true;
    }
  });
  const next = now + ev.everyTicks + random.nextInt(0, ev.jitterTicks + 1);
  if (eligible.length === 0 || p.numTilesOwned() === 0) {
    p.setStewardship({ ...st, nextEventAt: next });
    return;
  }
  const pick = eligible[random.nextInt(0, eligible.length)];
  const tile = pick.place
    ? p.tileAt(random.nextInt(0, p.numTilesOwned()))
    : null;
  p.setStewardship({
    ...st,
    nextEventAt: next,
    event: { id: pick.id, tile, expiresAt: now + ev.decideTicks },
  });
}

/** Použije volbu `index` u čekající události; vrací důvod, proč ne. */
export function chooseEvent(mg: Game, p: Player, index: number): string | null {
  const st = p.stewardship();
  if (st.event === null) return "no event";
  const data = eventData(st.event.id);
  if (data === undefined) return "unknown event";
  const choice = data.choices[index];
  if (choice === undefined) return "invalid choice";

  const gold = choiceGold(p, choice);
  if (gold < 0 && p.gold() < BigInt(-gold)) return "not enough gold";
  if (gold > 0) p.addGold(BigInt(gold));
  if (gold < 0) p.removeGold(BigInt(-gold));
  if (choice.unrest) p.setUnrest(p.unrest() + choice.unrest);
  if (choice.troops) p.addTroops(Math.round(p.troops() * choice.troops));
  const active = p.activeResearch();
  if (choice.research && active !== null) {
    const now = mg.ticks();
    const left = Math.max(0, active.endTick - now);
    p.startResearch(
      active.id,
      active.startTick,
      now + Math.round(left * (1 - choice.research)),
    );
  }
  const modifiers: EndlessModifier[] = [...p.stewardship().modifiers];
  if (choice.modifier) {
    modifiers.push({
      id: data.id,
      gold: choice.modifier.gold,
      until: mg.ticks() + choice.modifier.ticks,
    });
  }
  p.setStewardship({ ...p.stewardship(), event: null, modifiers });
  return null;
}

/** Hráč volí u čekající události (intent event_choice). */
export class EventChoiceExecution implements Execution {
  constructor(
    private player: Player,
    private choice: number,
  ) {}

  init(mg: Game, ticks: number): void {
    if (!mg.config().isEndless()) return;
    const reason = chooseEvent(mg, this.player, this.choice);
    if (reason !== null) console.warn(`[EventChoiceExecution] ${reason}`);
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
    return EventChoiceExecutionSnapshot.write({
      player: w.player(this.player),
      choice: this.choice,
    });
  }

  restoreSnapshot(s: EventChoiceState, r: SnapshotReader): void {
    this.player = r.player(s.player);
    this.choice = s.choice;
  }
}

const EventChoiceStateSchema = z.object({
  player: zPlayerRef(),
  choice: zInt(),
});
type EventChoiceState = z.infer<typeof EventChoiceStateSchema>;

export const EventChoiceExecutionSnapshot = execSnapshotType({
  name: "EventChoice",
  version: 1,
  schema: EventChoiceStateSchema,
  cls: () => EventChoiceExecution,
});
