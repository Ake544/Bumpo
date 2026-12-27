import {
  DEFAULT_SEARCH_FILTERS,
  SEARCH_DEFAULT_QUERY,
  SEARCH_RECOMMENDED_FILTERS,
  SEARCH_UNDERSTOOD_CHIPS,
  type SearchCategoryFilter,
  type SearchFilterGroupKey,
  type SearchFilters,
  type SearchLocationFilter,
  type SearchPod,
  type SearchSort,
} from './search-data';

export type FilterChipVisual = 'neutral' | 'selected' | 'recommended';

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'who',
  'that',
  'which',
  'does',
  'do',
  'is',
  'are',
  'for',
  'with',
  'and',
  'to',
  'of',
  'in',
  'on',
  'at',
  'from',
  'need',
  'needs',
  'needing',
  'want',
  'wants',
  'looking',
  'look',
  'find',
  'help',
  'me',
  'i',
  'we',
  'my',
  'our',
  'you',
  'your',
  'someone',
  'somebody',
  'people',
  'person',
  'can',
  'could',
  'would',
  'should',
  'please',
]);

const SYNONYMS: Record<string, string> = {
  edit: 'editor',
  edits: 'editor',
  editing: 'editor',
  editor: 'editor',
  editors: 'editor',
  video: 'video',
  videos: 'video',
  documentary: 'documentary',
  documentaries: 'documentary',
  doc: 'documentary',
  docs: 'documentary',
  minidoc: 'documentary',
  film: 'documentary',
  films: 'documentary',
  pacing: 'pacing',
  pace: 'pacing',
  fast: 'pacing',
  quick: 'pacing',
  cut: 'pacing',
  cuts: 'pacing',
  cutting: 'pacing',
  short: 'shortform',
  shortform: 'shortform',
  reel: 'shortform',
  reels: 'shortform',
  vertical: 'shortform',
  clip: 'shortform',
  clips: 'shortform',
  tiktok: 'shortform',
  social: 'shortform',
  cartoon: 'animation',
  cartoons: 'animation',
  animation: 'animation',
  animated: 'animation',
  motion: 'animation',
  script: 'script',
  scripts: 'script',
  scriptwriting: 'script',
  story: 'script',
  stories: 'script',
  design: 'design',
  designer: 'design',
  ui: 'design',
  ux: 'design',
  figma: 'design',
  startup: 'startup',
  startups: 'startup',
  mvp: 'startup',
  sprint: 'sprint',
  sprints: 'sprint',
  news: 'news',
  podcast: 'podcast',
  podcasts: 'podcast',
  remote: 'remote',
  amharic: 'amharic',
  english: 'english',
  afaan: 'oromo',
  oromo: 'oromo',
};

const TOKEN_MATCHERS: Record<string, RegExp> = {
  editor: /\b(editor|editing|edit|edits|video|film|cut)\b/i,
  video: /\b(video|videos|documentary|reels?|clips?|film)\b/i,
  documentary: /documentar|mini-?doc|\bdocs?\b|\bfilms?\b/i,
  pacing: /pacing|\bpace\b|\bfast\b|\bcuts?\b|\breels?\b|\bclips?\b/i,
  shortform: /short-form|short form|\bshort\b|\breels?\b|vertical|\bclips?\b|tiktok|social/i,
  animation: /cartoon|animat|motion/i,
  script: /script|\bstor(y|ies)\b/i,
  design: /\bui\b|\bux\b|figma|design/i,
  startup: /startup|\bmvp\b/i,
  sprint: /\bsprint\b/i,
  news: /\bnews\b/i,
  podcast: /\bpodcast\b/i,
  remote: /\bremote\b/i,
  amharic: /\bamharic\b/i,
  english: /\benglish\b/i,
  oromo: /afaan|oromo/i,
};

export function createEmptySearchFilters(): SearchFilters {
  return {
    ...DEFAULT_SEARCH_FILTERS,
    location: [],
    language: [],
    compensation: [],
    time: [],
  };
}

export function normalizeQueryText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[“”‘’]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function queryTokens(value: string): string[] {
  return normalizeQueryText(value)
    .replace(/short-form/g, 'shortform')
    .replace(/mini-doc/g, 'minidoc')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

export function canonicalQueryTokens(value: string): string[] {
  const result: string[] = [];

  for (const token of queryTokens(value)) {
    if (STOP_WORDS.has(token)) continue;
    const canonical = SYNONYMS[token] ?? token;
    if (!result.includes(canonical)) result.push(canonical);
  }

  return result;
}

export function getReferenceQueryKind(
  query: string
): 'desktop' | 'mobile' | null {
  const normalized = normalizeQueryText(query);
  if (!normalized) return null;
  if (normalized === normalizeQueryText(SEARCH_DEFAULT_QUERY.desktop)) {
    return 'desktop';
  }
  if (normalized === normalizeQueryText(SEARCH_DEFAULT_QUERY.mobile)) {
    return 'mobile';
  }
  return null;
}

export function deriveUnderstoodChips(query: string): string[] {
  const normalized = normalizeQueryText(query);
  if (!normalized) return [];

  const referenceKind = getReferenceQueryKind(normalized);
  if (referenceKind === 'desktop') return [...SEARCH_UNDERSTOOD_CHIPS];
  if (referenceKind === 'mobile') {
    return ['Video editor', 'Documentary pacing'];
  }

  const tokens = canonicalQueryTokens(normalized);
  const chips: string[] = [];

  if (tokens.includes('editor')) chips.push('Video editor');
  else if (tokens.includes('video')) chips.push('Video production');
  if (tokens.includes('documentary') || tokens.includes('pacing')) {
    chips.push('Documentary pacing');
  }
  if (tokens.includes('shortform')) chips.push('Short-form');
  if (tokens.includes('animation')) chips.push('Animation');
  if (tokens.includes('script')) chips.push('Scriptwriting');
  if (tokens.includes('design')) chips.push('UI/UX');
  if (tokens.includes('startup')) chips.push('Startup MVP');
  if (tokens.includes('sprint')) chips.push('Learning Sprint');
  if (tokens.includes('news')) chips.push('Video news');
  if (tokens.includes('podcast')) chips.push('Podcast clips');
  if (tokens.includes('remote')) chips.push('Remote');
  if (tokens.includes('amharic')) chips.push('Amharic');
  if (tokens.includes('english')) chips.push('English');
  if (tokens.includes('oromo')) chips.push('Afaan Oromo');

  return Array.from(new Set(chips));
}

function podHaystack(pod: SearchPod): string {
  return [
    pod.title,
    pod.description,
    pod.why,
    pod.city,
    pod.categoryLabel,
    pod.category,
    pod.mobileRole,
    pod.compensation,
    ...pod.languages,
    ...pod.timeFilters,
    ...pod.locationFilters,
  ]
    .join(' ')
    .toLowerCase();
}

function podMatchesToken(pod: SearchPod, token: string): boolean {
  const matcher = TOKEN_MATCHERS[token];
  const haystack = podHaystack(pod);
  if (matcher) return matcher.test(haystack);
  return haystack.includes(token);
}

export function podMatchesQuery(pod: SearchPod, query: string): boolean {
  const normalized = normalizeQueryText(query);
  if (!normalized) return true;

  // The reference query is an illustrative semantic search: every Pod in the
  // result set matches "documentary editor" in meaning.
  if (getReferenceQueryKind(normalized)) return true;

  const tokens = canonicalQueryTokens(normalized);
  if (tokens.length === 0) return true;
  return tokens.every((token) => podMatchesToken(pod, token));
}

function intersects<T extends string>(selected: T[], values: T[]): boolean {
  if (selected.length === 0) return true;
  return selected.some((value) => values.includes(value));
}

export function podMatchesFilters(
  pod: SearchPod,
  filters: SearchFilters
): boolean {
  if (filters.category !== 'All' && pod.category !== filters.category) {
    return false;
  }

  if (!intersects(filters.location, pod.locationFilters)) return false;
  if (!intersects(filters.language, pod.languages)) return false;
  if (
    filters.compensation.length > 0 &&
    !filters.compensation.includes(pod.compensation)
  ) {
    return false;
  }
  if (!intersects(filters.time, pod.timeFilters)) return false;

  return true;
}

export function sortSearchPods(
  pods: SearchPod[],
  sort: SearchSort
): SearchPod[] {
  const next = [...pods];
  if (sort === 'newest') {
    next.sort(
      (a, b) =>
        a.postedDays - b.postedDays ||
        b.match - a.match ||
        a.title.localeCompare(b.title)
    );
  } else {
    next.sort(
      (a, b) =>
        b.match - a.match ||
        a.postedDays - b.postedDays ||
        a.title.localeCompare(b.title)
    );
  }
  return next;
}

export function searchPods({
  pods,
  query,
  filters,
  sort,
}: {
  pods: SearchPod[];
  query: string;
  filters: SearchFilters;
  sort: SearchSort;
}): SearchPod[] {
  return sortSearchPods(
    pods.filter(
      (pod) =>
        podMatchesFilters(pod, filters) && podMatchesQuery(pod, query)
    ),
    sort
  );
}

export function isFilterGroupExplicit(
  filters: SearchFilters,
  group: SearchFilterGroupKey
): boolean {
  return filters[group].length > 0;
}

export function isRecommendedChip(
  filters: SearchFilters,
  group: SearchFilterGroupKey,
  chip: string
): boolean {
  if (isFilterGroupExplicit(filters, group)) return false;
  if (!(group in SEARCH_RECOMMENDED_FILTERS)) return false;
  const recommended = SEARCH_RECOMMENDED_FILTERS[
    group as keyof typeof SEARCH_RECOMMENDED_FILTERS
  ] as readonly string[];
  return recommended.includes(chip);
}

export function getMultiChipVisual(
  filters: SearchFilters,
  group: SearchFilterGroupKey,
  chip: string
): FilterChipVisual {
  const selected = filters[group] as string[];
  if (selected.includes(chip)) return 'selected';
  if (isRecommendedChip(filters, group, chip)) return 'recommended';
  return 'neutral';
}

export function toggleMultiFilterChip(
  filters: SearchFilters,
  group: SearchFilterGroupKey,
  chip: string
): SearchFilters {
  const current = filters[group] as string[];
  const next = current.includes(chip)
    ? current.filter((item) => item !== chip)
    : [...current, chip];
  return { ...filters, [group]: next } as SearchFilters;
}

export function setCategoryFilter(
  filters: SearchFilters,
  category: SearchCategoryFilter
): SearchFilters {
  return { ...filters, category };
}

export function getLocationChipVisual(filters: SearchFilters): FilterChipVisual {
  if (filters.location.length === 0) return 'recommended';
  return filters.location.includes('Addis Ababa') ? 'selected' : 'neutral';
}

export function toggleAddisAbabaFilter(filters: SearchFilters): SearchFilters {
  const current = filters.location;
  const next: SearchLocationFilter[] = current.includes('Addis Ababa')
    ? current.filter((item) => item !== 'Addis Ababa')
    : [...current, 'Addis Ababa'];
  return { ...filters, location: next };
}

export function countActiveFilters(filters: SearchFilters): number {
  // Location, language and time always show a recommended or explicit chip.
  let count = 3;
  if (filters.category !== 'All') count += 1;
  if (filters.compensation.length > 0) count += 1;
  return count;
}

export function getFilterChipActiveLabel(
  filters: SearchFilters,
  group: SearchFilterGroupKey | 'category'
): boolean {
  if (group === 'category') return filters.category !== 'All';
  return isFilterGroupExplicit(filters, group);
}

export function categoryFilterOptions(): SearchCategoryFilter[] {
  return ['All', 'Creator', 'Startup', 'Sprint'];
}

export function filterKeyLabel(
  group: SearchFilterGroupKey | 'category'
): string {
  switch (group) {
    case 'category':
      return 'Category';
    case 'location':
      return 'Location';
    case 'language':
      return 'Language';
    case 'compensation':
      return 'Compensation';
    case 'time':
      return 'Time commitment';
  }
}
