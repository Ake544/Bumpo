'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';
import {
  readOnboardingDraft,
  updateOnboardingDraft,
  type OnboardingProfile,
  type ProfileSkill,
  type SkillLevel,
} from '@/lib/onboarding-draft';

import { OnboardingBackdrop } from './components/OnboardingBackdrop';
import { OnboardingTopBar } from './components/OnboardingTopBar';
import { ProfileDetailsCard } from './components/ProfileDetailsCard';
import { ProfileLivePreview } from './components/ProfileLivePreview';
import { ProfileProofCard } from './components/ProfileProofCard';
import { ProfileSkillsCard } from './components/ProfileSkillsCard';
import {
  cleanLanguageSelection,
  DEFAULT_LANGUAGES,
  findCountry,
  getDefaultCountry,
  getLanguageLabels,
} from './data';
import {
  DEFAULT_AVAILABILITY_DESKTOP,
  DEFAULT_AVAILABILITY_MOBILE,
  DEFAULT_HEADLINE,
  DEFAULT_PROOF_URL,
  deriveProofTitle,
  getDefaultActiveSkills,
  getDefaultSkillRows,
  getProfileDisplayName,
  getProfileInitials,
  getProofDisplayUrl,
  getProofInputError,
  getSkillSuggestions,
  MAX_SKILL_LENGTH,
  normalizeProofUrl,
  PROFILE_COPY,
  PROFILE_STEP,
  sameSkillName,
  SKILL_SUGGESTIONS,
} from './profile-data';
import { validateProfile, type ProfileFieldErrors } from './validation';

function focusElement(id: string) {
  window.requestAnimationFrame(() => {
    document.getElementById(id)?.focus();
  });
}

export function OnboardingProfilePage() {
  const router = useRouter();

  const [ready, setReady] = useState(false);
  const [compactLayout, setCompactLayout] = useState(false);
  const [activeSkills, setActiveSkills] = useState<string[]>([]);
  const [skillRows, setSkillRows] = useState<ProfileSkill[]>([]);
  const [customSkills, setCustomSkills] = useState<string[]>([]);
  const [proofInput, setProofInput] = useState('');
  const [proofUrl, setProofUrl] = useState('');
  const [proofTitle, setProofTitle] = useState('');
  const [headline, setHeadline] = useState('');
  const [availability, setAvailability] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [locationLabel, setLocationLabel] = useState('');
  const [usesEthiopianFlag, setUsesEthiopianFlag] = useState(true);
  const [languageCodes, setLanguageCodes] = useState<string[]>([
    ...DEFAULT_LANGUAGES,
  ]);
  const [errors, setErrors] = useState<ProfileFieldErrors>({});

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/signup?path=skill');
      return;
    }

    const mediaQuery = window.matchMedia('(max-width: 1023px)');
    const compact = mediaQuery.matches;
    setCompactLayout(compact);

    const draft = readOnboardingDraft();
    const savedProfile = draft?.profile;

    const defaultProof =
      normalizeProofUrl(DEFAULT_PROOF_URL) ?? DEFAULT_PROOF_URL;
    const savedProof = normalizeProofUrl(savedProfile?.proofUrl ?? '');
    const nextProof = savedProof ?? defaultProof;

    const savedRows = (savedProfile?.skills ?? []).filter(
      (skill) => skill.name.trim().length > 0
    );
    const savedActive = (savedProfile?.activeSkills ?? []).filter(
      (name) => name.trim().length > 0
    );
    const hasSavedSkills = savedRows.length > 0 || savedActive.length > 0;
    const nextRows = hasSavedSkills
      ? savedRows.map((skill) => ({ ...skill }))
      : getDefaultSkillRows(compact);

    let nextActive = hasSavedSkills
      ? savedActive.length > 0
        ? [...savedActive]
        : nextRows.map((skill) => skill.name)
      : getDefaultActiveSkills(compact);

    for (const row of nextRows) {
      if (!nextActive.some((name) => sameSkillName(name, row.name))) {
        nextActive = [...nextActive, row.name];
      }
    }

    const visibleSuggestionLabels = getSkillSuggestions(compact).map(
      (suggestion) => suggestion.label
    );
    const nextCustom = (savedProfile?.customSkills ?? []).filter(
      (name) => name.trim().length > 0
    );
    for (const name of nextActive) {
      if (
        !visibleSuggestionLabels.some((label) => sameSkillName(label, name)) &&
        !nextCustom.some((label) => sameSkillName(label, name))
      ) {
        nextCustom.push(name);
      }
    }

    const name = getProfileDisplayName(draft);
    const country = findCountry(draft?.countryCode) ?? getDefaultCountry();
    const city =
      draft?.city?.trim() || country.defaultCity || country.name;
    const savedLanguages = cleanLanguageSelection(draft?.languages);

    setDisplayName(name);
    setLocationLabel(city);
    setUsesEthiopianFlag(Boolean(country.usesEthiopianFlag));
    setLanguageCodes(
      savedLanguages.length > 0 ? savedLanguages : [...DEFAULT_LANGUAGES]
    );
    setActiveSkills(nextActive);
    setSkillRows(nextRows);
    setCustomSkills(nextCustom);
    setProofUrl(nextProof);
    setProofTitle(
      savedProfile?.proofTitle?.trim() || deriveProofTitle(nextProof)
    );
    setProofInput(
      savedProof
        ? compact
          ? getProofDisplayUrl(savedProof)
          : savedProof
        : compact
          ? getProofDisplayUrl(defaultProof)
          : defaultProof
    );
    setHeadline(savedProfile?.headline ?? DEFAULT_HEADLINE);
    setAvailability(
      savedProfile?.availability ??
        (compact ? DEFAULT_AVAILABILITY_MOBILE : DEFAULT_AVAILABILITY_DESKTOP)
    );
    setReady(true);

    const handleMediaChange = (event: MediaQueryListEvent) =>
      setCompactLayout(event.matches);
    mediaQuery.addEventListener('change', handleMediaChange);
    return () => mediaQuery.removeEventListener('change', handleMediaChange);
  }, [router]);

  function buildProfile(): OnboardingProfile {
    return {
      skills: skillRows.map((skill) => ({ ...skill })),
      activeSkills: [...activeSkills],
      customSkills: [...customSkills],
      proofUrl: proofUrl || undefined,
      proofTitle: proofTitle || undefined,
      headline: headline.trim(),
      availability: availability.trim(),
    };
  }

  function handleToggleSkill(name: string) {
    const wasActive = activeSkills.some((item) =>
      sameSkillName(item, name)
    );

    if (wasActive) {
      setActiveSkills((previous) =>
        previous.filter((item) => !sameSkillName(item, name))
      );
      setSkillRows((previous) =>
        previous.filter((row) => !sameSkillName(row.name, name))
      );
    } else {
      setActiveSkills((previous) =>
        previous.some((item) => sameSkillName(item, name))
          ? previous
          : [...previous, name]
      );
      setSkillRows((previous) =>
        previous.some((row) => sameSkillName(row.name, name))
          ? previous
          : [...previous, { name, level: 'intermediate' }]
      );
    }

    setErrors((previous) =>
      previous.skills ? { ...previous, skills: undefined } : previous
    );
  }

  function handleLevelChange(name: string, level: SkillLevel) {
    setSkillRows((previous) =>
      previous.map((row) =>
        sameSkillName(row.name, name) ? { ...row, level } : row
      )
    );
    setActiveSkills((previous) =>
      previous.some((item) => sameSkillName(item, name))
        ? previous
        : [...previous, name]
    );
    setErrors((previous) =>
      previous.skills ? { ...previous, skills: undefined } : previous
    );
  }

  function handleAddSkill(rawName: string): string | null {
    const name = rawName.trim().replace(/\s+/g, ' ');
    if (!name) return PROFILE_COPY.errors.skillNameRequired;
    if (name.length > MAX_SKILL_LENGTH) {
      return PROFILE_COPY.errors.skillNameLong;
    }

    const suggestion = SKILL_SUGGESTIONS.find((item) =>
      sameSkillName(item.label, name)
    );
    const canonical = suggestion?.label ?? name;

    if (activeSkills.some((item) => sameSkillName(item, canonical))) {
      return PROFILE_COPY.errors.duplicateSkill;
    }

    setActiveSkills((previous) =>
      previous.some((item) => sameSkillName(item, canonical))
        ? previous
        : [...previous, canonical]
    );
    setSkillRows((previous) =>
      previous.some((row) => sameSkillName(row.name, canonical))
        ? previous
        : [...previous, { name: canonical, level: 'intermediate' }]
    );

    const visibleSuggestionLabels = getSkillSuggestions(compactLayout).map(
      (item) => item.label
    );
    if (
      !visibleSuggestionLabels.some((label) =>
        sameSkillName(label, canonical)
      )
    ) {
      setCustomSkills((previous) =>
        previous.some((item) => sameSkillName(item, canonical))
          ? previous
          : [...previous, canonical]
      );
    }

    setErrors((previous) =>
      previous.skills ? { ...previous, skills: undefined } : previous
    );
    return null;
  }

  function handleProofInputChange(value: string) {
    setProofInput(value);
    setErrors((previous) =>
      previous.proofUrl ? { ...previous, proofUrl: undefined } : previous
    );
  }

  function handleAddProof() {
    const inputError = getProofInputError(proofInput);
    if (inputError) {
      setErrors((previous) => ({ ...previous, proofUrl: inputError }));
      focusElement('onboarding-proof-url');
      return;
    }

    const normalized = normalizeProofUrl(proofInput);
    if (!normalized) {
      setErrors((previous) => ({
        ...previous,
        proofUrl: PROFILE_COPY.errors.proofInvalid,
      }));
      focusElement('onboarding-proof-url');
      return;
    }

    if (normalized !== proofUrl) {
      setProofTitle(deriveProofTitle(normalized));
    }
    setProofUrl(normalized);
    setErrors((previous) =>
      previous.proofUrl ? { ...previous, proofUrl: undefined } : previous
    );
  }

  function handleHeadlineChange(value: string) {
    setHeadline(value);
    setErrors((previous) =>
      previous.headline ? { ...previous, headline: undefined } : previous
    );
  }

  function handleAvailabilityChange(value: string) {
    setAvailability(value);
    setErrors((previous) =>
      previous.availability ? { ...previous, availability: undefined } : previous
    );
  }

  function handleBack() {
    updateOnboardingDraft({ profile: buildProfile() });
    router.push('/onboarding/path');
  }

  function handleSave() {
    const nextErrors = validateProfile({
      skills: skillRows,
      activeSkills,
      proofUrl,
      headline,
      availability,
    });
    setErrors(nextErrors);

    if (nextErrors.skills) {
      window.requestAnimationFrame(() => {
        const target = document.querySelector<HTMLElement>(
          '[data-skill-chip]'
        );
        target?.focus();
      });
      return;
    }
    if (nextErrors.proofUrl) {
      focusElement('onboarding-proof-url');
      return;
    }
    if (nextErrors.headline) {
      focusElement('onboarding-headline');
      return;
    }
    if (nextErrors.availability) {
      focusElement('onboarding-availability');
      return;
    }

    updateOnboardingDraft({ profile: buildProfile() });
    router.push('/feed');
  }

  if (!ready) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-background text-ink">
        <OnboardingBackdrop variant="profile" />
        <p role="status" className="sr-only">
          {PROFILE_COPY.loadingLabel}
        </p>
      </main>
    );
  }

  const initials = getProfileInitials(displayName);
  const languageLabels = getLanguageLabels(languageCodes);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink">
      <OnboardingBackdrop variant="profile" />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 pb-[118px] pt-2 sm:px-8 sm:pt-7 lg:pb-14">
        <OnboardingTopBar
          step={PROFILE_STEP.current}
          total={PROFILE_STEP.total}
          percent={PROFILE_STEP.percent}
          backHref="/onboarding/path"
          backLabel={PROFILE_COPY.backLabel}
        />

        <div className="mt-2 flex flex-col gap-1 lg:mt-9 lg:gap-2">
          <h1 className="text-[28px] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink lg:text-[38px] lg:leading-[1.1] lg:tracking-[-0.03em]">
            {PROFILE_COPY.title}
          </h1>
          <p className="text-small text-muted lg:hidden">
            {PROFILE_COPY.mobileLead}
          </p>
          <p className="hidden text-lead lg:block">
            {PROFILE_COPY.desktopLead}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-4 lg:mt-6 lg:flex-row lg:items-start lg:gap-6">
          <div className="flex min-w-0 flex-1 flex-col gap-4 lg:gap-5">
            <ProfileSkillsCard
              activeSkills={activeSkills}
              skillRows={skillRows}
              customSkills={customSkills}
              compactLayout={compactLayout}
              error={errors.skills}
              onToggleSkill={handleToggleSkill}
              onLevelChange={handleLevelChange}
              onAddSkill={handleAddSkill}
            />

            <ProfileProofCard
              proofInput={proofInput}
              proofUrl={proofUrl}
              proofTitle={proofTitle}
              error={errors.proofUrl}
              onInputChange={handleProofInputChange}
              onAdd={handleAddProof}
            />

            <ProfileDetailsCard
              headline={headline}
              availability={availability}
              errors={errors}
              onHeadlineChange={handleHeadlineChange}
              onAvailabilityChange={handleAvailabilityChange}
            />
          </div>

          <ProfileLivePreview
            name={displayName}
            initials={initials}
            locationLabel={locationLabel}
            usesEthiopianFlag={usesEthiopianFlag}
            headline={headline}
            skills={skillRows}
            languageLabels={languageLabels}
            onBack={handleBack}
            onSave={handleSave}
          />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 px-4 pb-6 pt-3 lg:hidden">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex h-[54px] w-full items-center justify-center rounded-[14px] bg-blue px-7 text-[16px] font-bold text-white transition-colors hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {PROFILE_COPY.save}
        </button>
      </div>
    </main>
  );
}
