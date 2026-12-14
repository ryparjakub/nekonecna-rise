import { type SavedGame } from "@openfront/shared/ApiSchemas";
import {
  deleteLocalSave,
  getLocalSaveData,
  listLocalSaves,
  putLocalSave,
  renameLocalSave,
} from "./LocalSaves";

// Uložené hry. Nekonečná říše je drží v prohlížeči (LocalSaves, IndexedDB)
// místo na účtu OpenFront; rozhraní zůstalo stejné, aby se nemusely měnit
// SettingsModal, SavedGamesPanel a SinglePlayerModal. Sdílení pozic odkazem
// bez serveru nejde, takže sdílené pozice vždy "neexistují".

// A late-game World snapshot is about 2.7 MB raw. A save that inflates past
// this is broken, not a game.
const MAX_SNAPSHOT_BYTES = 256 * 1024 * 1024;

export type SavedGameError =
  // No session, or the API refused it.
  | "unauthorized"
  // The player already has as many saves as the API keeps.
  | "limit"
  // The API refused the request as sent: a name it won't show on a shared
  // save, or a snapshot it won't store.
  | "rejected"
  | "not_found"
  | "request_failed";

export async function listSavedGames(): Promise<SavedGame[] | false> {
  try {
    return await listLocalSaves();
  } catch (err) {
    console.warn("listSavedGames: failed", err);
    return false;
  }
}

/** Uloží (nekomprimovaný) snapshot jako novou pozici v tomto prohlížeči. */
export async function uploadSavedGame(
  snapshot: Uint8Array,
  meta: { name: string; map: string; tick: number; autosave?: boolean },
): Promise<SavedGame | SavedGameError> {
  try {
    return await putLocalSave(await gzip(snapshot), meta);
  } catch (err) {
    console.warn("uploadSavedGame: failed", err);
    return "request_failed";
  }
}

/** Přejmenuje pozici. Sdílet ji bez serveru nejde. */
export async function updateSavedGame(
  id: string,
  update: { name?: string; public?: boolean },
): Promise<SavedGame | SavedGameError> {
  if (update.public === true) return "rejected";
  try {
    if (update.name === undefined) return "rejected";
    const save = await renameLocalSave(id, update.name);
    return save ?? "not_found";
  } catch (err) {
    console.warn("updateSavedGame: failed", err);
    return "request_failed";
  }
}

export async function deleteSavedGame(
  id: string,
): Promise<true | SavedGameError> {
  try {
    return await deleteLocalSave(id);
  } catch (err) {
    console.warn("deleteSavedGame: failed", err);
    return "request_failed";
  }
}

/** Sdílené pozice (odkazem) bez serveru nejsou. */
export async function fetchSharedSavedGame(
  _id: string,
): Promise<SavedGame | SavedGameError> {
  return "not_found";
}

/** Snapshot pozice, rozbalený a připravený k obnovení hry. */
export async function downloadSavedGame(
  id: string,
  shared: boolean,
): Promise<Uint8Array | SavedGameError> {
  if (shared) return "not_found";
  try {
    const data = await getLocalSaveData(id);
    if (data === null) return "not_found";
    return await gunzip(data);
  } catch (err) {
    console.warn("downloadSavedGame: failed", err);
    return "request_failed";
  }
}

export async function gzip(
  bytes: Uint8Array,
): Promise<Uint8Array<ArrayBuffer>> {
  return readAll(
    streamOf(bytes).pipeThrough(new CompressionStream("gzip")),
    Infinity,
  );
}

/** Inflates gzip, refusing to go past `max` bytes. */
export async function gunzip(
  bytes: Uint8Array,
  max = MAX_SNAPSHOT_BYTES,
): Promise<Uint8Array<ArrayBuffer>> {
  return readAll(
    streamOf(bytes).pipeThrough(new DecompressionStream("gzip")),
    max,
  );
}

function streamOf(bytes: Uint8Array): ReadableStream<BufferSource> {
  return new ReadableStream<BufferSource>({
    start(controller) {
      controller.enqueue(bytes as BufferSource);
      controller.close();
    },
  });
}

async function readAll(
  stream: ReadableStream<Uint8Array>,
  max: number,
): Promise<Uint8Array<ArrayBuffer>> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > max) throw new Error("Snapshot is too large");
      chunks.push(value);
    }
  } finally {
    reader.cancel().catch(() => {});
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}
