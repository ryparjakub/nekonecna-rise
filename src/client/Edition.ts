// Nekonečná říše běží bez serverů OpenFront (účty, obchod, žebříčky, klany,
// veřejné lobby, reklamy). Prvky, které je potřebují, se skrývají třídou
// `offline-hidden` (pravidlo ve styles.css platí, když má <html> třídu
// `offline-edition`, kterou přidává Main) nebo podmínkou na OFFLINE_EDITION.
export const OFFLINE_EDITION = true;

// Hudba OpenFront je chráněná (proprietary/) a Nekonečná říše ji nemá.
// Dokud nebude vlastní, hudba nehraje (zvukové efekty ano).
export const MUSIC_AVAILABLE = false;
