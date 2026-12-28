import * as React from 'react';

import { cn } from '@/lib/cn';

export type TagVariant =
  | 'neutral'
  | 'selected'
  | 'blue'
  | 'orange'
  | 'green'
  | 'grey'
  | 'darkGlass'
  | 'whiteGlass';

export const tagBaseClasses =
  'inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-[999px] border px-2.5 text-xs font-bold leading-[1.5]';

export const tagVariantClasses: Record<TagVariant, string> = {
  neutral: 'border-line bg-white text-ink-2',
  selected: 'border-ink bg-ink text-white',
  blue: 'border-transparent bg-blue-50 text-blue',
  orange: 'border-transparent bg-orange-50 text-orange-text',
  green: 'border-transparent bg-green-50 text-green',
  grey: 'border-transparent bg-[#EEF0F5] text-ink-2',
  darkGlass: 'border-white/40 bg-[rgba(11,16,32,0.5)] text-white',
  whiteGlass:
    'border-[rgba(255,255,255,0.4)] bg-[rgba(255,255,255,0.18)] text-white',
};

export function tagClasses({
  variant = 'neutral',
  className,
}: {
  variant?: TagVariant;
  className?: string;
} = {}) {
  return cn(tagBaseClasses, tagVariantClasses[variant], className);
}

export type TagProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: TagVariant;
};

export function Tag({
  children,
  className,
  variant = 'neutral',
  ...props
}: TagProps) {
  return (
    <span className={tagClasses({ variant, className })} {...props}>
      {children}
    </span>
  );
}
