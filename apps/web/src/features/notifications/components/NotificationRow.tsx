import Link from 'next/link';

import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

import type {
  NotificationItem,
  NotificationTone,
  NotificationVariant,
} from '../notifications-data';

const toneClasses: Record<NotificationTone, string> = {
  blue: 'bg-blue-50 text-blue',
  orange: 'bg-orange-50 text-orange-text',
  green: 'bg-green-50 text-green',
  ink: 'bg-ink text-white',
};

const actionVariantClasses = {
  primary: 'border-transparent bg-blue text-white hover:bg-blue-dark',
  light: 'border-line bg-white text-ink hover:bg-background',
} as const;

export function NotificationRow({
  item,
  variant,
}: {
  item: NotificationItem;
  variant: NotificationVariant;
}) {
  const copy = variant === 'mobile' ? item.mobile : item.desktop;
  const rowClasses = cn(
    'flex items-start gap-3 rounded-[16px] border px-4 py-[14px]',
    item.unread
      ? 'border-blue-100 bg-blue-50'
      : 'border-line bg-white'
  );

  return (
    <div
      data-notification-row={item.id}
      data-unread={item.unread ? 'true' : 'false'}
      className={rowClasses}
    >
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]',
          toneClasses[item.tone]
        )}
      >
        <Icon name={item.icon} size={20} />
      </span>

      <div className="flex min-w-0 flex-1 flex-col">
        <span
          className={cn(
            'block font-bold leading-[1.5] text-ink',
            variant === 'mobile' ? 'text-[13.5px]' : 'text-[15px]'
          )}
        >
          {copy.title}
        </span>
        <span
          className={cn(
            'block leading-[1.5] text-muted',
            variant === 'mobile' ? 'text-[12px]' : 'text-[13.5px]'
          )}
        >
          {copy.subtitle}
        </span>
      </div>

      {variant === 'desktop' && item.action ? (
        <Link
          href={item.action.href}
          aria-label={`${item.action.label} \u00b7 ${item.desktop.title}`}
          className={cn(
            'inline-flex h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border px-3.5 text-[13.5px] font-bold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
            actionVariantClasses[item.action.variant]
          )}
        >
          {item.action.label}
        </Link>
      ) : null}

      {variant === 'desktop' && item.timestamp ? (
        <span className="shrink-0 text-[12px] leading-[1.5] text-muted">
          {item.timestamp}
        </span>
      ) : null}
    </div>
  );
}
