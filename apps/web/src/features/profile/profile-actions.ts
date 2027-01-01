import { copyText } from '@/features/pod-workspace/pod-workspace-actions';
import {
  readOnboardingDraft,
  updateOnboardingDraft,
} from '@/lib/onboarding-draft';

import { DEFAULT_PROFILE, type ProfileModel } from './profile-data';

export { copyText };

export function getProfileInitials(fullName: string | undefined): string {
  const name = fullName?.trim();
  if (!name) return DEFAULT_PROFILE.initials;
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
  return initials || DEFAULT_PROFILE.initials;
}

export function readInitialProfile(): ProfileModel {
  const draft = readOnboardingDraft();
  const name = draft?.fullName?.trim() || DEFAULT_PROFILE.name;
  return {
    ...DEFAULT_PROFILE,
    name,
    initials: getProfileInitials(name),
    headline: draft?.profile?.headline?.trim() || DEFAULT_PROFILE.headline,
    city: draft?.city?.trim() || DEFAULT_PROFILE.city,
  };
}

export function persistProfileEdits(
  edits: Pick<ProfileModel, 'name' | 'headline' | 'city'>
): void {
  const draft = readOnboardingDraft();
  updateOnboardingDraft({
    fullName: edits.name,
    city: edits.city,
    profile: {
      ...(draft?.profile ?? {}),
      headline: edits.headline,
    },
  });
}
