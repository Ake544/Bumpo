'use client';

import { Button, ProgressBar, Tag } from '@/components/ui';
import { WebAppNav } from '@/features/app-shell/WebAppNav';
import { PodWorkspaceHeader } from '@/features/pod-workspace/components/PodWorkspaceHeader';
import type { PodWorkspace } from '@/features/pod-workspace/pod-workspace-data';

import {
  SPRINT_COLUMNS,
  SPRINT_COPY,
  countSprintCards,
  type SprintCard as SprintCardModel,
} from '../sprint-board-data';
import { SprintBackdrop } from './SprintBackdrop';
import { SprintCard } from './SprintCard';

export function DesktopSprintBoard({
  pod,
  cards,
  shipped,
  initials,
  navQuery,
  onNavQueryChange,
  onNavQuerySubmit,
  onInvite,
  onOpenAddCard,
  onToggleShipped,
}: {
  pod: PodWorkspace;
  cards: SprintCardModel[];
  shipped: boolean;
  initials: string;
  navQuery: string;
  onNavQueryChange: (value: string) => void;
  onNavQuerySubmit: (value: string) => void;
  onInvite: () => void;
  onOpenAddCard: () => void;
  onToggleShipped: () => void;
}) {
  return (
    <div
      data-sprint-board="desktop"
      className="relative z-[1] hidden min-h-[1000px] overflow-hidden lg:block"
    >
      <SprintBackdrop variant="desktop" />

      <WebAppNav
        active="pods"
        initials={initials}
        searchValue={navQuery}
        onSearchChange={onNavQueryChange}
        onSearchSubmit={onNavQuerySubmit}
      />

      <div className="container-page relative z-[1] pt-7">
        <PodWorkspaceHeader pod={pod} active="sprint" onInvite={onInvite} />
      </div>

      <div className="container-page relative z-[1] pb-12 pt-6">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h2 className="text-h3 text-ink [font-feature-settings:normal]">
              {SPRINT_COPY.desktopHeading}
            </h2>
            <div className="flex items-center gap-3">
              <ProgressBar
                value={SPRINT_COPY.progressValue}
                label={SPRINT_COPY.progressLabel}
                className="w-[260px]"
              />
              <span className="text-[13.5px] leading-[1.5] text-muted">
                {SPRINT_COPY.dayLabel}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button type="button" variant="light" onClick={onOpenAddCard}>
              {SPRINT_COPY.addCardDesktop}
            </Button>
            <Button
              type="button"
              variant="accent"
              aria-pressed={shipped}
              onClick={onToggleShipped}
            >
              {shipped ? SPRINT_COPY.markedShipped : SPRINT_COPY.markShipped}
            </Button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 items-start gap-5">
          {SPRINT_COLUMNS.map((column) => {
            const columnCards = cards.filter(
              (card) => card.column === column.key
            );
            return (
              <section
                key={column.key}
                data-sprint-column-section={column.key}
                className="flex flex-col gap-3 rounded-[18px] border border-[rgba(255,255,255,0.85)] bg-[rgba(255,255,255,0.6)] p-[14px] backdrop-blur-[14px]"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-bold leading-[1.5] text-ink">
                    {column.desktopLabel}{' '}
                    <span className="text-muted">
                      {'\u00b7'} {countSprintCards(cards, column.key)}
                    </span>
                  </h3>
                  <Tag variant={column.countTone}>
                    {countSprintCards(cards, column.key)}
                  </Tag>
                </div>

                {columnCards.map((card) => (
                  <SprintCard key={card.id} card={card} variant="desktop" />
                ))}
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
