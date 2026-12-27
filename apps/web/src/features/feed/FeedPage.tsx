'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

import { WebAppNav } from '@/features/app-shell/WebAppNav';
import { hasAuthSession } from '@/features/auth/storage';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import { FeedBackdrop } from './components/FeedBackdrop';
import { FeedBuilderCard } from './components/FeedBuilderCard';
import { FeedEmptyState } from './components/FeedEmptyState';
import { FeedFilterPanel } from './components/FeedFilterPanel';
import { FeedPodCard } from './components/FeedPodCard';
import { FeedRail } from './components/FeedRail';
import { FeedSegmented } from './components/FeedSegmented';
import { MobileFeed, type MobileEmptyState } from './components/MobileFeed';
import {
  DEFAULT_FILTERS,
  FEED_BUILDERS,
  FEED_COPY,
  FEED_PODS,
  type BuilderConnectionState,
  type FeedFilters,
  type FeedView,
  type FilterCategory,
  type FilterGroupKey,
  type MobileQuickFilter,
} from './feed-data';
import {
  builderMatchesSearch,
  getFeedIdentity,
  nextConnectionState,
  podMatchesFilters,
  podMatchesQuickFilter,
  podMatchesSearch,
} from './feed-logic';
import {
  readBuilderConnections,
  readSavedPods,
  writeBuilderConnections,
  writeSavedPods,
  type BuilderConnections,
} from './feed-storage';

type MultiFilterGroup = Exclude<FilterGroupKey, 'category'>;

function createDefaultFilters(): FeedFilters {
  return {
    ...DEFAULT_FILTERS,
    location: [],
    language: [],
    compensation: [],
    time: [],
  };
}

export function FeedPage() {
  const router = useRouter();

  const [ready, setReady] = useState(false);
  const [identity, setIdentity] = useState(() =>
    getFeedIdentity(null)
  );
  const [view, setView] = useState<FeedView>('pods');
  const [filters, setFilters] = useState<FeedFilters>(createDefaultFilters);
  const [query, setQuery] = useState('');
  const [quickFilter, setQuickFilter] = useState<MobileQuickFilter>('For you');
  const [savedPods, setSavedPods] = useState<string[]>([]);
  const [connections, setConnections] = useState<BuilderConnections>({});

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/login');
      return;
    }

    setIdentity(getFeedIdentity(readOnboardingDraft()));
    setSavedPods(readSavedPods());
    setConnections(readBuilderConnections());
    setReady(true);
  }, [router]);

  const filteredPods = useMemo(
    () =>
      FEED_PODS.filter(
        (pod) =>
          podMatchesFilters(pod, filters) && podMatchesSearch(pod, query)
      ),
    [filters, query]
  );

  const mobilePods = useMemo(
    () =>
      FEED_PODS.filter(
        (pod) =>
          podMatchesQuickFilter(pod, quickFilter) &&
          podMatchesSearch(pod, query)
      ),
    [quickFilter, query]
  );

  const filteredBuilders = useMemo(
    () => FEED_BUILDERS.filter((builder) => builderMatchesSearch(builder, query)),
    [query]
  );

  const savedSet = useMemo(() => new Set(savedPods), [savedPods]);

  function handleCategoryChange(category: FilterCategory) {
    setFilters((previous) => ({ ...previous, category }));
  }

  function handleToggleChip(group: MultiFilterGroup, chip: string) {
    setFilters((previous) => {
      const current = previous[group] as string[];
      const nextList = current.includes(chip)
        ? current.filter((item) => item !== chip)
        : [...current, chip];
      return { ...previous, [group]: nextList } as FeedFilters;
    });
  }

  function handleResetFilters() {
    setFilters(createDefaultFilters());
  }

  function handleClearSearch() {
    setQuery('');
  }

  function handleToggleSaved(podId: string) {
    const next = savedPods.includes(podId)
      ? savedPods.filter((id) => id !== podId)
      : [...savedPods, podId];
    setSavedPods(next);
    writeSavedPods(next);
  }

  function handleCycleConnect(builderId: string) {
    const nextState = nextConnectionState(connections[builderId]);
    const next: Record<string, BuilderConnectionState> = { ...connections };
    if (nextState) {
      next[builderId] = nextState;
    } else {
      delete next[builderId];
    }
    setConnections(next);
    writeBuilderConnections(next);
  }

  const hasQuery = query.trim().length > 0;

  const podEmptyState = hasQuery
    ? {
        title: FEED_COPY.noPodSearchTitle,
        body: FEED_COPY.noPodSearchBody,
        actionLabel: FEED_COPY.emptyActionClear,
        onAction: handleClearSearch,
      }
    : {
        title: FEED_COPY.noPodResultsTitle,
        body: FEED_COPY.noPodResultsBody,
        actionLabel: FEED_COPY.emptyActionReset,
        onAction: handleResetFilters,
      };

  const builderEmptyState: MobileEmptyState = {
    title: FEED_COPY.noBuilderSearchTitle,
    body: FEED_COPY.noBuilderSearchBody,
    actionLabel: FEED_COPY.emptyActionClear,
    onAction: handleClearSearch,
  };

  if (!ready) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-background text-ink">
        <FeedBackdrop />
        <p role="status" className="sr-only">
          {FEED_COPY.loadingLabel}
        </p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink">
      <FeedBackdrop />

      <div className="relative z-[1] hidden lg:block">
        <WebAppNav
          active="discover"
          initials={identity.initials}
          searchValue={query}
          onSearchChange={setQuery}
          onSearchSubmit={(value) => {
            const next = value.trim();
            if (next) router.push(`/search?q=${encodeURIComponent(next)}`);
          }}
        />

        <div className="container-page pb-16 pt-10">
          <div className="flex items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <h1 className="text-h2 text-ink">
                {FEED_COPY.greetingTime}, {identity.greetingName}
              </h1>
              <p className="text-[15px] leading-[1.5] text-muted">
                {FEED_COPY.subtitle(identity.city)}
              </p>
            </div>

            <FeedSegmented view={view} onChange={setView} />
          </div>

          <div className="mt-6 flex items-start gap-6">
            {view === 'pods' ? (
              <>
                <FeedFilterPanel
                  filters={filters}
                  onCategoryChange={handleCategoryChange}
                  onToggleChip={handleToggleChip}
                  onReset={handleResetFilters}
                />

                <section
                  aria-label="For You Pods"
                  className="flex min-w-0 flex-1 flex-col gap-4"
                >
                  {filteredPods.length === 0 ? (
                    <FeedEmptyState {...podEmptyState} />
                  ) : (
                    filteredPods.map((pod) => (
                      <FeedPodCard
                        key={pod.id}
                        pod={pod}
                        saved={savedSet.has(pod.id)}
                        onToggleSave={handleToggleSaved}
                      />
                    ))
                  )}
                </section>
              </>
            ) : (
              <section
                aria-label="Builders to meet"
                className="flex min-w-0 flex-1 flex-col gap-4"
              >
                {filteredBuilders.length === 0 ? (
                  <FeedEmptyState {...builderEmptyState} />
                ) : (
                  filteredBuilders.map((builder) => (
                    <FeedBuilderCard
                      key={builder.id}
                      builder={builder}
                      connection={connections[builder.id]}
                      onCycleConnect={handleCycleConnect}
                    />
                  ))
                )}
              </section>
            )}

            <FeedRail
              connections={connections}
              onCycleConnect={handleCycleConnect}
            />
          </div>
        </div>
      </div>

      <div className="relative z-[1] flex min-h-screen flex-col lg:hidden">
        <MobileFeed
          view={view}
          onViewChange={setView}
          pods={mobilePods}
          builders={filteredBuilders}
          quickFilter={quickFilter}
          onQuickFilterChange={setQuickFilter}
          connections={connections}
          onCycleConnect={handleCycleConnect}
          emptyState={view === 'pods' ? podEmptyState : builderEmptyState}
        />
      </div>
    </main>
  );
}
