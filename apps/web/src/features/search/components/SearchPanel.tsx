import { Icon, Tag } from '@/components/ui';

import { SEARCH_COPY } from '../search-data';

export function SearchPanel({
  query,
  understoodChips,
  onQueryChange,
  onSubmit,
}: {
  query: string;
  understoodChips: string[];
  onQueryChange: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <form
      role="search"
      aria-label="Search Pods"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="glass flex flex-col gap-4 rounded-[24px] p-6"
    >
      <div className="flex items-center gap-3">
        <label className="flex h-[58px] min-w-0 flex-1 items-center gap-3 rounded-[16px] border border-line bg-white px-[18px] focus-within:border-blue focus-within:ring-1 focus-within:ring-blue">
          <Icon name="search" size={20} className="text-muted" />
          <input
            type="text"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-label={SEARCH_COPY.searchLabel}
            autoComplete="off"
            className="min-w-0 flex-1 border-0 bg-transparent px-0 py-px text-[17px] font-normal leading-[1.5] text-black outline-none placeholder:text-muted"
          />
        </label>

        <button
          type="submit"
          className="inline-flex h-[54px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[14px] border border-transparent bg-blue px-7 text-[16px] font-bold leading-[1.5] text-white transition-colors hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {SEARCH_COPY.searchButton}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 text-eyebrow text-muted">
          {SEARCH_COPY.understoodLabel}
        </span>

        {understoodChips.map((chip) => (
          <Tag key={chip} variant="blue">
            {chip}
          </Tag>
        ))}

        <span className="text-[12px] leading-[1.5] text-muted">
          {understoodChips.length > 0
            ? SEARCH_COPY.understoodNote
            : SEARCH_COPY.understoodHint}
        </span>
      </div>
    </form>
  );
}
