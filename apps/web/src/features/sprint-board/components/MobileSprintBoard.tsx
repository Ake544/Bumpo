'use client';

import Link from 'next/link';

import { Button, Icon, ProgressBar } from '@/components/ui';
import { cn } from '@/lib/cn';

import {
  SPRINT_COLUMNS,
  SPRINT_COPY,
  countSprintCards,
  type SprintCard as SprintCardModel,
  type SprintColumnKey,
} from '../sprint-board-data';
import { SprintBackdrop } from './SprintBackdrop';
import { SprintCard } from './SprintCard';

const iconButtonClasses =
  "relative inline-flex h-[38px] w-11 shrink-0 items-center justify-center rounded-[10px] border transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

export function MobileSprintBoard({
  podId,
  cards,
  activeColumn,
  shipped,
  onColumnChange,
  onMoveCardForward,
  onOpenAddCard,
  onToggleShipped,
}: {
  podId: string;
  cards: SprintCardModel[];
  activeColumn: SprintColumnKey;
  shipped: boolean;
  onColumnChange: (column: SprintColumnKey) => void;
  onMoveCardForward: (cardId: string) => void;
  onOpenAddCard: () => void;
  onToggleShipped: () => void;
}) {
  const activeCards = cards.filter((card) => card.column === activeColumn);

  return (
    <div
      data-sprint-board="mobile"
      className="relative mx-auto flex h-screen min-h-[844px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-ink lg:hidden"
    >
      <SprintBackdrop variant="mobile" />

      <header className="relative z-[2] flex h-[60px] shrink-0 items-center justify-between px-4">
        <Link
          href={`/pods/${encodeURIComponent(podId)}/workspace`}
          prefetch={false}
          aria-label={SPRINT_COPY.backLabel}
          className={cn(
            iconButtonClasses,
            'border-line bg-white text-ink hover:bg-background focus-visible:ring-blue'
          )}
        >
          <Icon name="chevron-left" size={20} />
        </Link>

        <h1 className="text-[15px] font-bold leading-[1.5] text-ink">
          {SPRINT_COPY.mobileHeading}
        </h1>

        <button
          type="button"
          aria-label={SPRINT_COPY.addCardLabel}
          onClick={onOpenAddCard}
          className={cn(
            iconButtonClasses,
            'border-transparent bg-orange text-ink hover:opacity-90 focus-visible:ring-ink'
          )}
        >
          <Icon name="plus" size={20} />
        </button>
      </header>

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 pb-[90px]">
        <section className="glass flex flex-col gap-2 rounded-[20px] p-4">
          <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
            {SPRINT_COPY.mobileSummary}
          </span>
          <div className="flex items-center gap-3">
            <ProgressBar
              value={SPRINT_COPY.progressValue}
              label={SPRINT_COPY.progressLabel}
              className="min-w-0 flex-1"
            />
            <span className="shrink-0 text-[12px] font-bold leading-[1.5] text-muted">
              {SPRINT_COPY.dayLabel}
            </span>
          </div>
        </section>

        <div
          role="group"
          aria-label={SPRINT_COPY.columnsLabel}
          className="seg-control self-stretch"
        >
          {SPRINT_COLUMNS.map((column) => {
            const isActive = column.key === activeColumn;
            return (
              <button
                key={column.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => onColumnChange(column.key)}
                className={cn(
                  "relative min-w-0 flex-1 whitespace-nowrap rounded-[10px] px-1 py-[9px] text-center text-[14px] font-bold leading-[1.5] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2",
                  isActive
                    ? 'bg-white text-ink shadow-[0_1px_3px_rgba(11,16,32,0.14)]'
                    : 'text-muted hover:text-ink'
                )}
              >
                {column.mobileLabel} {'\u00b7'}{' '}
                {countSprintCards(cards, column.key)}
              </button>
            );
          })}
        </div>

        <div
          data-sprint-mobile-cards={activeColumn}
          className="flex min-h-0 shrink flex-col gap-3 overflow-y-auto"
        >
          {activeCards.map((card) => (
            <SprintCard
              key={card.id}
              card={card}
              variant="mobile"
              onMoveForward={() => onMoveCardForward(card.id)}
            />
          ))}
          {activeCards.length === 0 ? (
            <p className="rounded-[14px] border border-dashed border-line bg-white/60 px-4 py-6 text-center text-[13.5px] leading-[1.5] text-muted">
              {SPRINT_COPY.emptyColumn}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2 rounded-[14px] bg-[#EEF0F6] p-3 text-[13.5px] leading-[1.5] text-ink">
          <Icon name="arrow-right" size={16} className="text-blue" />
          <span>{SPRINT_COPY.swipeHint}</span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-[4] px-4 pb-6 pt-3">
        <Button
          type="button"
          variant="dark"
          size="large"
          className="w-full"
          aria-pressed={shipped}
          onClick={onToggleShipped}
        >
          {shipped
            ? SPRINT_COPY.markedShippedMobile
            : SPRINT_COPY.markShippedMobile}
        </Button>
      </div>
    </div>
  );
}
