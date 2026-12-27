import * as React from 'react';

import { cn } from '@/lib/cn';

export type AvatarTone = 1 | 2 | 3 | 4 | 5 | 6;
export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export type AvatarPerson = {
  initials: string;
  tone?: AvatarTone;
};

const toneClasses: Record<AvatarTone, string> = {
  1: 'bg-blue text-white',
  2: 'bg-orange text-ink',
  3: 'bg-ink text-white',
  4: 'bg-orange-100 text-orange-text',
  5: 'bg-blue-100 text-blue',
  6: 'bg-green-50 text-green',
};

const sizeClasses: Record<AvatarSize, string> = {
  sm: 'h-7 w-7 text-[11px]',
  md: 'h-10 w-10 text-sm',
  lg: 'h-14 w-14 text-[19px]',
  xl: 'h-[104px] w-[104px] text-[34px]',
};

export function Avatar({
  initials,
  tone = 1,
  size = 'md',
  className,
  ...props
}: {
  initials: string;
  tone?: AvatarTone;
  size?: AvatarSize;
} & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-full font-extrabold',
        toneClasses[tone],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {initials}
    </span>
  );
}

export function AvatarStack({
  people,
  size = 'sm',
  className,
}: {
  people: AvatarPerson[];
  size?: AvatarSize;
  className?: string;
}) {
  return (
    <div className={cn('flex items-center', className)}>
      {people.map((person, index) => (
        <Avatar
          key={`${person.initials}-${index}`}
          initials={person.initials}
          tone={person.tone}
          size={size}
          className={cn(index > 0 && '-ml-2.5', 'ring-2 ring-white')}
        />
      ))}
    </div>
  );
}
