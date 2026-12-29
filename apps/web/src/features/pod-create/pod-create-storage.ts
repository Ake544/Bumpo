import {
  MOBILE_COMPENSATION_OPTIONS,
  TEMPLATE_OPTIONS,
  type PodCreateVariant,
  type TemplateId,
} from './pod-create-data';

export type PodRoleDraft = {
  id: string;
  role: string;
  hours: string;
  compensation: string;
  screeningQuestion: string;
  includeScreening: boolean;
};

export type PodCreateDraft = {
  templateId: TemplateId;
  title: string;
  summary: string;
  niche: string;
  platform: string;
  cadence: string;
  monetization: string;
  referenceLink: string;
  roles: PodRoleDraft[];
  deliverable: string;
  readiness: string[];
};

const POD_DRAFT_KEY = 'bumpo_pod_draft';
const PUBLISHED_PODS_KEY = 'bumpo_published_pods';

export function getInitialPodDraft(
  variant: PodCreateVariant
): PodCreateDraft {
  if (variant === 'mobile') {
    return {
      templateId: 'creator',
      title: 'FaceCut: a faceless short-video studio',
      summary:
        'Small brands want short video but cannot afford an agency.',
      niche: '',
      platform: '',
      cadence: '',
      monetization: '',
      referenceLink: '',
      roles: [
        {
          id: 'role-1',
          role: 'Short-form editor',
          hours: '8h',
          compensation: 'Rev-share',
          screeningQuestion: '',
          includeScreening: false,
        },
      ],
      deliverable: '',
      readiness: ['Has scripts'],
    };
  }

  return {
    templateId: 'creator',
    title: 'FaceCut: a faceless short-video studio',
    summary:
      'Small Ethiopian brands want short video but cannot afford an agency. We produce a month of faceless reels for a flat fee.',
    niche: 'Local brand promos',
    platform: 'TikTok, Reels',
    cadence: '3 videos per week',
    monetization: 'Flat monthly fee per client',
    referenceLink: 'tiktok.com/@example',
    roles: [
      {
        id: 'role-1',
        role: 'Short-form editor',
        hours: '8',
        compensation: 'Rev-share',
        screeningQuestion: 'Which editing app do you use daily?',
        includeScreening: true,
      },
      {
        id: 'role-2',
        role: 'Scriptwriter',
        hours: '5',
        compensation: 'Rev-share',
        screeningQuestion: '',
        includeScreening: false,
      },
    ],
    deliverable: '',
    readiness: ['Has scripts', 'Has a reference channel'],
  };
}

function isTemplateId(value: unknown): value is TemplateId {
  return (
    typeof value === 'string' &&
    TEMPLATE_OPTIONS.some((option) => option.id === value)
  );
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function parseRoles(value: unknown): PodRoleDraft[] | null {
  if (!Array.isArray(value) || value.length === 0) return null;

  const roles: PodRoleDraft[] = [];
  for (let index = 0; index < value.length; index += 1) {
    const item = value[index];
    if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
    const role = item as Record<string, unknown>;
    const compensation = asString(role.compensation);
    roles.push({
      id: asString(role.id) || `role-${index + 1}`,
      role: asString(role.role),
      hours: asString(role.hours),
      compensation: MOBILE_COMPENSATION_OPTIONS.includes(compensation)
        ? compensation
        : asString(role.compensation),
      screeningQuestion: asString(role.screeningQuestion),
      includeScreening: Boolean(role.includeScreening),
    });
  }
  return roles;
}

export function savePodDraft(
  variant: PodCreateVariant,
  draft: PodCreateDraft
): boolean {
  if (typeof window === 'undefined') return false;

  try {
    window.localStorage.setItem(
      POD_DRAFT_KEY,
      JSON.stringify({
        version: 1,
        variant,
        savedAt: Date.now(),
        ...draft,
      })
    );
    return true;
  } catch {
    return false;
  }
}

export function readPodDraft(
  variant: PodCreateVariant
): PodCreateDraft | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(POD_DRAFT_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }

    const value = parsed as Record<string, unknown>;
    if (value.version !== 1 || value.variant !== variant) return null;
    if (!isTemplateId(value.templateId)) return null;

    const roles = parseRoles(value.roles);
    if (!roles) return null;

    const readiness = Array.isArray(value.readiness)
      ? value.readiness.filter(
          (item): item is string => typeof item === 'string'
        )
      : [];

    return {
      templateId: value.templateId,
      title: asString(value.title),
      summary: asString(value.summary),
      niche: asString(value.niche),
      platform: asString(value.platform),
      cadence: asString(value.cadence),
      monetization: asString(value.monetization),
      referenceLink: asString(value.referenceLink),
      roles,
      deliverable: asString(value.deliverable),
      readiness,
    };
  } catch {
    return null;
  }
}

export function publishPod(
  variant: PodCreateVariant,
  draft: PodCreateDraft
): boolean {
  if (typeof window === 'undefined') return false;

  try {
    const raw = window.localStorage.getItem(PUBLISHED_PODS_KEY);
    let existing: unknown[] = [];
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) existing = parsed;
    }

    existing.push({
      id: `pod-${Date.now()}`,
      variant,
      publishedAt: new Date().toISOString(),
      ...draft,
    });

    window.localStorage.setItem(
      PUBLISHED_PODS_KEY,
      JSON.stringify(existing)
    );
    window.localStorage.removeItem(POD_DRAFT_KEY);
    return true;
  } catch {
    return false;
  }
}
