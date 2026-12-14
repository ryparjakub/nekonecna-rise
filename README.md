<p align="center">
  <img src="resources/images/GameLogo.svg" alt="Nekonečná říše" width="420">
</p>

**Nekonečná říše** (Endless Realm) je budovatelská strategie na mapě světa
bez konce hry. Cílem není dobýt celý svět, ale vybudovat hospodářsky silný
stát: obchodovat, zkoumat a posouvat se érami rozvoje od Osady až po Zlaté
věky. Armádu, obranu a zásobování rozvíjíte proto, abyste si bohatství
uhájili. Válka unavuje a příliš velká říše se rozpadá. Jeden svět se
průběžně ukládá a dá se kdykoli načíst a hrát dál.

Hra je fork [OpenFront](https://github.com/openfrontio/OpenFrontIO)
(commit `c2452ed`). Není to oficiální verze OpenFront a autoři OpenFront ji
nepodporují ani neschvalují.

## Licence

- Zdrojový kód: **GNU AGPL v3.0** včetně doplňujících podmínek podle
  oddílu 7, viz [LICENSE](LICENSE). Upozornění „© OpenFront and Contributors“
  zůstává viditelné v patičce a na načítací obrazovce.
- Assety v `resources/` (mapy, obrázky, překlady) a vlastní logo a ikony
  Nekonečné říše: **CC BY-SA 4.0**, viz [LICENSE-ASSETS](LICENSE-ASSETS).
- Proprietární assety OpenFront (adresář `proprietary/`: logo, ikony, hudba,
  font) v tomto repozitáři **nejsou** a hra je nepoužívá.
- Historie licencí původního projektu: [LICENSING.md](LICENSING.md).

Kdo hru provozuje na serveru pro ostatní, musí jim podle AGPL nabídnout
zdrojový kód své verze.

## Co přidává nekonečný režim

- **Bez vítěze:** hra nekončí. Nové kmeny se během hry objevují na volném
  území.
- **HDP a éry rozvoje:** hlavním měřítkem je HDP, tedy zlato vyprodukované za
  minutu prací, obchodními loděmi a vlaky. Podle HDP stát postupuje érami
  Osada → Knížectví → Království → Říše → Impérium → Velmoc → Zlatý věk 1,
  2, … Dosažená éra se neztrácí a trvale zvyšuje příjem i kapacitu správy.
  Žebříček ve hře řadí státy podle HDP.
- **Válečná únava a mírová prosperita:** útoky na jiné státy zvyšují únavu,
  ta snižuje příjem a zvedá nepokoje. Mír postupně přidává až +25 % příjmu.
  Útoky na kmeny a volné území se nepočítají. AI státy válku začínají jen
  výjimečně a unavené vůbec.
- **Ukládání:** pozice se ukládají v prohlížeči (IndexedDB). Hra se navíc
  každé 3 minuty ukládá sama a drží poslední 3 automatické pozice.
- **Výzkum:** 4 větve (armáda, obrana, zásobování, hospodářství) a v každé 2
  vylepšení. Úrovně nemají strop, každá je dražší a trvá déle.
- **Zásobování:** sahá od hlavního města, měst, přístavů a továren. Boj mimo
  dosah zásobování je pro útočníka dražší a pomalejší a obránce je slabší.
- **Správa a přetížení:** kapacita správy roste s pevninou a s městy. Říše nad
  touto kapacitou má méně zlata, menší armádu a dražší útoky.
- **Nepokoje a odtržení:** přetížené a nezásobené říše se bouří. Při krizi se
  odtrhnou provincie jako nové státy. Ty si odnesou část vojska, pokladny a
  znalostí.
- **Pevnosti:** obranné posty mají úrovně.
- **Panel Říše** ve hře ukazuje éru, HDP, pořadí ekonomik, cestu k další éře,
  únavu nebo mír, nepokoje, zásobování, přetížení a výzkum.

Všechna čísla nekonečného režimu jsou v [`resources/endless.json`](resources/endless.json).

## Spuštění

Je potřeba Node.js 24 a npm 12 (viz níže).

```bash
npm run inst
```

```bash
npm run dev
```

Hra běží na http://localhost:9000. Na úvodní stránce zvolte **Hrát**
(nekonečná hra na mapě světa) nebo **Solo** pro vlastní nastavení.

## Statická verze (bez serveru)

Hra pro jednoho hráče umí běžet i jako obyčejné statické soubory:

```bash
npm run build-static
```

Ve složce `dist-static/` vznikne hra jen s mapami světa (World a World4000;
jiné mapy přidá `npx tsx scripts/buildStatic.ts --maps world,world4000,europe`).
Stačí ji pustit libovolným statickým serverem, například:

```bash
cd dist-static && python3 -m http.server 8080
```

Hra pak běží na http://localhost:8080. Otevření `index.html` přímo ze
souboru nefunguje, protože prohlížeč z `file://` nenačte skripty ani mapy.

## Balancování (headless simulace)

Hodnoty v `endless.json` se ladí simulací bez prohlížeče. Simulace pustí
státy s umělou inteligencí na mapě a vypisuje, jak se svět vyvíjí: počet
států, odtržení, velikost vůdce, výzkum, nepokoje a přetížení.

```bash
npx tsx tests/sim/EndlessSim.ts --minutes 120 --every 10
```

Volby:

- `--map World4000` vybere mapu.
- `--difficulty Hard` nastaví obtížnost.
- `--seed 7` nastaví semínko náhody.
- `--json out.json` uloží průběh do souboru.
- `--override unrest.secessionShare=0.1` zkusí jinou hodnotu bez úpravy souboru.

## Testy

```bash
npx vitest --run
```

Testy map (`MapConsistency`, `MapManifestSchema`, `GenerateMapParity`,
`HeightmapImport`) potřebují zdrojové obrázky map z `map-generator/assets`
původního repozitáře. Kvůli velikosti (~290 MB) tu nejsou, takže tyto testy
bez nich selžou.

---

# Vývoj (převzato z dokumentace OpenFront)

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) v24.15.0 or newer in the Node 24 release line
- [npm](https://www.npmjs.com/) v12.1.0 or newer in the npm 12 release line
- A modern web browser (Chrome, Firefox, Edge, etc.)

Node.js may bundle an older npm version. Upgrade it before installing project dependencies:

```bash
npm install --global --ignore-scripts npm@12.1.0
```

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/openfrontio/OpenFrontIO.git
   cd OpenFrontIO
   ```

2. **Install dependencies**

   ```bash
   npm run inst
   ```

   Do NOT use `npm install` nor `npm i` for project dependencies. Use `npm run inst`; it runs the safer `npm ci --ignore-scripts` to install exactly the versions in `package-lock.json` without running lifecycle scripts.

   The repository also rejects dependency releases less than seven days old and dependencies sourced from Git, remote URLs, local tarballs, or directories. Wait until a new release passes the seven-day window before updating it; security exceptions require explicit maintainer review.

## 🎮 Running the Game

### Development Mode

Run both the client and server in development mode with live reloading:

```bash
npm run dev
```

This will:

- Start the webpack dev server for the client
- Launch the game server with development settings
- Open the game in your default browser (to disable this behavior, set `SKIP_BROWSER_OPEN=true` in your environment)

### Client Only

To run just the client with hot reloading:

```bash
npm run start:client
```

### Server Only

To run just the server with development settings:

```bash
npm run start:server-dev
```

### Connecting to staging or production backends

Sometimes it's useful to connect to production servers when replaying a game, testing user profiles, purchases, or login flow.

> To replay a production game, make sure you're on the same commit that the game you want to replay was executed on, you can find the `gitCommit` value via `https://api.openfront.io/game/[gameId]`.
> Unfinished games cannot be replayed on localhost.

To connect to staging api servers:

```bash
npm run dev:staging
```

To connect to production api servers:

```bash
npm run dev:prod
```

## 🛠️ Development Tools

- **Format code**:

  ```bash
  npm run format
  ```

- **Lint code with Oxlint**:

  ```bash
  npm run lint
  ```

- **Lint and fix code with Oxlint**:

  ```bash
  npm run lint:fix
  ```

- **Testing**
  ```bash
  npm test
  ```

## 🏗️ Project Structure

- `/src/client` - Frontend game client
- `/src/server` - Backend game server
- `/packages/engine` - Deterministic game simulation (`@openfront/engine`)
- `/packages/engine-api` - The engine's contract: types, schemas, game updates and the worker protocol (`@openfront/engine-api`)
- `/packages/engine-lib` - Engine code also used outside the engine: map grid, rules, helpers (`@openfront/engine-lib`)
- `/packages/shared` - Code shared by client and server: wire schemas, env, asset URLs (`@openfront/shared`)
- `/packages/zbin` - Compact binary wire format for zod schemas (self-contained, zod-only)
- `/resources` - Static assets (images, maps, etc.)

## 🤝 Contributing

Contributions and translations are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow, the approved-issue process, project governance, and translation info.
