/**
 * Headless simulace nekonečného režimu pro balancování resources/endless.json.
 *
 * Pouští skutečný engine (GameRunner + EngineConfig, státy z mapy, kmeny)
 * bez prohlížeče s gameConfig.endless a v pravidelných oknech herního času
 * vypisuje, jak se vyvíjí ekonomika, výzkum, nepokoje, zásobování,
 * odtržení a nové kmeny. Výstup je i v JSON (--json soubor) pro porovnání
 * běhů s různými hodnotami.
 *
 * Použití:
 *   npx tsx tests/sim/EndlessSim.ts [--map world] [--minutes 60]
 *       [--bots 200] [--difficulty Medium] [--seed sim-1] [--every 5]
 *       [--json out.json] [--override research.items.taxation.baseCost=100000]
 *
 * --override mění hodnotu v ENDLESS (resources/endless.json) jen pro tento
 * běh; lze ho opakovat. Tak jde zkoušet varianty bez úprav souboru.
 */
import { RESEARCH_IDS } from "@openfront/engine-api/game/Endless";
import {
  Difficulty,
  GameMapSize,
  GameMapType,
  GameMode,
  GameType,
  PlayerType,
} from "@openfront/engine-api/game/GameTypes";
import { GameConfig, GameStartInfo } from "@openfront/engine-api/Schemas";
import {
  ENDLESS,
  totalResearch,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { loadTerrainMap } from "@openfront/engine-lib/game/TerrainMapLoader";
import { PseudoRandom } from "@openfront/engine-lib/PseudoRandom";
import { simpleHash } from "@openfront/engine-lib/Util";
import { EngineConfig } from "@openfront/engine/configuration/EngineConfig";
import { Executor } from "@openfront/engine/execution/ExecutionManager";
import { Player } from "@openfront/engine/game/Game";
import { createGame } from "@openfront/engine/game/GameImpl";
import { createNationsForGame } from "@openfront/engine/game/NationCreation";
import { GameRunner } from "@openfront/engine/GameRunner";
import { loadMapFiles } from "@openfront/shared/GameMapLoader";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { NodeGameMapLoader } from "../perf/fullgame/NodeGameMapLoader";

const PROJECT_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const TICKS_PER_MINUTE = 600;
const MAX_SPAWN_TURNS = 1000;

interface Options {
  map: GameMapType;
  minutes: number;
  bots: number;
  difficulty: Difficulty;
  seed: string;
  every: number;
  json: string | null;
  overrides: [string, number][];
}

function resolveEnum<T extends Record<string, string>>(
  e: T,
  name: string,
): T[keyof T] {
  const key = Object.keys(e).find(
    (k) => k.toLowerCase() === name.toLowerCase(),
  );
  if (key === undefined) throw new Error(`unknown value "${name}"`);
  return e[key as keyof T];
}

function parseArgs(argv: string[]): Options {
  const o: Options = {
    map: GameMapType.World,
    minutes: 60,
    bots: 200,
    difficulty: Difficulty.Medium,
    seed: "sim-1",
    every: 5,
    json: null,
    overrides: [],
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined) throw new Error(`missing value for ${arg}`);
      return v;
    };
    switch (arg) {
      case "--map":
        o.map = resolveEnum(GameMapType, next());
        break;
      case "--minutes":
        o.minutes = Number(next());
        break;
      case "--bots":
        o.bots = Number(next());
        break;
      case "--difficulty":
        o.difficulty = resolveEnum(Difficulty, next());
        break;
      case "--seed":
        o.seed = next();
        break;
      case "--every":
        o.every = Number(next());
        break;
      case "--json":
        o.json = next();
        break;
      case "--override": {
        const [k, v] = next().split("=");
        o.overrides.push([k, Number(v)]);
        break;
      }
      default:
        throw new Error(`unknown argument ${arg}`);
    }
  }
  return o;
}

/** Nastaví hodnotu v ENDLESS podle tečkové cesty (jen pro tento běh). */
function applyOverride(pathStr: string, value: number): void {
  const parts = pathStr.split(".");
  let obj = ENDLESS as unknown as Record<string, unknown>;
  for (const p of parts.slice(0, -1)) {
    const child = obj[p];
    if (typeof child !== "object" || child === null) {
      throw new Error(`no such endless.json path: ${pathStr}`);
    }
    obj = child as Record<string, unknown>;
  }
  const last = parts[parts.length - 1];
  if (typeof obj[last] !== "number") {
    throw new Error(`endless.json path is not a number: ${pathStr}`);
  }
  obj[last] = value;
}

function quantile(values: number[], q: number): number {
  if (values.length === 0) return 0;
  const s = [...values].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(q * s.length))];
}

/** Pearsonova korelace (0, když nejde spočítat). */
function correlation(xs: number[], ys: number[]): number {
  const n = xs.length;
  if (n < 3) return 0;
  const mx = mean(xs);
  const my = mean(ys);
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  return sxx === 0 || syy === 0 ? 0 : sxy / Math.sqrt(sxx * syy);
}

function mean(values: number[]): number {
  return values.length === 0
    ? 0
    : values.reduce((a, b) => a + b, 0) / values.length;
}

interface Sample {
  minute: number;
  msPerTick: number;
  alive: { nations: number; bots: number; rebels: number; tribes: number };
  secessions: number;
  tribesSpawned: number;
  nations: {
    tilesP50: number;
    tilesMax: number;
    goldP50: number;
    researchP50: number;
    researchMax: number;
    researchByIdMean: Record<string, number>;
    unrestMean: number;
    unrestP90: number;
    over50: number;
    suppliedMean: number;
    overextMean: number;
    overextP90: number;
    gdpP50: number;
    gdpMax: number;
    eraP50: number;
    eraMax: number;
    /** Počet států v každé éře (index = éra). */
    eras: number[];
    /** Podíl států, které právě válčí (únava roste). */
    atWarShare: number;
    wearinessMean: number;
    peaceMean: number;
    /** Korelace log(rozloha) a log(HDP): jak moc ekonomiku táhne území. */
    landGdpCorr: number;
  };
  economyLeader: {
    name: string;
    gdp: number;
    era: number;
    share: number;
  } | null;
  leader: {
    name: string;
    tiles: number;
    share: number;
    research: number;
    unrest: number;
    supplied: number;
    overext: number;
  } | null;
}

async function main(): Promise<void> {
  const o = parseArgs(process.argv.slice(2));
  for (const [k, v] of o.overrides) applyOverride(k, v);
  console.debug = () => {};

  const gameConfig: GameConfig = {
    gameMap: o.map,
    gameMapSize: GameMapSize.Normal,
    gameMode: GameMode.FFA,
    // Singleplayer čeká se spawnem na člověka; bez lidí běží jako Public.
    gameType: GameType.Public,
    difficulty: o.difficulty,
    nations: "default",
    donateGold: false,
    donateTroops: false,
    bots: o.bots,
    infiniteGold: false,
    infiniteTroops: false,
    instantBuild: false,
    randomSpawn: false,
    endless: true,
  };
  const gameStart: GameStartInfo = {
    gameID: o.seed,
    lobbyCreatedAt: 0,
    config: gameConfig,
    players: [],
  };

  const config = new EngineConfig(gameConfig, false);
  const mapLoader = new NodeGameMapLoader(
    path.join(PROJECT_ROOT, "resources/maps"),
  );
  const terrain = await loadTerrainMap(
    await loadMapFiles(mapLoader, gameConfig.gameMap, gameConfig.gameMapSize),
  );
  const random = new PseudoRandom(simpleHash(gameStart.gameID));
  const nations = createNationsForGame(
    gameStart,
    terrain.nations,
    terrain.additionalNations,
    0,
    random,
  );
  const game = createGame(
    [],
    nations,
    terrain.gameMap,
    terrain.miniGameMap,
    config,
    terrain.teamGameSpawnAreas,
  );
  const land = game.numLandTiles();
  console.log(
    `Mapa ${o.map}: ${land} polí pevniny, ${nations.length} států, ` +
      `${o.bots} kmenů, obtížnost ${o.difficulty}, ${o.minutes} min.`,
  );
  if (o.overrides.length > 0) {
    console.log(
      "Změny: " + o.overrides.map(([k, v]) => `${k}=${v}`).join(", "),
    );
  }

  let fatal: string | undefined;
  const runner = new GameRunner(
    game,
    new Executor(game, gameStart.gameID, undefined),
    (gu) => {
      if ("errMsg" in gu) fatal = `${gu.errMsg}\n${gu.stack ?? ""}`;
    },
  );
  runner.init();

  let turn = 0;
  const step = (): void => {
    runner.addTurn({ turnNumber: turn++, intents: [] });
    if (!runner.executeNextTick() || fatal !== undefined) {
      throw new Error(`hra spadla v ticku ${game.ticks()}:\n${fatal}`);
    }
  };
  while (game.inSpawnPhase()) {
    if (turn >= MAX_SPAWN_TURNS) throw new Error("spawn phase did not end");
    step();
  }

  // Hráči na startu: co přibude, jsou odtržené státy nebo nové kmeny.
  const initial = new Set(game.players().map((p) => p.id()));
  const samples: Sample[] = [];
  const startTick = game.ticks();
  let windowStart = performance.now();
  let windowTicks = 0;

  const total = o.minutes * TICKS_PER_MINUTE;
  const every = o.every * TICKS_PER_MINUTE;
  // Kumulativně: odtržené státy a nové kmeny mohou mezi vzorky zaniknout.
  const seenRebels = new Set<string>();
  const seenTribes = new Set<string>();
  for (let t = 1; t <= total; t++) {
    step();
    windowTicks++;
    if (t % 50 === 0) {
      for (const p of game.players()) {
        if (initial.has(p.id())) continue;
        if (p.type() === PlayerType.Nation) seenRebels.add(p.id());
        else if (p.type() === PlayerType.Bot) seenTribes.add(p.id());
      }
    }
    if (t % every !== 0) continue;

    const ms = (performance.now() - windowStart) / windowTicks;
    windowStart = performance.now();
    windowTicks = 0;
    const players = game.players();
    const isNew = (p: Player) => !initial.has(p.id());
    const nationsAlive = players.filter(
      (p) => p.type() === PlayerType.Nation && p.isAlive(),
    );
    const originals = nationsAlive.filter((p) => !isNew(p));
    const research = originals.map((p) => totalResearch(p));
    const byId: Record<string, number> = {};
    for (const id of RESEARCH_IDS) {
      byId[id] = mean(originals.map((p) => p.researchLevel(id)));
    }
    const leader = [...players]
      .filter((p) => p.isAlive() && p.type() !== PlayerType.Bot)
      .sort((a, b) => b.numTilesOwned() - a.numTilesOwned())[0];
    const ecoLeader = [...players]
      .filter((p) => p.isAlive() && p.type() !== PlayerType.Bot)
      .sort((a, b) => b.gdp() - a.gdp())[0];
    const eraCounts: number[] = [];
    for (const p of nationsAlive) {
      while (eraCounts.length <= p.era()) eraCounts.push(0);
      eraCounts[p.era()]++;
    }
    const sample: Sample = {
      minute: (game.ticks() - startTick) / TICKS_PER_MINUTE,
      msPerTick: ms,
      alive: {
        nations: originals.length,
        bots: players.filter(
          (p) => p.type() === PlayerType.Bot && p.isAlive() && !isNew(p),
        ).length,
        rebels: nationsAlive.filter(isNew).length,
        tribes: players.filter(
          (p) => p.type() === PlayerType.Bot && p.isAlive() && isNew(p),
        ).length,
      },
      secessions: seenRebels.size,
      tribesSpawned: seenTribes.size,
      nations: {
        tilesP50: quantile(
          originals.map((p) => p.numTilesOwned()),
          0.5,
        ),
        tilesMax: Math.max(0, ...originals.map((p) => p.numTilesOwned())),
        goldP50: quantile(
          originals.map((p) => Number(p.gold())),
          0.5,
        ),
        researchP50: quantile(research, 0.5),
        researchMax: Math.max(0, ...research),
        researchByIdMean: byId,
        unrestMean: mean(originals.map((p) => p.unrest())),
        unrestP90: quantile(
          originals.map((p) => p.unrest()),
          0.9,
        ),
        over50: originals.filter((p) => p.unrest() >= 50).length,
        suppliedMean: mean(originals.map((p) => p.supplied())),
        overextMean: mean(originals.map((p) => p.overextension())),
        overextP90: quantile(
          originals.map((p) => p.overextension()),
          0.9,
        ),
        gdpP50: quantile(
          nationsAlive.map((p) => p.gdp()),
          0.5,
        ),
        gdpMax: Math.max(0, ...nationsAlive.map((p) => p.gdp())),
        eraP50: quantile(
          nationsAlive.map((p) => p.era()),
          0.5,
        ),
        eraMax: Math.max(0, ...nationsAlive.map((p) => p.era())),
        eras: eraCounts,
        atWarShare:
          nationsAlive.filter((p) =>
            p
              .outgoingAttacks()
              .some(
                (a) =>
                  a.target().isPlayer() &&
                  (a.target() as Player).type() !== PlayerType.Bot,
              ),
          ).length / Math.max(1, nationsAlive.length),
        wearinessMean: mean(nationsAlive.map((p) => p.warWeariness())),
        peaceMean: mean(nationsAlive.map((p) => p.peace())),
        landGdpCorr: correlation(
          nationsAlive.map((p) => Math.log(1 + p.numTilesOwned())),
          nationsAlive.map((p) => Math.log(1 + p.gdp())),
        ),
      },
      economyLeader:
        ecoLeader === undefined
          ? null
          : {
              name: ecoLeader.name(),
              gdp: ecoLeader.gdp(),
              era: ecoLeader.era(),
              share: ecoLeader.numTilesOwned() / land,
            },
      leader:
        leader === undefined
          ? null
          : {
              name: leader.name(),
              tiles: leader.numTilesOwned(),
              share: leader.numTilesOwned() / land,
              research: totalResearch(leader),
              unrest: leader.unrest(),
              supplied: leader.supplied(),
              overext: leader.overextension(),
            },
    };
    samples.push(sample);
    printSample(sample);
  }

  if (o.json !== null) {
    fs.writeFileSync(
      o.json,
      JSON.stringify(
        {
          options: { ...o, overrides: Object.fromEntries(o.overrides) },
          land,
          samples,
        },
        null,
        2,
      ),
    );
    console.log(`JSON: ${o.json}`);
  }
}

function printSample(s: Sample): void {
  const n = s.nations;
  const pct = (v: number) => `${Math.round(v * 100)}%`;
  console.log(
    `[${s.minute.toFixed(0).padStart(4)} min] ${s.msPerTick.toFixed(1)} ms/tick | ` +
      `státy ${s.alive.nations}, kmeny ${s.alive.bots}+${s.alive.tribes} nové, ` +
      `odtržené ${s.alive.rebels} (celkem ${s.secessions}), ` +
      `kmenů přibylo ${s.tribesSpawned}`,
  );
  console.log(
    `         státy: pole p50 ${n.tilesP50} max ${n.tilesMax}, zlato p50 ` +
      `${Math.round(n.goldP50 / 1000)}k, výzkum p50 ${n.researchP50} max ` +
      `${n.researchMax}, nepokoje ø${n.unrestMean.toFixed(0)} p90 ` +
      `${n.unrestP90.toFixed(0)} (≥50: ${n.over50}), zásobování ø` +
      `${pct(n.suppliedMean)}, přetížení ø${pct(n.overextMean)} p90 ` +
      `${pct(n.overextP90)}`,
  );
  const k = (v: number) => `${Math.round(v / 1000)}k`;
  console.log(
    `         ekonomika: HDP p50 ${k(n.gdpP50)}/min max ${k(n.gdpMax)}, éra ` +
      `p50 ${n.eraP50} max ${n.eraMax} [${n.eras.join(" ")}], válčí ` +
      `${pct(n.atWarShare)}, únava ø${n.wearinessMean.toFixed(0)}, mír ø` +
      `${pct(n.peaceMean)}, korelace území~HDP ${n.landGdpCorr.toFixed(2)}`,
  );
  if (s.economyLeader !== null) {
    const e = s.economyLeader;
    console.log(
      `         nejsilnější ekonomika ${e.name}: HDP ${k(e.gdp)}/min, éra ` +
        `${e.era}, ${pct(e.share)} pevniny`,
    );
  }
  if (s.leader !== null) {
    const l = s.leader;
    console.log(
      `         vůdce ${l.name}: ${pct(l.share)} pevniny, výzkum ${l.research}, ` +
        `nepokoje ${l.unrest.toFixed(0)}, zásobování ${pct(l.supplied)}, ` +
        `přetížení ${pct(l.overext)}`,
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
