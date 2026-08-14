export function wait<T>(data: T): Promise<T> {
  return Promise.resolve(structuredClone(data));
}

export function loadStore<T>(key: string, seed: T[]): T[] {
  const raw = localStorage.getItem(key);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as T[];
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      /* use seed */
    }
  }
  const copy = structuredClone(seed);
  localStorage.setItem(key, JSON.stringify(copy));
  return copy;
}

export function saveStore<T>(key: string, data: T[]): void {
  localStorage.setItem(key, JSON.stringify(data));
}
