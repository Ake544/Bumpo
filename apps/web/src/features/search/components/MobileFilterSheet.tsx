'use client';

import { cn } from '@/lib/cn';

import {
  SEARCH_CATEGORY_OPTIONS,
  SEARCH_COPY,
  SEARCH_MOBILE_FILTER_GROUPS,
  type SearchCategoryFilter,
  type SearchFilterGroupKey,
  type SearchFilters,
} from '../search-data';
import { getMultiChipVisual } from '../search-logic';
import { extendChipHitArea, optionChipClasses } from './SearchChip';

export function MobileFilterSheet({
  filters,
  resultCount,
  onClose,
  onReset,
  onCategoryChange,
  onToggleChip,
}: {
  filters: SearchFilters;
  resultCount: number;
  onClose: () => void;
  onReset: () => void;
  onCategoryChange: (category: SearchCategoryFilter) => void;
  onToggleChip: (group: SearchFilterGroupKey, chip: string) => void;
}) {
  return (
    <>
      <button
        type="button"
        aria-label="Close filters"
        onClick={onClose}
        className="absolute inset-0 z-[5] block cursor-default bg-ink/40 backdrop-blur-[8px]"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-filters-title"
        className="glass absolute inset-x-0 bottom-0 z-[6] max-h-[calc(100vh-24px)] overflow-y-auto rounded-t-[30px] border-white/80 bg-white/[0.92] px-5 pb-7 pt-3"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-4 h-[5px] w-[42px] rounded-[3px] bg-[#C3C9DA]"
        />

        <div className="mb-4 flex items-center justify-between">
          <h2
            id="mobile-filters-title"
            className="text-[17px] font-bold leading-[1.3] text-ink"
          >
            {SEARCH_COPY.filtersHeading}
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="relative inline-flex items-center rounded-sm text-[13.5px] font-bold leading-[1.5] text-blue transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:text-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
          >
            {SEARCH_COPY.reset}
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <span className="text-eyebrow text-muted">
              {SEARCH_COPY.filterLabels.category}
            </span>
            <div className="mt-2 flex flex-wrap gap-2">
              {SEARCH_CATEGORY_OPTIONS.map((option) => {
                const selected = filters.category === option;
                const visual = selected
                  ? 'selected'
                  : filters.category === 'All' && option === 'Creator'
                    ? 'recommended'
                    : 'neutral';
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onCategoryChange(option)}
                    className={optionChipClasses(visual, extendChipHitArea)}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {SEARCH_MOBILE_FILTER_GROUPS.map((group) => (
            <div key={group.key}>
              <span className="text-eyebrow text-muted">{group.label}</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.options.map((option) => {
                  const visual = getMultiChipVisual(filters, group.key, option);
                  const pressed = (
                    filters[group.key] as string[]
                  ).includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => onToggleChip(group.key, option)}
                      className={optionChipClasses(visual, extendChipHitArea)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className={cn(
            'mt-4 inline-flex h-[54px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border border-transparent bg-blue px-7 text-[16px] font-bold leading-[1.5] text-white transition-colors hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2'
          )}
        >
          {SEARCH_COPY.applyLabel(resultCount)}
        </button>
      </section>
    </>
  );
}
