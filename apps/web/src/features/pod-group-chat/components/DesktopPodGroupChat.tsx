'use client';

import { useState } from 'react';

import { Icon, Tag } from '@/components/ui';
import { WebAppNav } from '@/features/app-shell/WebAppNav';
import { PodWorkspaceHeader } from '@/features/pod-workspace/components/PodWorkspaceHeader';

import type { PodChatMessage, PodGroupChat } from '../pod-group-chat-data';
import { ChatBackdrop } from './ChatBackdrop';
import { ChatComposer } from './ChatComposer';
import { ChatMessageList } from './ChatMessageList';
import { MembersRail } from './MembersRail';
import { PinnedBanner } from './PinnedBanner';
import { TelegramBridgeCard } from './TelegramBridgeCard';

const pinButtonClasses =
  'inline-flex h-[38px] w-11 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2';

export function DesktopPodGroupChat({
  pod,
  initials,
  navQuery,
  onNavQueryChange,
  onNavQuerySubmit,
  onInvite,
  messages,
  onSend,
  onAnnounce,
}: {
  pod: PodGroupChat;
  initials: string;
  navQuery: string;
  onNavQueryChange: (value: string) => void;
  onNavQuerySubmit: (value: string) => void;
  onInvite: () => void;
  messages: PodChatMessage[];
  onSend: (text: string) => void;
  onAnnounce: (message: string) => void;
}) {
  const [pinnedOpen, setPinnedOpen] = useState(true);
  const { chat } = pod;

  function handleTogglePinned() {
    const next = !pinnedOpen;
    setPinnedOpen(next);
    onAnnounce(next ? chat.copy.pinnedShown : chat.copy.pinnedHidden);
  }

  return (
    <div
      data-pod-group-chat="desktop"
      className="relative z-[1] hidden min-h-[900px] overflow-hidden lg:block"
    >
      <ChatBackdrop variant="desktop" />

      <WebAppNav
        active="pods"
        initials={initials}
        searchValue={navQuery}
        onSearchChange={onNavQueryChange}
        onSearchSubmit={onNavQuerySubmit}
      />

      <div className="container-page relative z-[1] pt-7">
        <PodWorkspaceHeader pod={pod} active="chat" onInvite={onInvite} />
      </div>

      <div className="container-page relative z-[1] pb-12 pt-6">
        <div className="flex items-start gap-5">
          <section
            data-chat-panel
            className="glass flex h-[560px] min-w-0 flex-1 flex-col overflow-hidden rounded-[24px]"
          >
            <div className="flex items-center justify-between border-b border-line p-4">
              <div className="flex items-center gap-3">
                <span className="text-[15px] font-bold leading-[1.5] text-ink">
                  {chat.heading}
                </span>
                <Tag variant="green">{chat.onlineLabel}</Tag>
              </div>
              <button
                type="button"
                aria-label="Pinned"
                aria-pressed={pinnedOpen}
                onClick={handleTogglePinned}
                className={pinButtonClasses}
              >
                <Icon name="pushpin" size={20} />
              </button>
            </div>

            {pinnedOpen ? (
              <PinnedBanner label={chat.pinned.desktop} />
            ) : null}

            <ChatMessageList messages={messages} className="p-5" />

            <ChatComposer onSend={onSend} onAnnounce={onAnnounce} />
          </section>

          <aside className="flex w-[320px] shrink-0 flex-col gap-4">
            <MembersRail members={chat.members} />
            <TelegramBridgeCard telegram={chat.telegram} />
          </aside>
        </div>
      </div>
    </div>
  );
}
