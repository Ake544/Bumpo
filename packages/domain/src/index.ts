// @bumpo/domain
// Shared domain helpers: formatters, i18n keys, constants.

export const SKILL_LEVELS = ['beginner', 'intermediate', 'advanced'] as const;
export type SkillLevel = (typeof SKILL_LEVELS)[number];

export const COMPENSATION_TYPES = [
  'equity',
  'revenue_share',
  'stipend',
  'paid',
  'volunteer',
] as const;
export type CompensationType = (typeof COMPENSATION_TYPES)[number];

export const POD_CATEGORIES = ['startup', 'creator', 'sprint'] as const;
export type PodCategory = (typeof POD_CATEGORIES)[number];

export const POD_STATUSES = [
  'draft',
  'open',
  'team_full',
  'active',
  'shipped',
  'inactive',
  'removed',
] as const;
export type PodStatus = (typeof POD_STATUSES)[number];

export const APPLICATION_STATUSES = [
  'pending',
  'shortlisted',
  'accepted',
  'declined',
  'withdrawn',
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const COUNTRY_CODE_ET = 'ET';
export const LAUNCH_COUNTRY = 'Ethiopia';

export const LANGUAGES = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'am', name: 'Amharic', native: 'አማርኛ' },
  { code: 'om', name: 'Afaan Oromo', native: 'Afaan Oromo' },
] as const;
export type LanguageCode = (typeof LANGUAGES)[number]['code'];

export const SPRINT_TASK_STATUSES = ['todo', 'in_progress', 'done'] as const;

export const MESSAGE_KINDS = ['text', 'system', 'announcement'] as const;

export const I18N_KEYS = {
  common: {
    save: { en: 'Save', am: 'ይᚊዛ', om: 'Dhaabtama' },
    cancel: { en: 'Cancel', am: 'ተይቶ', om: 'Xiyyannee' },
  },
  auth: {
    signup: { en: 'Sign up', am: 'መመዝገብ', om: 'Biqqaba' },
    login: { en: 'Log in', am: 'ግባ', om: 'Laaftu' },
  },
  pods: {
    create: { en: 'Create Pod', am: 'ፖድ ማስቀመጥ', om: 'Poddii danda\'a' },
    publish: { en: 'Publish', am: 'አሳይ', om: 'Hojjachuu' },
  },
} as const;

export type Locale = 'en' | 'am' | 'om';

export function t(key: string, locale: Locale = 'en'): string {
  const parts = key.split('.');
  let node: unknown = I18N_KEYS;
  for (const part of parts) {
    node = (node as Record<string, unknown>)?.[part];
    if (node == null) return key;
  }
  const entry = node as { en?: string; am?: string; om?: string } | undefined;
  if (!entry) return key;
  return entry[locale] ?? entry.en ?? key;
}

export function formatRelativeDate(date: Date): string {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function formatCurrency(amount: number, currency = 'ETB'): string {
  return new Intl.NumberFormat('en-ET', {
    style: 'currency',
    currency,
  }).format(amount);
}
