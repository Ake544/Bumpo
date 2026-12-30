import type { AvatarTone, IconName } from '@/components/ui';

export type WorkspaceSectionKey =
  | 'overview'
  | 'applications'
  | 'chat'
  | 'resources'
  | 'sprint';

export type WorkspaceSettingKey = 'accepting' | 'discover';

export type WorkspaceTabItem = {
  key: WorkspaceSectionKey;
  label: string;
  count?: number;
};

export type WorkspaceMember = {
  id: string;
  initials: string;
  name: string;
  role: string;
  city: string;
  tone: AvatarTone;
  status: {
    label: string;
    variant: 'green' | 'grey';
  };
};

export type WorkspaceOpenSeat = {
  role: string;
  meta: string;
  actionLabel: string;
};

export type WorkspaceAttentionItem = {
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  tone: 'orange' | 'blue';
  section: WorkspaceSectionKey;
};

export type WorkspaceMobileTile = {
  key: Exclude<WorkspaceSectionKey, 'overview'>;
  label: string;
  status: string;
  icon: IconName;
  tone: 'orange' | 'ink' | 'blue' | 'green';
  statusTone: 'orange' | 'muted';
};

export type WorkspaceSettingToggle = {
  key: WorkspaceSettingKey;
  label: string;
  defaultOn: boolean;
  onMessage: string;
  offMessage: string;
};

export type PodWorkspace = {
  id: string;
  categoryLabel: string;
  openRolesLabel: string;
  city: string;
  languages: string;
  title: string;
  shortTitle: string;
  progressLine: string;
  headerAvatars: Array<{ initials: string; tone: AvatarTone }>;
  tabs: WorkspaceTabItem[];
  sprint: {
    eyebrow: string;
    heading: string;
    percent: number;
    doneCount: number;
    totalCount: number;
    progressLabel: string;
    actionLabel: string;
  };
  roster: {
    heading: string;
    seatsLabel: string;
    members: WorkspaceMember[];
    openSeat: WorkspaceOpenSeat;
  };
  announcement: {
    heading: string;
    title: string;
    body: string;
    icon: IconName;
  };
  attention: {
    heading: string;
    items: WorkspaceAttentionItem[];
  };
  settings: {
    heading: string;
    toggles: WorkspaceSettingToggle[];
    removeLabel: string;
  };
  ship: {
    heading: string;
    body: string;
    actionLabel: string;
    shippedLabel: string;
    shippedMessage: string;
    unshippedMessage: string;
  };
  mobile: {
    progressLabel: string;
    tiles: WorkspaceMobileTile[];
    teamHeading: string;
    teamCountLabel: string;
    teamAvatars: Array<{ initials: string; tone: AvatarTone }>;
    backLabel: string;
    menuLabel: string;
    menuInviteLabel: string;
    menuShareLabel: string;
    closeMenuLabel: string;
    menuRegionLabel: string;
  };
  copy: {
    loadingLabel: string;
    telegramGroup: string;
    invite: string;
    inviteCopied: string;
    inviteCopyFailed: string;
    podLinkCopied: string;
    sharedMessage: string;
    removeInactiveHint: string;
  };
};

export const FACECUT_WORKSPACE: PodWorkspace = {
  id: 'facecut',
  categoryLabel: 'Creator Pod',
  openRolesLabel: 'Open: 2 roles',
  city: 'Addis Ababa',
  languages: 'Amharic, English',
  title: 'FaceCut: a faceless short-video studio',
  shortTitle: 'FaceCut',
  progressLine: 'Day 6 of 14 \u00b7 first deliverable: 10 edited reels',
  headerAvatars: [
    { initials: 'HT', tone: 1 },
    { initials: 'DB', tone: 2 },
    { initials: 'SA', tone: 5 },
  ],
  tabs: [
    { key: 'overview', label: 'Overview' },
    { key: 'applications', label: 'Applications', count: 5 },
    { key: 'chat', label: 'Group chat' },
    { key: 'resources', label: 'Resources' },
    { key: 'sprint', label: 'Sprint board' },
  ],
  sprint: {
    eyebrow: 'Sprint progress',
    heading: 'Day 6 of 14: 4 of 10 reels done',
    percent: 40,
    doneCount: 4,
    totalCount: 10,
    progressLabel: 'Sprint progress: 4 of 10 reels done',
    actionLabel: 'Open sprint board',
  },
  roster: {
    heading: 'Team roster',
    seatsLabel: '3 of 5 seats filled',
    members: [
      {
        id: 'dawit',
        initials: 'DB',
        name: 'Dawit Bekele',
        role: 'Creator',
        city: 'Adama',
        tone: 2,
        status: { label: 'Active', variant: 'green' },
      },
      {
        id: 'abel',
        initials: 'AM',
        name: 'Abel Mekonnen',
        role: 'Voice artist',
        city: 'Addis Ababa',
        tone: 4,
        status: { label: 'Active', variant: 'green' },
      },
      {
        id: 'selam',
        initials: 'SA',
        name: 'Selam Alemu',
        role: 'Scriptwriter',
        city: 'Addis Ababa',
        tone: 5,
        status: { label: 'Away 2 days', variant: 'grey' },
      },
    ],
    openSeat: {
      role: 'Short-form editor',
      meta: '8 hrs per week \u00b7 Rev-share',
      actionLabel: 'Review 5',
    },
  },
  announcement: {
    heading: 'Pinned announcement',
    title: 'Review call on Thursday, 7 pm',
    body: 'Bring your first two reels. Dawit, 1 day ago',
    icon: 'pushpin',
  },
  attention: {
    heading: 'Needs your attention',
    items: [
      {
        id: 'applications',
        title: '5 new applications',
        subtitle: 'Short-form editor',
        icon: 'person',
        tone: 'orange',
        section: 'applications',
      },
      {
        id: 'sprint',
        title: '2 cards due tomorrow',
        subtitle: 'Sprint board',
        icon: 'check',
        tone: 'blue',
        section: 'sprint',
      },
    ],
  },
  settings: {
    heading: 'Pod settings',
    toggles: [
      {
        key: 'accepting',
        label: 'Accepting applications',
        defaultOn: true,
        onMessage: 'Accepting applications.',
        offMessage: 'Applications paused.',
      },
      {
        key: 'discover',
        label: 'Show in Discover',
        defaultOn: true,
        onMessage: 'Pod shown in Discover.',
        offMessage: 'Pod hidden from Discover.',
      },
    ],
    removeLabel: 'Remove inactive member',
  },
  ship: {
    heading: 'Ready to ship?',
    body: 'Mark the Pod as Shipped to award a Verified Shipped Collab badge to every active member.',
    actionLabel: 'Mark as Shipped',
    shippedLabel: 'Marked as Shipped',
    shippedMessage:
      'FaceCut marked as Shipped. Verified Shipped Collab badge awarded to active members.',
    unshippedMessage: 'FaceCut restored to in progress.',
  },
  mobile: {
    progressLabel: 'Day 6 of 14',
    tiles: [
      {
        key: 'applications',
        label: 'Applications',
        status: '5 new',
        icon: 'person',
        tone: 'orange',
        statusTone: 'orange',
      },
      {
        key: 'chat',
        label: 'Group chat',
        status: '3 online',
        icon: 'chat',
        tone: 'ink',
        statusTone: 'muted',
      },
      {
        key: 'resources',
        label: 'Resources',
        status: '5 links',
        icon: 'folder',
        tone: 'blue',
        statusTone: 'muted',
      },
      {
        key: 'sprint',
        label: 'Sprint board',
        status: '4 of 10 done',
        icon: 'sprint',
        tone: 'green',
        statusTone: 'muted',
      },
    ],
    teamHeading: 'Team',
    teamCountLabel: '3 members',
    teamAvatars: [
      { initials: 'DB', tone: 2 },
      { initials: 'AM', tone: 4 },
      { initials: 'SA', tone: 5 },
    ],
    backLabel: 'Back',
    menuLabel: 'Menu',
    menuInviteLabel: 'Copy invite link',
    menuShareLabel: 'Share Pod',
    closeMenuLabel: 'Close menu',
    menuRegionLabel: 'Pod actions',
  },
  copy: {
    loadingLabel: 'Loading Pod workspace',
    telegramGroup: 'Telegram group',
    invite: 'Invite',
    inviteCopied: 'Invite link copied.',
    inviteCopyFailed: 'Could not copy invite link.',
    podLinkCopied: 'Pod link copied.',
    sharedMessage: 'Shared.',
    removeInactiveHint:
      'Select an inactive member in the team roster to remove them from this Pod.',
  },
};

export function getPodWorkspace(podId: string): PodWorkspace {
  return {
    ...FACECUT_WORKSPACE,
    id: podId || FACECUT_WORKSPACE.id,
  };
}

export function workspaceSectionHref(
  podId: string,
  section: WorkspaceSectionKey
): string {
  const base = `/pods/${encodeURIComponent(podId)}`;
  if (section === 'overview') return `${base}/workspace`;
  if (section === 'chat') return `${base}/group-chat`;
  return `${base}/${section}`;
}
