'use client';

import type { ChangeEvent } from 'react';

import { cn } from '@/lib/cn';

import { APPLY_COPY } from '../apply-data';

const labelClasses =
  'mb-[6px] block text-[13px] font-bold leading-[1.5] text-ink';

const controlBaseClasses =
  'block w-full rounded-[12px] border bg-white text-[15px] leading-[1.5] text-ink transition-colors placeholder:text-muted focus:outline-none focus:ring-2';

function controlToneClasses(error?: string) {
  return error
    ? 'border-orange-text focus:border-orange-text focus:ring-orange/20'
    : 'border-line focus:border-blue focus:ring-blue/20';
}

export function ApplyTextField({
  id,
  label,
  value,
  onChange,
  error,
  inputMode,
  autoComplete = 'off',
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  inputMode?: 'text' | 'numeric';
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClasses}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(event.target.value)
        }
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          controlBaseClasses,
          'h-12 px-3.5',
          controlToneClasses(error)
        )}
      />
      {error ? (
        <p
          id={`${id}-error`}
          className="mt-1 text-xs leading-[1.5] text-orange-text"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ApplyTextarea({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  hintId,
  wrapperClassName,
  maxLength = APPLY_COPY.characterLimit,
  rows = 3,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  hint?: string;
  hintId?: string;
  wrapperClassName?: string;
  maxLength?: number;
  rows?: number;
}) {
  const describedBy =
    [hintId, error ? `${id}-error` : undefined].filter(Boolean).join(' ') ||
    undefined;

  return (
    <div className={wrapperClassName}>
      <label htmlFor={id} className={labelClasses}>
        {label}
      </label>
      <textarea
        id={id}
        rows={rows}
        maxLength={maxLength}
        value={value}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
          onChange(event.target.value)
        }
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          controlBaseClasses,
          'resize-none px-3.5 py-3',
          controlToneClasses(error)
        )}
      />
      {hint || error ? (
        <div className="mt-[11.5px] flex flex-col gap-1">
          {hint ? (
            <p
              id={hintId}
              className="text-[12.5px] leading-[1.5] text-muted"
            >
              {hint}
            </p>
          ) : null}
          {error ? (
            <p
              id={`${id}-error`}
              className="text-xs leading-[1.5] text-orange-text"
            >
              {error}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
