export function readJson<T>(storage: Storage, key: string, fallback: T): T {
  try { const value = storage.getItem(key); return value === null ? fallback : JSON.parse(value) as T; }
  catch { return fallback; }
}

export function writeJson(storage: Storage, key: string, value: unknown): boolean {
  try { storage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}
