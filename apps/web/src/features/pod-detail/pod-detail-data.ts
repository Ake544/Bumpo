import type { AvatarTone, IconName } from '@/components/ui';

export type PodRoleStatus = 'open' | 'filled';

export type PodDetailRole = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  mobileIcon?: IconName;
  tone: 'blue' | 'orange' | 'green';
  desktopTags: Array<{
    label: string;
    variant: 'neutral' | 'orange';
  }>;
  mobileSummary?: string;
  status: PodRoleStatus;
};

export type PodDetailFact = {
  label: string;
  value: string;
};

export type PodDetailMember = {
  initials: string;
  name: string;
  role: string;
  tone: AvatarTone;
};

export type PodDetailChip = {
  label: string;
  variant: 'green' | 'grey';
};

export type PodDetail = {
  id: string;
  breadcrumb: {
    discover: string;
    section: string;
    current: string;
  };
  categoryLabel: string;
  openRolesLabel: string;
  location: string;
  languages: string;
  matchDesktop: string;
  matchMobile: string;
  title: string;
  lead: string;
  mobileDescription: string;
  problem: {
    heading: string;
    body: string;
    facts: PodDetailFact[];
  };
  deliverable: {
    eyebrow: string;
    heading: string;
    chips: string[];
  };
  readiness: {
    heading: string;
    desktopChips: PodDetailChip[];
    mobileChips: PodDetailChip[];
  };
  roles: {
    heading: string;
    countLabel: string;
    items: PodDetailRole[];
  };
  team: {
    heading: string;
    members: PodDetailMember[];
  };
  creator: {
    initials: string;
    name: string;
    subtitle: string;
    tone: AvatarTone;
    facts: Array<PodDetailFact & { highlight?: boolean }>;
  };
  actions: {
    applyPod: string;
    applyRole: string;
    save: string;
    saved: string;
    report: string;
  };
  share: {
    eyebrow: string;
    cardLabel: string;
    title: string;
    meta: string;
    telegram: string;
    whatsapp: string;
    copyLink: string;
    copied: string;
  };
  mobile: {
    deliverableHeading: string;
    openRolesHeading: string;
    messageLabel: string;
    backLabel: string;
    saveLabel: string;
    shareLabel: string;
    applyLabel: string;
  };
};

export const POD_DETAIL_COPY = {
  loadingLabel: 'Loading Pod detail',
  openSeatsLabel: (open: number, total: number) =>
    `${open} of ${total} seats open`,
  filledBy: (name: string) => `Filled by ${name}`,
  filledLabel: 'Filled',
  openLabel: 'Open',
  matchLabel: (match: number) => `${match}% match`,
  matchForYouLabel: (match: number) => `${match}% match for you`,
  detailTitle: 'Pod detail',
} as const;

export const FACECUT_POD: PodDetail = {
  id: 'facecut',
  breadcrumb: {
    discover: 'Discover',
    section: 'Creator Pods',
    current: 'FaceCut',
  },
  categoryLabel: 'Creator Pod',
  openRolesLabel: 'Open: 2 roles',
  location: 'Addis Ababa',
  languages: 'Amharic, English',
  matchDesktop: '94% match for you',
  matchMobile: '94% match',
  title: 'FaceCut: a faceless short-video studio',
  lead:
    'We make three short videos a week for TikTok and Reels in Amharic and English, with no one on camera. We need people who can cut fast and write hooks.',
  mobileDescription:
    'Three short videos a week for TikTok and Reels in Amharic and English.',
  problem: {
    heading: 'The problem',
    body:
      'Small Ethiopian brands want short video but cannot afford an agency. FaceCut produces a month of faceless reels for a flat fee, starting with five pilot clients from our own network.',
    facts: [
      { label: 'Niche', value: 'Local brand promos' },
      { label: 'Platforms', value: 'TikTok, Reels' },
      { label: 'Cadence', value: '3 videos per week' },
    ],
  },
  deliverable: {
    eyebrow: 'First 14-day deliverable',
    heading: 'Ten edited reels for the first pilot client',
    chips: ['Starts on arrival', 'Review on day 7'],
  },
  readiness: {
    heading: 'What the creator already brings',
    desktopChips: [
      { label: 'Has scripts', variant: 'green' },
      { label: 'Has a reference channel', variant: 'green' },
      { label: 'Has a first client', variant: 'green' },
      { label: 'No prototype needed', variant: 'grey' },
    ],
    mobileChips: [
      { label: 'Has scripts', variant: 'green' },
      { label: 'Has a first client', variant: 'green' },
    ],
  },
  roles: {
    heading: 'Open roles',
    countLabel: POD_DETAIL_COPY.openSeatsLabel(2, 3),
    items: [
      {
        id: 'short-form-editor',
        title: 'Short-form editor',
        description:
          'Premiere Pro or CapCut. Fast cuts, captions in Amharic.',
        icon: 'film',
        mobileIcon: 'film-panels',
        tone: 'blue',
        desktopTags: [
          { label: '8 hrs per week', variant: 'neutral' },
          { label: 'Rev-share', variant: 'orange' },
          { label: 'Screening question', variant: 'neutral' },
        ],
        mobileSummary: '8 hrs per week · Rev-share',
        status: 'open',
      },
      {
        id: 'scriptwriter',
        title: 'Scriptwriter',
        description:
          'Hooks and 30-second scripts in Amharic and English.',
        icon: 'pencil',
        mobileIcon: 'pencil-simple',
        tone: 'orange',
        desktopTags: [
          { label: '5 hrs per week', variant: 'neutral' },
          { label: 'Rev-share', variant: 'orange' },
        ],
        mobileSummary: '5 hrs per week · Rev-share',
        status: 'open',
      },
      {
        id: 'voice-artist',
        title: 'Voice artist',
        description: POD_DETAIL_COPY.filledBy('Abel Mekonnen'),
        icon: 'check',
        tone: 'green',
        desktopTags: [],
        status: 'filled',
      },
    ],
  },
  team: {
    heading: 'Team so far',
    members: [
      { initials: 'DB', name: 'Dawit Bekele', role: 'Creator', tone: 2 },
      {
        initials: 'AM',
        name: 'Abel Mekonnen',
        role: 'Voice artist',
        tone: 4,
      },
    ],
  },
  creator: {
    initials: 'DB',
    name: 'Dawit Bekele',
    subtitle: 'Creator, 2 shipped collabs',
    tone: 2,
    facts: [
      { label: 'Posted', value: '3 days ago' },
      { label: 'Applicants', value: '9' },
      { label: 'Creator activity', value: 'Active today', highlight: true },
    ],
  },
  actions: {
    applyPod: 'Apply to this Pod',
    applyRole: 'Apply',
    save: 'Save for later',
    saved: 'Saved for later',
    report: 'Report this Pod',
  },
  share: {
    eyebrow: 'Share card',
    cardLabel: 'Bumpo · Creator Pod',
    title: 'FaceCut: a faceless short-video studio',
    meta: '2 open roles · Addis Ababa',
    telegram: 'Telegram',
    whatsapp: 'WhatsApp',
    copyLink: 'Copy link',
    copied: 'Copied',
  },
  mobile: {
    deliverableHeading: 'Ten edited reels for the first pilot client',
    openRolesHeading: 'Open roles',
    messageLabel: 'Message',
    backLabel: 'Back',
    saveLabel: 'Save',
    shareLabel: 'Share',
    applyLabel: 'Apply to this Pod',
  },
};

const POD_DETAILS: Record<string, PodDetail> = {
  [FACECUT_POD.id]: FACECUT_POD,
};

export function getPodDetail(podId: string): PodDetail {
  return POD_DETAILS[podId] ?? FACECUT_POD;
}
