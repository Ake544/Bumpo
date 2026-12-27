import type { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/cn';

export type FeedChipVisual = 'neutral' | 'selected' | 'recommended';

export function feedChipClasses(visual: FeedChipVisual): string {
  switch (visual) {
    case 'selected':
      return 'border-ink bg-ink text-white';
    case 'recommended':
      return 'border-transparent bg-blue-50 text-blue';
    default:
      return 'border-line bg-white text-ink-2 hover:bg-background';
  }
}

export function FeedChipButton({
  visual = 'neutral',
  extendHitArea = false,
  className,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  visual?: FeedChipVisual;
  extendHitArea?: boolean;
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex h-[26px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-[999px] border px-2.5 text-xs font-bold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
        feedChipClasses(visual),
        extendHitArea &&
          "relative after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']",
        className
      )}
      {...props}
    />
  );
}
