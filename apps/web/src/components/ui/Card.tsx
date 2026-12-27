import * as React from 'react';

import { cn } from '@/lib/cn';

export type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  raised?: boolean;
  padded?: boolean;
};

export function Card({
  children,
  className,
  raised = false,
  padded = true,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-lg border border-line bg-white',
        padded && 'p-5',
        raised && 'shadow-card',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
