import type { Metadata } from 'next';

import { NotificationsPage } from '@/features/notifications/NotificationsPage';

export const metadata: Metadata = {
  title: 'Notifications \u00b7 Bumpo',
  description:
    'Review applications, Pod matches, messages and sprint updates in one place on Bumpo.',
};

export default function NotificationsRoute() {
  return <NotificationsPage />;
}
