/**
 * Minimal promise helpers over the native IndexedDB API (§7.2). No library: the app needs open, get, put, delete and
 * one transaction across stores, nothing more.
 */

const connections = new Map<string, Promise<IDBDatabase>>();

export function request<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error ?? new Error("IndexedDB request failed"));
  });
}

/** Resolves when the transaction commits; rejects when it aborts. */
export function committed(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error ?? new Error("IndexedDB transaction aborted"));
    tx.onerror = () => reject(tx.error ?? new Error("IndexedDB transaction failed"));
  });
}

/**
 * Runs inside `onupgradeneeded`: creates or migrates the stores. `oldVersion` is 0 for a new database; `tx` is the
 * `versionchange` transaction, the only one in which a migration may read old records and rewrite them (MJ-2).
 */
export type Upgrade = (db: IDBDatabase, oldVersion: number, tx: IDBTransaction) => void;

/** Opens (once per page) a database at `version`; `upgrade` creates or migrates the stores. */
export function openDatabase(name: string, version: number, upgrade: Upgrade): Promise<IDBDatabase> {
  const open = connections.get(name);
  if (open) return open;
  const opening = new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(name, version);
    req.onupgradeneeded = (event) => upgrade(req.result, event.oldVersion, req.transaction!);
    req.onsuccess = () => {
      const db = req.result;
      // Another tab upgrading the database: let it, and reopen on the next call.
      db.onversionchange = () => {
        db.close();
        connections.delete(name);
      };
      resolve(db);
    };
    req.onerror = () => {
      connections.delete(name);
      reject(req.error ?? new Error(`cannot open ${name}`));
    };
  });
  connections.set(name, opening);
  return opening;
}

export async function getValue<T>(db: IDBDatabase, storeName: string, key: IDBValidKey): Promise<T | undefined> {
  return (await request(db.transaction(storeName).objectStore(storeName).get(key))) as T | undefined;
}

export async function getAllValues<T>(db: IDBDatabase, storeName: string): Promise<T[]> {
  return (await request(db.transaction(storeName).objectStore(storeName).getAll())) as T[];
}

/** Puts one value (with `key` for stores without a key path) and waits for the commit. */
export async function putValue(db: IDBDatabase, storeName: string, value: unknown, key?: IDBValidKey): Promise<void> {
  const tx = db.transaction(storeName, "readwrite");
  tx.objectStore(storeName).put(value, key);
  await committed(tx);
}
