import { TileRef } from "@openfront/engine-api/game/GameMap";
import {
  PlayerInfo,
  PlayerType,
  UnitType,
} from "@openfront/engine-api/game/GameTypes";
import {
  calmUnrestCost,
  ENDLESS,
  eraForGdp,
  eraThreshold,
  researchCost,
  researchTicks,
  unrestRates,
} from "@openfront/engine-lib/configuration/EndlessRules";
import { AttackExecution } from "@openfront/engine/execution/AttackExecution";
import { CalmUnrestExecution } from "@openfront/engine/execution/CalmUnrestExecution";
import { EndlessExecution } from "@openfront/engine/execution/EndlessExecution";
import { ResearchExecution } from "@openfront/engine/execution/ResearchExecution";
import { SpawnExecution } from "@openfront/engine/execution/SpawnExecution";
import { UpgradeStructureExecution } from "@openfront/engine/execution/UpgradeStructureExecution";
import { isTileSupplied } from "@openfront/engine/game/EndlessSupply";
import { Game, Player } from "@openfront/engine/game/Game";
import { PlayerImpl } from "@openfront/engine/game/PlayerImpl";
import { setup } from "./util/Setup";
import { roundTrip } from "./util/Snapshot";
import { executeTicks } from "./util/utils";

const GAME_ID = "endless_game";

async function endlessGame(
  endless = true,
  infiniteGold = false,
): Promise<{ game: Game; player: Player; endlessExec: EndlessExecution }> {
  const game = await setup("plains", {
    endless,
    instantBuild: true,
    infiniteGold,
  });
  const info = new PlayerInfo("Hrac", PlayerType.Human, null, "Hrac");
  game.addPlayer(info);
  game.addExecution(new SpawnExecution(GAME_ID, info, game.ref(50, 50)));
  const endlessExec = new EndlessExecution(GAME_ID);
  game.addExecution(endlessExec);
  executeTicks(game, 2);
  return { game, player: game.player(info.id), endlessExec };
}

/** Přidá hráči souvislý čtverec území (bez útoku). */
function grantSquare(
  game: Game,
  player: Player,
  x0: number,
  y0: number,
  size: number,
): void {
  for (let y = y0; y < y0 + size; y++) {
    for (let x = x0; x < x0 + size; x++) {
      const t = game.ref(x, y);
      if (game.isLand(t) && !game.isImpassable(t)) player.conquer(t);
    }
  }
}

describe("Nekonečný režim", () => {
  test("výzkum stojí zlato, trvá a zvedne úroveň", async () => {
    const { game, player } = await endlessGame();
    const cost = researchCost("conscription", 0);
    player.addGold(cost + 1000n);
    const before = player.gold();
    const capBefore = game.config().maxTroops(player);

    game.addExecution(new ResearchExecution(player, "conscription"));
    executeTicks(game, 1);
    expect(player.gold()).toBeLessThanOrEqual(before - cost + 2000n);
    expect(player.activeResearch()?.id).toBe("conscription");
    expect(player.researchLevel("conscription")).toBe(0);

    executeTicks(game, researchTicks("conscription", 0) + 1);
    expect(player.activeResearch()).toBeNull();
    expect(player.researchLevel("conscription")).toBe(1);
    expect(game.config().maxTroops(player)).toBeGreaterThan(capBefore);
  });

  test("s nekonečným zlatem je výzkum zdarma", async () => {
    const { game, player } = await endlessGame(true, true);
    player.removeGold(player.gold());
    expect(game.config().researchCostFor(player, "taxation")).toBe(0n);
    game.addExecution(new ResearchExecution(player, "taxation"));
    executeTicks(game, 1);
    expect(player.activeResearch()?.id).toBe("taxation");
  });

  test("bez zlata ani mimo nekonečný režim se výzkum nespustí", async () => {
    const { game, player } = await endlessGame();
    player.removeGold(player.gold());
    game.addExecution(new ResearchExecution(player, "taxation"));
    executeTicks(game, 1);
    expect(player.activeResearch()).toBeNull();

    const normal = await endlessGame(false);
    normal.player.addGold(researchCost("taxation", 0) * 2n);
    normal.game.addExecution(new ResearchExecution(normal.player, "taxation"));
    executeTicks(normal.game, 1);
    expect(normal.player.activeResearch()).toBeNull();
  });

  test("zásobování sahá od hlavního města jen do dosahu", async () => {
    const { game, player } = await endlessGame();
    grantSquare(game, player, 0, 0, 100);
    const capital = player.spawnTile() as TileRef;
    expect(isTileSupplied(game, player, capital)).toBe(true);
    expect(isTileSupplied(game, player, game.ref(1, 1))).toBe(false);

    // Město přinese zásobování i do vzdáleného rohu.
    player.buildUnit(UnitType.City, game.ref(4, 4), {});
    executeTicks(game, ENDLESS.unrest.evalEveryTicks + 1);
    expect(isTileSupplied(game, player, game.ref(1, 1))).toBe(true);
  });

  test("přetížený nezásobený stát se bouří a část se odtrhne", async () => {
    const { game, player, endlessExec } = await endlessGame();
    grantSquare(game, player, 0, 0, 100);
    const tilesBefore = player.numTilesOwned();
    player.setResearchLevel("drill", 10);
    player.addGold(1_000_000n);
    const goldBefore = player.gold();
    player.setUnrest(99.9);
    executeTicks(game, ENDLESS.unrest.evalEveryTicks * 2);

    // Silně přetížený stát ztratí při jedné krizi víc oblastí naráz.
    const seceded = endlessExec.secessionCount();
    expect(seceded).toBeGreaterThanOrEqual(1);
    expect(seceded).toBeLessThanOrEqual(ENDLESS.unrest.maxRegionsPerCrisis);
    expect(player.numTilesOwned()).toBeLessThan(tilesBefore);
    expect(player.unrest()).toBeLessThan(ENDLESS.unrest.secessionAt);
    const rebels = game
      .players()
      .filter((p) => p !== player && p.type() === PlayerType.Nation);
    expect(rebels.length).toBe(seceded);
    for (const r of rebels) {
      expect(r.numTilesOwned()).toBeGreaterThan(0);
      // Odtržená provincie si odnese know-how i část pokladny.
      expect(r.researchLevel("drill")).toBe(
        Math.floor(10 * ENDLESS.unrest.rebelResearchShare),
      );
      expect(r.gold()).toBeGreaterThan(0n);
    }
    expect(player.gold()).toBeLessThan(goldBefore);
    // Hlavní město zůstává původnímu státu.
    expect(game.owner(player.spawnTile() as TileRef)).toBe(player);
  });

  test("ohrožené oblasti jsou ohlášené předem a odtrhne se právě ta vyznačená", async () => {
    const { game, player } = await endlessGame();
    grantSquare(game, player, 0, 0, 100);
    player.setUnrest(ENDLESS.unrest.riskShowAt + 10);
    executeTicks(game, ENDLESS.unrest.evalEveryTicks + 1);

    const risks = player.secessionRisks();
    expect(risks.length).toBeGreaterThanOrEqual(1);
    const view = (player as PlayerImpl).endlessView();
    expect(view.risks.length).toBe(risks.length);
    expect(view.capital).toBe(player.spawnTile());
    for (const r of risks) {
      expect(game.owner(r.tile)).toBe(player);
      expect(isTileSupplied(game, player, r.tile)).toBe(false);
    }

    const marked = risks[0];
    player.setUnrest(99.9);
    executeTicks(game, ENDLESS.unrest.evalEveryTicks + 1);
    expect(game.owner(marked.tile)).not.toBe(player);
    expect(player.secessionRisks().length).toBe(0);
  });

  test("obranný post jde vylepšit na pevnost jen v nekonečném režimu", async () => {
    const { game, player } = await endlessGame();
    player.addGold(10_000_000n);
    const post = player.buildUnit(UnitType.DefensePost, game.ref(50, 50), {});
    game.addExecution(new UpgradeStructureExecution(player, post.id()));
    executeTicks(game, 1);
    expect(post.level()).toBe(2);

    const normal = await endlessGame(false);
    normal.player.addGold(10_000_000n);
    const p2 = normal.player.buildUnit(
      UnitType.DefensePost,
      normal.game.ref(50, 50),
      {},
    );
    expect(normal.player.canUpgradeUnit(p2)).toBe(false);
  });

  test("uklidnění nepokojů stojí zlato a sníží nepokoje", async () => {
    const { game, player } = await endlessGame();
    player.setUnrest(60);
    const cost = calmUnrestCost(player.gdp());
    player.addGold(cost - player.gold());
    game.addExecution(new CalmUnrestExecution(player));
    executeTicks(game, 1);
    expect(player.gold()).toBeLessThan(cost / 2n);
    expect(player.unrest()).toBeLessThanOrEqual(
      60 - ENDLESS.unrest.calmAction.amount + 1,
    );

    // Bez peněz se nic nestane.
    const before = player.unrest();
    game.addExecution(new CalmUnrestExecution(player));
    executeTicks(game, 1);
    expect(player.unrest()).toBeGreaterThanOrEqual(before - 1);
  });

  test("rozpad nepokojů odpovídá změně v enginu", async () => {
    const { player } = await endlessGame();
    player.setResearchLevel("administration", 3);
    const r = unrestRates(player, 0.5, 0.2);
    expect(r.total).toBeCloseTo(
      r.unsupplied + r.overextension + r.war - r.calm,
    );
    expect(r.calm).toBeGreaterThan(ENDLESS.unrest.calmBase);
  });

  test("jaderné zbraně jsou drahé a vodíková bomba vypnutá", async () => {
    const { game, player } = await endlessGame();
    const n = ENDLESS.nuclear;
    const silo = game.unitInfo(UnitType.MissileSilo).cost(game, player);
    expect(silo).toBe(BigInt(n.siloCost));
    player.addGold(BigInt(n.siloCost) * 2n);
    player.buildUnit(UnitType.MissileSilo, game.ref(50, 50), {});
    expect(game.unitInfo(UnitType.MissileSilo).cost(game, player)).toBe(
      BigInt(n.siloCost + n.siloCostStep),
    );
    expect(game.unitInfo(UnitType.AtomBomb).cost(game, player)).toBe(
      BigInt(n.atomBombCost),
    );
    expect(game.config().isUnitDisabled(UnitType.HydrogenBomb)).toBe(true);
    expect(player.canBuild(UnitType.HydrogenBomb, game.ref(60, 60))).toBe(
      false,
    );

    const normal = await endlessGame(false);
    expect(
      normal.game
        .unitInfo(UnitType.MissileSilo)
        .cost(normal.game, normal.player),
    ).toBe(1_000_000n);
    expect(normal.game.config().isUnitDisabled(UnitType.HydrogenBomb)).toBe(
      false,
    );
  });

  test("Ženisté zlevní stavby", async () => {
    const { game, player } = await endlessGame();
    const before = game.unitInfo(UnitType.City).cost(game, player);
    player.setResearchLevel("engineering", 5);
    const after = game.unitInfo(UnitType.City).cost(game, player);
    expect(after).toBeLessThan(before);
  });

  test("uložení a obnovení zachová výzkum a nepokoje", async () => {
    const { game, player } = await endlessGame();
    player.setResearchLevel("logistics", 3);
    player.setUnrest(42);
    player.addGold(researchCost("drill", 0));
    game.addExecution(new ResearchExecution(player, "drill"));
    executeTicks(game, 1);

    const { restored } = await roundTrip(game, "plains");
    const p = restored.player(player.id());
    expect(p.researchLevel("logistics")).toBe(3);
    expect(p.unrest()).toBeCloseTo(42, 0);
    expect(p.activeResearch()?.id).toBe("drill");
  });

  test("HDP měří produkci a dosažená éra se neztrácí", async () => {
    const { game, player } = await endlessGame();
    const every = ENDLESS.unrest.evalEveryTicks;
    executeTicks(game, every * 2);
    // Bez obchodu a vlaků je HDP příjem z práce za minutu.
    const work = Number(game.config().goldAdditionRate(player)) * 600;
    expect(player.gdp()).toBeGreaterThan(work * 0.5);
    expect(player.gdp()).toBeLessThan(work * 1.5);
    expect(player.era()).toBe(eraForGdp(player.gdp()));

    // Velký obchod zvedne HDP i éru.
    player.addTradeGold(BigInt(eraThreshold(3) * 10));
    executeTicks(game, every);
    expect(player.era()).toBeGreaterThanOrEqual(3);

    // Když HDP spadne, dosažená éra zůstává.
    const era = player.era();
    player.setGdp(0, player.gdpSample());
    executeTicks(game, every);
    expect(player.era()).toBe(era);
  });

  test("éry zvyšují příjem, únava ho snižuje a mír zvyšuje", async () => {
    const { game, player } = await endlessGame();
    const rate = () => Number(game.config().goldAdditionRate(player));
    const base = rate();
    player.setEra(2);
    expect(rate()).toBeGreaterThan(base);
    player.setEra(0);
    player.setWarState(100, 0);
    expect(rate()).toBeLessThan(base);
    player.setWarState(0, 1);
    expect(rate()).toBeGreaterThan(base);
  });

  test("útok na jiný stát unavuje a bere mír, útok na kmen ne", async () => {
    for (const type of [PlayerType.Nation, PlayerType.Bot]) {
      const { game, player } = await endlessGame();
      grantSquare(game, player, 30, 40, 25);
      const info = new PlayerInfo("Soused", type, null, `Soused${type}`);
      const other = game.addPlayer(info);
      grantSquare(game, other, 55, 30, 40);
      other.addTroops(20_000);
      player.setWarState(0, 1);
      player.addTroops(200_000);
      game.addExecution(new AttackExecution(150_000, player, other.id()));
      executeTicks(game, ENDLESS.unrest.evalEveryTicks * 2);
      if (type === PlayerType.Nation) {
        expect(player.warWeariness()).toBeGreaterThan(0);
        expect(player.peace()).toBeLessThan(1);
      } else {
        expect(player.warWeariness()).toBe(0);
        expect(player.peace()).toBe(1);
      }
    }
  });

  test("uložení zachová HDP, éru, únavu i mír", async () => {
    const { game, player } = await endlessGame();
    player.setGdp(123_456, 789);
    player.setEra(4);
    player.setWarState(33, 0.5);
    const { restored } = await roundTrip(game, "plains");
    const p = restored.player(player.id());
    expect(p.gdp()).toBe(123_456);
    expect(p.gdpSample()).toBe(789);
    expect(p.era()).toBe(4);
    expect(p.warWeariness()).toBe(33);
    expect(p.peace()).toBe(0.5);
  });

  test("bez nekonečného režimu se pravidla nemění", async () => {
    const { game, player } = await endlessGame(false);
    player.setResearchLevel("conscription", 10);
    const cap = game.config().maxTroops(player);
    player.setResearchLevel("conscription", 0);
    expect(game.config().maxTroops(player)).toBe(cap);
  });
});
