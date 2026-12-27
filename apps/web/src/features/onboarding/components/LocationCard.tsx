'use client';

import { useEffect, useState } from 'react';

import { Badge, Flag, Icon, Input, Select } from '@/components/ui';

import {
  COMPACT_COUNTRY_OPTIONS,
  COUNTRY_OPTIONS,
  findCountry,
  getDefaultCountry,
  MAX_CITY_LENGTH,
  ONBOARDING_COPY,
} from '../data';
import type { LocationFieldErrors } from '../validation';
import { LanguageChipGroup } from './LanguageChipGroup';

export function LocationCard({
  countryCode,
  city,
  languages,
  errors,
  onCountryChange,
  onCityChange,
  onLanguageToggle,
}: {
  countryCode: string;
  city: string;
  languages: string[];
  errors: LocationFieldErrors;
  onCountryChange: (code: string) => void;
  onCityChange: (city: string) => void;
  onLanguageToggle: (code: string) => void;
}) {
  const [languagesExpanded, setLanguagesExpanded] = useState(false);
  const [compactLayout, setCompactLayout] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 639px)').matches
  );
  const country = findCountry(countryCode) ?? getDefaultCountry();
  const badgeLabel = city.trim() || country.name;
  const moreLabel = languagesExpanded
    ? ONBOARDING_COPY.lessLabel
    : ONBOARDING_COPY.moreLabel;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 639px)');
    const handleChange = (event: MediaQueryListEvent) =>
      setCompactLayout(event.matches);

    setCompactLayout(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <section
      aria-label="Location and languages"
      className="glass mx-auto mt-4 w-full max-w-[920px] rounded-[20px] p-4 sm:mt-8 sm:rounded-[24px] sm:p-6"
    >
      <div className="grid grid-cols-2 gap-x-2.5 gap-y-3 sm:gap-5 lg:grid-cols-[1fr_1fr_1.4fr] lg:items-start">
        <Select
          id="onboarding-country"
          name="countryCode"
          autoComplete="country"
          label={
            <>
              <span className="sm:hidden">{ONBOARDING_COPY.countryLabelShort}</span>
              <span className="hidden sm:inline">{ONBOARDING_COPY.countryLabel}</span>
            </>
          }
          options={compactLayout ? COMPACT_COUNTRY_OPTIONS : COUNTRY_OPTIONS}
          value={countryCode}
          error={errors.country}
          onChange={(event) => onCountryChange(event.target.value)}
          required
        />

        <Input
          id="onboarding-city"
          name="city"
          label={ONBOARDING_COPY.cityLabel}
          autoComplete="address-level2"
          placeholder={ONBOARDING_COPY.cityPlaceholder}
          value={city}
          maxLength={MAX_CITY_LENGTH}
          error={errors.city}
          className="text-[15px]"
          onChange={(event) => onCityChange(event.target.value)}
        />

        <div className="col-span-2 lg:col-span-1">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span
              id="onboarding-languages-label"
              className="block text-[13px] font-bold text-ink"
            >
              <span className="lg:hidden">
                {ONBOARDING_COPY.languagesLabelShort}
              </span>
              <span className="hidden lg:inline">
                {ONBOARDING_COPY.languagesLabel}
              </span>
            </span>
            <button
              type="button"
              aria-expanded={languagesExpanded}
              onClick={() => setLanguagesExpanded((previous) => !previous)}
              className="relative inline-flex items-center rounded-sm text-xs font-bold leading-[1.5] text-blue after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 sm:hidden"
            >
              {moreLabel}
            </button>
          </div>

          <div
            role="group"
            aria-labelledby="onboarding-languages-label"
            aria-describedby={
              errors.languages ? 'onboarding-languages-error' : undefined
            }
          >
            <LanguageChipGroup
              value={languages}
              expanded={languagesExpanded}
              onToggle={onLanguageToggle}
              onToggleExpanded={() =>
                setLanguagesExpanded((previous) => !previous)
              }
            />
          </div>

          {errors.languages ? (
            <p
              id="onboarding-languages-error"
              role="alert"
              className="mt-1.5 text-xs leading-[1.5] text-orange-text"
            >
              {errors.languages}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 hidden flex-wrap items-center gap-2 sm:flex">
        <Badge
          variant="grey"
          size="tag"
          className="gap-1.5 whitespace-nowrap px-2.5 font-bold"
        >
          {country.usesEthiopianFlag ? (
            <Flag />
          ) : (
            <Icon name="pin" size={12} className="text-muted" />
          )}
          {badgeLabel}
        </Badge>
        <span className="text-xs leading-[1.5] text-muted">
          {ONBOARDING_COPY.badgeNote}
        </span>
      </div>
    </section>
  );
}
