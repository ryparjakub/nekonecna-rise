// Automatické ukládání nekonečné hry do prohlížeče (LocalSaves).
// Ukládá v pravidelném intervalu skutečného času, jen když se hra mezitím
// posunula; drží posledních MAX_AUTOSAVES pozic.

import { CustomGameMap, GameType } from "@openfront/engine-api/game/GameTypes";
import { ClientEnv } from "../ClientEnv";
import { Controller } from "../Controller";
import { defaultSaveName } from "../hud/layers/SettingsModal";
import { uploadSavedGame } from "../SavedGamesApi";
import { getMapName, translateText } from "../Utils";
import { GameView } from "../view";

/** Jak často se hra automaticky ukládá (skutečný čas). */
export const AUTOSAVE_INTERVAL_MS = 3 * 60 * 1000;

export class AutoSaveController implements Controller {
  private readonly enabled: boolean;
  private lastSaveAt = performance.now();
  private lastSavedTick = -1;
  private saving = false;

  constructor(private readonly game: GameView) {
    const cfg = game.config().gameConfig();
    this.enabled =
      cfg.endless === true &&
      cfg.gameType === GameType.Singleplayer &&
      cfg.tutorial !== true &&
      cfg.gameMap !== CustomGameMap &&
      !game.config().isReplay();
  }

  getTickIntervalMs() {
    return 5000;
  }

  tick() {
    if (!this.enabled || this.saving) return;
    if (performance.now() - this.lastSaveAt < AUTOSAVE_INTERVAL_MS) return;
    if (this.game.inSpawnPhase()) return;
    const me = this.game.myPlayer();
    if (me === null || !me.isAlive()) return;
    // Pozastavená hra se nemění: není co ukládat.
    if (this.game.ticks() === this.lastSavedTick) return;
    void this.save();
  }

  private async save(): Promise<void> {
    this.saving = true;
    this.lastSaveAt = performance.now();
    const tick = this.game.ticks();
    try {
      const snapshot = await this.game.worker.snapshot(ClientEnv.gitCommit());
      const map = this.game.config().gameConfig().gameMap;
      const name = defaultSaveName(
        `${translateText("saved_games.autosave_badge")} ${getMapName(map) ?? map}`,
        new Date(),
      );
      const result = await uploadSavedGame(snapshot, {
        name,
        map,
        tick,
        autosave: true,
      });
      if (typeof result === "string") {
        console.warn("Autosave failed:", result);
      } else {
        this.lastSavedTick = tick;
      }
    } catch (err) {
      console.warn("Autosave failed", err);
    } finally {
      this.saving = false;
    }
  }
}
