import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const api = vi.hoisted(() => ({
  listSavedGames: vi.fn(),
  updateSavedGame: vi.fn(),
  deleteSavedGame: vi.fn(),
  fetchSharedSavedGame: vi.fn(),
}));
vi.mock("../../src/client/SavedGamesApi", () => api);

const dialogs = vi.hoisted(() => ({
  showInGameConfirm: vi.fn(async () => true),
  showInGameAlert: vi.fn(async () => true),
}));
vi.mock("../../src/client/InGameModal", () => dialogs);

import {
  type SavedGamesPanel,
  savedGameIdFrom,
  savedGameShareUrl,
} from "../../src/client/components/SavedGamesPanel";

const MINE = {
  id: "mine0000000000000000aa",
  name: "My game",
  map: "World",
  tick: 3000,
  sizeBytes: 100,
  public: false,
  createdAt: "2026-10-19T14:05:00.000Z",
};
const THEIRS = { ...MINE, id: "theirs00000000000000bb", name: "Their game" };

function toggle(panel: Element) {
  return panel.querySelector<HTMLButtonElement>("[data-saved-games-toggle]")!;
}

/** Mounts the panel, opened as a player would unless `closed`. */
async function mount(props: Partial<SavedGamesPanel>, closed = false) {
  const panel = document.createElement("saved-games-panel");
  Object.assign(panel, props);
  document.body.appendChild(panel);
  await panel.updateComplete;
  if (!closed && toggle(panel).getAttribute("aria-expanded") !== "true") {
    toggle(panel).click();
    await panel.updateComplete;
  }
  return panel;
}

async function settle(panel: SavedGamesPanel) {
  for (let i = 0; i < 5; i++) {
    await Promise.resolve();
    await panel.updateComplete;
  }
}

function action(panel: Element, id: string, name: string) {
  return panel.querySelector<HTMLButtonElement>(
    `[data-save-id="${id}"] [data-action="${name}"]`,
  )!;
}

describe("saved-games-panel", () => {
  let writeText: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.clearAllMocks();
    api.listSavedGames.mockResolvedValue([MINE]);
    writeText = vi.fn(async () => {});
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  // Nekonečná říše: pozice jsou v prohlížeči, panel je hned otevřený a
  // nenabízí sdílení odkazem.
  it("starts open and lists the saves at once", async () => {
    const panel = await mount({}, true);
    await settle(panel);
    expect(toggle(panel).getAttribute("aria-expanded")).toBe("true");
    expect(api.listSavedGames).toHaveBeenCalled();
    expect(panel.querySelector(`[data-save-id="${MINE.id}"]`)).not.toBeNull();
    expect(panel.querySelector("[data-save-code]")).toBeNull();
    expect(action(panel, MINE.id, "toggle-share")).toBeNull();

    toggle(panel).click();
    await panel.updateComplete;
    expect(panel.querySelector("[data-own-saves]")).toBeNull();
  });

  it("marks automatic saves", async () => {
    api.listSavedGames.mockResolvedValue([
      { ...MINE, autosave: true },
      { ...THEIRS, autosave: false },
    ]);
    const panel = await mount({});
    await settle(panel);
    const auto = panel.querySelector(`[data-save-id="${MINE.id}"]`)!;
    const manual = panel.querySelector(`[data-save-id="${THEIRS.id}"]`)!;
    expect(auto.textContent).toContain("saved_games.autosave_badge");
    expect(manual.textContent).not.toContain("saved_games.autosave_badge");
  });

  // The Solo modal refreshes the panel on every open, guests included.
  it("doesn't ask a guest's saves on refresh", async () => {
    const panel = await mount({ signedIn: false });
    await panel.refresh();
    expect(api.listSavedGames).not.toHaveBeenCalled();
  });

  it("lists the player's saves and starts one from Play", async () => {
    const panel = await mount({ signedIn: true });
    await settle(panel);
    expect(api.listSavedGames).toHaveBeenCalledTimes(1);
    expect(panel.querySelector(`[data-save-id="${MINE.id}"]`)).not.toBeNull();

    const loads: unknown[] = [];
    panel.addEventListener("load-saved-game", (e) =>
      loads.push((e as CustomEvent).detail),
    );
    action(panel, MINE.id, "play").click();
    expect(loads).toEqual([{ id: MINE.id, shared: false }]);
  });

  it("holds Play while a game is starting", async () => {
    const panel = await mount({ signedIn: true, busy: true });
    await settle(panel);
    expect(action(panel, MINE.id, "play").disabled).toBe(true);
  });

  it("renames a save", async () => {
    api.updateSavedGame.mockResolvedValue({ ...MINE, name: "Renamed" });
    const panel = await mount({ signedIn: true });
    await settle(panel);

    action(panel, MINE.id, "rename").click();
    await settle(panel);
    const input = panel.querySelector<HTMLInputElement>(
      `[data-save-id="${MINE.id}"] input`,
    )!;
    input.value = "Renamed";
    input.dispatchEvent(new Event("input"));
    action(panel, MINE.id, "rename-save").click();

    await vi.waitFor(() =>
      expect(
        panel.querySelector(`[data-save-id="${MINE.id}"]`)?.textContent,
      ).toContain("Renamed"),
    );
    expect(api.updateSavedGame).toHaveBeenCalledWith(MINE.id, {
      name: "Renamed",
    });
  });

  it("deletes a save once the player confirms", async () => {
    api.deleteSavedGame.mockResolvedValue(true);
    const panel = await mount({ signedIn: true });
    await settle(panel);

    action(panel, MINE.id, "delete").click();
    await vi.waitFor(() =>
      expect(panel.querySelector(`[data-save-id="${MINE.id}"]`)).toBeNull(),
    );
    expect(dialogs.showInGameConfirm).toHaveBeenCalledTimes(1);
    expect(api.deleteSavedGame).toHaveBeenCalledWith(MINE.id);
  });

  it("keeps a save the player didn't confirm deleting", async () => {
    dialogs.showInGameConfirm.mockResolvedValueOnce(false);
    const panel = await mount({ signedIn: true });
    await settle(panel);

    action(panel, MINE.id, "delete").click();
    await settle(panel);
    expect(api.deleteSavedGame).not.toHaveBeenCalled();
    expect(panel.querySelector(`[data-save-id="${MINE.id}"]`)).not.toBeNull();
  });
});

describe("savedGameIdFrom", () => {
  it("reads a bare code or a share link", () => {
    expect(savedGameIdFrom(MINE.id)).toBe(MINE.id);
    expect(savedGameIdFrom(savedGameShareUrl(MINE.id))).toBe(MINE.id);
    expect(
      savedGameIdFrom(
        `https://example.com/#modal=single-player&save=${MINE.id}`,
      ),
    ).toBe(MINE.id);
  });

  it("takes nothing else for a save", () => {
    expect(savedGameIdFrom("")).toBeNull();
    expect(savedGameIdFrom("../../users/@me")).toBeNull();
    expect(
      savedGameIdFrom("https://openfront.io/#modal=single-player"),
    ).toBeNull();
    expect(savedGameIdFrom("https://openfront.io/#save=../x")).toBeNull();
  });
});
