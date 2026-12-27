'use client';

import { cn } from '@/lib/cn';

import {
  MAX_AVAILABILITY_LENGTH,
  MAX_HEADLINE_LENGTH,
  PROFILE_COPY,
} from '../profile-data';
import type { ProfileFieldErrors } from '../validation';

const inputBaseClass =
  'block h-12 w-full rounded-[12px] border bg-white px-3.5 text-[15px] text-ink placeholder:text-muted transition-colors focus:outline-none focus:ring-1';

export function ProfileDetailsCard({
  headline,
  availability,
  errors,
  onHeadlineChange,
  onAvailabilityChange,
}: {
  headline: string;
  availability: string;
  errors: ProfileFieldErrors;
  onHeadlineChange: (value: string) => void;
  onAvailabilityChange: (value: string) => void;
}) {
  return (
    <section
      aria-label="Profile headline and availability"
      className="glass flex flex-col gap-2 rounded-[20px] p-4 lg:grid lg:grid-cols-2 lg:gap-5 lg:rounded-[24px] lg:p-6"
    >
      <div className="hidden lg:block">
        <label
          htmlFor="onboarding-headline"
          className="mb-1.5 block text-[13px] font-bold text-ink"
        >
          {PROFILE_COPY.headlineLabel}
        </label>
        <input
          id="onboarding-headline"
          name="headline"
          type="text"
          autoComplete="off"
          value={headline}
          maxLength={MAX_HEADLINE_LENGTH}
          aria-invalid={errors.headline ? true : undefined}
          aria-describedby={
            errors.headline ? 'onboarding-headline-error' : undefined
          }
          onChange={(event) => onHeadlineChange(event.target.value)}
          className={cn(
            inputBaseClass,
            errors.headline
              ? 'border-orange-text focus:border-orange-text focus:ring-orange-text'
              : 'border-line focus:border-blue focus:ring-blue'
          )}
        />
        {errors.headline ? (
          <p
            id="onboarding-headline-error"
            role="alert"
            className="mt-1.5 text-xs leading-[1.5] text-orange-text"
          >
            {errors.headline}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 lg:block">
        <label
          htmlFor="onboarding-availability"
          className="mb-1.5 block text-[13px] font-bold text-ink"
        >
          {PROFILE_COPY.availabilityLabel}
        </label>
        <input
          id="onboarding-availability"
          name="availability"
          type="text"
          autoComplete="off"
          value={availability}
          maxLength={MAX_AVAILABILITY_LENGTH}
          aria-invalid={errors.availability ? true : undefined}
          aria-describedby={
            errors.availability ? 'onboarding-availability-error' : undefined
          }
          onChange={(event) => onAvailabilityChange(event.target.value)}
          className={cn(
            inputBaseClass,
            errors.availability
              ? 'border-orange-text focus:border-orange-text focus:ring-orange-text'
              : 'border-line focus:border-blue focus:ring-blue'
          )}
        />
        {errors.availability ? (
          <p
            id="onboarding-availability-error"
            role="alert"
            className="mt-1.5 text-xs leading-[1.5] text-orange-text"
          >
            {errors.availability}
          </p>
        ) : null}
      </div>
    </section>
  );
}
