import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export function PillChip({
  children,
  variant = 'green',
  className,
}: {
  children: ReactNode;
  variant?: 'green' | 'grey';
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-[999px] border border-transparent px-3.5 text-[13px] font-semibold leading-[1.5]',
        variant === 'green'
          ? 'bg-green-50 text-green'
          : 'bg-[#EEF0F5] text-ink-2',
        className
      )}
    >
      {children}
    </span>
  );
}
