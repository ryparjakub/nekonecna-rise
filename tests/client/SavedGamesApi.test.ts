import * as streamWeb from "node:stream/web";
import { gunzipSync, gzipSync } from "node:zlib";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Nekonečná říše drží pozice v prohlížeči (LocalSaves); SavedGamesApi jen
// balí snapshot do gzipu a deleguje na LocalSaves.
const local = vi.hoisted(() => ({
  listLocalSaves: vi.fn(),
  putLocalSave: vi.fn(),
  getLocalSaveData: vi.fn(),
  renameLocalSave: vi.fn(),
  deleteLocalSave: vi.fn(),
}));
vi.mock("../../src/client/LocalSaves", () => local);

import {
  deleteSavedGame,
  downloadSavedGame,
  fetchSharedSavedGame,
  gunzip,
  gzip,
  listSavedGames,
  updateSavedGame,
  uploadSavedGame,
} from "../../src/client/SavedGamesApi";

const SAVE = {
  id: "abcdefghijklmnopqrstuv",
  name: "World 2026-10-19 14:05",
  map: "World",
  tick: 1200,
  sizeBytes: 321,
  public: false,
  createdAt: "2026-10-19T14:05:00.000Z",
  autosave: false,
};

describe("SavedGamesApi", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // jsdom's streams aren't Node's; the compression streams need Node's.
    vi.stubGlobal("ReadableStream", streamWeb.ReadableStream);
    vi.stubGlobal("CompressionStream", streamWeb.CompressionStream);
    vi.stubGlobal("DecompressionStream", streamWeb.DecompressionStream);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("gzips and gunzips a snapshot unchanged", async () => {
    const bytes = new Uint8Array(10_000).map((_, i) => i % 7);
    const zipped = await gzip(bytes);
    expect(new Uint8Array(gunzipSync(zipped))).toEqual(bytes);
    expect(await gunzip(zipped)).toEqual(bytes);
  });

  it("refuses to inflate past the cap", async () => {
    const bomb = new Uint8Array(gzipSync(Buffer.alloc(1_000_000)));
    await expect(gunzip(bomb, 100_000)).rejects.toThrow("too large");
  });

  it("stores the snapshot gzipped in the browser", async () => {
    local.putLocalSave.mockResolvedValue(SAVE);
    const snapshot = new Uint8Array([1, 2, 3, 4]);
    const meta = { name: SAVE.name, map: SAVE.map, tick: SAVE.tick };
    await expect(uploadSavedGame(snapshot, meta)).resolves.toEqual(SAVE);
    const [stored, storedMeta] = local.putLocalSave.mock.calls[0];
    expect(new Uint8Array(gunzipSync(stored))).toEqual(snapshot);
    expect(storedMeta).toEqual(meta);
  });

  it("reports a failed store as request_failed", async () => {
    local.putLocalSave.mockRejectedValue(new Error("QuotaExceededError"));
    await expect(
      uploadSavedGame(new Uint8Array([1]), {
        name: "x",
        map: "World",
        tick: 1,
      }),
    ).resolves.toBe("request_failed");
  });

  it("loads a stored save unpacked", async () => {
    const snapshot = new Uint8Array([9, 8, 7]);
    local.getLocalSaveData.mockResolvedValue(
      new Uint8Array(gzipSync(snapshot)),
    );
    await expect(downloadSavedGame(SAVE.id, false)).resolves.toEqual(snapshot);
    expect(local.getLocalSaveData).toHaveBeenCalledWith(SAVE.id);
  });

  it("reports a missing save as not_found", async () => {
    local.getLocalSaveData.mockResolvedValue(null);
    await expect(downloadSavedGame(SAVE.id, false)).resolves.toBe("not_found");
  });

  it("has no shared saves without a server", async () => {
    await expect(downloadSavedGame(SAVE.id, true)).resolves.toBe("not_found");
    await expect(fetchSharedSavedGame(SAVE.id)).resolves.toBe("not_found");
    expect(local.getLocalSaveData).not.toHaveBeenCalled();
  });

  it("renames a save, but won't share one", async () => {
    local.renameLocalSave.mockResolvedValue({ ...SAVE, name: "Nové" });
    await expect(updateSavedGame(SAVE.id, { name: "Nové" })).resolves.toEqual({
      ...SAVE,
      name: "Nové",
    });
    await expect(updateSavedGame(SAVE.id, { public: true })).resolves.toBe(
      "rejected",
    );
    local.renameLocalSave.mockResolvedValue(null);
    await expect(updateSavedGame("gone", { name: "x" })).resolves.toBe(
      "not_found",
    );
  });

  it("deletes a save", async () => {
    local.deleteLocalSave.mockResolvedValue(true);
    await expect(deleteSavedGame(SAVE.id)).resolves.toBe(true);
    expect(local.deleteLocalSave).toHaveBeenCalledWith(SAVE.id);
  });

  it("lists the saves, and fails closed when the store fails", async () => {
    local.listLocalSaves.mockResolvedValue([SAVE]);
    await expect(listSavedGames()).resolves.toEqual([SAVE]);
    local.listLocalSaves.mockRejectedValue(new Error("blocked"));
    await expect(listSavedGames()).resolves.toBe(false);
  });
});
