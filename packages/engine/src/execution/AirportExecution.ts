import { UnitType } from "@openfront/engine-api/game/GameTypes";
import { ENDLESS } from "@openfront/engine-lib/configuration/EndlessRules";
import { PseudoRandom } from "@openfront/engine-lib/PseudoRandom";
import {
  zNum,
  zRandom,
  zRef,
} from "@openfront/engine-lib/snapshot/SnapshotType";
import { z } from "zod";
import { Execution, Game, Unit } from "../game/Game";
import { execSnapshotType } from "../snapshot/ExecutionSnapshot";
import type {
  ExecRecord,
  SnapshotReader,
  SnapshotWriter,
} from "../snapshot/SnapshotContext";

/**
 * Letiště: každých ENDLESS.airport.flightEveryTicks (vyšší úroveň častěji)
 * vypraví let na jiné letiště vlastního státu nebo státu, se kterým se
 * obchoduje. Po přistání dostanou zlato obě strany (PlaneExecution).
 */
export class AirportExecution implements Execution {
  private active = true;
  private mg: Game;
  private random: PseudoRandom;

  constructor(private airport: Unit) {}

  init(mg: Game, ticks: number): void {
    this.mg = mg;
    this.random = new PseudoRandom(ticks * 31 + this.airport.id());
  }

  tick(ticks: number): void {
    if (!this.airport.isActive()) {
      this.active = false;
      return;
    }
    if (this.airport.isUnderConstruction()) return;
    const a = ENDLESS.airport;
    const every = Math.max(
      20,
      Math.round(a.flightEveryTicks / Math.max(1, this.airport.level())),
    );
    if ((ticks + this.airport.id()) % every !== 0) return;
    if (this.planesInFlight() >= this.planeLimit()) return;
    const dst = this.pickDestination();
    if (dst === null) return;
    const owner = this.airport.owner();
    const plane = owner.buildUnit(UnitType.Plane, this.airport.tile(), {
      targetUnit: dst,
    });
    this.mg.addExecution(new PlaneExecution(plane, this.airport, dst));
  }

  /** Letadla ve vzduchu proti limitu státu (podle úrovní jeho letišť). */
  private planesInFlight(): number {
    return this.airport.owner().units(UnitType.Plane).length;
  }

  private planeLimit(): number {
    let levels = 0;
    for (const u of this.airport.owner().units(UnitType.Airport)) {
      if (!u.isUnderConstruction()) levels += u.level();
    }
    return ENDLESS.airport.maxPlanesPerAirport * levels;
  }

  /** Cíl letu: jiné hotové letiště v dosahu, vlastní nebo obchodního státu. */
  private pickDestination(): Unit | null {
    const a = ENDLESS.airport;
    const owner = this.airport.owner();
    const from = this.airport.tile();
    const min2 = a.minRange * a.minRange;
    const max2 = a.maxRange * a.maxRange;
    const options: Unit[] = [];
    for (const p of this.mg.players()) {
      if (p !== owner && !p.canTrade(owner)) continue;
      for (const u of p.units(UnitType.Airport)) {
        if (u === this.airport || u.isUnderConstruction()) continue;
        const d2 = this.mg.euclideanDistSquared(from, u.tile());
        if (d2 >= min2 && d2 <= max2) options.push(u);
      }
    }
    if (options.length === 0) return null;
    options.sort((x, y) => x.id() - y.id());
    return options[this.random.nextInt(0, options.length)];
  }

  isActive(): boolean {
    return this.active;
  }

  activeDuringSpawnPhase(): boolean {
    return false;
  }

  snapshot(w: SnapshotWriter): ExecRecord {
    return AirportExecutionSnapshot.write({
      active: this.active,
      airport: w.unit(this.airport),
      random: this.mg === undefined ? null : w.random(this.random),
    });
  }

  restoreSnapshot(s: AirportState, r: SnapshotReader): void {
    this.active = s.active;
    this.airport = r.unit(s.airport);
    if (s.random !== null) {
      this.mg = r.game;
      this.random = r.random(s.random);
    }
  }
}

/**
 * Let: letadlo letí rovně (nad pevninou i mořem) z letiště `src` na `dst`.
 * Po přistání dostanou zlato majitelé obou letišť; když cílové letiště
 * zanikne, let se zruší.
 */
export class PlaneExecution implements Execution {
  private active = true;
  private mg: Game;
  private x = 0;
  private y = 0;

  constructor(
    private plane: Unit,
    private src: Unit,
    private dst: Unit,
  ) {}

  init(mg: Game, ticks: number): void {
    this.mg = mg;
    this.x = mg.x(this.plane.tile());
    this.y = mg.y(this.plane.tile());
  }

  tick(ticks: number): void {
    if (!this.plane.isActive()) {
      this.active = false;
      return;
    }
    if (!this.dst.isActive()) {
      this.plane.delete(false);
      this.active = false;
      return;
    }
    const tx = this.mg.x(this.dst.tile());
    const ty = this.mg.y(this.dst.tile());
    const dx = tx - this.x;
    const dy = ty - this.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    const speed = ENDLESS.airport.planeSpeed;
    if (len <= speed) {
      this.land();
      return;
    }
    this.x += (dx / len) * speed;
    this.y += (dy / len) * speed;
    const tile = this.mg.ref(Math.round(this.x), Math.round(this.y));
    if (tile !== this.plane.tile()) this.plane.move(tile);
  }

  private land(): void {
    const a = ENDLESS.airport;
    this.active = false;
    this.plane.delete(false);
    const dist = Math.sqrt(
      this.mg.euclideanDistSquared(this.src.tile(), this.dst.tile()),
    );
    const gold = BigInt(Math.round(a.goldBase + a.goldPerTile * dist));
    const config = this.mg.config();
    const from = this.plane.owner();
    const to = this.dst.owner();
    const fromGold = config.scaleIncome(gold, from);
    from.addGold(fromGold, this.dst.tile());
    from.addTradeGold(fromGold);
    if (to !== from) {
      const toGold = config.scaleIncome(gold, to);
      to.addGold(toGold, this.dst.tile());
      to.addTradeGold(toGold);
    }
  }

  isActive(): boolean {
    return this.active;
  }

  activeDuringSpawnPhase(): boolean {
    return false;
  }

  snapshot(w: SnapshotWriter): ExecRecord {
    return PlaneExecutionSnapshot.write({
      active: this.active,
      plane: w.unit(this.plane),
      src: w.unit(this.src),
      dst: w.unit(this.dst),
      x: this.x,
      y: this.y,
      initialized: this.mg !== undefined,
    });
  }

  restoreSnapshot(s: PlaneState, r: SnapshotReader): void {
    this.active = s.active;
    this.plane = r.unit(s.plane);
    this.src = r.unit(s.src);
    this.dst = r.unit(s.dst);
    this.x = s.x;
    this.y = s.y;
    if (s.initialized) this.mg = r.game;
  }
}

const AirportStateSchema = z.object({
  active: z.boolean(),
  airport: zRef(),
  random: zRandom().nullable(),
});
type AirportState = z.infer<typeof AirportStateSchema>;

export const AirportExecutionSnapshot = execSnapshotType({
  name: "Airport",
  version: 1,
  schema: AirportStateSchema,
  cls: () => AirportExecution,
});

const PlaneStateSchema = z.object({
  active: z.boolean(),
  plane: zRef(),
  src: zRef(),
  dst: zRef(),
  x: zNum(),
  y: zNum(),
  initialized: z.boolean(),
});
type PlaneState = z.infer<typeof PlaneStateSchema>;

export const PlaneExecutionSnapshot = execSnapshotType({
  name: "Plane",
  version: 1,
  schema: PlaneStateSchema,
  cls: () => PlaneExecution,
});
