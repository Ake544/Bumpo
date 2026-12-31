'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import { DesktopNotifications } from './components/DesktopNotifications';
import { MobileNotifications } from './components/MobileNotifications';
import { readUserInitials } from './notifications-actions';
import {
  NOTIFICATION_ITEMS,
  NOTIFICATIONS_COPY,
  type NotificationFilterKey,
  type NotificationItem,
} from './notifications-data';

export function NotificationsPage() {
  const router = useRouter();

  const [ready, setReady] = useState(false);
  const [initials, setInitials] = useState('HT');
  const [items, setItems] = useState<NotificationItem[]>(NOTIFICATION_ITEMS);
  const [activeFilter, setActiveFilter] =
    useState<NotificationFilterKey>('all');
  const [navQuery, setNavQuery] = useState('');
  const [liveMessage, setLiveMessage] = useState('');

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/login');
      return;
    }

    setInitials(readUserInitials(readOnboardingDraft()?.fullName));
    setReady(true);
  }, [router]);

  const hasUnread = items.some((item) => item.unread);

  function handleMarkAllRead() {
    if (!hasUnread) return;
    setItems((current) =>
      current.map((item) =>
        item.unread ? { ...item, unread: false } : item
      )
    );
    setLiveMessage(NOTIFICATIONS_COPY.markedAllRead);
  }

  function handleNavQuerySubmit(value: string) {
    const next = value.trim();
    if (!next) return;
    setNavQuery('');
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink">
      {ready ? (
        <>
          <DesktopNotifications
            items={items}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            hasUnread={hasUnread}
            onMarkAllRead={handleMarkAllRead}
            initials={initials}
            navQuery={navQuery}
            onNavQueryChange={setNavQuery}
            onNavQuerySubmit={handleNavQuerySubmit}
          />
          <MobileNotifications
            items={items}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            hasUnread={hasUnread}
            onMarkAllRead={handleMarkAllRead}
          />
        </>
      ) : (
        <p role="status" className="sr-only">
          {NOTIFICATIONS_COPY.loadingLabel}
        </p>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </p>
    </main>
  );
}
