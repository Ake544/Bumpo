import { DAILY_APPLICATION_LIMIT } from './apply-data';

const APPLICATIONS_STORAGE_KEY = 'bumpo_pod_applications';

// The reference Quick Pitch state shows one application already used today.
const REFERENCE_USED_TODAY = 1;

type StoredApplications = {
  date: string;
  count: number;
};

function getTodayKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function readStoredApplications(): StoredApplications | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(APPLICATIONS_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }

    const value = parsed as Record<string, unknown>;
    const count = Number(value.count);
    if (typeof value.date !== 'string' || !Number.isFinite(count)) {
      return null;
    }

    return {
      date: value.date,
      count: Math.max(
        0,
        Math.min(DAILY_APPLICATION_LIMIT, Math.floor(count))
      ),
    };
  } catch {
    return null;
  }
}

export function getApplicationsUsed(today = new Date()): number {
  const stored = readStoredApplications();
  if (!stored) return REFERENCE_USED_TODAY;
  if (stored.date !== getTodayKey(today)) return 0;
  return stored.count;
}

export function getRemainingApplications(today = new Date()): number {
  return Math.max(
    0,
    DAILY_APPLICATION_LIMIT - getApplicationsUsed(today)
  );
}

export function recordApplication(today = new Date()): boolean {
  const used = getApplicationsUsed(today);
  if (used >= DAILY_APPLICATION_LIMIT) return false;

  try {
    window.localStorage.setItem(
      APPLICATIONS_STORAGE_KEY,
      JSON.stringify({
        date: getTodayKey(today),
        count: used + 1,
      })
    );
  } catch {
    // If storage is unavailable, still let the application through.
  }

  return true;
}
