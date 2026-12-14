// Uložené hry v prohlížeči (IndexedDB). Nahrazuje účet na serveru OpenFront:
// pozice zůstávají na tomto zařízení a nepotřebují přihlášení.
// Data jsou gzipovaný snapshot (WorkerClient.snapshot()), jak ho dřív
// přijímalo API.

import type { SavedGame } from "@openfront/shared/ApiSchemas";

const DB_NAME = "nekonecna-rise";
const DB_VERSION = 1;
const STORE = "saves";

/** Kolik automatických pozic se drží; starší se mažou. */
export const MAX_AUTOSAVES = 3;

/** Záznam v IndexedDB: popis pozice a její data. */
interface StoredSave {
  id: string;
  name: string;
  map: string;
  tick: number;
  sizeBytes: number;
  createdAt: string;
  autosave: boolean;
  data: Uint8Array;
}

/** Popis pozice pro seznam (bez dat). */
export type LocalSave = SavedGame & { autosave: boolean };

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  dbPromise ??= new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => {
      dbPromise = null;
      reject(req.error ?? new Error("IndexedDB open failed"));
    };
  });
  return dbPromise;
}

function request<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB failed"));
  });
}

async function store(mode: IDBTransactionMode): Promise<IDBObjectStore> {
  const db = await openDb();
  return db.transaction(STORE, mode).objectStore(STORE);
}

function describe(s: StoredSave): LocalSave {
  return {
    id: s.id,
    name: s.name,
    map: s.map,
    tick: s.tick,
    sizeBytes: s.sizeBytes,
    public: false,
    createdAt: s.createdAt,
    autosave: s.autosave,
  };
}

function newId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(12));
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Všechny pozice, nejnovější první. */
export async function listLocalSaves(): Promise<LocalSave[]> {
  const all = (await request((await store("readonly")).getAll())) as
    | StoredSave[]
    | undefined;
  return (all ?? [])
    .map(describe)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

/** Uloží gzipovaný snapshot jako novou pozici. */
export async function putLocalSave(
  gzipped: Uint8Array,
  meta: { name: string; map: string; tick: number; autosave?: boolean },
): Promise<LocalSave> {
  const save: StoredSave = {
    id: newId(),
    name: meta.name,
    map: meta.map,
    tick: meta.tick,
    sizeBytes: gzipped.byteLength,
    createdAt: new Date().toISOString(),
    autosave: meta.autosave ?? false,
    data: gzipped,
  };
  await request((await store("readwrite")).put(save));
  if (save.autosave) await pruneAutosaves();
  return describe(save);
}

/** Smaže nejstarší automatické pozice nad MAX_AUTOSAVES. */
async function pruneAutosaves(): Promise<void> {
  const autosaves = (await listLocalSaves()).filter((s) => s.autosave);
  for (const old of autosaves.slice(MAX_AUTOSAVES)) {
    await deleteLocalSave(old.id);
  }
}

/** Gzipovaná data pozice, nebo null, když neexistuje. */
export async function getLocalSaveData(id: string): Promise<Uint8Array | null> {
  const save = (await request((await store("readonly")).get(id))) as
    | StoredSave
    | undefined;
  return save?.data ?? null;
}

export async function renameLocalSave(
  id: string,
  name: string,
): Promise<LocalSave | null> {
  const os = await store("readwrite");
  const save = (await request(os.get(id))) as StoredSave | undefined;
  if (save === undefined) return null;
  // Přejmenovaná automatická pozice se stává ručně uloženou, aby ji
  // další automatické ukládání nesmazalo.
  const updated: StoredSave = { ...save, name, autosave: false };
  await request(os.put(updated));
  return describe(updated);
}

export async function deleteLocalSave(id: string): Promise<true> {
  await request((await store("readwrite")).delete(id));
  return true;
}
