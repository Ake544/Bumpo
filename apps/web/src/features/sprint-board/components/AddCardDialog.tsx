'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';

import {
  SPRINT_COPY,
  SPRINT_TAG_OPTIONS,
  SPRINT_CARD_TAGS,
  type SprintCardTagKey,
} from '../sprint-board-data';

const TITLE_ID = 'sprint-add-card-title';
const INPUT_ID = 'sprint-add-card-input';
const DIALOG_TITLE_ID = 'sprint-add-card-dialog-title';
const DIALOG_DESC_ID = 'sprint-add-card-dialog-desc';

export function AddCardDialog({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (title: string, tagKey: SprintCardTagKey) => void;
}) {
  const [title, setTitle] = useState('');
  const [tagKey, setTagKey] = useState<SprintCardTagKey>('edit');
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.offsetParent !== null);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const trimmedTitle = title.trim();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!trimmedTitle) return;
    onSubmit(trimmedTitle, tagKey);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/45 p-4 sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={DIALOG_TITLE_ID}
        aria-describedby={DIALOG_DESC_ID}
        className="w-full max-w-[420px] rounded-[20px] border border-line bg-white p-5 shadow-card"
      >
        <h2
          id={DIALOG_TITLE_ID}
          className="text-[17px] font-bold leading-[1.3] text-ink"
        >
          {SPRINT_COPY.addCard.title}
        </h2>
        <p
          id={DIALOG_DESC_ID}
          className="mt-1 text-[13.5px] leading-[1.5] text-muted"
        >
          {SPRINT_COPY.addCard.description}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
          <div>
            <label
              htmlFor={INPUT_ID}
              className="mb-1.5 block text-[13px] font-bold leading-[1.5] text-ink"
            >
              {SPRINT_COPY.addCard.titleLabel}
            </label>
            <input
              ref={inputRef}
              id={INPUT_ID}
              name="title"
              type="text"
              required
              maxLength={80}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder={SPRINT_COPY.addCard.titlePlaceholder}
              className="block h-12 w-full rounded-[12px] border border-line bg-white px-3.5 text-[15px] leading-[1.5] text-ink placeholder:text-muted focus:border-blue focus:outline-none focus:ring-1 focus:ring-blue"
            />
          </div>

          <div>
            <span
              id={TITLE_ID}
              className="mb-1.5 block text-[13px] font-bold leading-[1.5] text-ink"
            >
              {SPRINT_COPY.addCard.tagLabel}
            </span>
            <div
              role="group"
              aria-labelledby={TITLE_ID}
              className="flex flex-wrap items-center gap-2"
            >
              {SPRINT_TAG_OPTIONS.map((option) => {
                const isSelected = option.key === tagKey;
                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setTagKey(option.key)}
                    className={cn(
                      'inline-flex h-11 items-center rounded-full border px-4 text-[13.5px] font-bold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
                      isSelected
                        ? 'border-ink bg-ink text-white'
                        : 'border-line bg-white text-ink-2 hover:border-blue-100 hover:text-ink'
                    )}
                  >
                    {SPRINT_CARD_TAGS[option.key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-1 grid grid-cols-2 gap-3">
            <Button type="button" variant="light" onClick={onClose}>
              {SPRINT_COPY.addCard.cancel}
            </Button>
            <Button type="submit" variant="primary" disabled={!trimmedTitle}>
              {SPRINT_COPY.addCard.submit}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
