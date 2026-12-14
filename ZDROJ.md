# Zdrojový kód hry Nekonečná říše

Tento repozitář obsahuje zdrojový kód hry **Nekonečná říše** a její hratelnou
verzi na GitHub Pages (větev `gh-pages`). Zdrojový kód je zveřejněný podle
licence GNU AGPL v3.0, viz [LICENSE](LICENSE) a [README](README.md).

Je to snímek vývojové verze bez historie. Z map obsahuje jen ty, které hra
používá: `world` a `world4000`. Ostatní mapy v `resources/maps/` jsou beze
změny převzaté z [OpenFront](https://github.com/openfrontio/OpenFrontIO)
(commit `c2452ed`, licence CC BY-SA 4.0). Kdo je potřebuje, zkopíruje je
odtamtud.

Hratelnou verzi sestavíte příkazem `npm run build-static`, viz README,
oddíl „Statická verze (bez serveru)“.
