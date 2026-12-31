import { Fragment } from 'react';

import { cn } from '@/lib/cn';

import {
  NOTIFICATIONS_COPY,
  groupNotificationItems,
  type NotificationItem,
  type NotificationVariant,
} from '../notifications-data';
import { NotificationRow } from './NotificationRow';

export function NotificationList({
  items,
  variant,
}: {
  items: NotificationItem[];
  variant: NotificationVariant;
}) {
  const groups = groupNotificationItems(items, variant);

  if (groups.length === 0) {
    return (
      <div
        data-notification-empty
        className={cn(
          'flex flex-col items-center gap-1 text-center text-muted',
          variant === 'mobile' ? 'px-4 py-8' : 'py-10'
        )}
      >
        <span className="text-[15px] font-bold leading-[1.5] text-ink">
          {NOTIFICATIONS_COPY.emptyTitle}
        </span>
        <span className="text-[13.5px] leading-[1.5]">
          {NOTIFICATIONS_COPY.emptyBody}
        </span>
      </div>
    );
  }

  return (
    <>
      {groups.map((group, groupIndex) => (
        <Fragment key={group.key}>
          <span
            data-notification-section={group.key}
            className={cn(
              'block text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-muted',
              variant === 'desktop' && groupIndex > 0 && 'mt-2'
            )}
          >
            {group.label}
          </span>
          {group.items.map((item) => (
            <NotificationRow key={item.id} item={item} variant={variant} />
          ))}
        </Fragment>
      ))}
    </>
  );
}
