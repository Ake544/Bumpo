'use client';

import Link from 'next/link';

import { Icon } from '@/components/ui';

import {
  MOBILE_NOTIFICATION_FILTERS,
  NOTIFICATIONS_COPY,
  filterNotificationItems,
  type NotificationFilterKey,
  type NotificationItem,
} from '../notifications-data';
import { NotificationFilters } from './NotificationFilters';
import { NotificationList } from './NotificationList';
import { NotificationsBackdrop } from './NotificationsBackdrop';

const backButtonClasses =
  "relative inline-flex h-[38px] w-11 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white text-ink transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2";

const readAllButtonClasses =
  "relative text-[13.5px] font-bold leading-[1.5] text-blue transition-colors after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] hover:text-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 disabled:cursor-default disabled:text-muted";

export function MobileNotifications({
  items,
  activeFilter,
  onFilterChange,
  hasUnread,
  onMarkAllRead,
}: {
  items: NotificationItem[];
  activeFilter: NotificationFilterKey;
  onFilterChange: (key: NotificationFilterKey) => void;
  hasUnread: boolean;
  onMarkAllRead: () => void;
}) {
  const visibleItems = filterNotificationItems(items, activeFilter);

  return (
    <div
      data-notifications="mobile"
      className="relative mx-auto flex h-screen min-h-[844px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-ink lg:hidden"
    >
      <NotificationsBackdrop variant="mobile" />

      <header className="relative z-[2] flex h-[60px] shrink-0 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <Link
            href={NOTIFICATIONS_COPY.backHref}
            prefetch={false}
            aria-label={NOTIFICATIONS_COPY.backLabel}
            className={backButtonClasses}
          >
            <Icon name="chevron-left" size={20} />
          </Link>
          <h1 className="text-h3 text-ink">{NOTIFICATIONS_COPY.mobileTitle}</h1>
        </div>

        <button
          type="button"
          onClick={onMarkAllRead}
          disabled={!hasUnread}
          className={readAllButtonClasses}
        >
          {NOTIFICATIONS_COPY.markAllReadMobile}
        </button>
      </header>

      <div className="relative z-[3] flex min-h-0 flex-1 flex-col overflow-hidden px-4">
        <div
          role="group"
          aria-label={NOTIFICATIONS_COPY.filtersLabelMobile}
          className="relative z-10 flex items-center gap-2"
        >
          <NotificationFilters
            filters={MOBILE_NOTIFICATION_FILTERS}
            active={activeFilter}
            onChange={onFilterChange}
            variant="mobile"
          />
        </div>

        <NotificationList items={visibleItems} variant="mobile" />
      </div>
    </div>
  );
}
