'use client';

import { CoverCircle, PodCover } from '@/components/ui';
import { cn } from '@/lib/cn';

import { APPLY_COPY } from '../apply-data';

const changeButtonClasses =
  'inline-flex h-[38px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-transparent px-3.5 text-[13.5px] font-bold leading-[1.5] text-blue transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2';

const mobileHitAreaClasses =
  "relative after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']";

export function ApplyProofCard({
  variant,
  title,
  meta,
  onChange,
}: {
  variant: 'desktop' | 'mobile';
  title: string;
  meta: string;
  onChange: () => void;
}) {
  const isDesktop = variant === 'desktop';

  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-[18px] border border-line bg-white',
        isDesktop ? 'p-3' : 'p-[10px]'
      )}
    >
      <PodCover
        tone="ink"
        className={cn(
          'shrink-0 rounded-[14px]',
          isDesktop ? 'h-[54px] w-[84px]' : 'h-11 w-16'
        )}
      >
        <CoverCircle
          tone="orange"
          style={
            isDesktop
              ? { width: 36, height: 36, left: 24, top: 9 }
              : { width: 22, height: 22, left: 21, top: 11 }
          }
        />
      </PodCover>

      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
          {title}
        </span>
        <span
          className={cn(
            'text-xs leading-[1.5] text-muted',
            isDesktop && 'truncate'
          )}
        >
          {meta}
        </span>
      </div>

      <button
        type="button"
        onClick={onChange}
        className={cn(
          changeButtonClasses,
          !isDesktop && mobileHitAreaClasses
        )}
      >
        {APPLY_COPY.changeLabel}
      </button>
    </div>
  );
}
