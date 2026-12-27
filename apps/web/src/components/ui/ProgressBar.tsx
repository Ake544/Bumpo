import { cn } from '@/lib/cn';

export function ProgressBar({
  value,
  tone = 'blue',
  className,
  label,
}: {
  value: number;
  tone?: 'blue' | 'orange';
  className?: string;
  label?: string;
}) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      aria-label={label}
      className={cn(
        'h-2 overflow-hidden rounded-full bg-[#E3E7F2]',
        className
      )}
    >
      <div
        className={cn(
          'h-full rounded-full',
          tone === 'orange' ? 'bg-orange' : 'bg-blue'
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
