// Nekonečný režim (endless): typy sdílené enginem a klientem.
// Pravidla a čísla jsou v engine-lib/configuration/EndlessRules.ts a
// resources/endless.json.

/** Výzkumy v pořadí, ve kterém je ukazuje UI (dva v každé větvi). */
export const RESEARCH_IDS = [
  "conscription",
  "drill",
  "fortification",
  "territorialDefense",
  "logistics",
  "engineering",
  "taxation",
  "administration",
] as const;

export type ResearchId = (typeof RESEARCH_IDS)[number];

export const RESEARCH_BRANCHES = [
  "army",
  "defense",
  "supply",
  "economy",
] as const;

export type ResearchBranch = (typeof RESEARCH_BRANCHES)[number];

/** Úrovně výzkumu; chybějící výzkum má úroveň 0. */
export type ResearchLevels = Readonly<Partial<Record<ResearchId, number>>>;

/** Právě běžící výzkum. */
export interface ActiveResearch {
  id: ResearchId;
  startTick: number;
  endTick: number;
}

/**
 * Co klient ví o stavu státu v nekonečném režimu. Engine posílá nový objekt
 * jen při změně (PlayerUpdate.endless se porovnává referencí).
 */
/**
 * Oblast, která se odtrhne, až nepokoje dosáhnou secessionAt: vlastní území
 * v dosahu `radius` dlaždic od `tile`, souvislé s ním, bez hlavního města.
 */
export interface SecessionRisk {
  tile: number;
  radius: number;
}

/**
 * Posádka: vojáci odvelení do ohrožené oblasti (dlaždice `tile`, poloměr
 * `radius`), aby potlačili vzpouru. Jsou mimo armádu a stojí zlato.
 */
export interface Garrison {
  tile: number;
  radius: number;
  troops: number;
}

/** Zásobovací cesta: úsečka z dlaždice `a` do `b` (stavěná od `a`). */
export interface SupplyRoad {
  a: number;
  b: number;
}

/**
 * Událost s rozhodnutím (endless.json events.list[id]): čeká na volbu hráče
 * do `expiresAt`, pak se použije poslední volba. `tile` ukazuje místo na
 * mapě, kterého se týká (nebo null).
 */
export interface EndlessEvent {
  id: string;
  tile: number | null;
  expiresAt: number;
}

/** Dočasná změna příjmu z události: násobí příjem `gold`× do tiku `until`. */
export interface EndlessModifier {
  id: string;
  gold: number;
  until: number;
}

/** Správa země: úkoly státu, události s rozhodnutím a jejich dočasné vlivy. */
export interface Stewardship {
  /** Index aktuálního úkolu (endless.json goals.list, pak opakované). */
  goal: number;
  event: EndlessEvent | null;
  /** Tik, kdy přijde další událost (-1 = ještě neplánováno). */
  nextEventAt: number;
  modifiers: EndlessModifier[];
}

export interface EndlessPlayerView {
  research: ResearchLevels;
  active: ActiveResearch | null;
  /** Nepokoje 0–100; na secessionAt se část státu odtrhne. */
  unrest: number;
  /** Odhad podílu území v dosahu zásobování, 0–1. */
  supplied: number;
  /** O kolik stát přesahuje kapacitu správy (0 = v pořádku, 0,5 = o 50 %). */
  overextension: number;
  /** HDP: produkce zlata za minutu (práce, obchod, vlaky), klouzavý průměr. */
  gdp: number;
  /** Nejvyšší dosažená éra rozvoje (0 = počáteční). */
  era: number;
  /** Válečná únava 0–100: útoky na jiné státy brzdí hospodářství. */
  weariness: number;
  /** Mírová prosperita 0–1: bonus k příjmu za dlouhý mír. */
  peace: number;
  /** Hlavní město (dlaždice, kde stát vznikl), dokud ho stát drží. */
  capital: number | null;
  /** O kolik procentních bodů za minutu nepokoje rostou (záporné = klesají). */
  unrestTrend: number;
  /** Oblasti, které se odtrhnou při příští krizi (prázdné, když nehrozí). */
  risks: SecessionRisk[];
  /** Domovský stát (index v mřížce států mapy, 0 = žádný): vždy zásobený. */
  coreCountry: number;
  /** Posádky v ohrožených oblastech. */
  garrisons: Garrison[];
  /** Zásobovací cesty. */
  roads: SupplyRoad[];
  /** Úkoly, události a jejich vlivy. */
  steward: Stewardship;
}

/**
 * Pojmenované éry rozvoje v pořadí (0 = počáteční). Po poslední přichází
 * Zlatý věk 1, 2, … bez konce (klíč golden_age s číslem).
 */
export const ERA_KEYS = [
  "settlement",
  "principality",
  "kingdom",
  "realm",
  "empire",
  "great_power",
] as const;

/** Klíč názvu éry a pořadí Zlatého věku (0, není-li to Zlatý věk). */
export function eraKey(era: number): { key: string; goldenAge: number } {
  const last = ERA_KEYS.length - 1;
  if (era <= last) return { key: ERA_KEYS[Math.max(0, era)], goldenAge: 0 };
  return { key: "golden_age", goldenAge: era - last };
}

export function isResearchId(v: unknown): v is ResearchId {
  return (
    typeof v === "string" && (RESEARCH_IDS as readonly string[]).includes(v)
  );
}
