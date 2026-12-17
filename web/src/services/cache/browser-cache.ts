/*
Pseudocode:
Objective: cache non-sensitive public frontend data without pretending to provide Redis.
Input: versioned key, serializable value, TTL, and optional storage implementation.
Process: read only unexpired values, remove malformed/expired entries, and write bounded JSON
records; callers remain responsible for authorization and invalidation.
Output: a small CacheProvider usable by API and mock service decorators.
*/
export interface CacheProvider {
  get<T>(key: string): T | null;
  set<T>(key: string, value: T, ttlMs: number): void;
  remove(key: string): void;
  clear(): void;
}

interface CacheEntry<T> { value: T; expiresAt: number; }

export const createBrowserCache = (namespace = "instamall.cache.v1"): CacheProvider => {
  const prefix = `${namespace}:`;
  const memory = new Map<string, CacheEntry<unknown>>();
  const storage = typeof window === "undefined" ? null : window.sessionStorage;

  const read = <T,>(key: string): CacheEntry<T> | null => {
    const fullKey = `${prefix}${key}`;
    let raw: string | null = null;
    try { raw = storage?.getItem(fullKey) ?? null; } catch { raw = null; }
    const entry = raw ? (JSON.parse(raw) as CacheEntry<T>) : (memory.get(fullKey) as CacheEntry<T> | undefined);
    if (!entry || entry.expiresAt <= Date.now()) { memory.delete(fullKey); try { storage?.removeItem(fullKey); } catch {} return null; }
    return entry;
  };

  return {
    get: <T,>(key: string) => read<T>(key)?.value ?? null,
    set: <T,>(key: string, value: T, ttlMs: number) => {
      const entry = { value, expiresAt: Date.now() + ttlMs } satisfies CacheEntry<T>;
      const fullKey = `${prefix}${key}`;
      memory.set(fullKey, entry);
      try { storage?.setItem(fullKey, JSON.stringify(entry)); } catch {}
    },
    remove: (key) => { const fullKey = `${prefix}${key}`; memory.delete(fullKey); try { storage?.removeItem(fullKey); } catch {} },
    clear: () => { memory.clear(); try { Object.keys(storage ?? {}).filter((key) => key.startsWith(prefix)).forEach((key) => storage?.removeItem(key)); } catch {} },
  };
};
