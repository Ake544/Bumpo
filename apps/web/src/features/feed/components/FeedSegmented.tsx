import { cn } from '@/lib/cn';

import { FEED_COPY, type FeedView } from '../feed-data';

const OPTIONS: Array<{ value: FeedView; label: string }> = [
  { value: 'pods', label: FEED_COPY.findPod },
  { value: 'builders', label: FEED_COPY.findBuilders },
];

export function FeedSegmented({
  view,
  onChange,
  stretch = false,
}: {
  view: FeedView;
  onChange: (view: FeedView) => void;
  stretch?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label="Feed view"
      className={cn('seg-control', stretch ? 'flex w-full' : 'inline-flex')}
    >
      {OPTIONS.map((option) => {
        const active = option.value === view;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'inline-flex items-center justify-center whitespace-nowrap rounded-[10px] px-[18px] py-[9px] text-[14px] font-bold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
              stretch && 'flex-1',
              active
                ? 'bg-white text-ink shadow-seg'
                : 'text-muted hover:text-ink'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
