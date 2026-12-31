import type { IconName } from '@/components/ui';

export type NotificationFilterKey =
  | 'all'
  | 'applications'
  | 'messages'
  | 'matches'
  | 'sprint';

export type NotificationCategory =
  | Exclude<NotificationFilterKey, 'all'>
  | 'pods';

export type NotificationSectionKey = 'today' | 'earlier';

export type NotificationTone = 'blue' | 'orange' | 'green' | 'ink';

export type NotificationVariant = 'desktop' | 'mobile';

export type NotificationFilter = {
  key: NotificationFilterKey;
  label: string;
};

export type NotificationItem = {
  id: string;
  category: NotificationCategory;
  section: NotificationSectionKey;
  icon: IconName;
  tone: NotificationTone;
  unread: boolean;
  placement: 'both' | 'desktop';
  desktop: {
    title: string;
    subtitle: string;
  };
  mobile: {
    title: string;
    subtitle: string;
  };
  action?: {
    label: string;
    href: string;
    variant: 'primary' | 'light';
  };
  timestamp?: string;
  /** Optional ordering for the mobile list where it differs from desktop. */
  mobileOrder?: number;
};

export type NotificationGroup = {
  key: NotificationSectionKey;
  label: string;
  items: NotificationItem[];
};

export const NOTIFICATIONS_COPY = {
  title: 'Notifications',
  mobileTitle: 'Alerts',
  markAllRead: 'Mark all as read',
  markAllReadMobile: 'Read all',
  loadingLabel: 'Loading notifications',
  markedAllRead: 'All notifications marked as read.',
  emptyTitle: 'Nothing here yet',
  emptyBody: 'Try another filter.',
  filtersLabel: 'Filter notifications',
  filtersLabelMobile: 'Filter alerts',
  backLabel: 'Back',
  backHref: '/feed',
} as const;

export const DESKTOP_NOTIFICATION_FILTERS: NotificationFilter[] = [
  { key: 'all', label: 'All' },
  { key: 'applications', label: 'Applications' },
  { key: 'messages', label: 'Messages' },
  { key: 'matches', label: 'Matches' },
  { key: 'sprint', label: 'Sprint' },
];

export const MOBILE_NOTIFICATION_FILTERS: NotificationFilter[] = [
  { key: 'all', label: 'All' },
  { key: 'applications', label: 'Applications' },
  { key: 'matches', label: 'Matches' },
  { key: 'sprint', label: 'Sprint' },
];

export const NOTIFICATION_SECTIONS: Array<{
  key: NotificationSectionKey;
  label: string;
}> = [
  { key: 'today', label: 'Today' },
  { key: 'earlier', label: 'Earlier' },
];

export const NOTIFICATION_ITEMS: NotificationItem[] = [
  {
    id: 'application-hana',
    category: 'applications',
    section: 'today',
    icon: 'person',
    tone: 'orange',
    unread: true,
    placement: 'both',
    desktop: {
      title: 'New application: Hana Tadesse',
      subtitle: 'Applied as Short-form editor in FaceCut',
    },
    mobile: {
      title: 'New application: Hana Tadesse',
      subtitle: 'Short-form editor in FaceCut',
    },
    action: {
      label: 'Review',
      href: '/pods/facecut/applications',
      variant: 'primary',
    },
  },
  {
    id: 'accepted-kuraz-kids',
    category: 'applications',
    section: 'today',
    icon: 'check',
    tone: 'green',
    unread: true,
    placement: 'both',
    desktop: {
      title: 'You were accepted to Kuraz Kids as Editor',
      subtitle: 'You were added to the Pod group chat',
    },
    mobile: {
      title: 'You joined Kuraz Kids as Editor',
      subtitle: 'Tap to open the group',
    },
    action: {
      label: 'Open group',
      href: '/pods/kuraz-kids/group-chat',
      variant: 'primary',
    },
  },
  {
    id: 'match-habesha',
    category: 'matches',
    section: 'today',
    icon: 'search',
    tone: 'blue',
    unread: true,
    placement: 'both',
    desktop: {
      title: 'New Pod matches you at 96%',
      subtitle:
        'Habesha Facts: a history channel \u00b7 needs a documentary editor',
    },
    mobile: {
      title: 'New Pod matches you at 96%',
      subtitle: 'Habesha Facts needs a documentary editor',
    },
    action: {
      label: 'View',
      href: '/pods/habesha-facts',
      variant: 'light',
    },
  },
  {
    id: 'message-facecut',
    category: 'messages',
    section: 'earlier',
    icon: 'chat',
    tone: 'ink',
    unread: false,
    placement: 'both',
    desktop: {
      title: 'New message in FaceCut group',
      subtitle: 'Abel: I can record voice on Friday',
    },
    mobile: {
      title: 'New message in FaceCut group',
      subtitle: 'Yesterday',
    },
    timestamp: 'Yesterday',
    mobileOrder: 2,
  },
  {
    id: 'sprint-facecut',
    category: 'sprint',
    section: 'earlier',
    icon: 'flag',
    tone: 'orange',
    unread: false,
    placement: 'both',
    desktop: {
      title: 'Sprint milestone: 4 of 10 reels done',
      subtitle: 'FaceCut is on track for day 14',
    },
    mobile: {
      title: 'Sprint milestone: 4 of 10 reels done',
      subtitle: 'Yesterday',
    },
    timestamp: 'Yesterday',
    mobileOrder: 1,
  },
  {
    id: 'shortlisted',
    category: 'applications',
    section: 'earlier',
    icon: 'arrow-right',
    tone: 'blue',
    unread: false,
    placement: 'desktop',
    desktop: {
      title: 'Your application was shortlisted',
      subtitle: 'Dawit opened a chat with you',
    },
    mobile: {
      title: 'Your application was shortlisted',
      subtitle: 'Dawit opened a chat with you',
    },
    timestamp: 'Mon',
  },
  {
    id: 'gubae-inactive',
    category: 'pods',
    section: 'earlier',
    icon: 'alert-circle',
    tone: 'ink',
    unread: false,
    placement: 'desktop',
    desktop: {
      title: 'Gubae Podcast moved to Inactive',
      subtitle: 'No activity for 21 days',
    },
    mobile: {
      title: 'Gubae Podcast moved to Inactive',
      subtitle: 'No activity for 21 days',
    },
    timestamp: 'Sun',
  },
];

export function filterNotificationItems(
  items: NotificationItem[],
  filter: NotificationFilterKey
): NotificationItem[] {
  if (filter === 'all') return items;
  return items.filter((item) => item.category === filter);
}

export function groupNotificationItems(
  items: NotificationItem[],
  variant: NotificationVariant
): NotificationGroup[] {
  const visible =
    variant === 'mobile'
      ? items
          .filter((item) => item.placement !== 'desktop')
          .slice()
          .sort((a, b) => (a.mobileOrder ?? 0) - (b.mobileOrder ?? 0))
      : items;

  return NOTIFICATION_SECTIONS.map((section) => ({
    key: section.key,
    label: section.label,
    items: visible.filter((item) => item.section === section.key),
  })).filter((group) => group.items.length > 0);
}
