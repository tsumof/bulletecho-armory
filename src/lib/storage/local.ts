// A thin wrapper around localStorage: the browser can refuse it (private mode, settings), and every
// caller must keep working without it.

/** True when this browser lets the page write to localStorage. */
export function storageAvailable(): boolean {
  try {
    localStorage.setItem('armory.test', '1');
    localStorage.removeItem('armory.test');
    return true;
  } catch {
    return false;
  }
}

/** The parsed JSON under key, or null when it is missing, unreadable or storage is off. */
export function readJSON(key: string): unknown {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? null : (JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

/** Writes value as JSON. Throws when storage is off or full, so callers can tell the user. */
export function writeJSON(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value));
}

/** Removes key. Throws when storage is off. */
export function remove(key: string): void {
  localStorage.removeItem(key);
}

export function readString(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Writes a string, ignoring a refusal: the value is then kept for this visit only. */
export function writeStringQuietly(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage may be off */
  }
}
