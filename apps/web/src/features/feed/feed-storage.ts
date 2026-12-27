import {
  FEED_STORAGE_KEYS,
  type BuilderConnectionState,
} from './feed-data';

export type BuilderConnections = Record<string, BuilderConnectionState>;

export function readSavedPods(): string[] {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(FEED_STORAGE_KEYS.savedPods);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (value): value is string => typeof value === 'string' && value.length > 0
    );
  } catch {
    return [];
  }
}

export function writeSavedPods(ids: string[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(
    FEED_STORAGE_KEYS.savedPods,
    JSON.stringify(Array.from(new Set(ids)))
  );
}

export function readBuilderConnections(): BuilderConnections {
  if (typeof window === 'undefined') return {};

  try {
    const raw = window.localStorage.getItem(
      FEED_STORAGE_KEYS.builderConnections
    );
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }

    const result: BuilderConnections = {};
    for (const [id, value] of Object.entries(parsed)) {
      if (value === 'requested' || value === 'connected') {
        result[id] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function writeBuilderConnections(connections: BuilderConnections): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(
    FEED_STORAGE_KEYS.builderConnections,
    JSON.stringify(connections)
  );
}
