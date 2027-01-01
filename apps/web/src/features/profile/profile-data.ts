import type {
  AvatarTone,
  CoverCircleTone,
  CoverTone,
  TagVariant,
} from '@/components/ui';

export type DesktopProfileTabKey = 'active' | 'completed' | 'endorsements';

export type MobileProfileTabKey = 'pods' | 'skills' | 'proof';

export type ProfileTab<K extends string> = {
  key: K;
  label: string;
};

export type ProfileSkillItem = {
  name: string;
  level: string;
  tone: 'blue' | 'grey';
};

export type ProfilePodItem = {
  id: string;
  name: string;
  meta: string;
  status: {
    label: string;
    variant: TagVariant;
  };
  href: string;
  cover: {
    tone: CoverTone;
    circleTone: CoverCircleTone;
  };
  progress?: number;
  progressLabel?: string;
};

export type ProfileProofItem = {
  id: string;
  title: string;
  source: string;
  coverTone: CoverTone;
  circleTone: CoverCircleTone;
};

export type ProfileEndorsement = {
  quote: string;
  author: {
    name: string;
    initials: string;
    tone: AvatarTone;
  };
  podLabel: string;
};

export type ProfileModel = {
  name: string;
  initials: string;
  headline: string;
  city: string;
  languages: string;
  availabilityDesktop: string;
  openToCollabsMobile: string;
  shippedCollabsDesktop: string;
  shippedCollabsMobile: string;
};

export const DEFAULT_PROFILE: ProfileModel = {
  name: 'Hana Tadesse',
  initials: 'HT',
  headline: 'Short-form video editor, fast documentary pacing',
  city: 'Addis Ababa',
  languages: 'Amharic, English',
  availabilityDesktop: 'Open to collabs \u00b7 10 hrs per week',
  openToCollabsMobile: 'Open to collabs',
  shippedCollabsDesktop: '3 verified shipped collabs',
  shippedCollabsMobile: '3 shipped collabs',
};

export const PROFILE_COPY = {
  loadingLabel: 'Loading profile',
  editProfile: 'Edit profile',
  share: 'Share',
  linkCopied: 'Link copied',
  profileLinkCopied: 'Profile link copied.',
  profileLinkCopyFailed: 'Could not copy the profile link.',
  profileUpdated: 'Profile updated.',
  desktopTabsLabel: 'Profile sections',
  mobileTabsLabel: 'Profile sections',
  desktopEndorsementsHeading: 'Peer endorsements',
  desktopEndorsementsHint:
    'Only people from completed Pods can endorse.',
  desktopSkillsHeading: 'Skills',
  desktopProofHeading: 'Proof of work',
  comingSoonEyebrow: 'Coming soon',
  comingSoonText:
    'One-click r\u00e9sum\u00e9 from your verified shipped collabs',
  edit: {
    title: 'Edit profile',
    description: 'Update how your name, headline and city appear to builders.',
    nameLabel: 'Full name',
    namePlaceholder: 'Hana Tadesse',
    headlineLabel: 'Headline',
    headlinePlaceholder: 'Short-form video editor, fast documentary pacing',
    cityLabel: 'City',
    cityPlaceholder: 'Addis Ababa',
    cancel: 'Cancel',
    save: 'Save changes',
  },
  settings: {
    label: 'Settings',
    menuLabel: 'Profile settings',
    edit: 'Edit profile',
    share: 'Share profile',
    closeMenuLabel: 'Close profile settings',
  },
} as const;

export const DESKTOP_TABS: ProfileTab<DesktopProfileTabKey>[] = [
  { key: 'active', label: 'Active Pods' },
  { key: 'completed', label: 'Completed Pods' },
  { key: 'endorsements', label: 'Endorsements' },
];

export const MOBILE_TABS: ProfileTab<MobileProfileTabKey>[] = [
  { key: 'pods', label: 'Pods' },
  { key: 'skills', label: 'Skills' },
  { key: 'proof', label: 'Proof' },
];

export const PROFILE_SKILLS: ProfileSkillItem[] = [
  { name: 'Video Editing', level: 'Advanced', tone: 'blue' },
  { name: 'Premiere Pro', level: 'Advanced', tone: 'blue' },
  { name: 'CapCut', level: 'Intermediate', tone: 'blue' },
  { name: 'Scriptwriting', level: 'Beginner', tone: 'grey' },
];

export const MOBILE_DEFAULT_SKILLS: ProfileSkillItem[] = [
  { name: 'Video Editing', level: 'Advanced', tone: 'blue' },
  { name: 'CapCut', level: 'Intermediate', tone: 'blue' },
];

export const PROFILE_PROOF: ProfileProofItem[] = [
  {
    id: 'hana-reels',
    title: 'Hana Reels, 12 shorts',
    source: 'YouTube',
    coverTone: 'ink',
    circleTone: 'orange',
  },
  {
    id: 'brand-promo',
    title: 'Brand promo, Behance',
    source: 'Behance',
    coverTone: 'blueSoft',
    circleTone: 'blue',
  },
];

export const PROFILE_ENDORSEMENT: ProfileEndorsement = {
  quote:
    '"Hana turned our rough footage into three polished reels in two days."',
  author: { name: 'Dawit Bekele', initials: 'DB', tone: 2 },
  podLabel: 'FaceCut',
};

export const DESKTOP_ACTIVE_POD: ProfilePodItem = {
  id: 'facecut',
  name: 'FaceCut: a faceless short-video studio',
  meta: 'Short-form editor \u00b7 Day 6 of 14',
  status: { label: 'Active', variant: 'blue' },
  href: '/pods/facecut/workspace',
  cover: { tone: 'blue', circleTone: 'orange' },
  progress: 40,
  progressLabel: 'FaceCut sprint progress: 40% complete',
};

export const DESKTOP_COMPLETED_POD: ProfilePodItem = {
  id: 'amharic-flashcards',
  name: 'Amharic flashcards sprint',
  meta: 'Designer \u00b7 Shipped in November',
  status: { label: 'Shipped', variant: 'green' },
  href: '/pods/amharic-flashcards/workspace',
  cover: { tone: 'orangeSoft', circleTone: 'blue' },
};

export const MOBILE_PODS: ProfilePodItem[] = [
  {
    ...DESKTOP_ACTIVE_POD,
    name: 'FaceCut',
    meta: 'Short-form editor \u00b7 Day 6',
  },
  {
    ...DESKTOP_COMPLETED_POD,
    name: 'Amharic flashcards',
    meta: 'Designer \u00b7 Nov',
  },
];
