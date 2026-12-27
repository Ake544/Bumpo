'use client';

import { cn } from '@/lib/cn';

import {
  BASE_LANGUAGES,
  EXTRA_LANGUAGES,
  ONBOARDING_COPY,
} from '../data';

const languageChipBaseClass =
  "relative h-[26px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-2.5 text-xs font-bold transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 lg:after:h-full";

export function LanguageChipGroup({
  value,
  expanded,
  onToggle,
  onToggleExpanded,
}: {
  value: string[];
  expanded: boolean;
  onToggle: (code: string) => void;
  onToggleExpanded: () => void;
}) {
  const languages = [
    ...BASE_LANGUAGES,
    ...(expanded ? EXTRA_LANGUAGES : []),
  ];

  return (
    <div className="flex flex-wrap gap-x-2 gap-y-[18px] lg:gap-y-2">
      {languages.map((language, index) => {
        const selected = value.includes(language.code);
        const collapsesOnMobile = index >= 4 && !expanded;

        return (
          <button
            key={language.code}
            id={index === 0 ? 'onboarding-language-first' : undefined}
            type="button"
            aria-pressed={selected}
            onClick={() => onToggle(language.code)}
            className={cn(
              languageChipBaseClass,
              collapsesOnMobile ? 'hidden sm:inline-flex' : 'inline-flex',
              selected
                ? 'border-ink bg-ink text-white'
                : 'border-line bg-white text-ink-2 hover:border-blue-100 hover:text-ink'
            )}
          >
            {language.label}
          </button>
        );
      })}

      <button
        type="button"
        aria-expanded={expanded}
        onClick={onToggleExpanded}
        className={cn(
          languageChipBaseClass,
          'hidden sm:inline-flex',
          'border-line bg-white text-ink-2 hover:border-blue-100 hover:text-ink'
        )}
      >
        {expanded ? ONBOARDING_COPY.lessLabel : ONBOARDING_COPY.moreLabel}
      </button>
    </div>
  );
}
