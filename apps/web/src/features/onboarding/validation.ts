import type { ProfileSkill } from '@/lib/onboarding-draft';
import { isSkillLevel } from '@/lib/onboarding-draft';

import {
  findCountry,
  isKnownLanguage,
  MAX_CITY_LENGTH,
  ONBOARDING_COPY,
} from './data';
import {
  MAX_AVAILABILITY_LENGTH,
  MAX_HEADLINE_LENGTH,
  normalizeProofUrl,
  PROFILE_COPY,
} from './profile-data';

export type LocationFieldErrors = {
  country?: string;
  city?: string;
  languages?: string;
};

export function validateLocation({
  countryCode,
  city,
  languages,
}: {
  countryCode: string;
  city: string;
  languages: string[];
}): LocationFieldErrors {
  const errors: LocationFieldErrors = {};

  if (!findCountry(countryCode)) {
    errors.country = ONBOARDING_COPY.errors.country;
  }

  if (city.trim().length > MAX_CITY_LENGTH) {
    errors.city = ONBOARDING_COPY.errors.city;
  }

  if (languages.length === 0 || languages.some((code) => !isKnownLanguage(code))) {
    errors.languages = ONBOARDING_COPY.errors.languages;
  }

  return errors;
}

export type ProfileFieldErrors = {
  skills?: string;
  proofUrl?: string;
  headline?: string;
  availability?: string;
};

export function validateProfile({
  skills,
  activeSkills,
  proofUrl,
  headline,
  availability,
}: {
  skills: ProfileSkill[];
  activeSkills: string[];
  proofUrl: string;
  headline: string;
  availability: string;
}): ProfileFieldErrors {
  const errors: ProfileFieldErrors = {};

  if (
    activeSkills.length === 0 ||
    skills.length === 0 ||
    skills.some((skill) => !skill.name.trim() || !isSkillLevel(skill.level))
  ) {
    errors.skills = PROFILE_COPY.errors.skills;
  }

  if (!proofUrl.trim()) {
    errors.proofUrl = PROFILE_COPY.errors.proofRequired;
  } else if (!normalizeProofUrl(proofUrl)) {
    errors.proofUrl = PROFILE_COPY.errors.proofInvalid;
  }

  if (headline.length > MAX_HEADLINE_LENGTH) {
    errors.headline = PROFILE_COPY.errors.headlineLong;
  }

  if (availability.length > MAX_AVAILABILITY_LENGTH) {
    errors.availability = PROFILE_COPY.errors.availabilityLong;
  }

  return errors;
}
