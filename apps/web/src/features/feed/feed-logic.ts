import type { OnboardingDraft } from '@/lib/onboarding-draft';

import {
  RECOMMENDED_FILTERS,
  type BuilderConnectionState,
  type FeedBuilder,
  type FeedFilters,
  type FeedPod,
  type MobileQuickFilter,
} from './feed-data';

export type FeedIdentity = {
  greetingName: string;
  initials: string;
  city: string;
};

const FALLBACK_GREETING_NAME = 'Hana';
const FALLBACK_INITIALS = 'HT';
const FALLBACK_CITY = 'Addis Ababa';

function upperInitials(value: string): string {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function getFeedIdentity(draft: OnboardingDraft | null): FeedIdentity {
  const fullName = draft?.fullName?.trim() ?? '';
  const email = draft?.email?.trim() ?? '';

  let greetingName = FALLBACK_GREETING_NAME;
  let initials = FALLBACK_INITIALS;

  if (fullName) {
    const parts = fullName.split(/\s+/).filter(Boolean);
    greetingName = parts[0] ?? FALLBACK_GREETING_NAME;
    initials =
      parts.length > 1
        ? upperInitials(`${parts[0]} ${parts[parts.length - 1]}`)
        : fullName.slice(0, 2).toUpperCase();
  } else if (email) {
    const local = email.split('@')[0] ?? '';
    const token = local.split(/[._-]+/).filter(Boolean)[0] ?? '';
    if (token) {
      greetingName =
        token.charAt(0).toUpperCase() + token.slice(1).toLowerCase();
      initials = token.slice(0, 2).toUpperCase();
    }
  }

  const city = draft?.city?.trim() || FALLBACK_CITY;

  return {
    greetingName: greetingName || FALLBACK_GREETING_NAME,
    initials: initials || FALLBACK_INITIALS,
    city,
  };
}

export function hasActiveFilters(filters: FeedFilters): boolean {
  return (
    filters.category !== 'All' ||
    filters.location.length > 0 ||
    filters.language.length > 0 ||
    filters.compensation.length > 0 ||
    filters.time.length > 0
  );
}

export function isChipSelected(
  filters: FeedFilters,
  group: keyof Omit<FeedFilters, 'category'>,
  chip: string
): boolean {
  const selected = filters[group] as string[];
  if (selected.length > 0) return selected.includes(chip);
  return (RECOMMENDED_FILTERS[group] as readonly string[]).includes(chip);
}

function intersects<T extends string>(selected: T[], values: T[]): boolean {
  if (selected.length === 0) return true;
  return selected.some((value) => values.includes(value));
}

export function podMatchesFilters(pod: FeedPod, filters: FeedFilters): boolean {
  if (filters.category !== 'All' && pod.filterCategory !== filters.category) {
    return false;
  }

  if (!intersects(filters.location, pod.locationFilters)) return false;
  if (!intersects(filters.language, pod.languages)) return false;
  if (!intersects(filters.compensation, [pod.compensation])) return false;
  if (!intersects(filters.time, pod.timeFilters)) return false;

  return true;
}

export function podMatchesSearch(pod: FeedPod, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;

  const haystack = [
    pod.title,
    pod.mobileTitle ?? '',
    pod.description,
    pod.city,
    pod.categoryLabel,
    pod.filterCategory,
    pod.compensation,
    pod.creator.name,
    ...pod.roles.map((role) => role.label),
    ...pod.languages,
    ...pod.locationFilters,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(needle);
}

export function builderMatchesSearch(
  builder: FeedBuilder,
  query: string
): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;

  return [builder.name, builder.role, builder.city, ...builder.skills]
    .join(' ')
    .toLowerCase()
    .includes(needle);
}

export function podMatchesQuickFilter(
  pod: FeedPod,
  filter: MobileQuickFilter
): boolean {
  switch (filter) {
    case 'For you':
      return true;
    case 'Startup':
      return pod.filterCategory === 'Startup MVP';
    case 'Creator':
      return pod.filterCategory === 'Creator';
    case 'Sprint':
      return pod.filterCategory === 'Sprint';
    case 'Remote':
      return pod.locationFilters.includes('Remote');
    default:
      return true;
  }
}

export function nextConnectionState(
  current: BuilderConnectionState | undefined
): BuilderConnectionState | undefined {
  if (!current) return 'requested';
  if (current === 'requested') return 'connected';
  return undefined;
}
