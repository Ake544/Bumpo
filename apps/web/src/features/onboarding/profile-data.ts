import type { OnboardingDraft, ProfileSkill, SkillLevel } from '@/lib/onboarding-draft';

export const PROFILE_STEP = {
  current: 2,
  total: 3,
  percent: 66,
} as const;

export type SkillSuggestion = {
  id: string;
  label: string;
};

export const SKILL_SUGGESTIONS: SkillSuggestion[] = [
  { id: 'video-editing', label: 'Video Editing' },
  { id: 'premiere-pro', label: 'Premiere Pro' },
  { id: 'capcut', label: 'CapCut' },
  { id: 'scriptwriting', label: 'Scriptwriting' },
  { id: 'ui-ux', label: 'UI/UX' },
  { id: 'nextjs', label: 'Next.js' },
  { id: 'ai-automation', label: 'AI Automation' },
  { id: 'sales-gtm', label: 'Sales / GTM' },
];

const COMPACT_HIDDEN_SKILL_IDS = new Set([
  'premiere-pro',
  'ai-automation',
  'sales-gtm',
]);

export function getSkillSuggestions(compact: boolean): SkillSuggestion[] {
  return compact
    ? SKILL_SUGGESTIONS.filter(
        (suggestion) => !COMPACT_HIDDEN_SKILL_IDS.has(suggestion.id)
      )
    : SKILL_SUGGESTIONS;
}

export const SKILL_LEVEL_OPTIONS: Array<{
  value: SkillLevel;
  label: string;
  compactLabel: string;
}> = [
  { value: 'beginner', label: 'Beginner', compactLabel: 'Beg' },
  { value: 'intermediate', label: 'Intermediate', compactLabel: 'Int' },
  { value: 'advanced', label: 'Advanced', compactLabel: 'Adv' },
];

export function getSkillLevelLabel(level: SkillLevel): string {
  return (
    SKILL_LEVEL_OPTIONS.find((option) => option.value === level)?.label ??
    level
  );
}

export const DEFAULT_SKILL_ROWS_DESKTOP: ProfileSkill[] = [
  { name: 'Video Editing', level: 'advanced' },
  { name: 'CapCut', level: 'intermediate' },
];

export const DEFAULT_SKILL_ROWS_MOBILE: ProfileSkill[] = [
  { name: 'Video Editing', level: 'advanced' },
];

export const DEFAULT_ACTIVE_SKILLS_DESKTOP = [
  'Video Editing',
  'Premiere Pro',
  'CapCut',
];

export const DEFAULT_ACTIVE_SKILLS_MOBILE = ['Video Editing', 'CapCut'];

export function getDefaultSkillRows(compact: boolean): ProfileSkill[] {
  return (compact
    ? DEFAULT_SKILL_ROWS_MOBILE
    : DEFAULT_SKILL_ROWS_DESKTOP
  ).map((skill) => ({ ...skill }));
}

export function getDefaultActiveSkills(compact: boolean): string[] {
  return [
    ...(compact
      ? DEFAULT_ACTIVE_SKILLS_MOBILE
      : DEFAULT_ACTIVE_SKILLS_DESKTOP),
  ];
}

export const DEFAULT_HEADLINE =
  'Short-form video editor, fast documentary pacing';
export const DEFAULT_AVAILABILITY_DESKTOP =
  'Open to collabs, 10 hrs per week';
export const DEFAULT_AVAILABILITY_MOBILE =
  'Open to collabs · 10 hrs per week';

export const DEFAULT_PROOF_URL = 'https://youtube.com/@hana.reels';
export const DEFAULT_PROOF_TITLE = 'Hana Reels, 12 edited shorts';

export const MAX_SKILL_LENGTH = 40;
export const MAX_HEADLINE_LENGTH = 120;
export const MAX_AVAILABILITY_LENGTH = 80;

export const PROFILE_COPY = {
  title: 'Show what you can do',
  desktopLead:
    'Pick your skills and add one proof-of-work link. We build your match feed from this right away.',
  mobileLead: 'Your feed is ready the moment you save.',
  skillsHeading: 'Skills and level',
  skillsHeadingCompact: 'Skills',
  proofHeading: 'Proof of work',
  proofLabel:
    'Paste one link (GitHub, Behance, Figma, YouTube, TikTok, Drive)',
  proofAdd: 'Add',
  proofChecked: 'Link checked',
  addSkill: '+ Add skill',
  addSkillCompact: '+ Add',
  livePreview: 'Live preview',
  previewLabel: 'Profile preview',
  shippedCollabs: 'Shipped collabs',
  shippedCollabsValue: '0',
  languages: 'Languages',
  feedReadyNote: 'Your feed is ready the moment you save.',
  back: 'Back',
  save: 'Save and see my feed',
  backLabel: 'Back to location and path',
  loadingLabel: 'Loading your profile setup',
  headlineLabel: 'Headline',
  availabilityLabel: 'Availability',
  headlinePreviewFallback: 'Your headline appears here.',
  skillsPreviewFallback: 'Add a skill to preview it here.',
  languagesPreviewFallback: 'No languages yet',
  stepLabel: `Step ${PROFILE_STEP.current} of ${PROFILE_STEP.total}`,
  progressLabel: `Onboarding progress: step ${PROFILE_STEP.current} of ${PROFILE_STEP.total}`,
  errors: {
    skills: 'Choose at least one skill.',
    skillNameRequired: 'Enter a skill name.',
    skillNameLong: `Keep skill names under ${MAX_SKILL_LENGTH} characters.`,
    duplicateSkill: 'That skill is already on your profile.',
    proofRequired: 'Paste a valid proof-of-work link.',
    proofInvalid: 'Enter a valid link, like https://youtube.com/@yourname.',
    headlineLong: `Keep your headline under ${MAX_HEADLINE_LENGTH} characters.`,
    availabilityLong: `Keep availability under ${MAX_AVAILABILITY_LENGTH} characters.`,
  },
} as const;

export function normalizeProofUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /\s/.test(trimmed)) return null;

  const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const url = new URL(withScheme);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (!url.hostname || !url.hostname.includes('.')) return null;
    return url.href;
  } catch {
    return null;
  }
}

export function getProofDisplayUrl(url: string): string {
  return url
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');
}

export function getProofInputError(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) return PROFILE_COPY.errors.proofRequired;
  if (!normalizeProofUrl(trimmed)) return PROFILE_COPY.errors.proofInvalid;
  return undefined;
}

function titleCaseWords(value: string): string {
  return value
    .replace(/[._-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function deriveProofTitle(normalizedUrl: string): string {
  if (normalizedUrl === normalizeProofUrl(DEFAULT_PROOF_URL)) {
    return DEFAULT_PROOF_TITLE;
  }

  try {
    const url = new URL(normalizedUrl);
    const host = url.hostname.replace(/^www\./i, '').toLowerCase();
    const segments = url.pathname.split('/').filter(Boolean);
    const lastSegment = segments.length
      ? decodeURIComponent(segments[segments.length - 1])
      : '';
    const handle = titleCaseWords(lastSegment.replace(/^@/, ''));

    if (host === 'youtu.be') {
      return handle ? `${handle} on YouTube` : 'YouTube link';
    }

    switch (host) {
      case 'youtube.com':
        return handle ? `${handle} on YouTube` : 'YouTube link';
      case 'github.com':
        return handle ? `${handle} on GitHub` : 'GitHub link';
      case 'behance.net':
        return handle ? `${handle} on Behance` : 'Behance link';
      case 'figma.com':
        return handle ? `${handle} on Figma` : 'Figma link';
      case 'tiktok.com':
        return handle ? `${handle} on TikTok` : 'TikTok link';
      case 'drive.google.com':
        return 'Google Drive link';
      default:
        return `${host} link`;
    }
  } catch {
    return DEFAULT_PROOF_TITLE;
  }
}

export function getShortProofTitle(title: string): string {
  return title.split(',')[0]?.trim() || title;
}

export function sameSkillName(first: string, second: string): boolean {
  return (
    first.trim().replace(/\s+/g, ' ').toLowerCase() ===
    second.trim().replace(/\s+/g, ' ').toLowerCase()
  );
}

export function getProfileDisplayName(
  draft: OnboardingDraft | null | undefined
): string {
  const fullName = draft?.fullName?.trim();
  if (fullName) return fullName;

  const email = draft?.email?.trim();
  if (email) {
    const local = email.split('@')[0] ?? '';
    const firstPart = local.split(/[._+-]/).filter(Boolean)[0];
    if (firstPart) {
      return firstPart.charAt(0).toUpperCase() + firstPart.slice(1);
    }
  }

  return 'Your profile';
}

export function getProfileInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return `${words[0].charAt(0)}${words[1].charAt(0)}`.toUpperCase();
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return 'YP';
}
