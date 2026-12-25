import { vi } from 'vitest';

/** An in-memory localStorage for tests. `refuse` makes every write throw, like a browser that blocks storage. */
export function stubStorage(opts: { refuse?: boolean } = {}): Map<string, string> {
  const data = new Map<string, string>();
  const storage = {
    getItem: (k: string) => (opts.refuse ? null : (data.get(k) ?? null)),
    setItem: (k: string, v: string) => {
      if (opts.refuse) throw new Error('QuotaExceededError');
      data.set(k, String(v));
    },
    removeItem: (k: string) => {
      if (opts.refuse) throw new Error('SecurityError');
      data.delete(k);
    },
    clear: () => data.clear(),
    key: (i: number) => [...data.keys()][i] ?? null,
    get length() {
      return data.size;
    },
  };
  vi.stubGlobal('localStorage', storage);
  return data;
}
