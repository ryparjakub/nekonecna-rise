import { listedMaps, MapInfo } from "@openfront/engine-api/game/GameTypes";
import { getAssetManifest } from "@openfront/shared/AssetUrls";

/**
 * Mapy, jejichž soubory tahle verze hry opravdu obsahuje. Statická verze
 * (scripts/buildStatic.ts) nese jen některé mapy, aby nebyla obří; výběr map
 * pak nesmí nabízet ty ostatní. Bez map v manifestu assetů (vývojový server)
 * jsou dostupné všechny.
 */
export function availableListedMaps(): readonly MapInfo[] {
  const manifest = getAssetManifest();
  const keys = Object.keys(manifest);
  if (!keys.some((k) => k.startsWith("maps/"))) return listedMaps;
  return listedMaps.filter(
    (m) =>
      `maps/${m.id.toLowerCase().replace(/[\s.]+/g, "")}/manifest.json` in
      manifest,
  );
}
