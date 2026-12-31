'use client';

import Link from 'next/link';

import { Icon } from '@/components/ui';
import { WorkspaceAvatarStack } from '@/features/pod-workspace/components/WorkspaceAvatarStack';

import type { PodChatMessage, PodGroupChat } from '../pod-group-chat-data';
import { ChatBackdrop } from './ChatBackdrop';
import { ChatComposer } from './ChatComposer';
import { ChatMessageList } from './ChatMessageList';
import { PinnedBanner } from './PinnedBanner';

const backButtonClasses =
  "relative inline-flex h-[38px] w-11 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white text-ink transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2";

export function MobilePodGroupChat({
  pod,
  messages,
  onSend,
  onAnnounce,
}: {
  pod: PodGroupChat;
  messages: PodChatMessage[];
  onSend: (text: string) => void;
  onAnnounce: (message: string) => void;
}) {
  const { chat } = pod;

  return (
    <div
      data-pod-group-chat="mobile"
      className="relative mx-auto flex h-screen min-h-[844px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-ink lg:hidden"
    >
      <ChatBackdrop variant="mobile" />

      <header className="glass relative z-[2] flex h-16 shrink-0 items-center justify-between rounded-b-[20px] rounded-t-none px-4">
        <div className="flex items-center gap-3">
          <Link
            href={`/pods/${pod.id}/workspace`}
            prefetch={false}
            aria-label={chat.backLabel}
            className={backButtonClasses}
          >
            <Icon name="chevron-left" size={20} />
          </Link>
          <div className="flex flex-col">
            <span className="text-[15px] font-bold leading-[1.5] text-ink">
              {chat.heading}
            </span>
            <span className="text-[12px] font-bold leading-[1.5] text-green">
              {chat.onlineLabel}
            </span>
          </div>
        </div>

        <WorkspaceAvatarStack people={chat.mobileAvatars} size="sm" />
      </header>

      <PinnedBanner label={chat.pinned.mobile} compact />

      <ChatMessageList
        messages={messages}
        compact
        className="relative z-[1] px-4 pb-[92px] pt-3"
      />

      <ChatComposer onSend={onSend} onAnnounce={onAnnounce} compact />
    </div>
  );
}
