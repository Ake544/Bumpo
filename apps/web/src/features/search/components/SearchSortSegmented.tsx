import { Icon } from '@/components/ui';

import { SEARCH_COPY, type SearchSort } from '../search-data';

const OPTIONS: Array<{ value: SearchSort; label: string }> = [
  { value: 'best', label: SEARCH_COPY.sortBest },
  { value: 'newest', label: SEARCH_COPY.sortNewest },
];

export function SearchSortSegmented({
  value,
  onChange,
}: {
  value: SearchSort;
  onChange: (value: SearchSort) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Sort results"
      className="inline-flex gap-0.5 rounded-[13px] bg-[#E7EAF3] p-1"
    >
      {OPTIONS.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={
              active
                ? 'inline-flex items-center justify-center whitespace-nowrap rounded-[10px] bg-white px-[18px] py-[9px] text-[14px] font-bold leading-[1.5] text-ink shadow-seg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2'
                : 'inline-flex items-center justify-center whitespace-nowrap rounded-[10px] px-[18px] py-[9px] text-[14px] font-bold leading-[1.5] text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2'
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function SearchPanelIcon() {
  return <Icon name="search" size={16} className="text-muted" />;
}
