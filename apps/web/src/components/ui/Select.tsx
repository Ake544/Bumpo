'use client';

import * as React from 'react';

import { cn } from '@/lib/cn';

import { Icon } from './Icon';

export type SelectOption = {
  value: string;
  label: string;
};

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label?: React.ReactNode;
  error?: string;
  options: SelectOption[];
};

export function Select({
  className,
  label,
  error,
  id,
  options,
  ...props
}: SelectProps) {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;
  const errorId = error ? `${selectId}-error` : undefined;

  return (
    <div className="w-full">
      {label ? (
        <label
          htmlFor={selectId}
          className="mb-1.5 block text-[13px] font-bold text-ink"
        >
          {label}
        </label>
      ) : null}

      <div className="relative">
        <select
          id={selectId}
          aria-describedby={errorId}
          aria-invalid={error ? true : undefined}
          className={cn(
            'block h-12 w-full cursor-pointer appearance-none rounded-sm border bg-white pl-3.5 pr-10 text-[15px] text-ink transition-colors focus:outline-none focus:ring-1 disabled:cursor-not-allowed disabled:bg-surface-soft disabled:opacity-70',
            error
              ? 'border-orange-text focus:border-orange-text focus:ring-orange-text'
              : 'border-line focus:border-blue focus:ring-blue',
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon
          name="chevron-down"
          size={16}
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
        />
      </div>

      {error ? (
        <p id={errorId} className="mt-1.5 text-xs text-orange-text">
          {error}
        </p>
      ) : null}
    </div>
  );
}
