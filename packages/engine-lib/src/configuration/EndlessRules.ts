// Pravidla nekonečného režimu: výzkum, zásobování, správa a nepokoje.
// Všechna čísla jsou v resources/endless.json; tady jsou jen vzorce, které
// běží v enginu i v klientovi (proto čtou jen PlayerLike).

import {
  Garrison,
  RESEARCH_IDS,
  ResearchBranch,
  ResearchId,
} from "@openfront/engine-api/game/Endless";
import { UnitType } from "@openfront/engine-api/game/GameTypes";
import { PlayerLike } from "@openfront/engine-api/game/ReadViews";
import endlessData from "resources/endless.json";
import { pow } from "../DetMath";

interface ResearchItemData {
  branch: ResearchBranch;
  baseCost: number;
  costGrowth: number;
  baseSeconds: number;
  timeGrowth: number;
  perLevel: number;
}

/** Čísla z resources/endless.json s typy. */
export const ENDLESS = endlessData as typeof endlessData & {
  research: { items: Record<ResearchId, ResearchItemData> };
};

const TICKS_PER_SECOND = 10;
/** Pevnina mapy Svět, ke které se vztahují vzdálenosti v endless.json. */
const REFERENCE_LAND_TILES = 620_903;

export function researchItem(id: ResearchId): ResearchItemData {
  return ENDLESS.research.items[id];
}

/** Úroveň výzkumu přepočtená na účinek: každá další úroveň přidá o něco méně. */
export function effectiveLevel(level: number): number {
  if (level <= 0) return 0;
  return pow(level, ENDLESS.research.effectExponent);
}

/** Bonus výzkumu jako podíl (0,06 = +6 %). */
export function researchBonus(player: PlayerLike, id: ResearchId): number {
  return researchItem(id).perLevel * effectiveLevel(player.researchLevel(id));
}

/** Cena další úrovně (z `level` na `level + 1`) ve zlatě. */
export function researchCost(id: ResearchId, level: number): bigint {
  const it = researchItem(id);
  return BigInt(Math.round(it.baseCost * pow(it.costGrowth, level)));
}

/** Doba výzkumu další úrovně v tikách. */
export function researchTicks(id: ResearchId, level: number): number {
  const it = researchItem(id);
  return Math.round(
    it.baseSeconds * pow(it.timeGrowth, level) * TICKS_PER_SECOND,
  );
}

/** Součet úrovní všech výzkumů (pro přehledy a AI). */
export function totalResearch(player: PlayerLike): number {
  let sum = 0;
  for (const id of RESEARCH_IDS) sum += player.researchLevel(id);
  return sum;
}

/** Násobič vzdáleností podle velikosti mapy (Svět = 1). */
export function mapScale(numLandTiles: number): number {
  return Math.sqrt(Math.max(1, numLandTiles) / REFERENCE_LAND_TILES);
}

/** Dosahy zásobování zdrojů hráče v dlaždicích. */
export interface SupplyRanges {
  capital: number;
  city: (level: number) => number;
  port: number;
  factory: number;
  airport: number;
  /** Největší možný dosah (pro prohledávání okolí). */
  max: number;
}

export function supplyRanges(
  player: PlayerLike,
  numLandTiles: number,
): SupplyRanges {
  const s = ENDLESS.supply;
  const k = mapScale(numLandTiles) * (1 + researchBonus(player, "logistics"));
  const cityMaxLevel = 10;
  return {
    capital: s.capitalRange * k,
    city: (level: number) =>
      (s.cityRange + s.cityRangePerLevel * (Math.max(1, level) - 1)) * k,
    port: s.portRange * k,
    factory: s.factoryRange * k,
    airport: ENDLESS.airport.supplyRange * k,
    max:
      Math.max(
        s.capitalRange,
        s.cityRange + s.cityRangePerLevel * (cityMaxLevel - 1),
        s.portRange,
        s.factoryRange,
        ENDLESS.airport.supplyRange,
      ) * k,
  };
}

/** Jakou část postihu za boj mimo zásobování logistika ještě nechá (0–1). */
export function supplyPenaltyShare(player: PlayerLike): number {
  const s = ENDLESS.supply;
  return Math.max(
    s.minPenaltyShare,
    1 -
      s.logisticsPenaltyCut * effectiveLevel(player.researchLevel("logistics")),
  );
}

/**
 * Kapacita správy: kolik dlaždic stát udrží bez přetížení. Úrovně měst
 * přidávají se sytícím se účinkem (nejvýš maxCityShareOfLand pevniny),
 * takže dobývání ani hromadění měst kapacitu neroztáhne donekonečna;
 * trvale ji zvedá výzkum Správa.
 */
export function adminCapacity(
  player: PlayerLike,
  numLandTiles: number,
): number {
  const a = ENDLESS.administration;
  const cityLevels = player
    .units(UnitType.City)
    .filter((u) => !u.isUnderConstruction())
    .reduce((sum, u) => sum + u.level(), 0);
  const cityShare =
    (a.maxCityShareOfLand * cityLevels) / (cityLevels + a.cityLevelsForHalf);
  const base = numLandTiles * (a.baseShareOfLand + cityShare);
  return (
    base *
    (1 + researchBonus(player, "administration")) *
    (1 + ENDLESS.economy.adminBonusPerEra * player.era())
  );
}

/** Násobič stropu armády přetíženého státu (1 = bez postihu). */
export function overextensionTroopFactor(overext: number): number {
  const a = ENDLESS.administration;
  const o = Math.min(Math.max(0, overext), a.maxPenaltyOverextension);
  return 1 / (1 + a.troopCapPenaltyPerOverextension * o);
}

/**
 * Násobiče ztrát a zpomalení útoku přetíženého státu (1 = bez postihu):
 * velká říše dobývá dráž, než si nové území zorganizuje.
 */
export function overextensionAttackPenalty(overext: number): {
  loss: number;
  slow: number;
} {
  const a = ENDLESS.administration;
  const o = Math.min(Math.max(0, overext), a.maxPenaltyOverextension);
  return {
    loss: 1 + a.attackLossPerOverextension * o,
    slow: 1 + a.attackSlowPerOverextension * o,
  };
}

/** Přetížení správy: 0 = v kapacitě, 0,5 = stát je o polovinu větší. */
export function overextension(
  player: PlayerLike,
  numLandTiles: number,
  /** Pole, která správa řídí; domovský stát se nepočítá. */
  adminTiles: number = player.numTilesOwned(),
): number {
  const cap = adminCapacity(player, numLandTiles);
  if (cap <= 0) return 0;
  return Math.max(0, adminTiles / cap - 1);
}

/** Násobič příjmu zlata podle nepokojů. */
export function unrestGoldFactor(unrest: number): number {
  return 1 - ENDLESS.unrest.goldPenaltyAtMax * clamp01(unrest / 100);
}

/** Násobič přírůstku vojáků podle nepokojů. */
export function unrestTroopFactor(unrest: number): number {
  return 1 - ENDLESS.unrest.troopPenaltyAtMax * clamp01(unrest / 100);
}

/** Síla obranného postu (pevnosti) dané úrovně proti základní 5×. */
export function fortressDefenseBonus(
  baseBonus: number,
  level: number,
  player: PlayerLike | null,
): number {
  const f = ENDLESS.fortress;
  const lvl = Math.min(Math.max(1, level), f.maxLevel);
  const research = player === null ? 0 : researchBonus(player, "fortification");
  return (baseBonus + f.defenseBonusPerLevel * (lvl - 1)) * (1 + research);
}

/** Dosah obranného postu (pevnosti) dané úrovně. */
export function fortressRange(
  baseRange: number,
  level: number,
  player: PlayerLike | null,
): number {
  const f = ENDLESS.fortress;
  const lvl = Math.min(Math.max(1, level), f.maxLevel);
  // Výzkum dosah zvětšuje jen poloviční měrou a nejvýš na trojnásobek,
  // aby šlo okolí prohledávat s pevnou horní mezí (maxFortressRange).
  const research =
    player === null
      ? 0
      : Math.min(2, researchBonus(player, "fortification") / 2);
  return (baseRange + f.rangePerLevel * (lvl - 1)) * (1 + research);
}

/** Největší dosah pevnosti (pro prohledávání okolí). */
export function maxFortressRange(baseRange: number): number {
  const f = ENDLESS.fortress;
  return (baseRange + f.rangePerLevel * (f.maxLevel - 1)) * 3;
}

/** Násobič ceny staveb podle výzkumu Ženisté. */
export function engineeringFactor(player: PlayerLike): number {
  return Math.max(
    ENDLESS.research.engineeringMinFactor,
    1 - researchBonus(player, "engineering"),
  );
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

/** HDP potřebné pro vstup do éry `era` (≥ 1); éra 0 je počáteční. */
export function eraThreshold(era: number): number {
  const e = ENDLESS.economy;
  const t = e.eraThresholds;
  if (era <= 0) return 0;
  if (era <= t.length) return t[era - 1];
  return t[t.length - 1] * pow(e.goldenAgeGrowth, era - t.length);
}

/** Nejvyšší éra, na kterou dané HDP stačí. */
export function eraForGdp(gdp: number): number {
  let era = 0;
  while (gdp >= eraThreshold(era + 1)) era++;
  return era;
}

/** Násobič příjmu za dosažené éry rozvoje. */
export function eraGoldFactor(player: PlayerLike): number {
  return 1 + ENDLESS.economy.goldBonusPerEra * player.era();
}

/** Násobič příjmu podle války a míru: únava ubírá, mírová prosperita přidává. */
export function warGoldFactor(player: PlayerLike): number {
  const w = ENDLESS.war;
  return (
    (1 - w.goldPenaltyAtMax * clamp01(player.warWeariness() / 100)) *
    (1 + w.peaceGoldBonus * clamp01(player.peace()))
  );
}

/**
 * Hospodářská výkonnost státu: násobič celého příjmu (práce, obchod, vlaky).
 * Éry a mírová prosperita ho zvyšují; válečná únava, nepokoje a přetížení
 * správy snižují. Dobyvatel tak ztrácí i na obchodu, nejen na daních.
 */
export function economyFactor(player: PlayerLike): number {
  const a = ENDLESS.administration;
  return (
    (eraGoldFactor(player) *
      warGoldFactor(player) *
      unrestGoldFactor(player.unrest()) *
      modifierGoldFactor(player)) /
    (1 + a.goldPenaltyPerOverextension * Math.max(0, player.overextension()))
  );
}

/** Kolikrát za minutu engine vyhodnocuje nepokoje. */
export const UNREST_EVALS_PER_MINUTE =
  (60 * TICKS_PER_SECOND) / ENDLESS.unrest.evalEveryTicks;

/**
 * Z čeho se skládá změna nepokojů za jedno vyhodnocení: růst z nezásobeného
 * území, z přetížené správy a z války, pokles díky klidu (výzkum Územní
 * obrany a Správy). Malý stát (pod unrest.minTiles) se kvůli zásobování ani
 * správě nebouří. Engine i panel Říše počítají totéž.
 */
export interface UnrestRates {
  unsupplied: number;
  overextension: number;
  war: number;
  calm: number;
  /** Útlum díky posádkám v ohrožených oblastech. */
  garrison: number;
  total: number;
}

export function unrestRates(
  player: PlayerLike,
  supplied: number,
  overext: number,
): UnrestRates {
  const u = ENDLESS.unrest;
  const calm =
    u.calmBase +
    u.calmPerTerritorialLevel *
      effectiveLevel(player.researchLevel("territorialDefense")) +
    u.calmPerAdministrationLevel *
      effectiveLevel(player.researchLevel("administration"));
  const big = player.numTilesOwned() >= u.minTiles;
  const unsupplied = big ? u.growthUnsupplied * (1 - supplied) : 0;
  const over = big ? u.growthOverextension * overext : 0;
  const war = (ENDLESS.war.unrestPerEvalAtMax * player.warWeariness()) / 100;
  const garrison = garrisonSuppression(player);
  let total = -calm - garrison;
  if (big) total += unsupplied + over;
  total += war;
  return { unsupplied, overextension: over, war, calm, garrison, total };
}

/** Kolik vojáků potřebuje posádka oblasti o poloměru `radius` dlaždic. */
export function garrisonRequired(radius: number): number {
  const g = ENDLESS.garrison;
  return Math.max(
    g.minTroops,
    Math.round(Math.PI * radius * radius * g.perTile),
  );
}

/** Obsazení posádky 0–1 (1 = oblast je plně pod kontrolou). */
export function garrisonStrength(g: Garrison): number {
  return Math.min(1, g.troops / garrisonRequired(g.radius));
}

/** Vojáci ve všech posádkách (mimo armádu). */
export function garrisonTroops(player: PlayerLike): number {
  let sum = 0;
  for (const g of player.garrisons?.() ?? []) sum += g.troops;
  return sum;
}

/** Útlum nepokojů za vyhodnocení od všech posádek. */
export function garrisonSuppression(player: PlayerLike): number {
  let s = 0;
  for (const g of player.garrisons?.() ?? []) s += garrisonStrength(g);
  return s * ENDLESS.garrison.suppressPerEval;
}

/** Žold posádek: zlato za minutu. */
export function garrisonUpkeepPerMinute(player: PlayerLike): number {
  return garrisonTroops(player) * ENDLESS.garrison.goldPerTroopPerMinute;
}

/**
 * Cena akce „Uklidnit nepokoje“: několik minut HDP, nejméně minCost.
 * Bohatý stát tak platí víc a z pokladny se nedá žít donekonečna.
 */
export function calmUnrestCost(gdpPerMinute: number): bigint {
  const c = ENDLESS.unrest.calmAction;
  return BigInt(
    Math.round(Math.max(c.minCost, c.gdpMinutes * Math.max(0, gdpPerMinute))),
  );
}

/** Druhá mocnina vzdálenosti bodu (px, py) od úsečky A–B. */
export function segmentDist2(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 === 0 ? 0 : ((px - ax) * dx + (py - ay) * dy) / len2;
  t = Math.max(0, Math.min(1, t));
  const cx = ax + t * dx - px;
  const cy = ay + t * dy - py;
  return cx * cx + cy * cy;
}

/** Cena zásobovací cesty dané délky v dlaždicích. */
export function roadCost(lengthTiles: number): bigint {
  const r = ENDLESS.roads;
  return BigInt(Math.round(r.goldBase + r.goldPerTile * lengthTiles));
}

/** Cena stavby v nekonečném režimu podle počtu už postavených (lineárně). */
export function endlessStructureCost(
  type: "City" | "Factory" | "Port" | "DefensePost",
  numUnits: number,
): number {
  const c = ENDLESS.structures[type];
  return Math.min(c.max, c.base + numUnits * c.step);
}

/** Dosah zásobování kolem cesty (v dlaždicích, podle velikosti mapy). */
export function roadRange(player: PlayerLike, numLandTiles: number): number {
  return (
    ENDLESS.roads.rangeTiles *
    mapScale(numLandTiles) *
    (1 + researchBonus(player, "logistics"))
  );
}

// ---------------------------------------------------------------------------
// Správa země: úkoly státu a události s rozhodnutím (endless.json goals,
// events). Engine je vyhodnocuje, panel Říše z nich kreslí totéž.
// ---------------------------------------------------------------------------

export type GoalKind =
  | "units"
  | "levels"
  | "depositFactories"
  | "research"
  | "gdp"
  | "era";

export interface GoalData {
  id: string;
  kind: GoalKind;
  unit?: string;
  target: number;
  reward: number;
}

export interface EventChoiceData {
  id: string;
  goldMinutes?: number;
  unrest?: number;
  modifier?: { gold: number; ticks: number };
  troops?: number;
  research?: number;
}

export interface EventData {
  id: string;
  requires?: "factory" | "airport" | "research";
  place?: boolean;
  choices: EventChoiceData[];
}

export const GOALS = ENDLESS.goals.list as GoalData[];
export const EVENTS = ENDLESS.events.list as EventData[];

/** Úkol na pozici index; po konci seznamu opakovaný cíl HDP. */
export function goalAt(index: number): GoalData {
  if (index < GOALS.length) return GOALS[index];
  let lastGdp = 0;
  for (const g of GOALS) if (g.kind === "gdp") lastGdp = g.target;
  const k = index - GOALS.length + 1;
  const target =
    Math.round((lastGdp * pow(ENDLESS.goals.repeat.growth, k)) / 1000) * 1000;
  return {
    id: "gdp_more",
    kind: "gdp",
    target,
    reward: Math.round(target * ENDLESS.goals.repeat.rewardMinutes),
  };
}

/** Hráč, na kterém se měří úkoly (engine Player i klientský PlayerView). */
export interface GoalSubject extends PlayerLike {
  gdp(): number;
}

/** Kolik z cíle úkolu už hráč má (porovnává se s goal.target). */
export function goalProgress(
  player: GoalSubject,
  goal: GoalData,
  isDeposit: (tile: number) => boolean,
): number {
  const built = (type: string) =>
    player.units(type as UnitType).filter((u) => !u.isUnderConstruction());
  switch (goal.kind) {
    case "units":
      return built(goal.unit ?? "").length;
    case "levels":
      return built(goal.unit ?? "").reduce((sum, u) => sum + u.level(), 0);
    case "depositFactories":
      return built(UnitType.Factory).filter((u) => isDeposit(u.tile())).length;
    case "research":
      return totalResearch(player);
    case "gdp":
      return Math.floor(player.gdp());
    case "era":
      return player.era();
  }
}

export function eventData(id: string): EventData | undefined {
  return EVENTS.find((e) => e.id === id);
}

/** Zlato z volby (záporné = cena): goldMinutes × HDP, aspoň minGdp. */
export function choiceGold(
  player: GoalSubject,
  choice: EventChoiceData,
): number {
  const minutes = choice.goldMinutes ?? 0;
  if (minutes === 0) return 0;
  return Math.round(minutes * Math.max(player.gdp(), ENDLESS.events.minGdp));
}

/** Násobič příjmu z dočasných vlivů událostí. */
export function modifierGoldFactor(player: PlayerLike): number {
  const mods = player.stewardship?.().modifiers;
  if (mods === undefined) return 1;
  let f = 1;
  for (const m of mods) f *= m.gold;
  return f;
}
