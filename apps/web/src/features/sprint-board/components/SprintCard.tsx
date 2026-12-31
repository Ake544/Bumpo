'use client';

import { useRef, useState } from 'react';
import type {
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
} from 'react';

import { Avatar, ProgressBar, Tag } from '@/components/ui';
import { cn } from '@/lib/cn';

import type { SprintCard as SprintCardModel } from '../sprint-board-data';

const SWIPE_THRESHOLD = 56;
const SWIPE_MAX_OFFSET = 96;

export function SprintCard({
  card,
  variant,
  onMoveForward,
}: {
  card: SprintCardModel;
  variant: 'desktop' | 'mobile';
  onMoveForward?: () => void;
}) {
  const isMobile = variant === 'mobile';
  const canSwipe = isMobile && card.column !== 'done' && Boolean(onMoveForward);

  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const gestureRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    axis: 'none' | 'horizontal' | 'vertical';
  } | null>(null);

  function resetGesture() {
    gestureRef.current = null;
    setDragging(false);
    setDragOffset(0);
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLElement>) {
    if (!canSwipe) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    gestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      axis: 'none',
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;

    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;
    if (gesture.axis === 'none') {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      gesture.axis =
        Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical';
    }
    if (gesture.axis === 'horizontal') {
      setDragOffset(Math.max(0, Math.min(dx, SWIPE_MAX_OFFSET)));
    }
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLElement>) {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const shouldMove =
      gesture.axis === 'horizontal' && dragOffset >= SWIPE_THRESHOLD;
    resetGesture();
    if (shouldMove) onMoveForward?.();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (!canSwipe) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onMoveForward?.();
    }
  }

  const rowClasses = cn(
    'flex flex-col gap-2 rounded-[14px] border bg-white',
    isMobile ? 'p-4' : 'p-[14px]',
    card.highlighted ? 'border-blue' : 'border-line',
    canSwipe &&
      "touch-pan-y select-none transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2",
    canSwipe && (dragging ? 'cursor-grabbing' : 'cursor-grab')
  );

  return (
    <article
      data-sprint-card={card.id}
      data-sprint-view={variant}
      data-sprint-column={card.column}
      data-sprint-highlighted={card.highlighted ? 'true' : 'false'}
      tabIndex={canSwipe ? 0 : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={resetGesture}
      onLostPointerCapture={resetGesture}
      onKeyDown={handleKeyDown}
      onDragStart={(event) => event.preventDefault()}
      style={
        dragOffset > 0 ? { transform: `translateX(${dragOffset}px)` } : undefined
      }
      className={rowClasses}
    >
      <span
        className={cn(
          'block font-bold leading-[1.5] text-ink',
          isMobile ? 'text-[15px]' : 'text-[13.5px]'
        )}
      >
        {card.title}
      </span>

      <div className="flex items-center justify-between">
        <Tag variant={card.tag.tone}>{card.tag.label}</Tag>
        {card.assignee ? (
          <Avatar
            initials={card.assignee.initials}
            tone={card.assignee.tone}
            size="sm"
          />
        ) : (
          <span className="text-[12px] leading-[1.5] text-muted">
            Unassigned
          </span>
        )}
      </div>

      {typeof card.progress === 'number' ? (
        <ProgressBar
          value={card.progress}
          label={`${card.title} progress`}
        />
      ) : null}

      {card.dueLabel ? (
        <span className="text-[12px] font-bold leading-[1.5] text-orange-text">
          {card.dueLabel}
        </span>
      ) : null}

      {canSwipe ? (
        <span className="sr-only">
          Swipe right or press the right arrow key to move this card forward.
        </span>
      ) : null}
    </article>
  );
}
