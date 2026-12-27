import * as React from 'react';

import { cn } from '@/lib/cn';

export type BadgeVariant =
  | 'neutral'
  | 'selected'
  | 'blue'
  | 'orange'
  | 'green'
  | 'grey'
  | 'glass';

export type BadgeSize = 'md' | 'tag';

export type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
  size?: BadgeSize;
};

const variantClasses: Record<BadgeVariant, string> = {
  neutral: 'border-line bg-white text-ink-2',
  selected: 'border-ink bg-ink text-white',
  blue: 'border-transparent bg-blue-50 text-blue',
  orange: 'border-transparent bg-orange-50 text-orange-text',
  green: 'border-transparent bg-green-50 text-green',
  grey: 'border-transparent bg-[#EEF0F5] text-ink-2',
  glass: 'border-white/40 bg-white/18 text-white',
};

const sizeClasses: Record<BadgeSize, string> = {
  md: 'h-[34px] gap-1.5 px-3.5 text-[13px]',
  tag: 'h-[26px] gap-1.5 px-2.5 text-xs',
};

export function Badge({
  children,
  className,
  variant = 'neutral',
  size = 'md',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center whitespace-nowrap rounded-full border font-semibold',
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
