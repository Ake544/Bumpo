import Link from 'next/link';

import { BrandMark, Icon } from '@/components/ui';
import { MobileTabBar } from '@/features/app-shell/MobileTabBar';

import {
  MOBILE_QUICK_FILTERS,
  type BuilderConnectionState,
  type FeedBuilder,
  type FeedPod,
  type FeedView,
  type MobileQuickFilter,
} from '../feed-data';
import { FeedChipButton } from './FeedChipButton';
import { FeedEmptyState } from './FeedEmptyState';
import { FeedSegmented } from './FeedSegmented';
import {
  MobileBigPodCard,
  MobileBuilderCard,
  MobileCompactPodCard,
} from './MobileFeedCards';

export type MobileEmptyState = {
  title: string;
  body: string;
  actionLabel: string;
  onAction: () => void;
};

export function MobileFeed({
  view,
  onViewChange,
  pods,
  builders,
  quickFilter,
  onQuickFilterChange,
  connections,
  onCycleConnect,
  emptyState,
}: {
  view: FeedView;
  onViewChange: (view: FeedView) => void;
  pods: FeedPod[];
  builders: FeedBuilder[];
  quickFilter: MobileQuickFilter;
  onQuickFilterChange: (filter: MobileQuickFilter) => void;
  connections: Record<string, BuilderConnectionState>;
  onCycleConnect: (builderId: string) => void;
  emptyState: MobileEmptyState;
}) {
  const visiblePods = pods.slice(0, 2);

  return (
    <>
      <div aria-hidden="true" className="h-[60px] shrink-0" />
      <header className="fixed inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between bg-background px-4">
        <BrandMark
          href="/"
          size="sm"
          priority
          linkClassName="relative after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']"
        />

        <Link
          href="/notifications"
          aria-label="Notifications"
          className="relative inline-flex h-[38px] w-11 items-center justify-center rounded-[10px] border border-line bg-white text-ink transition-colors hover:bg-background after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          <Icon name="bell" size={20} />
          <span
            aria-hidden="true"
            className="absolute right-[9px] top-[8px] block h-[9px] w-[9px] rounded-full bg-orange"
          />
        </Link>
      </header>

      <div className="relative z-[1] flex flex-1 flex-col gap-3 px-4 pb-[100px]">
        <FeedSegmented view={view} onChange={onViewChange} stretch />

        {view === 'pods' ? (
          <>
            <div
              role="group"
              aria-label="Feed filters"
              className="-my-[9px] flex gap-2 overflow-x-auto py-[9px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {MOBILE_QUICK_FILTERS.map((filter) => {
                const active = quickFilter === filter;
                return (
                  <FeedChipButton
                    key={filter}
                    visual={active ? 'selected' : 'neutral'}
                    aria-pressed={active}
                    extendHitArea
                    onClick={() => onQuickFilterChange(filter)}
                  >
                    {filter}
                  </FeedChipButton>
                );
              })}
            </div>

            {visiblePods.length === 0 ? (
              <FeedEmptyState {...emptyState} />
            ) : (
              visiblePods.map((pod, index) =>
                index === 0 ? (
                  <MobileBigPodCard key={pod.id} pod={pod} />
                ) : (
                  <MobileCompactPodCard key={pod.id} pod={pod} />
                )
              )
            )}
          </>
        ) : builders.length === 0 ? (
          <FeedEmptyState {...emptyState} />
        ) : (
          builders.map((builder) => (
            <MobileBuilderCard
              key={builder.id}
              builder={builder}
              connection={connections[builder.id]}
              onCycleConnect={onCycleConnect}
            />
          ))
        )}
      </div>

      <MobileTabBar active="home" />
    </>
  );
}
