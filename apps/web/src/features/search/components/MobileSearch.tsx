'use client';

import { Icon } from '@/components/ui';
import { MobileTabBar } from '@/features/app-shell/MobileTabBar';

import {
  SEARCH_COPY,
  type SearchCategoryFilter,
  type SearchFilterGroupKey,
  type SearchFilters,
  type SearchPod,
} from '../search-data';
import { MobileFilterSheet } from './MobileFilterSheet';
import { MobileSearchCard } from './MobileSearchCard';
import { extendChipHitArea, optionChipClasses } from './SearchChip';

export function MobileSearch({
  query,
  pods,
  resultCount,
  hasMore,
  filters,
  filterCount,
  sheetOpen,
  onQueryChange,
  onSearchSubmit,
  onLoadMore,
  onOpenSheet,
  onCloseSheet,
  onResetAll,
  onResetFilters,
  onCategoryChange,
  onToggleChip,
}: {
  query: string;
  pods: SearchPod[];
  resultCount: number;
  hasMore: boolean;
  filters: SearchFilters;
  filterCount: number;
  sheetOpen: boolean;
  onQueryChange: (value: string) => void;
  onSearchSubmit: () => void;
  onLoadMore: () => void;
  onOpenSheet: () => void;
  onCloseSheet: () => void;
  onResetAll: () => void;
  onResetFilters: () => void;
  onCategoryChange: (category: SearchCategoryFilter) => void;
  onToggleChip: (group: SearchFilterGroupKey, chip: string) => void;
}) {
  return (
    <>
      <div aria-hidden="true" className="h-[60px] shrink-0" />
      <header className="fixed inset-x-0 top-0 z-[2] flex h-[60px] items-center bg-background px-4">
        <form
          role="search"
          aria-label="Search Pods"
          onSubmit={(event) => {
            event.preventDefault();
            onSearchSubmit();
          }}
          className="flex w-full items-center"
        >
          <label className="flex h-[46px] w-full items-center gap-2 rounded-[14px] border border-line bg-white px-[14px] focus-within:border-blue focus-within:ring-1 focus-within:ring-blue">
            <Icon name="search" size={16} className="text-muted" />
            <input
              type="text"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              aria-label={SEARCH_COPY.mobileSearchLabel}
              autoComplete="off"
              className="min-w-0 w-full flex-1 border-0 bg-transparent px-0.5 py-px text-[15px] font-normal leading-[1.5] text-black outline-none placeholder:text-muted"
            />
          </label>
        </form>
      </header>

      <div
        className={
          sheetOpen
            ? 'relative z-[1] flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 pb-[100px]'
            : 'relative z-[1] flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pb-[100px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        }
      >
        <div className="flex items-center justify-between gap-3">
          <span
            aria-live="polite"
            className="text-[13.5px] leading-[1.5] text-muted"
          >
            {SEARCH_COPY.resultCount(resultCount)}
          </span>

          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            onClick={onOpenSheet}
            className={optionChipClasses('neutral', extendChipHitArea)}
          >
            <Icon name="filter" size={16} />
            {SEARCH_COPY.mobileFilterLabel} · {filterCount}
          </button>
        </div>

        {pods.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-[18px] border border-line bg-white p-6 text-center shadow-card">
            <h2 className="text-[17px] font-bold leading-[1.3] text-ink">
              {SEARCH_COPY.emptyTitle}
            </h2>
            <p className="text-[13.5px] leading-[1.5] text-muted">
              {SEARCH_COPY.emptyBody}
            </p>
            <button
              type="button"
              onClick={onResetAll}
              className="inline-flex h-11 items-center justify-center rounded-[12px] border border-line bg-white px-4 text-[13.5px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {SEARCH_COPY.emptyAction}
            </button>
          </div>
        ) : (
          pods.map((pod) => <MobileSearchCard key={pod.id} pod={pod} />)
        )}

        {hasMore ? (
          <button
            type="button"
            onClick={onLoadMore}
            className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-[12px] border border-line bg-white px-5 text-[13.5px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
          >
            {SEARCH_COPY.loadMore}
          </button>
        ) : null}
      </div>

      {!sheetOpen ? <MobileTabBar active="search" /> : null}

      {sheetOpen ? (
        <MobileFilterSheet
          filters={filters}
          resultCount={resultCount}
          onClose={onCloseSheet}
          onReset={onResetFilters}
          onCategoryChange={onCategoryChange}
          onToggleChip={onToggleChip}
        />
      ) : null}
    </>
  );
}
