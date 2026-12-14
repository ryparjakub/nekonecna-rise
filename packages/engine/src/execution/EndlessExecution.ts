import {
  eraKey,
  RESEARCH_IDS,
  ResearchId,
} from "@openfront/engine-api/game/Endless";
import { TileRef } from "@openfront/engine-api/game/GameMap";
import {
  MessageType,
  Nation,
  PlayerInfo,
  PlayerType,
  TerraNullius,
} from "@openfront/engine-api/game/GameTypes";
import { GameID } from "@openfront/engine-api/Schemas";
import {
  ENDLESS,
  effectiveLevel,
  eraForGdp,
  overextension,
  researchCost,
} from "@openfront/engine-lib/configuration/EndlessRules";
import {
  resolveTribeNameData,
  TribeNameData,
} from "@openfront/engine-lib/execution/utils/TribeNames";
import { PseudoRandom } from "@openfront/engine-lib/PseudoRandom";
import {
  zInt,
  zNum,
  zRandom,
} from "@openfront/engine-lib/snapshot/SnapshotType";
import { simpleHash } from "@openfront/engine-lib/Util";
import { z } from "zod";
import { isTileSupplied } from "../game/EndlessSupply";
import { Execution, Game, Player } from "../game/Game";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";
import { NationExecution } from "./NationExecution";
import { PlayerExecution } from "./PlayerExecution";
import { canStartResearch, startResearch } from "./ResearchExecution";
import { SpawnExecution } from "./SpawnExecution";

/** Pod tuto hranici varování o nepokojích se znovu ohlásí. */
const UNREST_WARNINGS = [50, 80] as const;
const TICKS_PER_SECOND = 10;

/** Stát (člověk nebo národ), ne kmen ani volné území. */
function isState(x: Player | TerraNullius): boolean {
  return x.isPlayer() && x.type() !== PlayerType.Bot;
}

/**
 * Nekonečný režim: jedna globální execution, která drží svět při životě.
 *
 * - dokončuje výzkumy,
 * - měří zásobování (vzorek dlaždic), přetížení správy a nepokoje,
 * - při přetečení nepokojů odtrhne část státu jako nový stát (AI),
 * - na volnou zemi občas pošle nové kmeny,
 * - státy řízené počítačem zkoumají.
 *
 * Každý hráč se vyhodnocuje v jiném tiku okna (podle smallID), aby se práce
 * rozložila.
 */
export class EndlessExecution implements Execution {
  private active = true;
  private mg: Game | null = null;
  private random: PseudoRandom;
  private names: TribeNameData | null = null;
  /** Poslední nezásobená dlaždice ze vzorku: zárodek případného odtržení. */
  private lastUnsupplied = new Map<number, TileRef>();
  /** Nejvyšší ohlášené varování o nepokojích (podle smallID). */
  private warned = new Map<number, number>();
  /** Státy vzniklé odtržením (smallID). */
  private rebels = new Set<number>();
  private secessions = 0;

  constructor(private gameID: GameID) {
    this.random = new PseudoRandom(simpleHash(gameID) + 7919);
  }

  init(mg: Game, ticks: number): void {
    this.mg = mg;
  }

  tick(ticks: number): void {
    const mg = this.mg;
    if (mg === null) return;
    const u = ENDLESS.unrest;
    const players = mg.players();
    for (const p of players) {
      const active = p.activeResearch();
      if (active !== null && active.endTick <= ticks) {
        this.finishResearch(mg, p);
      }
      if (p.type() === PlayerType.Bot) continue;
      if ((ticks + p.smallID()) % u.evalEveryTicks === 0) {
        this.evaluate(mg, p);
      }
      if (
        p.type() === PlayerType.Nation &&
        (ticks + p.smallID()) % ENDLESS.ai.researchEveryTicks === 0
      ) {
        this.aiResearch(mg, p, ticks);
      }
    }
    if (ticks > 0 && ticks % ENDLESS.tribes.respawnEveryTicks === 0) {
      this.respawnTribes(mg);
    }
  }

  private finishResearch(mg: Game, p: Player): void {
    const id = p.completeResearch();
    if (id === null || p.type() !== PlayerType.Human) return;
    const messageKey = `endless.msg.research_done.${id}`;
    mg.displayMessage(messageKey, MessageType.RESEARCH, p.id(), undefined, {
      level: p.researchLevel(id),
    });
  }

  /** Zásobování, přetížení správy a nepokoje jednoho hráče. */
  private evaluate(mg: Game, p: Player): void {
    const u = ENDLESS.unrest;
    const n = p.numTilesOwned();
    if (n === 0) return;
    const land = mg.numLandTiles();
    const overext = overextension(p, land);

    const k = Math.min(u.samples, n);
    let ok = 0;
    for (let i = 0; i < k; i++) {
      const tile = p.tileAt(this.random.nextInt(0, n));
      if (isTileSupplied(mg, p, tile)) {
        ok++;
      } else {
        this.lastUnsupplied.set(p.smallID(), tile);
      }
    }
    const supplied = p.supplied() * (1 - u.smoothing) + (ok / k) * u.smoothing;
    p.setSupplyStats(supplied, overext);
    this.economy(mg, p);

    const calm =
      u.calmBase +
      u.calmPerTerritorialLevel *
        effectiveLevel(p.researchLevel("territorialDefense")) +
      u.calmPerAdministrationLevel *
        effectiveLevel(p.researchLevel("administration"));
    let delta = -calm;
    if (n >= u.minTiles) {
      delta +=
        u.growthUnsupplied * (1 - supplied) + u.growthOverextension * overext;
    }
    // Dlouhá válka unavuje i obyvatele.
    delta += (ENDLESS.war.unrestPerEvalAtMax * p.warWeariness()) / 100;
    p.setUnrest(p.unrest() + delta);
    this.warnUnrest(mg, p);

    if (p.unrest() >= u.secessionAt) {
      this.secede(mg, p);
    }
  }

  /**
   * Hospodářství jednoho hráče: válečná únava a mírová prosperita, HDP
   * (produkce zlata za minutu) a postup do vyšší éry rozvoje.
   */
  private economy(mg: Game, p: Player): void {
    const w = ENDLESS.war;
    const dt = ENDLESS.unrest.evalEveryTicks / TICKS_PER_SECOND;

    // Válka = útok na jiný stát; kmeny a volné území se nepočítají.
    const atWar = p.outgoingAttacks().some((a) => isState(a.target()));
    const attacked = p.incomingAttacks().some((a) => isState(a.attacker()));
    p.setWarState(
      atWar
        ? p.warWeariness() + w.wearinessPerEval
        : p.warWeariness() - w.wearinessDecayPerEval,
      atWar || attacked
        ? p.peace() - dt / w.peaceDropSeconds
        : p.peace() + dt / w.peaceRampSeconds,
    );

    // HDP: práce podle aktuální sazby + obchod a vlaky od minulého měření.
    const sample = Number(p.tradeGold() + p.trainGold());
    const fresh = p.gdp() === 0 && p.gdpSample() === 0;
    const traded = fresh ? 0 : Math.max(0, sample - p.gdpSample());
    const perMinute =
      (Number(mg.config().goldAdditionRate(p)) * TICKS_PER_SECOND +
        traded / dt) *
      60;
    const alpha = Math.min(1, dt / ENDLESS.economy.gdpSmoothingSeconds);
    const gdp = fresh ? perMinute : p.gdp() + alpha * (perMinute - p.gdp());
    p.setGdp(gdp, sample);

    const era = eraForGdp(gdp);
    if (era <= p.era()) return;
    p.setEra(era);
    if (p.type() === PlayerType.Human) {
      const { key, goldenAge } = eraKey(era);
      const messageKey = `endless.msg.era.${key}`;
      mg.displayMessage(messageKey, MessageType.ERA, p.id(), undefined, {
        n: goldenAge,
      });
    }
  }

  private warnUnrest(mg: Game, p: Player): void {
    const unrest = p.unrest();
    const prev = this.warned.get(p.smallID()) ?? 0;
    let level = 0;
    for (const w of UNREST_WARNINGS) if (unrest >= w) level = w;
    if (level > prev && p.type() === PlayerType.Human) {
      const messageKey = `endless.msg.unrest_${level}`;
      mg.displayMessage(messageKey, MessageType.UNREST, p.id());
    }
    // Varování se smí opakovat, až nepokoje klesnou o kus pod práh.
    if (level > prev || unrest < prev - 10) {
      this.warned.set(p.smallID(), level);
    }
  }

  /** Odtrhne nezásobenou část státu jako nový stát řízený počítačem. */
  private secede(mg: Game, p: Player): void {
    const u = ENDLESS.unrest;
    // Při velkém přetížení se odtrhne víc oblastí naráz.
    const regions = Math.min(
      u.maxRegionsPerCrisis,
      1 + Math.floor(p.overextension()),
    );
    for (let i = 0; i < regions; i++) {
      if (!this.secedeRegion(mg, p)) break;
    }
    p.setUnrest(u.afterSecession);
  }

  /** Odtrhne jednu oblast jako nový stát; false, když to nejde. */
  private secedeRegion(mg: Game, p: Player): boolean {
    const u = ENDLESS.unrest;
    let rebelsAlive = 0;
    for (const id of this.rebels) {
      const r = mg.playerBySmallID(id);
      if (r.isPlayer() && r.isAlive()) rebelsAlive++;
    }
    if (rebelsAlive >= u.maxRebelStates) {
      return false;
    }

    const seed = this.secessionSeed(mg, p);
    if (seed === null) {
      return false;
    }
    const n = p.numTilesOwned();
    // Přetížená říše ztrácí větší kusy; strop je podíl pevniny mapy.
    const takeShare = Math.min(
      u.secessionMaxShare,
      u.secessionShare + u.secessionSharePerOverextension * p.overextension(),
    );
    const maxTiles = u.secessionMaxShareOfLand * mg.numLandTiles();
    const target = Math.floor(
      Math.min(
        n / 3,
        Math.max(u.secessionMinTiles, Math.min(maxTiles, n * takeShare)),
      ),
    );
    const region = this.region(mg, p, seed, target);
    if (region.length < Math.min(u.secessionMinTiles, target)) {
      return false;
    }

    const name = this.rebelName(mg);
    const info = new PlayerInfo(
      name,
      PlayerType.Nation,
      null,
      this.random.nextID(),
    );
    const rebel = mg.addPlayer(info);
    // Povstalci si odvedou víc vojáků, než odpovídá území (dezerce).
    const take = Math.min(
      u.rebelMaxTroopTake,
      (region.length / n) * u.rebelTroopTakeMultiplier,
    );
    const troops = p.troops() * take;
    p.removeTroops(troops);
    for (const t of region) rebel.conquer(t);
    rebel.addTroops(troops * u.rebelTroopShare);
    // Odtržená provincie si odnese know-how i část pokladny.
    for (const id of RESEARCH_IDS) {
      const inherited = Math.floor(p.researchLevel(id) * u.rebelResearchShare);
      if (inherited > 0) rebel.setResearchLevel(id, inherited);
    }
    const gold = (p.gold() * BigInt(Math.round(take * 1000))) / 1000n;
    if (gold > 0n) {
      p.removeGold(gold);
      rebel.addGold(gold);
    }
    rebel.setSpawnTile(seed);
    mg.addExecution(
      new PlayerExecution(rebel),
      new NationExecution(this.gameID, new Nation(undefined, info)),
    );
    this.rebels.add(rebel.smallID());
    this.secessions++;
    this.lastUnsupplied.delete(p.smallID());

    if (p.type() === PlayerType.Human) {
      mg.displayMessage(
        "endless.msg.secession",
        MessageType.UNREST,
        p.id(),
        undefined,
        { name, tiles: region.length },
        undefined,
        rebel.id(),
      );
    }
    return true;
  }

  /** Zárodek odtržení: nezásobená dlaždice, jinak nejvzdálenější ze vzorku. */
  private secessionSeed(mg: Game, p: Player): TileRef | null {
    const capital = p.spawnTile();
    const last = this.lastUnsupplied.get(p.smallID());
    if (last !== undefined && mg.ownerID(last) === p.smallID()) {
      if (capital === undefined || last !== capital) return last;
    }
    const n = p.numTilesOwned();
    if (n === 0) return null;
    let best: TileRef | null = null;
    let bestDist = -1;
    for (let i = 0; i < 16; i++) {
      const t = p.tileAt(this.random.nextInt(0, n));
      const d = capital === undefined ? 0 : mg.euclideanDistSquared(capital, t);
      if (d > bestDist && t !== capital) {
        best = t;
        bestDist = d;
      }
    }
    return best;
  }

  /** Souvislá oblast hráče kolem zárodku (do šířky), bez hlavního města. */
  private region(
    mg: Game,
    p: Player,
    seed: TileRef,
    target: number,
  ): TileRef[] {
    const owner = p.smallID();
    const capital = p.spawnTile();
    const seen = new Set<TileRef>([seed]);
    const out: TileRef[] = [];
    const queue: TileRef[] = [seed];
    let head = 0;
    while (head < queue.length && out.length < target) {
      const t = queue[head++];
      if (t === capital) continue;
      out.push(t);
      for (const nb of mg.neighbors(t)) {
        if (seen.has(nb)) continue;
        seen.add(nb);
        if (mg.ownerID(nb) === owner && mg.isLand(nb) && !mg.isImpassable(nb)) {
          queue.push(nb);
        }
      }
    }
    return out;
  }

  private rebelName(mg: Game): string {
    this.names ??= resolveTribeNameData(mg.config().gameConfig().gameMap);
    const { prefixes, suffixes } = this.names;
    for (let attempt = 0; attempt < 8; attempt++) {
      const name = `${prefixes[this.random.nextInt(0, prefixes.length)]} ${
        suffixes[this.random.nextInt(0, suffixes.length)]
      }`;
      if (!mg.players().some((pl) => pl.name() === name)) return name;
    }
    return `Rebels ${this.secessions + 1}`;
  }

  /** Stát řízený počítačem začne nejlevnější výzkum, když má rezervu. */
  private aiResearch(mg: Game, p: Player, ticks: number): void {
    if (p.activeResearch() !== null || !p.isAlive()) return;
    let best: ResearchId | null = null;
    let bestCost = 0n;
    for (const id of RESEARCH_IDS) {
      const cost = researchCost(id, p.researchLevel(id));
      if (best === null || cost < bestCost) {
        best = id;
        bestCost = cost;
      }
    }
    if (best === null) return;
    const reserve = BigInt(
      Math.round(Number(bestCost) * ENDLESS.ai.goldReserve),
    );
    if (p.gold() < reserve) return;
    if (canStartResearch(mg, p, best) === null) {
      startResearch(mg, p, best, ticks);
    }
  }

  /** Na volnou zemi pošle pár nových kmenů, aby svět nezůstal prázdný. */
  private respawnTribes(mg: Game): void {
    const t = ENDLESS.tribes;
    const land = mg.numLandTiles();
    let owned = 0;
    for (const p of mg.players()) owned += p.numTilesOwned();
    if ((land - owned) / land < t.minFreeLandShare) return;
    this.names ??= resolveTribeNameData(mg.config().gameConfig().gameMap);
    const { prefixes, suffixes } = this.names;
    for (let i = 0; i < t.maxPerWave; i++) {
      const name = `${prefixes[this.random.nextInt(0, prefixes.length)]} ${
        suffixes[this.random.nextInt(0, suffixes.length)]
      }`;
      mg.addExecution(
        new SpawnExecution(
          this.gameID,
          new PlayerInfo(name, PlayerType.Bot, null, this.random.nextID()),
        ),
      );
    }
  }

  isActive(): boolean {
    return this.active;
  }

  activeDuringSpawnPhase(): boolean {
    return false;
  }

  snapshot(w: SnapshotWriter): ExecRecord {
    return EndlessExecutionSnapshot.write({
      gameID: this.gameID,
      initialized: this.mg !== null,
      random: w.random(this.random),
      lastUnsupplied: [...this.lastUnsupplied],
      warned: [...this.warned],
      rebels: [...this.rebels],
      secessions: this.secessions,
    });
  }

  restoreSnapshot(s: EndlessState, r: SnapshotReader): void {
    this.active = true;
    this.gameID = s.gameID;
    this.mg = s.initialized ? r.game : null;
    this.random = r.random(s.random);
    this.names = null;
    this.lastUnsupplied = new Map(s.lastUnsupplied);
    this.warned = new Map(s.warned);
    this.rebels = new Set(s.rebels);
    this.secessions = s.secessions;
  }

  /** Pro testy a simulace: kolik států se zatím odtrhlo. */
  secessionCount(): number {
    return this.secessions;
  }
}

const EndlessStateSchema = z.object({
  gameID: z.string(),
  initialized: z.boolean(),
  random: zRandom(),
  lastUnsupplied: z.array(z.tuple([zInt(), zNum()])),
  warned: z.array(z.tuple([zInt(), zInt()])),
  rebels: z.array(zInt()),
  secessions: zInt(),
});
type EndlessState = z.infer<typeof EndlessStateSchema>;

export const EndlessExecutionSnapshot = execSnapshotType({
  name: "Endless",
  version: 1,
  schema: EndlessStateSchema,
  cls: () => EndlessExecution,
});
