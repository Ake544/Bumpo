'use client';

import { cn } from '@/lib/cn';

import {
  getProofDisplayUrl,
  getShortProofTitle,
  PROFILE_COPY,
} from '../profile-data';

export function ProfileProofCard({
  proofInput,
  proofUrl,
  proofTitle,
  error,
  onInputChange,
  onAdd,
}: {
  proofInput: string;
  proofUrl: string;
  proofTitle: string;
  error?: string;
  onInputChange: (value: string) => void;
  onAdd: () => void;
}) {
  const errorId = 'onboarding-proof-url-error';

  return (
    <section
      aria-labelledby="onboarding-proof-heading"
      className="glass flex flex-col gap-3 rounded-[20px] p-4 lg:gap-4 lg:rounded-[24px] lg:p-6"
    >
      <h2
        id="onboarding-proof-heading"
        className="text-[15px] font-bold leading-[1.5] text-ink lg:text-[17px] lg:leading-[1.3]"
      >
        {PROFILE_COPY.proofHeading}
      </h2>

      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          onAdd();
        }}
        className="flex flex-col"
      >
        <label
          htmlFor="onboarding-proof-url"
          className="mb-1.5 hidden text-[13px] font-bold text-ink lg:block"
        >
          {PROFILE_COPY.proofLabel}
        </label>

        <div className="flex items-center gap-2">
          <input
            id="onboarding-proof-url"
            name="proofUrl"
            type="text"
            inputMode="url"
            autoComplete="url"
            spellCheck={false}
            aria-label="Proof-of-work link"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            placeholder="https://"
            value={proofInput}
            onChange={(event) => onInputChange(event.target.value)}
            className={cn(
              'block h-11 min-w-0 flex-1 rounded-[12px] border bg-white px-3.5 text-[15px] text-ink placeholder:text-muted transition-colors focus:outline-none focus:ring-1 lg:h-12',
              error
                ? 'border-orange-text focus:border-orange-text focus:ring-orange-text'
                : 'border-line focus:border-blue focus:ring-blue'
            )}
          />
          <button
            type="submit"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-[10px] border border-transparent bg-blue px-3.5 text-[13.5px] font-bold text-white transition-colors hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 lg:h-[46px] lg:rounded-[12px] lg:px-5 lg:text-[15px]"
          >
            {PROFILE_COPY.proofAdd}
          </button>
        </div>

        {error ? (
          <p
            id={errorId}
            role="alert"
            className="mt-1.5 text-xs leading-[1.5] text-orange-text"
          >
            {error}
          </p>
        ) : null}
      </form>

      {proofUrl ? (
        <div className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-2.5 lg:gap-4 lg:p-3.5">
          <div
            aria-hidden="true"
            className="relative h-12 w-[72px] shrink-0 overflow-hidden rounded-[14px] bg-ink lg:h-[72px] lg:w-[120px]"
          >
            <span className="absolute left-[23px] top-[11px] block h-[26px] w-[26px] rounded-full bg-orange lg:left-[35px] lg:h-[50px] lg:w-[50px]" />
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-[13.5px] font-bold leading-[1.5] text-ink lg:hidden">
              {getShortProofTitle(proofTitle)}
            </span>
            <span className="hidden truncate text-[15px] font-bold leading-[1.5] text-ink lg:block">
              {proofTitle}
            </span>
            <span className="truncate text-xs leading-[1.5] text-muted lg:hidden">
              {PROFILE_COPY.proofChecked}
            </span>
            <span className="hidden truncate text-small text-muted lg:block">
              {getProofDisplayUrl(proofUrl)}
            </span>
          </div>

          <span className="hidden h-[26px] shrink-0 items-center rounded-full bg-green-50 px-2.5 text-xs font-bold leading-none text-green lg:inline-flex">
            {PROFILE_COPY.proofChecked}
          </span>
        </div>
      ) : null}
    </section>
  );
}
