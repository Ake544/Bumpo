'use client';

import { cn } from '@/lib/cn';

import type {
  NotificationFilter,
  NotificationFilterKey,
  NotificationVariant,
} from '../notifications-data';

const chipBaseClasses =
  'inline-flex items-center whitespace-nowrap rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2';

const chipVariantClasses: Record<NotificationVariant, string> = {
  desktop: 'h-[34px] px-3.5 text-[13px] font-semibold leading-[1.5]',
  mobile:
    "relative h-[26px] px-2.5 text-[12px] font-bold leading-[1.5] after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']",
};

const chipStateClasses = {
  selected: 'border-ink bg-ink text-white',
  idle: 'border-line bg-white text-ink-2 hover:border-blue-100 hover:text-ink',
} as const;

export function NotificationFilters({
  filters,
  active,
  onChange,
  variant,
}: {
  filters: NotificationFilter[];
  active: NotificationFilterKey;
  onChange: (key: NotificationFilterKey) => void;
  variant: NotificationVariant;
}) {
  return (
    <>
      {filters.map((filter) => {
        const isActive = filter.key === active;
        return (
          <button
            key={filter.key}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter.key)}
            className={cn(
              chipBaseClasses,
              chipVariantClasses[variant],
              isActive ? chipStateClasses.selected : chipStateClasses.idle
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </>
  );
}
