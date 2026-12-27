import type {
  AvatarTone,
  CoverCircleTone,
  CoverTone,
} from '@/components/ui';
import type { TagVariant } from '@/components/ui';

export type FilterCategory = 'All' | 'Startup MVP' | 'Creator' | 'Sprint';
export type LocationFilter = 'Addis Ababa' | 'Ethiopia' | 'Remote';
export type LanguageFilter = 'Amharic' | 'English' | 'Afaan Oromo';
export type CompensationFilter =
  | 'Rev-share'
  | 'Equity'
  | 'Portfolio credit'
  | 'Future paid';
export type TimeFilter = 'Under 5 hrs' | '5 to 15 hrs' | 'Full-time';

export type FilterGroupKey =
  | 'category'
  | 'location'
  | 'language'
  | 'compensation'
  | 'time';

export type FeedFilters = {
  category: FilterCategory;
  location: LocationFilter[];
  language: LanguageFilter[];
  compensation: CompensationFilter[];
  time: TimeFilter[];
};

export type CoverCircleSpec = {
  tone: CoverCircleTone;
  size: number;
  className: string;
};

export type PodCoverSpec = {
  tone: CoverTone;
  circles: CoverCircleSpec[];
};

export type FeedPod = {
  id: string;
  categoryLabel: string;
  categoryVariant: TagVariant;
  filterCategory: Exclude<FilterCategory, 'All'>;
  city: string;
  locationFilters: LocationFilter[];
  languages: LanguageFilter[];
  compensation: CompensationFilter;
  timeFilters: TimeFilter[];
  match: number;
  title: string;
  mobileTitle?: string;
  description: string;
  roles: Array<{ label: string; hours: string }>;
  mobileRoles: string[];
  creator: {
    name: string;
    shortName: string;
    initials: string;
    tone: AvatarTone;
    readiness: string;
    shortReadiness: string;
  };
  cover: PodCoverSpec;
  mobileBigCover: PodCoverSpec;
  compactCover: PodCoverSpec;
  compactRoles: string;
};

export type FeedBuilder = {
  id: string;
  name: string;
  initials: string;
  tone: AvatarTone;
  role: string;
  city: string;
  skills: string[];
};

export type BuilderConnectionState = 'requested' | 'connected';

export type MobileQuickFilter =
  | 'For you'
  | 'Startup'
  | 'Creator'
  | 'Sprint'
  | 'Remote';

export const FEED_COPY = {
  greetingTime: 'Good afternoon',
  subtitle: (city: string) =>
    `12 new Pods match your skills in ${city} this week.`,
  findPod: 'Find a Pod',
  findBuilders: 'Find Builders',
  filtersHeading: 'Filters',
  reset: 'Reset',
  saveLabel: 'Save',
  unsaveLabel: 'Remove from saved',
  viewPod: 'View Pod',
  apply: 'Apply',
  connect: 'Connect',
  requested: 'Requested',
  connected: 'Connected',
  profileStrength: 'Profile strength',
  profileStrengthValue: '80%',
  profileStrengthHint: 'Add a second proof link',
  buildersToMeet: 'Builders to meet',
  whyLabel: 'Why you see these',
  whyText:
    'Ranked by meaning match, then city, language overlap and how active the Pod creator is.',
  noPodResultsTitle: 'No Pods match these filters',
  noPodResultsBody:
    'Try removing a filter or resetting to the recommended feed.',
  noPodSearchTitle: 'No Pods match your search',
  noPodSearchBody: 'Try a different skill, Pod name or city.',
  noBuilderSearchTitle: 'No builders match your search',
  noBuilderSearchBody: 'Try a different name, role or city.',
  secrets: 'Nothing here is shared until you connect.',
  emptyActionReset: 'Reset filters',
  emptyActionClear: 'Clear search',
  loadingLabel: 'Loading your feed',
} as const;

export const FILTER_GROUPS: Array<{
  key: FilterGroupKey;
  label: string;
  chips:
    | FilterCategory[]
    | LocationFilter[]
    | LanguageFilter[]
    | CompensationFilter[]
    | TimeFilter[];
}> = [
  {
    key: 'category',
    label: 'Category',
    chips: ['All', 'Startup MVP', 'Creator', 'Sprint'],
  },
  {
    key: 'location',
    label: 'Location',
    chips: ['Addis Ababa', 'Ethiopia', 'Remote'],
  },
  {
    key: 'language',
    label: 'Language',
    chips: ['Amharic', 'English', 'Afaan Oromo'],
  },
  {
    key: 'compensation',
    label: 'Compensation',
    chips: ['Rev-share', 'Equity', 'Portfolio credit', 'Future paid'],
  },
  {
    key: 'time',
    label: 'Time per week',
    chips: ['Under 5 hrs', '5 to 15 hrs', 'Full-time'],
  },
];

export const DEFAULT_FILTERS: FeedFilters = {
  category: 'All',
  location: [],
  language: [],
  compensation: [],
  time: [],
};

/**
 * Blue chips shown on first load. They illustrate the recommendation and do
 * not filter the list until the builder clicks one of them.
 */
export const RECOMMENDED_FILTERS: {
  location: LocationFilter[];
  language: LanguageFilter[];
  compensation: CompensationFilter[];
  time: TimeFilter[];
} = {
  location: ['Addis Ababa'],
  language: ['Amharic', 'English'],
  compensation: [],
  time: ['5 to 15 hrs'],
};

export const MOBILE_QUICK_FILTERS: MobileQuickFilter[] = [
  'For you',
  'Startup',
  'Creator',
  'Sprint',
  'Remote',
];

export const FEED_PODS: FeedPod[] = [
  {
    id: 'facecut',
    categoryLabel: 'Creator Pod',
    categoryVariant: 'orange',
    filterCategory: 'Creator',
    city: 'Addis Ababa',
    locationFilters: ['Addis Ababa', 'Ethiopia'],
    languages: ['Amharic', 'English'],
    compensation: 'Rev-share',
    timeFilters: ['5 to 15 hrs'],
    match: 94,
    title: 'FaceCut: a faceless short-video studio',
    description:
      'Three reels a week for TikTok and Reels, with scripts and voice done in Amharic and English. Looking for an editor who cuts fast.',
    roles: [
      { label: 'Short-form editor', hours: '8 hrs' },
      { label: 'Scriptwriter', hours: '5 hrs' },
    ],
    mobileRoles: ['Short-form editor · 8h', 'Scriptwriter · 5h'],
    compactRoles: 'Short-form editor · Scriptwriter',
    creator: {
      name: 'Dawit Bekele',
      shortName: 'Dawit',
      initials: 'DB',
      tone: 2,
      readiness: 'has scripts and a reference channel',
      shortReadiness: 'has scripts',
    },
    cover: {
      tone: 'blue',
      circles: [
        { tone: 'orange', size: 110, className: 'right-[-30px] top-[-20px]' },
        { tone: 'white', size: 56, className: 'bottom-[-14px] left-[18px]' },
      ],
    },
    mobileBigCover: {
      tone: 'blue',
      circles: [
        { tone: 'orange', size: 130, className: 'right-[-30px] top-[-30px]' },
        { tone: 'white', size: 64, className: 'bottom-[-16px] left-[20px]' },
      ],
    },
    compactCover: {
      tone: 'blue',
      circles: [
        { tone: 'orange', size: 46, className: 'right-[-8px] top-[-8px]' },
      ],
    },
  },
  {
    id: 'gebeya-lite',
    categoryLabel: 'Startup MVP',
    categoryVariant: 'blue',
    filterCategory: 'Startup MVP',
    city: 'Remote, Ethiopia',
    locationFilters: ['Remote', 'Ethiopia'],
    languages: ['Amharic'],
    compensation: 'Equity',
    timeFilters: ['5 to 15 hrs'],
    match: 88,
    title: 'Gebeya Lite: a marketplace for local freelancers',
    mobileTitle: 'Gebeya Lite: marketplace for freelancers',
    description:
      'Prototype is live on Figma. We need a front-end developer and a UI designer to ship a clickable MVP.',
    roles: [
      { label: 'Frontend dev', hours: '12 hrs' },
      { label: 'UI/UX', hours: '6 hrs' },
    ],
    mobileRoles: ['Frontend dev · UI designer'],
    compactRoles: 'Frontend dev · UI designer',
    creator: {
      name: 'Yonas Girma',
      shortName: 'Yonas',
      initials: 'YG',
      tone: 1,
      readiness: 'has a prototype',
      shortReadiness: 'has a prototype',
    },
    cover: {
      tone: 'ink',
      circles: [
        { tone: 'blue', size: 110, className: 'bottom-[-30px] left-[-30px]' },
        { tone: 'orange', size: 56, className: 'right-[20px] top-[20px]' },
      ],
    },
    mobileBigCover: {
      tone: 'ink',
      circles: [
        { tone: 'blue', size: 120, className: 'bottom-[-24px] left-[-24px]' },
        { tone: 'orange', size: 56, className: 'right-[20px] top-[20px]' },
      ],
    },
    compactCover: {
      tone: 'ink',
      circles: [
        { tone: 'blue', size: 50, className: 'bottom-[-10px] left-[-10px]' },
      ],
    },
  },
  {
    id: 'amharic-flashcards',
    categoryLabel: 'Learning Sprint',
    categoryVariant: 'grey',
    filterCategory: 'Sprint',
    city: 'Adama',
    locationFilters: ['Ethiopia'],
    languages: ['Amharic', 'English'],
    compensation: 'Portfolio credit',
    timeFilters: ['5 to 15 hrs'],
    match: 81,
    title: 'Amharic flashcards: a 4-week portfolio sprint',
    description:
      'Four builders ship one small app together, with weekly demos and a shared repo.',
    roles: [
      { label: 'Designer', hours: '5 hrs' },
      { label: 'Next.js dev', hours: '6 hrs' },
    ],
    mobileRoles: ['Designer · 5h', 'Next.js dev · 6h'],
    compactRoles: 'Designer · Next.js dev',
    creator: {
      name: 'Kidist Haile',
      shortName: 'Kidist',
      initials: 'KH',
      tone: 4,
      readiness: 'starting from scratch',
      shortReadiness: 'starting from scratch',
    },
    cover: {
      tone: 'orangeSoft',
      circles: [
        { tone: 'blue', size: 100, className: 'bottom-[-20px] right-[-20px]' },
        { tone: 'white', size: 50, className: 'left-[20px] top-[20px]' },
      ],
    },
    mobileBigCover: {
      tone: 'orangeSoft',
      circles: [
        { tone: 'blue', size: 110, className: 'bottom-[-20px] right-[-20px]' },
        { tone: 'white', size: 50, className: 'left-[20px] top-[20px]' },
      ],
    },
    compactCover: {
      tone: 'orangeSoft',
      circles: [
        { tone: 'blue', size: 44, className: 'bottom-[-10px] right-[-10px]' },
      ],
    },
  },
  {
    id: 'habesha-facts',
    categoryLabel: 'Creator Pod',
    categoryVariant: 'orange',
    filterCategory: 'Creator',
    city: 'Bahir Dar',
    locationFilters: ['Ethiopia'],
    languages: ['Amharic'],
    compensation: 'Rev-share',
    timeFilters: ['Under 5 hrs', '5 to 15 hrs'],
    match: 79,
    title: 'Habesha Facts: a history channel on YouTube',
    description:
      'Weekly documentary-style videos. Needs a researcher and a voice artist, with a 3 video per week cadence.',
    roles: [
      { label: 'Voice artist', hours: '4 hrs' },
      { label: 'Researcher', hours: '5 hrs' },
    ],
    mobileRoles: ['Voice artist · 4h', 'Researcher · 5h'],
    compactRoles: 'Voice artist · Researcher',
    creator: {
      name: 'Nahom Tesfaye',
      shortName: 'Nahom',
      initials: 'NT',
      tone: 3,
      readiness: 'has an audience',
      shortReadiness: 'has an audience',
    },
    cover: {
      tone: 'blueSoft',
      circles: [
        { tone: 'orange', size: 100, className: 'left-[-20px] top-[-20px]' },
        { tone: 'ink', size: 56, className: 'bottom-[20px] right-[20px]' },
      ],
    },
    mobileBigCover: {
      tone: 'blueSoft',
      circles: [
        { tone: 'orange', size: 110, className: 'left-[-20px] top-[-20px]' },
        { tone: 'ink', size: 56, className: 'bottom-[20px] right-[20px]' },
      ],
    },
    compactCover: {
      tone: 'blueSoft',
      circles: [
        { tone: 'orange', size: 44, className: 'left-[-10px] top-[-10px]' },
      ],
    },
  },
];

export const FEED_BUILDERS: FeedBuilder[] = [
  {
    id: 'liya-worku',
    name: 'Liya Worku',
    initials: 'LW',
    tone: 5,
    role: 'Scriptwriter',
    city: 'Addis Ababa',
    skills: ['Scriptwriting', 'Amharic', 'English'],
  },
  {
    id: 'abel-mekonnen',
    name: 'Abel Mekonnen',
    initials: 'AM',
    tone: 4,
    role: 'Voice artist',
    city: 'Adama',
    skills: ['Voice over', 'Amharic', 'English'],
  },
  {
    id: 'betty-kebede',
    name: 'Betty Kebede',
    initials: 'BK',
    tone: 6,
    role: 'UI/UX',
    city: 'Addis Ababa',
    skills: ['UI/UX', 'Figma', 'Design'],
  },
];

export const FEED_STORAGE_KEYS = {
  savedPods: 'bumpo_saved_pods',
  builderConnections: 'bumpo_builder_connections',
} as const;

export type FeedView = 'pods' | 'builders';
