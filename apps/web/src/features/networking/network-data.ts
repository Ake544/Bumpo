import type { AvatarTone } from '@/components/ui';

export type NetworkTabKey = 'peers' | 'connections' | 'requests';
export type NetworkMobileTabKey = 'peers' | 'connections';
export type NetworkConnectionState = 'none' | 'requested' | 'connected';

export type NetworkConnection = {
  id: string;
  name: string;
  initials: string;
  tone: AvatarTone;
  role: string;
  city: string;
  tags: string[];
  note: string;
  mobileMeta?: string;
  mobileNote?: string;
};

export type NetworkPeer = NetworkConnection & {
  mobileVisible: boolean;
  initialStatus: NetworkConnectionState;
  circles: string[];
};

export type NetworkRequest = {
  id: string;
  name: string;
  initials: string;
  tone: AvatarTone;
  role: string;
  city: string;
  tags: string[];
};

export const NETWORK_COPY = {
  loadingLabel: 'Loading network',
  title: 'Network',
  subtitle:
    'Meet builders with your skill or a skill your Pod needs, even without an active Pod.',
  tabsLabel: 'Network sections',
  mobileTabsLabel: 'Network sections',
  peerCircles: 'Peer circles',
  connections: 'Connections',
  requests: 'Requests',
  pendingRequests: 'Pending requests',
  connectionRequests: 'Connection requests',
  connectionRequestsDescription: 'Builders who want to connect with you.',
  connectionsHeading: 'Recent connections',
  connectionsDescription:
    'People you have already connected with across Bumpo.',
  connect: 'Connect',
  connected: 'Connected',
  requestSent: 'Request sent',
  decline: 'Decline',
  accept: 'Accept',
  requestsBadge: (count: number) =>
    `${count} ${count === 1 ? 'request' : 'requests'}`,
  wantsToConnect: (role: string) => `${role} \u00b7 wants to connect`,
  noRequestsTitle: 'No pending requests',
  noRequestsBody:
    'New connection requests will appear here when builders reach out.',
  noConnectionsTitle: 'No connections yet',
  noConnectionsBody: 'Connect with builders in your peer circles to get started.',
  emptyCircleTitle: (skill: string) => `No builders in ${skill} yet`,
  emptyCircleBody: 'Try another peer circle or check back after the next Pod sprint.',
  backToVideoEditing: 'Back to Video Editing',
  requestSentMessage: (name: string) =>
    `Connection request sent to ${name}.`,
  acceptedMessage: (name: string) => `${name} is now a connection.`,
  declinedMessage: (name: string) => `Connection request from ${name} declined.`,
  mobileRequestsOpenLabel: 'Show connection requests',
  mobileRequestsCloseLabel: 'Hide connection requests',
} as const;

export const NETWORK_LOCATION = 'Addis Ababa';

export const DEFAULT_NETWORK_TAB: NetworkTabKey = 'peers';
export const DEFAULT_MOBILE_NETWORK_TAB: NetworkMobileTabKey = 'peers';

export const DESKTOP_PEER_SKILLS = [
  'Video Editing',
  'Scriptwriting',
  'Next.js',
  'UI/UX',
  'AI Automation',
] as const;

export const MOBILE_PEER_SKILLS = [
  'Video Editing',
  'Scriptwriting',
  'UI/UX',
  'Next.js',
] as const;

export const DEFAULT_PEER_SKILL = 'Video Editing';

export const NETWORK_PEERS: NetworkPeer[] = [
  {
    id: 'liya-worku',
    name: 'Liya Worku',
    initials: 'LW',
    tone: 5,
    role: 'Scriptwriter',
    city: 'Addis Ababa',
    tags: ['Scriptwriting', 'Storytelling'],
    note: '2 shipped collabs \u00b7 6 mutual',
    mobileMeta: 'Scriptwriter \u00b7 Addis Ababa',
    mobileNote: '6 mutual',
    mobileVisible: true,
    initialStatus: 'none',
    circles: ['Video Editing', 'Scriptwriting'],
  },
  {
    id: 'abel-mekonnen',
    name: 'Abel Mekonnen',
    initials: 'AM',
    tone: 4,
    role: 'Voice artist',
    city: 'Adama',
    tags: ['Voice-over', 'Afaan Oromo'],
    note: '1 shipped collab \u00b7 3 mutual',
    mobileMeta: 'Voice artist \u00b7 Adama',
    mobileVisible: true,
    initialStatus: 'connected',
    circles: ['Video Editing'],
  },
  {
    id: 'betty-kebede',
    name: 'Betty Kebede',
    initials: 'BK',
    tone: 6,
    role: 'UI/UX',
    city: 'Addis Ababa',
    tags: ['Figma', 'Design systems'],
    note: '4 shipped collabs \u00b7 9 mutual',
    mobileMeta: 'UI/UX \u00b7 Addis Ababa',
    mobileNote: '9 mutual',
    mobileVisible: true,
    initialStatus: 'none',
    circles: ['Video Editing', 'UI/UX'],
  },
  {
    id: 'mikias-getachew',
    name: 'Mikias Getachew',
    initials: 'MG',
    tone: 3,
    role: 'Video editor',
    city: 'Adama',
    tags: ['CapCut', 'Reels'],
    note: 'Same skill as you',
    mobileMeta: 'Video editor \u00b7 Adama',
    mobileNote: 'Same skill as you',
    mobileVisible: true,
    initialStatus: 'none',
    circles: ['Video Editing'],
  },
  {
    id: 'yared-belay',
    name: 'Yared Belay',
    initials: 'YB',
    tone: 1,
    role: 'Editor',
    city: 'Hawassa',
    tags: ['Premiere Pro', 'Color grading'],
    note: 'Same skill as you',
    mobileMeta: 'Editor \u00b7 Hawassa',
    mobileVisible: false,
    initialStatus: 'requested',
    circles: ['Video Editing'],
  },
  {
    id: 'ruth-tilahun',
    name: 'Ruth Tilahun',
    initials: 'RT',
    tone: 2,
    role: 'Motion designer',
    city: 'Remote',
    tags: ['After Effects', 'Animation'],
    note: 'Complements your skill',
    mobileMeta: 'Motion designer \u00b7 Remote',
    mobileVisible: false,
    initialStatus: 'none',
    circles: ['Video Editing'],
  },
];

const MOBILE_PEER_ORDER = [
  'liya-worku',
  'betty-kebede',
  'mikias-getachew',
  'abel-mekonnen',
];

export function getMobilePeers(
  peers: NetworkPeer[],
  activeSkill: string
): NetworkPeer[] {
  const filtered = peers.filter((peer) => peer.circles.includes(activeSkill));
  return MOBILE_PEER_ORDER.map((id) =>
    filtered.find((peer) => peer.id === id)
  ).filter((peer): peer is NetworkPeer => Boolean(peer));
}

export const INITIAL_NETWORK_CONNECTIONS: NetworkConnection[] = [
  {
    id: 'abel-mekonnen',
    name: 'Abel Mekonnen',
    initials: 'AM',
    tone: 4,
    role: 'Voice artist',
    city: 'Adama',
    tags: ['Voice-over', 'Afaan Oromo'],
    note: '1 shipped collab \u00b7 3 mutual',
    mobileMeta: 'Voice artist \u00b7 Adama',
  },
  {
    id: 'dawit-bekele',
    name: 'Dawit Bekele',
    initials: 'DB',
    tone: 2,
    role: 'Creator',
    city: 'Adama',
    tags: ['Scriptwriting', 'Amharic'],
    note: 'FaceCut pod teammate',
    mobileMeta: 'Creator \u00b7 Adama',
  },
  {
    id: 'yonas-girma',
    name: 'Yonas Girma',
    initials: 'YG',
    tone: 1,
    role: 'Frontend dev',
    city: 'Addis Ababa',
    tags: ['Next.js', 'UI/UX'],
    note: 'Gebeya Lite pod',
    mobileMeta: 'Frontend dev \u00b7 Addis Ababa',
  },
  {
    id: 'kidist-haile',
    name: 'Kidist Haile',
    initials: 'KH',
    tone: 4,
    role: 'Designer',
    city: 'Adama',
    tags: ['Figma', 'UI/UX'],
    note: 'Amharic flashcards pod',
    mobileMeta: 'Designer \u00b7 Adama',
  },
  {
    id: 'nahom-tesfaye',
    name: 'Nahom Tesfaye',
    initials: 'NT',
    tone: 3,
    role: 'Researcher',
    city: 'Bahir Dar',
    tags: ['Research', 'Amharic'],
    note: 'Habesha Facts pod',
    mobileMeta: 'Researcher \u00b7 Bahir Dar',
  },
];

export const INITIAL_CONNECTIONS_COUNT = 24;

export const INITIAL_CONNECTION_REQUESTS: NetworkRequest[] = [
  {
    id: 'selam-alemu',
    name: 'Selam Alemu',
    initials: 'SA',
    tone: 4,
    role: 'Scriptwriter',
    city: 'Addis Ababa',
    tags: ['Scriptwriting', 'Storytelling'],
  },
  {
    id: 'bereket-assefa',
    name: 'Bereket Assefa',
    initials: 'BA',
    tone: 1,
    role: 'Video editor',
    city: 'Hawassa',
    tags: ['Premiere Pro', 'Reels'],
  },
  {
    id: 'meron-tadesse',
    name: 'Meron Tadesse',
    initials: 'MT',
    tone: 6,
    role: 'Motion designer',
    city: 'Addis Ababa',
    tags: ['After Effects', 'Animation'],
  },
];

export function requestToConnection(
  request: NetworkRequest
): NetworkConnection {
  return {
    id: request.id,
    name: request.name,
    initials: request.initials,
    tone: request.tone,
    role: request.role,
    city: request.city,
    tags: request.tags,
    note: 'Connected via request',
    mobileMeta: `${request.role} \u00b7 ${request.city}`,
  };
}

export function getPersonMeta(person: NetworkConnection): string {
  return `${person.role}, ${person.city}`;
}

export function getMobilePersonMeta(person: NetworkConnection): string {
  return person.mobileMeta ?? `${person.role} \u00b7 ${person.city}`;
}
