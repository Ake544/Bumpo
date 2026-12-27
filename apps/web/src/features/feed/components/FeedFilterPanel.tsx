import { Fragment } from 'react';

import {
  FEED_COPY,
  FILTER_GROUPS,
  RECOMMENDED_FILTERS,
  type FilterCategory,
  type FilterGroupKey,
  type FeedFilters,
} from '../feed-data';
import { FeedChipButton } from './FeedChipButton';

type MultiFilterGroup = Exclude<FilterGroupKey, 'category'>;

export function FeedFilterPanel({
  filters,
  onCategoryChange,
  onToggleChip,
  onReset,
}: {
  filters: FeedFilters;
  onCategoryChange: (category: FilterCategory) => void;
  onToggleChip: (group: MultiFilterGroup, chip: string) => void;
  onReset: () => void;
}) {
  return (
    <aside
      aria-label="Filters"
      className="glass hidden w-[260px] shrink-0 flex-col gap-4 rounded-[20px] p-5 lg:flex"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[17px] font-bold leading-[1.3] text-ink">
          {FEED_COPY.filtersHeading}
        </h2>
        <button
          type="button"
          onClick={onReset}
          className="relative inline-flex items-center rounded-sm text-[13.5px] font-bold leading-[1.5] text-blue transition-colors hover:text-blue-dark after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {FEED_COPY.reset}
        </button>
      </div>

      {FILTER_GROUPS.map((group, index) => {
        const groupKey = group.key;
        return (
          <Fragment key={groupKey}>
            {index > 0 ? (
              <span
                aria-hidden="true"
                className="block h-px w-full bg-line"
              />
            ) : null}

            <div
              role="group"
              aria-labelledby={`feed-filter-${groupKey}`}
              className="flex flex-col gap-2"
            >
              <span
                id={`feed-filter-${groupKey}`}
                className="text-eyebrow text-muted"
              >
                {group.label}
              </span>

              <div className="flex flex-wrap gap-2">
                {group.chips.map((chip) => {
                  if (groupKey === 'category') {
                    const active = filters.category === chip;
                    return (
                      <FeedChipButton
                        key={chip}
                        visual={active ? 'selected' : 'neutral'}
                        aria-pressed={active}
                        onClick={() =>
                          onCategoryChange(chip as FilterCategory)
                        }
                      >
                        {chip}
                      </FeedChipButton>
                    );
                  }

                  const selected = filters[groupKey] as string[];
                  const active = selected.includes(chip);
                  const recommended =
                    selected.length === 0 &&
                    (
                      RECOMMENDED_FILTERS[groupKey] as readonly string[]
                    ).includes(chip);

                  return (
                    <FeedChipButton
                      key={chip}
                      visual={
                        active
                          ? 'selected'
                          : recommended
                            ? 'recommended'
                            : 'neutral'
                      }
                      aria-pressed={active}
                      onClick={() => onToggleChip(groupKey, chip)}
                    >
                      {chip}
                    </FeedChipButton>
                  );
                })}
              </div>
            </div>
          </Fragment>
        );
      })}
    </aside>
  );
}
