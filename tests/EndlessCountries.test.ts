import { PlayerInfo, PlayerType } from "@openfront/engine-api/game/GameTypes";
import {
  CountryMap,
  countryMap,
  decodeCountryRaster,
  halveCountryRaster,
  setCountryMap,
} from "@openfront/engine-lib/game/Countries";
import { EndlessExecution } from "@openfront/engine/execution/EndlessExecution";
import { SpawnExecution } from "@openfront/engine/execution/SpawnExecution";
import { isTileSupplied } from "@openfront/engine/game/EndlessSupply";
import { Game } from "@openfront/engine/game/Game";
import { ENDLESS } from "@openfront/engine-lib/configuration/EndlessRules";
import { describe, expect, test } from "vitest";
import { setup } from "./util/Setup";
import { executeTicks } from "./util/utils";

const GAME_ID = "countries_game";

/** Mapa rozdělená na dva státy: Alfa vlevo, Beta vpravo. */
async function countriesGame(): Promise<Game> {
  const game = await setup(
    "plains",
    { endless: true },
    [],
    undefined,
    undefined,
    false,
  );
  const w = game.width();
  const raster = new Uint8Array(w * game.height());
  for (let t = 0; t < raster.length; t++) {
    if (game.isLand(t)) raster[t] = game.x(t) < w / 2 ? 1 : 2;
  }
  setCountryMap(game.map(), new CountryMap(raster, ["Alfa", "Beta"]));
  return game;
}

function nation(game: Game, name: string): PlayerInfo {
  const info = new PlayerInfo(name, PlayerType.Nation, null, name);
  game.addPlayer(info);
  return info;
}

describe("Skutečné státy", () => {
  test("RLE mřížky se rozbalí a zmenší na poloviční mapu", () => {
    // 4×2 pole: hodnoty 1,1,2,2 / 0,1,2,2 jako (1,2)(2,2)(0,1)(1,1)(2,2).
    const bytes = [1, 2, 2, 2, 0, 1, 1, 1, 2, 2];
    const rle = btoa(String.fromCharCode(...bytes));
    const full = decodeCountryRaster(rle, 8);
    expect(Array.from(full)).toEqual([1, 1, 2, 2, 0, 1, 2, 2]);
    expect(Array.from(halveCountryRaster(full, 4, 2))).toEqual([1, 2]);
    expect(() => decodeCountryRaster(rle, 9)).toThrow();
  });

  test("národ začíná s celým svým státem a jádro je zásobené", async () => {
    const game = await countriesGame();
    const alfa = nation(game, "Alfa");
    game.addExecution(new SpawnExecution(GAME_ID, alfa, game.ref(5, 5)));
    game.addExecution(new EndlessExecution(GAME_ID));
    executeTicks(game, 2);

    const p = game.player(alfa.id);
    const cm = countryMap(game.map())!;
    const own = cm.tilesOf(1).filter((t) => !game.isImpassable(t));
    expect(p.numTilesOwned()).toBe(own.length);
    expect(p.coreCountry()).toBe(1);
    expect(p.spawnTile()).toBe(game.ref(5, 5));
    // Daleko od hlavního města, ale doma: zásobené.
    const far = own[own.length - 1];
    expect(isTileSupplied(game, p, far)).toBe(true);
    // Další spawn národ nepřesune.
    game.addExecution(new SpawnExecution(GAME_ID, alfa, game.ref(6, 6)));
    executeTicks(game, 1);
    expect(p.spawnTile()).toBe(game.ref(5, 5));
  });

  test("hráč kliknutím převezme stát i s územím národa", async () => {
    const game = await countriesGame();
    const alfa = nation(game, "Alfa");
    const beta = nation(game, "Beta");
    game.addExecution(new SpawnExecution(GAME_ID, alfa));
    game.addExecution(new SpawnExecution(GAME_ID, beta));
    executeTicks(game, 2);
    const betaTiles = game.player(beta.id).numTilesOwned();
    expect(betaTiles).toBeGreaterThan(0);

    const human = new PlayerInfo("Hrac", PlayerType.Human, null, "Hrac");
    game.addPlayer(human);
    const click = game.ref(game.width() - 10, 10);
    game.addExecution(new SpawnExecution(GAME_ID, human, click, true));
    executeTicks(game, 2);

    const me = game.player(human.id);
    expect(me.numTilesOwned()).toBe(betaTiles);
    expect(me.coreCountry()).toBe(2);
    expect(me.spawnTile()).toBe(click);
    expect(game.player(beta.id).isAlive()).toBe(false);
    expect(game.player(alfa.id).isAlive()).toBe(true);
    // Singleplayer: výběr státu ukončí fázi spawnu.
    expect(game.inSpawnPhase()).toBe(false);
  });

  test("bez mřížky států a mimo nekonečný režim se spawnuje postaru", async () => {
    const game = await setup(
      "plains",
      { endless: false },
      [],
      undefined,
      undefined,
      false,
    );
    const raster = new Uint8Array(game.width() * game.height()).fill(1);
    setCountryMap(game.map(), new CountryMap(raster, ["Alfa"]));
    const alfa = nation(game, "Alfa");
    game.addExecution(new SpawnExecution(GAME_ID, alfa, game.ref(50, 50)));
    executeTicks(game, 1);
    const p = game.player(alfa.id);
    expect(p.coreCountry()).toBe(0);
    expect(p.numTilesOwned()).toBeLessThan(200);
  });

  test("po fázi spawnu se sousední státy spojí na dlouho", async () => {
    const game = await countriesGame();
    const alfa = nation(game, "Alfa");
    const beta = nation(game, "Beta");
    game.addExecution(new SpawnExecution(GAME_ID, alfa));
    game.addExecution(new SpawnExecution(GAME_ID, beta));
    game.addExecution(new EndlessExecution(GAME_ID));
    executeTicks(game, 2);
    const a = game.player(alfa.id);
    const b = game.player(beta.id);
    expect(a.isAlliedWith(b)).toBe(false);

    const percent = ENDLESS.diplomacy.initialAlliancePercent;
    ENDLESS.diplomacy.initialAlliancePercent = 100;
    try {
      game.endSpawnPhase();
      executeTicks(game, 2);
    } finally {
      ENDLESS.diplomacy.initialAlliancePercent = percent;
    }
    expect(a.isAlliedWith(b)).toBe(true);
    const alliance = a.allianceWith(b)!;
    expect(alliance.expiresAt() - game.ticks()).toBeGreaterThan(
      (ENDLESS.diplomacy.allianceMinutes - 1) * 600,
    );
  });
});
