'use client';

import { useEffect, useRef } from 'react';

import { cn } from '@/lib/cn';

import type { PodChatMessage } from '../pod-group-chat-data';
import { ChatMessage } from './ChatMessage';

export function ChatMessageList({
  messages,
  compact = false,
  className,
}: {
  messages: PodChatMessage[];
  compact?: boolean;
  className?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const previousCount = useRef(messages.length);

  useEffect(() => {
    if (messages.length > previousCount.current) {
      const list = listRef.current;
      if (list) {
        list.scrollTop = list.scrollHeight;
      }
    }
    previousCount.current = messages.length;
  }, [messages.length]);

  return (
    <div
      ref={listRef}
      data-chat-messages
      className={cn(
        'flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className
      )}
    >
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} compact={compact} />
      ))}
    </div>
  );
}
