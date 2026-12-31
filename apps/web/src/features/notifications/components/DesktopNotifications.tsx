'use client';

import { WebAppNav } from '@/features/app-shell/WebAppNav';

import {
  DESKTOP_NOTIFICATION_FILTERS,
  NOTIFICATIONS_COPY,
  filterNotificationItems,
  type NotificationFilterKey,
  type NotificationItem,
} from '../notifications-data';
import { NotificationFilters } from './NotificationFilters';
import { NotificationList } from './NotificationList';
import { NotificationsBackdrop } from './NotificationsBackdrop';

const markAllButtonClasses =
  "relative text-[13.5px] font-bold leading-[1.5] text-blue transition-colors after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] hover:text-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 disabled:cursor-default disabled:text-muted";

export function DesktopNotifications({
  items,
  activeFilter,
  onFilterChange,
  hasUnread,
  onMarkAllRead,
  initials,
  navQuery,
  onNavQueryChange,
  onNavQuerySubmit,
}: {
  items: NotificationItem[];
  activeFilter: NotificationFilterKey;
  onFilterChange: (key: NotificationFilterKey) => void;
  hasUnread: boolean;
  onMarkAllRead: () => void;
  initials: string;
  navQuery: string;
  onNavQueryChange: (value: string) => void;
  onNavQuerySubmit: (value: string) => void;
}) {
  const visibleItems = filterNotificationItems(items, activeFilter);

  return (
    <div
      data-notifications="desktop"
      className="relative z-[1] hidden min-h-[900px] overflow-hidden lg:block"
    >
      <NotificationsBackdrop variant="desktop" />

      <WebAppNav
        active={null}
        initials={initials}
        searchValue={navQuery}
        onSearchChange={onNavQueryChange}
        onSearchSubmit={onNavQuerySubmit}
      />

      <div className="relative z-[1] mx-auto w-full max-w-[860px] px-8 pb-16 pt-9">
        <div className="flex items-center justify-between">
          <h1 className="text-h2 text-ink">{NOTIFICATIONS_COPY.title}</h1>
          <button
            type="button"
            onClick={onMarkAllRead}
            disabled={!hasUnread}
            className={markAllButtonClasses}
          >
            {NOTIFICATIONS_COPY.markAllRead}
          </button>
        </div>

        <div
          role="group"
          aria-label={NOTIFICATIONS_COPY.filtersLabel}
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          <NotificationFilters
            filters={DESKTOP_NOTIFICATION_FILTERS}
            active={activeFilter}
            onChange={onFilterChange}
            variant="desktop"
          />
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <NotificationList items={visibleItems} variant="desktop" />
        </div>
      </div>
    </div>
  );
}
