import type { AvatarTone } from '@/components/ui';
import {
  FACECUT_WORKSPACE,
  type PodWorkspace,
} from '@/features/pod-workspace/pod-workspace-data';

export type ChatMessageKind = 'system' | 'incoming' | 'outgoing';

export type PodChatMessage = {
  id: string;
  kind: ChatMessageKind;
  text: string;
  mobileText: string;
  senderName?: string;
  mobileSenderName?: string;
  avatarInitials?: string;
  avatarTone?: AvatarTone;
  reaction?: string;
  reply?: boolean;
};

export type PodChatMember = {
  id: string;
  initials: string;
  name: string;
  role: string;
  tone: AvatarTone;
  online: boolean;
};

export type PodGroupChat = PodWorkspace & {
  chat: {
    heading: string;
    onlineLabel: string;
    pinned: {
      desktop: string;
      mobile: string;
    };
    messages: PodChatMessage[];
    members: PodChatMember[];
    mobileAvatars: Array<{ initials: string; tone: AvatarTone }>;
    telegram: {
      eyebrow: string;
      handle: string;
      note: string;
    };
    backLabel: string;
    copy: {
      loadingLabel: string;
      messageSent: string;
      pinnedShown: string;
      pinnedHidden: string;
    };
  };
};

const CHAT_MESSAGES: PodChatMessage[] = [
  {
    id: 'system-join',
    kind: 'system',
    text: 'Selam joined the Pod as Scriptwriter',
    mobileText: 'Selam joined the Pod as Scriptwriter',
  },
  {
    id: 'dawit-1',
    kind: 'incoming',
    senderName: 'Dawit Bekele',
    mobileSenderName: 'Dawit',
    avatarInitials: 'DB',
    avatarTone: 2,
    text: 'Welcome Selam! First task is the hook for reel 3.',
    mobileText: 'Welcome Selam! First task is the hook for reel 3.',
  },
  {
    id: 'selam-1',
    kind: 'incoming',
    senderName: 'Selam Alemu',
    mobileSenderName: 'Selam',
    avatarInitials: 'SA',
    avatarTone: 5,
    text: 'Thanks. Drafting three hooks tonight.',
    mobileText: 'Drafting three hooks tonight.',
    reaction: '+1 Abel',
  },
  {
    id: 'me-1',
    kind: 'outgoing',
    text: 'Script doc is in Resources, please comment there.',
    mobileText: 'Script doc is in Resources.',
  },
  {
    id: 'abel-1',
    kind: 'incoming',
    senderName: 'Abel Mekonnen',
    mobileSenderName: 'Abel',
    avatarInitials: 'AM',
    avatarTone: 4,
    text: 'Replying to Dawit: I can record voice on Friday.',
    mobileText: 'Replying to Dawit: I can record voice on Friday.',
    reply: true,
  },
];

export const FACECUT_GROUP_CHAT: PodGroupChat = {
  ...FACECUT_WORKSPACE,
  chat: {
    heading: 'FaceCut group',
    onlineLabel: '3 online',
    pinned: {
      desktop:
        'Pinned: Review call on Thursday, 7 pm. Bring your first two reels.',
      mobile: 'Pinned: Review call Thursday, 7 pm',
    },
    messages: CHAT_MESSAGES,
    members: [
      {
        id: 'dawit',
        initials: 'DB',
        name: 'Dawit Bekele',
        role: 'Creator',
        tone: 2,
        online: true,
      },
      {
        id: 'abel',
        initials: 'AM',
        name: 'Abel Mekonnen',
        role: 'Voice artist',
        tone: 4,
        online: true,
      },
      {
        id: 'selam',
        initials: 'SA',
        name: 'Selam Alemu',
        role: 'Scriptwriter',
        tone: 5,
        online: true,
      },
    ],
    mobileAvatars: [
      { initials: 'DB', tone: 2 },
      { initials: 'AM', tone: 4 },
    ],
    telegram: {
      eyebrow: 'Telegram bridge',
      handle: 't.me/facecut_team',
      note: 'Pinned by the Pod owner for voice notes.',
    },
    backLabel: 'Back',
    copy: {
      loadingLabel: 'Loading group chat',
      messageSent: 'Message sent to the Pod.',
      pinnedShown: 'Pinned announcement shown.',
      pinnedHidden: 'Pinned announcement hidden.',
    },
  },
};

export function getPodGroupChat(podId: string): PodGroupChat {
  return {
    ...FACECUT_GROUP_CHAT,
    id: podId || FACECUT_GROUP_CHAT.id,
  };
}
