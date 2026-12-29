import type { PodDetail, PodDetailRole } from './pod-detail-data';

export type ApplyProofLink = {
  desktopTitle: string;
  mobileTitle: string;
  desktopMeta: string;
  mobileMeta: string;
};

export type ApplyRoleConfig = {
  id: string;
  chipLabel: string;
  modalTitle: string;
  hoursPerWeek: number;
  compensation: string;
  hoursDesktopValue: string;
  hoursMobileValue: string;
  screeningQuestion: string;
  screeningAnswerDesktop: string;
  screeningAnswerMobile: string;
};

export type ApplyFieldName = 'pitch' | 'hours' | 'start' | 'question';

export const APPLY_COPY = {
  eyebrow: 'Quick Pitch',
  closeLabel: 'Close Quick Pitch',
  roleLabel: 'Role applying for',
  proofLabel: 'Best proof-of-work link',
  changeLabel: 'Change',
  changeProofLabel: 'Change proof link',
  pitchLabel: 'Short pitch',
  characterLimit: 300,
  desktopPitch:
    'I cut documentary-style shorts with fast pacing in Premiere Pro and CapCut, and I add Amharic captions. Happy to start with one trial reel.',
  mobilePitch:
    'I cut documentary-style shorts with fast pacing and add Amharic captions.',
  referenceCharacterCount: 132,
  hoursDesktopLabel: 'I can commit (hours per week)',
  hoursMobileLabel: 'Hours per week',
  startingDesktopLabel: 'Starting from',
  startingMobileLabel: 'Starting',
  startingDesktopValue: 'Mon 28 Dec',
  startingMobileValue: '28 Dec',
  cancel: 'Cancel',
  send: 'Send application',
} as const;

export const DAILY_APPLICATION_LIMIT = 5;

export function getDesktopRateLimitNote(remaining: number): string {
  const safeRemaining = Math.max(0, remaining);
  return `Rate limit: ${DAILY_APPLICATION_LIMIT} applications per day. You have ${safeRemaining} left.`;
}

export function getMobileRateLimitNote(remaining: number): string {
  const safeRemaining = Math.max(0, remaining);
  return safeRemaining === 1
    ? '1 application left today'
    : `${safeRemaining} applications left today`;
}

export const APPLY_PROOF_LINKS: ApplyProofLink[] = [
  {
    desktopTitle: 'Hana Reels, 12 edited shorts',
    mobileTitle: 'Hana Reels',
    desktopMeta: 'youtube.com/@hana.reels · from your profile',
    mobileMeta: 'Proof link from your profile',
  },
  {
    desktopTitle: 'Bole Coffee Launch, edited reel',
    mobileTitle: 'Bole Coffee Launch',
    desktopMeta: 'youtube.com/@hana.reels · from your profile',
    mobileMeta: 'Proof link from your profile',
  },
];

export const APPLY_ROLE_CONFIGS: Record<string, ApplyRoleConfig> = {
  'short-form-editor': {
    id: 'short-form-editor',
    chipLabel: 'Short-form editor',
    modalTitle: 'Apply as Short-form editor',
    hoursPerWeek: 8,
    compensation: 'Rev-share',
    hoursDesktopValue: '8 hours',
    hoursMobileValue: '8',
    screeningQuestion: 'Which editing app do you use daily?',
    screeningAnswerDesktop: 'Premiere Pro on desktop, CapCut on my phone',
    screeningAnswerMobile: 'Premiere Pro and CapCut',
  },
  scriptwriter: {
    id: 'scriptwriter',
    chipLabel: 'Scriptwriter',
    modalTitle: 'Apply as Scriptwriter',
    hoursPerWeek: 5,
    compensation: 'Rev-share',
    hoursDesktopValue: '5 hours',
    hoursMobileValue: '5',
    screeningQuestion: 'Which script format do you write fastest?',
    screeningAnswerDesktop: '30-second hooks in Amharic and English',
    screeningAnswerMobile: '30-second hooks in Amharic',
  },
};

export const DEFAULT_APPLY_ROLE_ID = 'short-form-editor';

function getFallbackRoleConfig(role?: PodDetailRole): ApplyRoleConfig {
  const title = role?.title ?? 'Short-form editor';
  return {
    ...APPLY_ROLE_CONFIGS[DEFAULT_APPLY_ROLE_ID],
    id: role?.id ?? DEFAULT_APPLY_ROLE_ID,
    chipLabel: title,
    modalTitle: `Apply as ${title}`,
  };
}

export function getApplyRoleConfig(
  roleId?: string | null,
  pod?: PodDetail
): ApplyRoleConfig {
  if (roleId && APPLY_ROLE_CONFIGS[roleId]) {
    return APPLY_ROLE_CONFIGS[roleId];
  }

  const role = pod?.roles.items.find((item) => item.id === roleId);
  return getFallbackRoleConfig(role);
}

export function getDefaultApplyRoleId(pod: PodDetail): string {
  const openRole = pod.roles.items.find((role) => role.status === 'open');
  if (openRole && APPLY_ROLE_CONFIGS[openRole.id]) {
    return openRole.id;
  }
  return DEFAULT_APPLY_ROLE_ID;
}

export function getOpenApplyRoles(pod: PodDetail): PodDetailRole[] {
  return pod.roles.items.filter((role) => role.status === 'open');
}

export function getApplySubtitle(
  pod: PodDetail,
  roleConfig: ApplyRoleConfig
): string {
  const podName = pod.title.split(':')[0] ?? pod.title;
  return `${podName} by ${pod.creator.name} · ${roleConfig.hoursPerWeek} hrs per week · ${roleConfig.compensation}`;
}

export function getScreeningLabel(
  pod: PodDetail,
  question: string
): string {
  const firstName = pod.creator.name.split(/\s+/)[0] ?? pod.creator.name;
  return `${firstName} asks: ${question}`;
}
