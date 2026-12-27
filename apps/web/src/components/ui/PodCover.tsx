import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

export type CoverTone =
  | 'blue'
  | 'orange'
  | 'ink'
  | 'orangeSoft'
  | 'blueSoft'
  | 'white';

export type CoverCircleTone =
  | 'blue'
  | 'orange'
  | 'ink'
  | 'orangeSoft'
  | 'blueSoft'
  | 'white';

const coverToneClasses: Record<CoverTone, string> = {
  blue: 'bg-blue',
  orange: 'bg-orange',
  ink: 'bg-ink',
  orangeSoft: 'bg-orange-100',
  blueSoft: 'bg-blue-100',
  white: 'bg-white',
};

const circleToneClasses: Record<CoverCircleTone, string> = {
  blue: 'bg-blue',
  orange: 'bg-orange',
  ink: 'bg-ink',
  orangeSoft: 'bg-orange-100',
  blueSoft: 'bg-blue-100',
  white: 'bg-white',
};

export function PodCover({
  tone = 'blue',
  className,
  children,
}: {
  tone?: CoverTone;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden rounded-[14px]',
        coverToneClasses[tone],
        className
      )}
    >
      {children}
    </div>
  );
}

export function CoverCircle({
  tone = 'orange',
  className,
}: {
  tone?: CoverCircleTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'absolute block rounded-full',
        circleToneClasses[tone],
        className
      )}
    />
  );
}
