import { Icon } from '@/components/ui';

import { SEARCH_COPY } from '../search-data';

export function SearchEmptyState({
  onReset,
}: {
  onReset: () => void;
}) {
  return (
    <div className="mt-4 flex flex-col items-center gap-3 rounded-[18px] border border-line bg-white p-10 text-center shadow-card">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-blue-50 text-blue">
        <Icon name="search" size={20} />
      </span>
      <h2 className="text-[17px] font-bold leading-[1.3] text-ink">
        {SEARCH_COPY.emptyTitle}
      </h2>
      <p className="max-w-[420px] text-[13.5px] leading-[1.5] text-muted">
        {SEARCH_COPY.emptyBody}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-1 inline-flex h-[38px] items-center justify-center whitespace-nowrap rounded-[10px] border border-line bg-white px-[14px] text-[13.5px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
      >
        {SEARCH_COPY.emptyAction}
      </button>
    </div>
  );
}
