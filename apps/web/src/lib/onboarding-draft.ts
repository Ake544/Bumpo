export type BuilderPath = 'idea' | 'skill';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';

export type ProfileSkill = {
  name: string;
  level: SkillLevel;
};

export type OnboardingProfile = {
  skills?: ProfileSkill[];
  activeSkills?: string[];
  customSkills?: string[];
  proofUrl?: string;
  proofTitle?: string;
  headline?: string;
  availability?: string;
};

export type OnboardingDraft = {
  fullName?: string;
  email?: string;
  countryCode?: string;
  language?: string;
  city?: string;
  languages?: string[];
  path?: BuilderPath;
  profile?: OnboardingProfile;
};

export const ONBOARDING_DRAFT_KEY = 'bumpo_onboarding_draft';

export function isBuilderPath(value: unknown): value is BuilderPath {
  return value === 'idea' || value === 'skill';
}

export function isSkillLevel(value: unknown): value is SkillLevel {
  return (
    value === 'beginner' ||
    value === 'intermediate' ||
    value === 'advanced'
  );
}

export function parseBuilderPath(
  value: string | string[] | null | undefined
): BuilderPath | undefined {
  const raw = Array.isArray(value) ? value[0] : value;
  return isBuilderPath(raw) ? raw : undefined;
}

export function readOnboardingDraft(): OnboardingDraft | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(ONBOARDING_DRAFT_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }

    const value = parsed as Record<string, unknown>;
    const draft: OnboardingDraft = {};

    if (typeof value.fullName === 'string') draft.fullName = value.fullName;
    if (typeof value.email === 'string') draft.email = value.email;
    if (typeof value.countryCode === 'string') draft.countryCode = value.countryCode;
    if (typeof value.language === 'string') draft.language = value.language;
    if (typeof value.city === 'string') draft.city = value.city;
    if (Array.isArray(value.languages)) {
      draft.languages = value.languages.filter(
        (code): code is string => typeof code === 'string'
      );
    }
    if (isBuilderPath(value.path)) draft.path = value.path;

    if (
      value.profile &&
      typeof value.profile === 'object' &&
      !Array.isArray(value.profile)
    ) {
      const rawProfile = value.profile as Record<string, unknown>;
      const profile: OnboardingProfile = {};

      if (Array.isArray(rawProfile.skills)) {
        const skills: ProfileSkill[] = [];
        for (const item of rawProfile.skills) {
          if (!item || typeof item !== 'object' || Array.isArray(item)) continue;
          const skill = item as Record<string, unknown>;
          if (
            typeof skill.name === 'string' &&
            skill.name.trim() &&
            isSkillLevel(skill.level)
          ) {
            skills.push({ name: skill.name.trim(), level: skill.level });
          }
        }
        profile.skills = skills;
      }
      if (Array.isArray(rawProfile.activeSkills)) {
        profile.activeSkills = rawProfile.activeSkills.filter(
          (name): name is string => typeof name === 'string' && Boolean(name.trim())
        );
      }
      if (Array.isArray(rawProfile.customSkills)) {
        profile.customSkills = rawProfile.customSkills.filter(
          (name): name is string => typeof name === 'string' && Boolean(name.trim())
        );
      }
      if (typeof rawProfile.proofUrl === 'string') {
        profile.proofUrl = rawProfile.proofUrl;
      }
      if (typeof rawProfile.proofTitle === 'string') {
        profile.proofTitle = rawProfile.proofTitle;
      }
      if (typeof rawProfile.headline === 'string') {
        profile.headline = rawProfile.headline;
      }
      if (typeof rawProfile.availability === 'string') {
        profile.availability = rawProfile.availability;
      }

      draft.profile = profile;
    }

    return draft;
  } catch {
    return null;
  }
}

export function saveOnboardingDraft(draft: OnboardingDraft): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(ONBOARDING_DRAFT_KEY, JSON.stringify(draft));
}

export function updateOnboardingDraft(
  patch: Partial<OnboardingDraft>
): OnboardingDraft {
  const next = { ...(readOnboardingDraft() ?? {}), ...patch };
  saveOnboardingDraft(next);
  return next;
}
