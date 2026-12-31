'use client';

import { useRef, useState } from 'react';

import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

const iconButtonClasses =
  'inline-flex h-[46px] w-11 shrink-0 items-center justify-center rounded-[12px] border border-line bg-white text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2';

export function ChatComposer({
  onSend,
  onAnnounce,
  compact = false,
}: {
  onSend: (text: string) => void;
  onAnnounce?: (message: string) => void;
  compact?: boolean;
}) {
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setValue('');
  }

  function handleAddLink() {
    inputRef.current?.focus();
    onAnnounce?.('Paste a link in the message box to share it with the Pod.');
  }

  return (
    <form
      data-chat-composer
      onSubmit={handleSubmit}
      className={cn(
        'flex items-center gap-2',
        compact
          ? 'glass absolute inset-x-0 bottom-0 z-[4] bg-[rgba(255,255,255,0.92)] px-3 pb-[22px] pt-[10px]'
          : 'border-t border-line p-3'
      )}
    >
      <button
        type="button"
        aria-label="Add link"
        onClick={handleAddLink}
        className={iconButtonClasses}
      >
        <Icon name="link" size={20} />
      </button>

      <input
        ref={inputRef}
        type="text"
        aria-label="Message"
        placeholder="Message the Pod"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        autoComplete="off"
        className="h-12 min-w-0 flex-1 rounded-[12px] border border-line bg-white px-3.5 text-[15px] leading-[1.5] text-ink outline-none placeholder:text-[#757575] focus-visible:border-blue focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
      />

      <button
        type="submit"
        aria-label="Send"
        className="inline-flex h-[46px] w-11 shrink-0 items-center justify-center rounded-[12px] border border-transparent bg-blue text-white transition-colors hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      >
        <Icon name="telegram" size={20} />
      </button>
    </form>
  );
}
