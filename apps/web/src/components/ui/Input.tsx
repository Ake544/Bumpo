'use client';

import * as React from 'react';

import { cn } from '@/lib/cn';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
};

export function Input({
  className,
  label,
  error,
  hint,
  id,
  ...props
}: InputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className="w-full">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-[13px] font-bold text-ink"
        >
          {label}
        </label>
      ) : null}

      <input
        id={inputId}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        aria-invalid={error ? true : undefined}
        className={cn(
          'block h-12 w-full rounded-sm border bg-white px-3.5 text-sm text-ink transition-colors placeholder:text-muted focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70',
          error
            ? 'border-orange-text focus:border-orange-text focus:ring-orange-text'
            : 'border-line focus:border-blue focus:ring-blue',
          className
        )}
        {...props}
      />

      {hint ? (
        <p id={hintId} className="mt-1.5 text-[12.5px] text-muted">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs text-orange-text">
          {error}
        </p>
      ) : null}
    </div>
  );
}
