'use client';

import type { KeyboardEvent } from 'react';

import { cn } from '@/lib/cn';

import type { ProfileTab } from '../profile-data';

export function ProfileTabs<K extends string>({
  tabs,
  active,
  onChange,
  ariaLabel,
  idPrefix,
}: {
  tabs: ProfileTab<K>[];
  active: K;
  onChange: (key: K) => void;
  ariaLabel: string;
  idPrefix: string;
}) {
  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }
    if (nextIndex === null) return;

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    onChange(nextTab.key);
    const nextButton = document.getElementById(
      `${idPrefix}-tab-${nextTab.key}`
    );
    nextButton?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex gap-1 border-b border-line"
    >
      {tabs.map((tab, index) => {
        const isActive = tab.key === active;
        return (
          <button
            key={tab.key}
            id={`${idPrefix}-tab-${tab.key}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`${idPrefix}-panel-${tab.key}`}
            tabIndex={isActive ? 0 : -1}
            data-profile-tab={`${idPrefix}-${tab.key}`}
            onClick={() => onChange(tab.key)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              'relative -mb-px whitespace-nowrap rounded-t-[8px] border-b-2 px-4 py-[13px] text-[14.5px] font-bold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
              isActive
                ? 'border-blue text-blue'
                : 'border-transparent text-muted hover:text-ink'
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
