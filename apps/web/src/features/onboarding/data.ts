import type { IconName, SelectOption } from '@/components/ui';
import type { BuilderPath } from '@/lib/onboarding-draft';

export const ONBOARDING_STEP = {
  current: 1,
  total: 3,
  percent: 33,
} as const;

export const DEFAULT_COUNTRY_CODE = 'ET';
export const DEFAULT_LANGUAGES = ['am', 'en'];
export const MAX_CITY_LENGTH = 100;

export type OnboardingCountry = {
  code: string;
  name: string;
  defaultCity: string;
  usesEthiopianFlag?: boolean;
};

export const ONBOARDING_COUNTRIES: OnboardingCountry[] = [
  {
    code: 'ET',
    name: 'Ethiopia',
    defaultCity: 'Addis Ababa',
    usesEthiopianFlag: true,
  },
  { code: 'KE', name: 'Kenya', defaultCity: 'Nairobi' },
  { code: 'RW', name: 'Rwanda', defaultCity: 'Kigali' },
  { code: 'TZ', name: 'Tanzania', defaultCity: 'Dar es Salaam' },
  { code: 'UG', name: 'Uganda', defaultCity: 'Kampala' },
];

export const COUNTRY_OPTIONS: SelectOption[] = ONBOARDING_COUNTRIES.map(
  (country) => ({
    value: country.code,
    label: `${country.name} (${country.code})`,
  })
);

export const COMPACT_COUNTRY_OPTIONS: SelectOption[] =
  ONBOARDING_COUNTRIES.map((country) => ({
    value: country.code,
    label: country.name,
  }));

export type OnboardingLanguage = {
  code: string;
  label: string;
};

export const BASE_LANGUAGES: OnboardingLanguage[] = [
  { code: 'am', label: 'Amharic' },
  { code: 'en', label: 'English' },
  { code: 'om', label: 'Afaan Oromo' },
  { code: 'sw', label: 'Swahili' },
  { code: 'fr', label: 'French' },
];

export const EXTRA_LANGUAGES: OnboardingLanguage[] = [
  { code: 'ti', label: 'Tigrinya' },
  { code: 'so', label: 'Somali' },
  { code: 'ar', label: 'Arabic' },
  { code: 'rw', label: 'Kinyarwanda' },
];

const ALL_LANGUAGES = [...BASE_LANGUAGES, ...EXTRA_LANGUAGES];

export function isKnownLanguage(code: string): boolean {
  return ALL_LANGUAGES.some((language) => language.code === code);
}

export function getLanguageLabel(code: string): string | undefined {
  return ALL_LANGUAGES.find((language) => language.code === code)?.label;
}

export function getLanguageLabels(codes: string[]): string[] {
  return codes
    .map((code) => getLanguageLabel(code))
    .filter((label): label is string => Boolean(label));
}

export function findCountry(code: string | undefined): OnboardingCountry | undefined {
  return ONBOARDING_COUNTRIES.find((country) => country.code === code);
}

export function getDefaultCountry(): OnboardingCountry {
  return (
    findCountry(DEFAULT_COUNTRY_CODE) ?? ONBOARDING_COUNTRIES[0]
  );
}

export function cleanLanguageSelection(codes: unknown): string[] {
  if (!Array.isArray(codes)) return [];
  return codes.filter(
    (code): code is string => typeof code === 'string' && isKnownLanguage(code)
  );
}

export type PathCardOption = {
  path: BuilderPath;
  icon: IconName;
  title: string;
  description: string;
  shortDescription: string;
  ctaLabel: string;
  href: string;
};

export const PATH_OPTIONS: PathCardOption[] = [
  {
    path: 'idea',
    icon: 'lightbulb',
    title: 'I have an idea and need a team',
    description:
      'Jump straight into the Create Pod wizard and add your open roles.',
    shortDescription: 'Jump to the quick-post Pod flow.',
    ctaLabel: 'Create a Pod',
    href: '/pods/create',
  },
  {
    path: 'skill',
    icon: 'route',
    title: 'I have a skill and want to join',
    description:
      'Pick your skills, set your level and add one proof-of-work link.',
    shortDescription: 'Pick skills and add one proof link.',
    ctaLabel: 'Set up my profile',
    href: '/onboarding/profile',
  },
];

export const ONBOARDING_COPY = {
  stepLabel: `Step ${ONBOARDING_STEP.current} of ${ONBOARDING_STEP.total}`,
  progressLabel: `Onboarding progress: step ${ONBOARDING_STEP.current} of ${ONBOARDING_STEP.total}`,
  titleQuestion: 'Where are you building from?',
  desktopLead:
    'Your location and languages help us show you people and Pods you can actually work with.',
  mobileLead: 'This shows as a badge on your profile.',
  countryLabel: 'Country (required)',
  countryLabelShort: 'Country',
  cityLabel: 'City (optional)',
  cityPlaceholder: 'Addis Ababa',
  languagesLabel: 'Working languages',
  languagesLabelShort: 'Languages',
  moreLabel: '+ more',
  lessLabel: 'Show less',
  badgeNote: 'This badge shows on your profile and Pods.',
  pathEyebrow: 'What brings you here?',
  backLabel: 'Back to Bumpo home',
  loadingLabel: 'Loading onboarding',
  errors: {
    country: 'Choose a country from the list.',
    city: `Keep your city under ${MAX_CITY_LENGTH} characters.`,
    languages: 'Choose at least one working language.',
  },
} as const;
