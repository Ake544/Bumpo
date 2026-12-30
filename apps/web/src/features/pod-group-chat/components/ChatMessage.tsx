import { Avatar, Tag } from '@/components/ui';
import { cn } from '@/lib/cn';

import type { PodChatMessage } from '../pod-group-chat-data';

export function ChatMessage({
  message,
  compact = false,
}: {
  message: PodChatMessage;
  compact?: boolean;
}) {
  if (message.kind === 'system') {
    return (
      <span
        data-chat-message="system"
        className="self-center rounded-full bg-orange-50 px-3.5 py-1.5 text-[12.5px] font-bold leading-[1.5] text-orange-text"
      >
        {compact ? message.mobileText : message.text}
      </span>
    );
  }

  if (message.kind === 'outgoing') {
    return (
      <div data-chat-message="outgoing" className="flex justify-end">
        <div className="max-w-[68%] rounded-[18px_18px_6px_18px] border border-blue bg-blue px-3.5 py-2.5 text-[14.5px] leading-[1.5] text-white">
          {compact ? message.mobileText : message.text}
        </div>
      </div>
    );
  }

  const sender = compact
    ? (message.mobileSenderName ?? message.senderName)
    : message.senderName;

  return (
    <div data-chat-message="incoming" className="flex items-start gap-2">
      <Avatar
        initials={message.avatarInitials ?? '??'}
        tone={message.avatarTone}
        size="sm"
      />
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-[12px] font-bold leading-[1.5] text-muted">
          {sender}
        </span>
        <div
          className={cn(
            'max-w-[68%] rounded-[18px_18px_18px_6px] border border-line bg-white px-3.5 py-2.5 text-[14.5px] leading-[1.5] text-ink'
          )}
          style={
            message.reply
              ? { borderLeft: '3px solid var(--color-orange)' }
              : undefined
          }
        >
          {compact ? message.mobileText : message.text}
          {!compact && message.reaction ? (
            <>
              {' '}
              <Tag variant="grey" className="!h-[22px] px-2.5">
                {message.reaction}
              </Tag>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
