import { GameMapType, listedMaps } from "@openfront/engine-api/game/GameTypes";
import { afterEach, describe, expect, it } from "vitest";
import { availableListedMaps } from "../../src/client/MapAvailability";

describe("availableListedMaps", () => {
  afterEach(() => {
    globalThis.__ASSET_MANIFEST__ = undefined;
  });

  it("bez map v manifestu (vývojový server) nabízí všechny mapy", () => {
    globalThis.__ASSET_MANIFEST__ = {};
    expect(availableListedMaps()).toBe(listedMaps);
  });

  it("statická verze nabízí jen mapy, které nese", () => {
    globalThis.__ASSET_MANIFEST__ = {
      "maps/world/manifest.json": "/_assets/maps/world/manifest.1.json",
      "maps/world4000/manifest.json": "/_assets/maps/world4000/manifest.2.json",
      "images/GameIcon.svg": "/_assets/images/GameIcon.3.svg",
    };
    expect(availableListedMaps().map((m) => m.type)).toEqual(
      expect.arrayContaining([GameMapType.World, GameMapType.World4000]),
    );
    expect(availableListedMaps()).toHaveLength(2);
  });
});
