'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

import { WebAppNav } from '@/features/app-shell/WebAppNav';
import { hasAuthSession } from '@/features/auth/storage';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import { MobileSearch } from './components/MobileSearch';
import { SearchBackdrop } from './components/SearchBackdrop';
import { SearchEmptyState } from './components/SearchEmptyState';
import { SearchFilterBar } from './components/SearchFilterBar';
import { SearchPanel } from './components/SearchPanel';
import { SearchPodCard } from './components/SearchPodCard';
import {
  DEFAULT_SEARCH_FILTERS,
  SEARCH_COPY,
  SEARCH_DEFAULT_QUERY,
  SEARCH_PODS,
  SEARCH_RESULTS_PAGE_SIZE,
  type SearchCategoryFilter,
  type SearchFilterGroupKey,
  type SearchFilters,
  type SearchSort,
} from './search-data';
import {
  countActiveFilters,
  deriveUnderstoodChips,
  searchPods,
  toggleAddisAbabaFilter,
  toggleMultiFilterChip,
} from './search-logic';

function createBaseFilters(): SearchFilters {
  return {
    ...DEFAULT_SEARCH_FILTERS,
    location: [],
    language: [],
    compensation: [],
    time: [],
  };
}

function readInitialSearchQuery(): string {
  if (typeof window === 'undefined') return SEARCH_DEFAULT_QUERY.desktop;

  const fromUrl = new URLSearchParams(window.location.search).get('q')?.trim();
  if (fromUrl) return fromUrl;

  return window.matchMedia('(max-width: 1023px)').matches
    ? SEARCH_DEFAULT_QUERY.mobile
    : SEARCH_DEFAULT_QUERY.desktop;
}

function getInitials(): string {
  const draft = readOnboardingDraft();
  const fullName = draft?.fullName?.trim();
  if (fullName) {
    const initials = fullName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
    if (initials) return initials;
  }
  return 'HT';
}

export function SearchPage() {
  const router = useRouter();

  const [ready, setReady] = useState(false);
  const [initials, setInitials] = useState('HT');
  const [queryInput, setQueryInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [navQuery, setNavQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilters>(createBaseFilters);
  const [sort, setSort] = useState<SearchSort>('best');
  const [desktopVisible, setDesktopVisible] = useState<number>(
    SEARCH_RESULTS_PAGE_SIZE.desktop
  );
  const [mobileVisible, setMobileVisible] = useState<number>(
    SEARCH_RESULTS_PAGE_SIZE.mobile
  );
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/login');
      return;
    }

    const initialQuery = readInitialSearchQuery();
    setQueryInput(initialQuery);
    setAppliedQuery(initialQuery);
    setInitials(getInitials());
    setReady(true);
  }, [router]);

  useEffect(() => {
    if (!sheetOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSheetOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [sheetOpen]);

  const understoodChips = useMemo(
    () => deriveUnderstoodChips(appliedQuery),
    [appliedQuery]
  );

  const desktopMatchedPods = useMemo(
    () =>
      searchPods({
        pods: SEARCH_PODS,
        query: appliedQuery,
        filters,
        sort,
      }),
    [appliedQuery, filters, sort]
  );

  const mobileMatchedPods = useMemo(
    () =>
      searchPods({
        pods: SEARCH_PODS,
        query: appliedQuery,
        filters,
        sort,
      }),
    [appliedQuery, filters, sort]
  );

  const desktopPods = desktopMatchedPods.slice(0, desktopVisible);
  const mobilePods = mobileMatchedPods.slice(0, mobileVisible);
  const filterCount = countActiveFilters(filters);

  function syncUrlQuery(nextQuery: string) {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (nextQuery) {
      url.searchParams.set('q', nextQuery);
    } else {
      url.searchParams.delete('q');
    }
    window.history.replaceState(null, '', url.toString());
  }

  function applySearch(nextValue: string) {
    const nextQuery = nextValue.trim();
    setQueryInput(nextQuery);
    setAppliedQuery(nextQuery);
    setDesktopVisible(SEARCH_RESULTS_PAGE_SIZE.desktop);
    setMobileVisible(SEARCH_RESULTS_PAGE_SIZE.mobile);
    syncUrlQuery(nextQuery);
  }

  function handleCategoryChange(category: SearchCategoryFilter) {
    setFilters((previous) => ({ ...previous, category }));
    setDesktopVisible(SEARCH_RESULTS_PAGE_SIZE.desktop);
    setMobileVisible(SEARCH_RESULTS_PAGE_SIZE.mobile);
  }

  function handleToggleChip(group: SearchFilterGroupKey, chip: string) {
    setFilters((previous) => toggleMultiFilterChip(previous, group, chip));
    setDesktopVisible(SEARCH_RESULTS_PAGE_SIZE.desktop);
    setMobileVisible(SEARCH_RESULTS_PAGE_SIZE.mobile);
  }

  function handleToggleLocation() {
    setFilters((previous) => toggleAddisAbabaFilter(previous));
    setDesktopVisible(SEARCH_RESULTS_PAGE_SIZE.desktop);
    setMobileVisible(SEARCH_RESULTS_PAGE_SIZE.mobile);
  }

  function handleSortChange(nextSort: SearchSort) {
    setSort(nextSort);
    setDesktopVisible(SEARCH_RESULTS_PAGE_SIZE.desktop);
  }

  function handleResetFilters() {
    setFilters(createBaseFilters());
    setDesktopVisible(SEARCH_RESULTS_PAGE_SIZE.desktop);
    setMobileVisible(SEARCH_RESULTS_PAGE_SIZE.mobile);
  }

  function handleResetAll() {
    const baseQuery =
      typeof window !== 'undefined' &&
      window.matchMedia('(max-width: 1023px)').matches
        ? SEARCH_DEFAULT_QUERY.mobile
        : SEARCH_DEFAULT_QUERY.desktop;
    setFilters(createBaseFilters());
    setSort('best');
    setDesktopVisible(SEARCH_RESULTS_PAGE_SIZE.desktop);
    setMobileVisible(SEARCH_RESULTS_PAGE_SIZE.mobile);
    applySearch(baseQuery);
  }

  function handleNavSearchSubmit() {
    const next = navQuery.trim();
    if (!next) return;
    setNavQuery('');
    applySearch(next);
  }

  if (!ready) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[1300px]">
        <SearchBackdrop />
        <p role="status" className="sr-only">
          {SEARCH_COPY.loadingLabel}
        </p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[1300px]">
      <SearchBackdrop />

      <div className="relative z-[1] hidden lg:block">
        <WebAppNav
          active="discover"
          initials={initials}
          searchValue={navQuery}
          onSearchChange={setNavQuery}
          onSearchSubmit={handleNavSearchSubmit}
        />

        <div className="container-page pb-16 pt-9">
          <SearchPanel
            query={queryInput}
            understoodChips={understoodChips}
            onQueryChange={setQueryInput}
            onSubmit={() => applySearch(queryInput)}
          />

          <SearchFilterBar
            filters={filters}
            sort={sort}
            resultCount={desktopMatchedPods.length}
            onCategoryChange={handleCategoryChange}
            onToggleChip={handleToggleChip}
            onToggleLocation={handleToggleLocation}
            onSortChange={handleSortChange}
          />

          {desktopMatchedPods.length === 0 ? (
            <SearchEmptyState onReset={handleResetAll} />
          ) : (
            <div
              aria-label="Search results"
              className="mt-4 grid grid-cols-3 gap-5"
            >
              {desktopPods.map((pod) => (
                <SearchPodCard key={pod.id} pod={pod} />
              ))}
            </div>
          )}

          {desktopPods.length < desktopMatchedPods.length ? (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  setDesktopVisible(
                    (count) => count + SEARCH_RESULTS_PAGE_SIZE.desktop
                  )
                }
                className="inline-flex h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-[12px] border border-line bg-white px-5 text-[15px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
              >
                {SEARCH_COPY.loadMore}
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <div className="relative z-[1] flex h-screen flex-col overflow-hidden bg-background lg:hidden">
        <MobileSearch
          query={queryInput}
          pods={mobilePods}
          resultCount={mobileMatchedPods.length}
          hasMore={mobileVisible < mobileMatchedPods.length}
          filters={filters}
          filterCount={filterCount}
          sheetOpen={sheetOpen}
          onQueryChange={setQueryInput}
          onSearchSubmit={() => applySearch(queryInput)}
          onLoadMore={() =>
            setMobileVisible(
              (count) => count + SEARCH_RESULTS_PAGE_SIZE.mobile
            )
          }
          onOpenSheet={() => setSheetOpen(true)}
          onCloseSheet={() => setSheetOpen(false)}
          onResetAll={handleResetAll}
          onResetFilters={handleResetFilters}
          onCategoryChange={handleCategoryChange}
          onToggleChip={handleToggleChip}
        />
      </div>
    </main>
  );
}
