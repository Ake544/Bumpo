import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';

export function NetworkEmptyState({
  title,
  body,
  actionLabel,
  onAction,
  className,
  variant = 'desktop',
}: {
  title: string;
  body: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
  variant?: 'desktop' | 'mobile';
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-[18px] border border-dashed border-line bg-white/70 px-6 py-10 text-center',
        className
      )}
    >
      <p className="text-[15px] font-bold leading-[1.5] text-ink">{title}</p>
      <p className="mt-1 max-w-[380px] text-[13.5px] leading-[1.5] text-muted">
        {body}
      </p>
      {actionLabel && onAction ? (
        <Button
          type="button"
          variant="light"
          size="small"
          onClick={onAction}
          className={cn(
            'mt-4',
            variant === 'mobile' &&
              "relative after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']"
          )}
        >
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
