'use client';

import * as React from 'react';

import { cn } from '@/lib/cn';

type SkeletonProps = React.HTMLAttributes<HTMLDivElement> & {
  width?: string | number;
  height?: string | number;
};

export function Skeleton({
  className,
  width = '100%',
  height = '20px',
  ...props
}: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-md bg-surface-soft', className)}
      style={{ width, height }}
      {...props}
    />
  );
}
