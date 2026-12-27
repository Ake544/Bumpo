import type {
  CoverCircleTone,
  CoverTone,
  TagVariant,
} from '@/components/ui';

export type SearchSort = 'best' | 'newest';
export type SearchCategoryFilter = 'All' | 'Creator' | 'Startup' | 'Sprint';
export type SearchLocationFilter = 'Addis Ababa' | 'Ethiopia' | 'Remote';
export type SearchLanguageFilter = 'Amharic' | 'English' | 'Afaan Oromo';
export type SearchCompensationFilter = 'Rev-share' | 'Equity' | 'Portfolio';
export type SearchTimeFilter = 'Under 5h' | '5 to 15h' | 'Full-time';

export type SearchFilterGroupKey =
  | 'location'
  | 'language'
  | 'compensation'
  | 'time';

export type SearchFilters = {
  category: SearchCategoryFilter;
  location: SearchLocationFilter[];
  language: SearchLanguageFilter[];
  compensation: SearchCompensationFilter[];
  time: SearchTimeFilter[];
};

export type SearchCoverCircleSpec = {
  tone: CoverCircleTone;
  size: number;
  className: string;
};

export type SearchPodCoverSpec = {
  tone: CoverTone;
  circles: SearchCoverCircleSpec[];
};

export type SearchPod = {
  id: string;
  categoryLabel: string;
  categoryVariant: TagVariant;
  category: Exclude<SearchCategoryFilter, 'All'>;
  match: number;
  title: string;
  description: string;
  why: string;
  city: string;
  mobileRole: string;
  locationFilters: SearchLocationFilter[];
  languages: SearchLanguageFilter[];
  compensation: SearchCompensationFilter;
  timeFilters: SearchTimeFilter[];
  postedDays: number;
  cover: SearchPodCoverSpec;
};

export const SEARCH_COPY = {
  pageTitle: 'Search results',
  searchLabel: 'Search',
  searchButton: 'Search',
  understoodLabel: 'Understood as',
  understoodNote: 'Matches meaning, not only exact words',
  understoodHint: 'Type a skill, Pod or city to search',
  podsTab: 'Pods',
  filterLabels: {
    category: 'Category',
    location: 'Addis Ababa',
    language: 'Language',
    compensation: 'Compensation',
    time: 'Time commitment',
  },
  filtersHeading: 'Filters',
  reset: 'Reset',
  sortBest: 'Best match',
  sortNewest: 'Newest',
  loadMore: 'Load more results',
  view: 'View',
  loadingLabel: 'Loading search results',
  emptyTitle: 'No Pods match this search',
  emptyBody:
    'Try a broader skill, another city, or reset the recommended filters.',
  emptyAction: 'Reset search and filters',
  mobileFilterLabel: 'Filters',
  mobileSearchLabel: 'Search',
  mobileTimeLabel: 'Time per week',
  applyLabel: (count: number) => `Show ${count} ${count === 1 ? 'result' : 'results'}`,
  resultCount: (count: number) => `${count} ${count === 1 ? 'result' : 'results'}`,
  whyPrefix: 'Why:',
} as const;

export const SEARCH_DEFAULT_QUERY = {
  desktop: 'need an editor who does fast documentary pacing',
  mobile: 'documentary editor',
} as const;

export const SEARCH_UNDERSTOOD_CHIPS = [
  'Video editor',
  'Documentary pacing',
  'Short-form',
] as const;

export const SEARCH_RECOMMENDED_FILTERS: {
  location: SearchLocationFilter[];
  language: SearchLanguageFilter[];
  time: SearchTimeFilter[];
} = {
  location: ['Addis Ababa'],
  language: ['Amharic', 'English'],
  time: ['5 to 15h'],
};

export const DEFAULT_SEARCH_FILTERS: SearchFilters = {
  category: 'All',
  location: [],
  language: [],
  compensation: [],
  time: [],
};

export const SEARCH_CATEGORY_OPTIONS: SearchCategoryFilter[] = [
  'All',
  'Creator',
  'Startup',
  'Sprint',
];

export const SEARCH_LOCATION_OPTIONS: SearchLocationFilter[] = [
  'Addis Ababa',
  'Ethiopia',
  'Remote',
];

export const SEARCH_LANGUAGE_OPTIONS: SearchLanguageFilter[] = [
  'Amharic',
  'English',
  'Afaan Oromo',
];

export const SEARCH_COMPENSATION_OPTIONS: SearchCompensationFilter[] = [
  'Rev-share',
  'Equity',
  'Portfolio',
];

export const SEARCH_TIME_OPTIONS: SearchTimeFilter[] = [
  'Under 5h',
  '5 to 15h',
  'Full-time',
];

export const SEARCH_MOBILE_FILTER_GROUPS: Array<{
  key: Exclude<SearchFilterGroupKey, 'location'> | 'location';
  label: string;
  options: string[];
}> = [
  { key: 'location', label: 'Location', options: SEARCH_LOCATION_OPTIONS },
  { key: 'language', label: 'Language', options: SEARCH_LANGUAGE_OPTIONS },
  {
    key: 'compensation',
    label: 'Compensation',
    options: SEARCH_COMPENSATION_OPTIONS,
  },
  { key: 'time', label: 'Time per week', options: SEARCH_TIME_OPTIONS },
];

export const SEARCH_RESULTS_PAGE_SIZE = {
  desktop: 6,
  mobile: 3,
} as const;

export const SEARCH_PODS: SearchPod[] = [
  {
    id: 'habesha-facts',
    categoryLabel: 'Creator Pod',
    categoryVariant: 'orange',
    category: 'Creator',
    match: 96,
    title: 'Habesha Facts: a history channel',
    description:
      'Documentary-style weekly videos. Needs an editor with strong pacing.',
    why: '"documentary pacing" matches the role',
    city: 'Bahir Dar',
    mobileRole: 'Documentary editor',
    locationFilters: ['Ethiopia'],
    languages: ['Amharic'],
    compensation: 'Rev-share',
    timeFilters: ['5 to 15h'],
    postedDays: 3,
    cover: {
      tone: 'ink',
      circles: [
        { tone: 'orange', size: 100, className: 'right-[-20px] top-[-20px]' },
      ],
    },
  },
  {
    id: 'facecut',
    categoryLabel: 'Creator Pod',
    categoryVariant: 'orange',
    category: 'Creator',
    match: 93,
    title: 'FaceCut: a faceless short-video studio',
    description:
      'Three reels a week. Looking for a short-form editor who cuts fast.',
    why: 'short-form editor, Premiere Pro',
    city: 'Addis Ababa',
    mobileRole: 'Short-form editor',
    locationFilters: ['Addis Ababa', 'Ethiopia'],
    languages: ['Amharic', 'English'],
    compensation: 'Rev-share',
    timeFilters: ['5 to 15h'],
    postedDays: 1,
    cover: {
      tone: 'blue',
      circles: [
        { tone: 'white', size: 100, className: 'bottom-[-30px] left-[-20px]' },
      ],
    },
  },
  {
    id: 'addis-stories',
    categoryLabel: 'Learning Sprint',
    categoryVariant: 'grey',
    category: 'Sprint',
    match: 87,
    title: 'Addis Stories: a 4-week mini-doc',
    description:
      'Four builders make one three-minute documentary about local makers.',
    why: 'documentary, editing',
    city: 'Addis Ababa',
    mobileRole: 'Editor',
    locationFilters: ['Addis Ababa', 'Ethiopia'],
    languages: ['Amharic', 'English'],
    compensation: 'Portfolio',
    timeFilters: ['Under 5h'],
    postedDays: 2,
    cover: {
      tone: 'orangeSoft',
      circles: [
        { tone: 'blue', size: 100, className: 'bottom-[-40px] right-[10px]' },
      ],
    },
  },
  {
    id: 'kuraz-kids',
    categoryLabel: 'Creator Pod',
    categoryVariant: 'orange',
    category: 'Creator',
    match: 84,
    title: 'Kuraz Kids: Afaan Oromo cartoons',
    description:
      'Needs an editor and a motion designer for 2-minute episodes.',
    why: 'video editor, Afaan Oromo',
    city: 'Adama',
    mobileRole: 'Video editor',
    locationFilters: ['Ethiopia'],
    languages: ['Afaan Oromo', 'Amharic', 'English'],
    compensation: 'Rev-share',
    timeFilters: ['5 to 15h'],
    postedDays: 6,
    cover: {
      tone: 'blueSoft',
      circles: [
        { tone: 'orange', size: 90, className: 'left-[20px] top-[20px]' },
      ],
    },
  },
  {
    id: 'kebele-tube',
    categoryLabel: 'Startup MVP',
    categoryVariant: 'blue',
    category: 'Startup',
    match: 80,
    title: 'Kebele Tube: neighbourhood video news',
    description: 'A local video news app that needs a content editor.',
    why: 'video, news pacing',
    city: 'Hawassa',
    mobileRole: 'Content editor',
    locationFilters: ['Ethiopia'],
    languages: ['Amharic', 'English'],
    compensation: 'Equity',
    timeFilters: ['Full-time'],
    postedDays: 4,
    cover: {
      tone: 'orange',
      circles: [
        { tone: 'ink', size: 100, className: 'bottom-[-30px] right-[-20px]' },
      ],
    },
  },
  {
    id: 'gubae-podcast',
    categoryLabel: 'Creator Pod',
    categoryVariant: 'orange',
    category: 'Creator',
    match: 77,
    title: 'Gubae Podcast: video highlights',
    description: 'Weekly podcast turned into vertical clips for social.',
    why: 'vertical clips, editing',
    city: 'Remote',
    mobileRole: 'Short-form editor',
    locationFilters: ['Remote'],
    languages: ['Amharic', 'English'],
    compensation: 'Portfolio',
    timeFilters: ['Under 5h'],
    postedDays: 5,
    cover: {
      tone: 'ink',
      circles: [
        { tone: 'blue', size: 80, className: 'left-[30px] top-[26px]' },
        { tone: 'orange', size: 50, className: 'bottom-[20px] right-[40px]' },
      ],
    },
  },
];

type ExtraPodSeed = {
  id: string;
  category: Exclude<SearchCategoryFilter, 'All'>;
  city: string;
  title: string;
  description: string;
  why: string;
  role: string;
  languages?: SearchLanguageFilter[];
};

const EXTRA_COVERS: SearchPodCoverSpec[] = [
  {
    tone: 'blue',
    circles: [
      { tone: 'white', size: 104, className: 'left-[-24px] top-[-28px]' },
    ],
  },
  {
    tone: 'ink',
    circles: [
      { tone: 'orange', size: 96, className: 'bottom-[-24px] right-[-18px]' },
    ],
  },
  {
    tone: 'orangeSoft',
    circles: [
      { tone: 'blue', size: 88, className: 'right-[26px] top-[-22px]' },
    ],
  },
  {
    tone: 'blueSoft',
    circles: [
      { tone: 'orange', size: 78, className: 'bottom-[-18px] left-[34px]' },
    ],
  },
  {
    tone: 'orange',
    circles: [
      { tone: 'ink', size: 92, className: 'right-[-24px] top-[18px]' },
    ],
  },
  {
    tone: 'ink',
    circles: [
      { tone: 'blue', size: 74, className: 'left-[28px] top-[24px]' },
      { tone: 'white', size: 42, className: 'bottom-[18px] right-[42px]' },
    ],
  },
];

const CATEGORY_META: Record<
  Exclude<SearchCategoryFilter, 'All'>,
  { label: string; variant: TagVariant }
> = {
  Creator: { label: 'Creator Pod', variant: 'orange' },
  Startup: { label: 'Startup MVP', variant: 'blue' },
  Sprint: { label: 'Learning Sprint', variant: 'grey' },
};

const OROMO_CITIES = new Set([
  'Adama',
  'Jimma',
  'Bishoftu',
  'Shashemene',
  'Dire Dawa',
]);

function locationFiltersForCity(city: string): SearchLocationFilter[] {
  if (city === 'Remote') return ['Remote'];
  if (city === 'Addis Ababa') return ['Addis Ababa', 'Ethiopia'];
  return ['Ethiopia'];
}

const EXTRA_POD_SEEDS: ExtraPodSeed[] = [
  {
    id: 'lalibela-lens',
    category: 'Creator',
    city: 'Gondar',
    title: 'Lalibela Lens: heritage reels',
    description:
      'Short documentary reels on rock-hewn churches and the local guides who keep them alive.',
    why: 'documentary pacing, short-form',
    role: 'Video editor',
  },
  {
    id: 'sheger-stories',
    category: 'Creator',
    city: 'Addis Ababa',
    title: 'Sheger Stories: city mini-docs',
    description:
      'Weekly three-minute documentaries about the people who shape the capital.',
    why: 'documentary, editing',
    role: 'Documentary editor',
  },
  {
    id: 'rift-valley-field-notes',
    category: 'Sprint',
    city: 'Hawassa',
    title: 'Rift Valley Field Notes',
    description:
      'Four builders produce a field documentary about lake communities in four weeks.',
    why: 'documentary, learning sprint',
    role: 'Editor',
  },
  {
    id: 'merkato-minutes',
    category: 'Startup',
    city: 'Addis Ababa',
    title: 'Merkato Minutes: business explainers',
    description:
      'Fast explainer videos that break down local markets for small business owners.',
    why: 'fast pacing, video editing',
    role: 'Video editor',
  },
  {
    id: 'ethio-wander',
    category: 'Creator',
    city: 'Bahir Dar',
    title: 'Ethio Wander: travel cuts',
    description:
      'Short travel films around the northern highlands, cut for YouTube and Reels.',
    why: 'short-form, travel pacing',
    role: 'Short-form editor',
  },
  {
    id: 'dawit-docs',
    category: 'Creator',
    city: 'Dire Dawa',
    title: 'Dawit Docs: oral histories',
    description:
      'Interview-led documentaries preserving family histories in eastern Ethiopia.',
    why: 'documentary, oral history',
    role: 'Documentary editor',
    languages: ['Afaan Oromo', 'Amharic', 'English'],
  },
  {
    id: 'arba-minch-wild',
    category: 'Creator',
    city: 'Arba Minch',
    title: 'Arba Minch Wild: nature shorts',
    description:
      'Two-minute wildlife and conservation clips for schools and local NGOs.',
    why: 'video editing, nature pacing',
    role: 'Video editor',
  },
  {
    id: 'gondar-script-lab',
    category: 'Sprint',
    city: 'Gondar',
    title: 'Gondar Script Lab',
    description:
      'A four-week sprint turning oral folktales into short animated films.',
    why: 'story editing, sprint',
    role: 'Editor',
  },
  {
    id: 'addis-kitchen',
    category: 'Creator',
    city: 'Addis Ababa',
    title: 'Addis Kitchen: recipe reels',
    description:
      'Fast vertical recipe videos with Amharic voiceover and English captions.',
    why: 'short-form, recipe pacing',
    role: 'Short-form editor',
  },
  {
    id: 'hawassa-catch',
    category: 'Startup',
    city: 'Hawassa',
    title: 'Hawassa Catch: lake economy',
    description:
      'A video news product covering fishing cooperatives and lake trade.',
    why: 'video, news pacing',
    role: 'Content editor',
  },
  {
    id: 'kaffa-origins',
    category: 'Creator',
    city: 'Jimma',
    title: 'Kaffa Origins: coffee routes',
    description:
      'Documentary series tracing coffee from Kaffa farms to city cafés.',
    why: 'documentary, coffee culture',
    role: 'Documentary editor',
    languages: ['Afaan Oromo', 'Amharic', 'English'],
  },
  {
    id: 'harar-walls',
    category: 'Creator',
    city: 'Harar',
    title: 'Harar Walls: heritage walks',
    description:
      'Slow-paced documentary walks through the old walled city and its markets.',
    why: 'documentary pacing, heritage',
    role: 'Video editor',
  },
  {
    id: 'bishoftu-drone-diaries',
    category: 'Creator',
    city: 'Bishoftu',
    title: 'Bishoftu Drone Diaries',
    description:
      'Aerial documentary shorts of crater lakes and weekend getaways.',
    why: 'documentary, aerial editing',
    role: 'Video editor',
    languages: ['Afaan Oromo', 'Amharic', 'English'],
  },
  {
    id: 'sodo-sound',
    category: 'Creator',
    city: 'Wolaita Sodo',
    title: 'Sodo Sound: music videos',
    description:
      'Performance videos and studio documentaries for Wolaita musicians.',
    why: 'music video editing',
    role: 'Video editor',
  },
  {
    id: 'axum-chronicle',
    category: 'Sprint',
    city: 'Axum',
    title: 'Axum Chronicle: history reels',
    description:
      'A four-week documentary sprint on Aksumite history for students.',
    why: 'documentary, history editing',
    role: 'Editor',
  },
  {
    id: 'jijiga-voices',
    category: 'Creator',
    city: 'Jijiga',
    title: 'Jijiga Voices: border stories',
    description:
      'Short documentaries about traders and families along the eastern border.',
    why: 'documentary, border stories',
    role: 'Documentary editor',
  },
  {
    id: 'jimma-pulse',
    category: 'Sprint',
    city: 'Jimma',
    title: 'Jimma Pulse: student news',
    description:
      'Campus reporters produce a weekly video news digest in four weeks.',
    why: 'video news, sprint',
    role: 'Content editor',
    languages: ['Afaan Oromo', 'Amharic', 'English'],
  },
  {
    id: 'bole-reels',
    category: 'Startup',
    city: 'Addis Ababa',
    title: 'Bole Reels: startup stories',
    description:
      'Founder interviews cut into fast vertical clips for investors and clients.',
    why: 'short-form, fast pacing',
    role: 'Short-form editor',
  },
  {
    id: 'mekelle-makers',
    category: 'Creator',
    city: 'Mekelle',
    title: 'Mekelle Makers: craft reels',
    description:
      'Short documentary profiles of weavers, potters and metalworkers.',
    why: 'documentary, craft profiles',
    role: 'Video editor',
  },
  {
    id: 'dessie-diaries',
    category: 'Creator',
    city: 'Dessie',
    title: 'Dessie Diaries: highland life',
    description:
      'Documentary vignettes of highland farming families across the year.',
    why: 'documentary pacing, field editing',
    role: 'Documentary editor',
  },
  {
    id: 'remote-cut-lab',
    category: 'Startup',
    city: 'Remote',
    title: 'Remote Cut Lab: podcast clips',
    description:
      'Remote team turning long interviews into paced documentary shorts.',
    why: 'documentary, podcast clips',
    role: 'Video editor',
  },
  {
    id: 'debre-birhan-classroom',
    category: 'Sprint',
    city: 'Debre Birhan',
    title: 'Debre Birhan Classroom',
    description:
      'Teachers and editors build a four-week video literacy series.',
    why: 'editing, learning sprint',
    role: 'Editor',
  },
  {
    id: 'gambela-river-stories',
    category: 'Creator',
    city: 'Gambela',
    title: 'Gambela River Stories',
    description:
      'Documentary shorts on river life and seasonal migration.',
    why: 'documentary, river stories',
    role: 'Documentary editor',
  },
  {
    id: 'assosa-green-cuts',
    category: 'Creator',
    city: 'Assosa',
    title: 'Assosa Green Cuts',
    description:
      'Conservation documentaries made with local forest cooperatives.',
    why: 'documentary editing, conservation',
    role: 'Video editor',
  },
  {
    id: 'shashemene-road-trips',
    category: 'Creator',
    city: 'Shashemene',
    title: 'Shashemene Road Trips',
    description:
      'Fast-cut travel reels along the Rift Valley highway.',
    why: 'fast pacing, short-form',
    role: 'Short-form editor',
    languages: ['Afaan Oromo', 'Amharic', 'English'],
  },
  {
    id: 'adama-motion-lab',
    category: 'Startup',
    city: 'Adama',
    title: 'Adama Motion Lab',
    description:
      'Motion graphics and explainer videos for logistics startups.',
    why: 'video editing, motion design',
    role: 'Motion designer',
    languages: ['Afaan Oromo', 'Amharic', 'English'],
  },
  {
    id: 'gondar-storyboard',
    category: 'Creator',
    city: 'Gondar',
    title: 'Gondar Storyboard',
    description:
      'Documentary pitches turned into polished storyboards and trailers.',
    why: 'documentary, trailer pacing',
    role: 'Video editor',
  },
  {
    id: 'addis-archive',
    category: 'Startup',
    city: 'Addis Ababa',
    title: 'Addis Archive: city voices',
    description:
      'Archive-led documentary shorts about Addis Ababa neighbourhoods.',
    why: 'documentary, archive editing',
    role: 'Documentary editor',
  },
  {
    id: 'wolaita-kitchen-stories',
    category: 'Creator',
    city: 'Wolaita Sodo',
    title: 'Wolaita Kitchen Stories',
    description:
      'Short food documentaries from family kitchens and local markets.',
    why: 'short-form, food documentary',
    role: 'Video editor',
  },
  {
    id: 'ethio-docs-collective',
    category: 'Sprint',
    city: 'Addis Ababa',
    title: 'Ethio Docs Collective',
    description:
      'A four-week collaborative sprint to finish one documentary short each.',
    why: 'documentary, collaborative editing',
    role: 'Editor',
  },
];

const COMPENSATION_CYCLE: SearchCompensationFilter[] = [
  'Rev-share',
  'Equity',
  'Portfolio',
];

const TIME_CYCLE: SearchTimeFilter[] = [
  '5 to 15h',
  'Under 5h',
  'Full-time',
];

function buildExtraPods(): SearchPod[] {
  return EXTRA_POD_SEEDS.map((seed, index) => {
    const meta = CATEGORY_META[seed.category];
    const languages: SearchLanguageFilter[] =
      seed.languages ??
      (OROMO_CITIES.has(seed.city)
        ? ['Afaan Oromo', 'Amharic', 'English']
        : ['Amharic', 'English']);

    return {
      id: seed.id,
      categoryLabel: meta.label,
      categoryVariant: meta.variant,
      category: seed.category,
      match: 75 - index,
      title: seed.title,
      description: seed.description,
      why: seed.why,
      city: seed.city,
      mobileRole: seed.role,
      locationFilters: locationFiltersForCity(seed.city),
      languages,
      compensation: COMPENSATION_CYCLE[index % COMPENSATION_CYCLE.length],
      timeFilters: [TIME_CYCLE[index % TIME_CYCLE.length]],
      postedDays: 7 + (index % 16),
      cover: EXTRA_COVERS[index % EXTRA_COVERS.length],
    };
  });
}

SEARCH_PODS.push(...buildExtraPods());

export const SEARCH_STORAGE_KEYS = {
  recentSearch: 'bumpo_recent_search',
} as const;
