'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';
import {
  isBuilderPath,
  parseBuilderPath,
  readOnboardingDraft,
  updateOnboardingDraft,
  type BuilderPath,
} from '@/lib/onboarding-draft';

import { OnboardingBackdrop } from './components/OnboardingBackdrop';
import { OnboardingTopBar } from './components/OnboardingTopBar';
import { LocationCard } from './components/LocationCard';
import { PathCard } from './components/PathCard';
import { SelectedPathBanner } from './components/SelectedPathBanner';
import {
  cleanLanguageSelection,
  DEFAULT_LANGUAGES,
  findCountry,
  getDefaultCountry,
  ONBOARDING_COPY,
  PATH_OPTIONS,
} from './data';
import { validateLocation, type LocationFieldErrors } from './validation';

function focusElement(id: string) {
  window.requestAnimationFrame(() => {
    document.getElementById(id)?.focus();
  });
}

export function OnboardingPathPage({
  initialPath,
}: {
  initialPath?: BuilderPath;
}) {
  const router = useRouter();

  const [ready, setReady] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [countryCode, setCountryCode] = useState(getDefaultCountry().code);
  const [city, setCity] = useState(getDefaultCountry().defaultCity);
  const [languages, setLanguages] = useState<string[]>([...DEFAULT_LANGUAGES]);
  const [selectedPath, setSelectedPath] = useState<BuilderPath | null>(
    initialPath ?? null
  );
  const [pathChooserOpen, setPathChooserOpen] = useState(false);
  const [errors, setErrors] = useState<LocationFieldErrors>({});

  useEffect(() => {
    const queryPath = parseBuilderPath(
      new URLSearchParams(window.location.search).get('path')
    );
    const requestedPath = queryPath ?? initialPath;

    if (!hasAuthSession()) {
      router.replace(
        requestedPath ? `/auth/signup?path=${requestedPath}` : '/auth/signup'
      );
      return;
    }

    const draft = readOnboardingDraft();
    const nextCountry = findCountry(draft?.countryCode) ?? getDefaultCountry();
    const savedCity = draft?.city?.trim();
    const savedLanguages = cleanLanguageSelection(draft?.languages);
    const storedPath = isBuilderPath(draft?.path) ? draft.path : null;

    setFirstName(draft?.fullName?.trim().split(/\s+/)[0] ?? '');
    setCountryCode(nextCountry.code);
    setCity(savedCity || nextCountry.defaultCity);
    setLanguages(
      savedLanguages.length > 0 ? savedLanguages : [...DEFAULT_LANGUAGES]
    );
    setSelectedPath(requestedPath ?? storedPath);
    setReady(true);
  }, [initialPath, router]);

  function handleCountryChange(nextCode: string) {
    const nextCountry = findCountry(nextCode);
    setCountryCode(nextCode);
    setCity(nextCountry?.defaultCity ?? '');
    setErrors((previous) => ({
      ...previous,
      country: undefined,
      city: undefined,
    }));
  }

  function handleCityChange(nextCity: string) {
    setCity(nextCity);
    setErrors((previous) =>
      previous.city ? { ...previous, city: undefined } : previous
    );
  }

  function handleLanguageToggle(code: string) {
    setLanguages((previous) =>
      previous.includes(code)
        ? previous.filter((language) => language !== code)
        : [...previous, code]
    );
    setErrors((previous) =>
      previous.languages ? { ...previous, languages: undefined } : previous
    );
  }

  function savePathSelection(path: BuilderPath): boolean {
    const nextErrors = validateLocation({ countryCode, city, languages });
    setErrors(nextErrors);

    if (nextErrors.country) {
      focusElement('onboarding-country');
      return false;
    }

    if (nextErrors.languages) {
      focusElement('onboarding-language-first');
      return false;
    }

    if (nextErrors.city) {
      focusElement('onboarding-city');
      return false;
    }

    updateOnboardingDraft({
      countryCode,
      city: city.trim() || undefined,
      languages,
      path,
    });
    setSelectedPath(path);

    return true;
  }

  function handlePathSelect(path: BuilderPath): boolean {
    return savePathSelection(path);
  }

  const selectedOption =
    PATH_OPTIONS.find((option) => option.path === selectedPath) ?? null;

  function handleContinue(): void {
    if (!selectedOption) return;
    if (savePathSelection(selectedOption.path)) {
      router.push(selectedOption.href);
    }
  }

  if (!ready) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-background text-ink">
        <OnboardingBackdrop />
        <p role="status" className="sr-only">
          {ONBOARDING_COPY.loadingLabel}
        </p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink">
      <OnboardingBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 pb-16 pt-2 sm:px-8 sm:pb-14 sm:pt-7">
        <OnboardingTopBar />

        <div className="mt-2 flex flex-col items-start gap-1 sm:mt-12 sm:items-center sm:gap-2 sm:text-center">
          <h1 className="text-[28px] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[38px] sm:leading-[1.1] sm:tracking-[-0.03em]">
            <span className="hidden sm:inline">
              Welcome{firstName ? `, ${firstName}` : ''}.{' '}
            </span>
            {ONBOARDING_COPY.titleQuestion}
          </h1>
          <p className="text-small text-muted sm:hidden">
            {ONBOARDING_COPY.mobileLead}
          </p>
          <p className="hidden max-w-[620px] text-lead sm:block">
            {ONBOARDING_COPY.desktopLead}
          </p>
        </div>

        <LocationCard
          countryCode={countryCode}
          city={city}
          languages={languages}
          errors={errors}
          onCountryChange={handleCountryChange}
          onCityChange={handleCityChange}
          onLanguageToggle={handleLanguageToggle}
        />

        {selectedOption && !pathChooserOpen ? (
          <SelectedPathBanner
            option={selectedOption}
            onChange={() => setPathChooserOpen(true)}
            onContinue={handleContinue}
          />
        ) : (
          <div className="mx-auto mt-4 flex w-full max-w-[920px] flex-col gap-4 sm:mt-8 sm:gap-5">
            {selectedOption ? (
              <div className="flex items-center justify-between gap-3">
                <p className="text-eyebrow text-muted sm:hidden">
                  {ONBOARDING_COPY.pathEyebrow}
                </p>
                <button
                  type="button"
                  onClick={() => setPathChooserOpen(false)}
                  className="ml-auto inline-flex min-h-11 items-center rounded-sm px-1 text-small font-bold text-muted underline-offset-4 hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
                >
                  Keep current path
                </button>
              </div>
            ) : (
              <p className="text-eyebrow text-muted sm:hidden">
                {ONBOARDING_COPY.pathEyebrow}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {PATH_OPTIONS.map((option) => (
                <PathCard
                  key={option.path}
                  option={option}
                  selected={selectedPath === option.path}
                  onSelect={handlePathSelect}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
