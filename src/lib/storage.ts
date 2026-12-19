/*
 * Tiny IndexedDB key-value store. Local-first: everything the app needs
 * (progress, cached lessons, tutor chats) lives here, in the browser.
 */
const DB_NAME = 'lumen'
const STORE = 'kv'

let dbPromise: Promise<IDBDatabase> | null = null

function open(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1)
      req.onupgradeneeded = () => req.result.createObjectStore(STORE)
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  }
  return dbPromise
}

function run<T>(mode: IDBTransactionMode, fn: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  return open().then(
    (db) =>
      new Promise<T>((resolve, reject) => {
        const req = fn(db.transaction(STORE, mode).objectStore(STORE))
        req.onsuccess = () => resolve(req.result)
        req.onerror = () => reject(req.error)
      }),
  )
}

export function get<T>(key: string): Promise<T | undefined> {
  return run<T | undefined>('readonly', (s) => s.get(key) as IDBRequest<T | undefined>)
}

export async function set(key: string, value: unknown): Promise<void> {
  await run('readwrite', (s) => s.put(value, key))
}

export async function del(key: string): Promise<void> {
  await run('readwrite', (s) => s.delete(key))
}

export async function clear(): Promise<void> {
  await run('readwrite', (s) => s.clear())
}

export async function keys(): Promise<string[]> {
  const all = await run<IDBValidKey[]>('readonly', (s) => s.getAllKeys())
  return all.map(String)
}
