'use client';

import type { KeyboardEvent } from 'react';

import { cn } from '@/lib/cn';

export type NetworkSegmentItem<K extends string> = {
  key: K;
  label: string;
};

export function NetworkSegmented<K extends string>({
  items,
  active,
  onChange,
  ariaLabel,
  idPrefix,
  stretch = false,
}: {
  items: NetworkSegmentItem<K>[];
  active: K;
  onChange: (key: K) => void;
  ariaLabel: string;
  idPrefix: string;
  stretch?: boolean;
}) {
  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % items.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = items.length - 1;
    }
    if (nextIndex === null) return;

    event.preventDefault();
    const nextItem = items[nextIndex];
    if (!nextItem) return;
    onChange(nextItem.key);
    const nextButton = document.getElementById(
      `${idPrefix}-tab-${nextItem.key}`
    );
    nextButton?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn('seg-control', stretch ? 'flex w-full' : 'inline-flex')}
    >
      {items.map((item, index) => {
        const isActive = item.key === active;
        return (
          <button
            key={item.key}
            id={`${idPrefix}-tab-${item.key}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            data-network-tab={`${idPrefix}-${item.key}`}
            onClick={() => onChange(item.key)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "relative inline-flex items-center justify-center whitespace-nowrap rounded-[10px] px-[18px] py-[9px] text-[14px] font-bold leading-[1.5] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2",
              stretch && 'flex-1',
              isActive
                ? 'bg-white text-ink shadow-seg'
                : 'text-muted hover:text-ink'
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
