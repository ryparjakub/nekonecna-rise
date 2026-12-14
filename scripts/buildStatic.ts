/**
 * Statická verze Nekonečné říše: hra pro jednoho hráče bez serveru, kterou
 * jde nahrát na libovolný statický hosting (i do podadresáře).
 *
 * Použití (po `npx vite build`, který naplní static/):
 *   npx tsx scripts/buildStatic.ts [--out dist-static] [--maps world,world4000]
 *
 * Co dělá:
 * - vyrenderuje šablonu static/index.html jako RenderHtml.ts, jen bez
 *   serveru: adresu assetů (cdnBase) spočítá až prohlížeč podle adresy
 *   stránky, takže absolutní URL fungují i ve web workerech;
 * - z manifestu assetů nechá jen vybrané mapy (výběr map pak nabízí jen je,
 *   viz src/client/MapAvailability.ts) a vynechá tiskové podklady OpenFront;
 * - zkopíruje do výstupu jen soubory, na které manifest odkazuje, a bundle.
 */
import {
  type AssetManifest,
  buildAssetUrl,
} from "@openfront/shared/AssetPaths";
import ejs from "ejs";
import fs from "fs";
import path from "path";

const ROOT = path.join(import.meta.dirname, "..");
const STATIC = path.join(ROOT, "static");
const CDN_BASE_MARK = "__NEKONECNA_RISE_CDN_BASE__";

function parseArgs(argv: string[]): { out: string; maps: Set<string> } {
  let out = path.join(ROOT, "dist-static");
  let maps = ["world", "world4000"];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--out") out = path.resolve(argv[++i]);
    else if (argv[i] === "--maps") maps = argv[++i].split(",");
    else throw new Error(`neznámý přepínač ${argv[i]}`);
  }
  return { out, maps: new Set(maps.map((m) => m.trim().toLowerCase())) };
}

function keepAsset(key: string, maps: Set<string>): boolean {
  if (key.startsWith("maps/")) return maps.has(key.split("/")[1]);
  // Tiskové podklady a loga OpenFront hra nepotřebuje.
  if (key.startsWith("press/")) return false;
  return true;
}

function copy(from: string, to: string): void {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

function main(): void {
  const { out, maps } = parseArgs(process.argv.slice(2));
  const template = path.join(STATIC, "index.html");
  if (!fs.existsSync(template)) {
    throw new Error("static/index.html chybí: nejdřív spusťte npx vite build");
  }
  const fullManifest: AssetManifest = JSON.parse(
    fs.readFileSync(path.join(STATIC, "asset-manifest.json"), "utf-8"),
  );
  const manifest: AssetManifest = {};
  for (const [key, url] of Object.entries(fullManifest)) {
    if (keepAsset(key, maps)) manifest[key] = url;
  }
  for (const map of maps) {
    if (manifest[`maps/${map}/manifest.json`] === undefined) {
      throw new Error(`mapa ${map} v buildu není`);
    }
  }

  // Hodnoty jako v RenderHtml.ts. Odkazy v HTML jsou relativní ("./..."),
  // cdnBase pro skripty doplní prohlížeč (viz CDN_BASE_MARK níže).
  const rel = (p: string) => buildAssetUrl(p, manifest, ".");
  const html = ejs
    .render(fs.readFileSync(template, "utf-8"), {
      gitCommit: JSON.stringify("static"),
      assetManifest: JSON.stringify(manifest),
      cdnBase: JSON.stringify(CDN_BASE_MARK),
      cdnBaseRaw: ".",
      gameEnv: JSON.stringify("prod"),
      turnstileSiteKey: JSON.stringify(""),
      jwtAudience: JSON.stringify("nekonecna-rise.invalid"),
      manifestHref: rel("manifest.json"),
      faviconHref: rel("images/GameIcon.svg"),
      appleTouchIconHref: rel("icons/icon512_maskable.png"),
      gameplayScreenshotUrl: rel("images/GameKeyArt.png"),
      backgroundImageUrl: rel("images/background.webp"),
      desktopLogoImageUrl: rel("images/GameLogo.png"),
      mobileLogoImageUrl: rel("images/GameIcon.png"),
    })
    .replace(
      JSON.stringify(CDN_BASE_MARK),
      'new URL(".", document.baseURI).href.replace(/\\/$/, "")',
    );
  if (html.includes(CDN_BASE_MARK)) {
    throw new Error("cdnBase se nepodařilo nahradit");
  }

  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, "index.html"), html);
  let files = 1;
  let bytes = Buffer.byteLength(html);
  const add = (file: string) => {
    const from = path.join(STATIC, file);
    copy(from, path.join(out, file));
    files++;
    bytes += fs.statSync(from).size;
  };
  for (const url of new Set(Object.values(manifest))) {
    // Bundle (assets/...) se kopíruje celý níže.
    // URL v manifestu jsou zakódované (mezery v názvech vlajek), soubory ne.
    if (url.startsWith("/_assets/")) add(decodeURIComponent(url.slice(1)));
  }
  for (const entry of fs.readdirSync(path.join(STATIC, "assets"), {
    recursive: true,
    withFileTypes: true,
  })) {
    if (!entry.isFile()) continue;
    add(path.relative(STATIC, path.join(entry.parentPath, entry.name)));
  }
  console.log(
    `Statická verze v ${out}: ${files} souborů, ` +
      `${(bytes / 1024 / 1024).toFixed(1)} MB, mapy ${[...maps].join(", ")}.`,
  );
}

main();
