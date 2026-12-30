import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

export function PinnedBanner({
  label,
  compact = false,
}: {
  label: string;
  compact?: boolean;
}) {
  return (
    <div
      data-pinned-banner
      className={cn(
        'flex items-center bg-orange-50',
        compact
          ? 'relative z-[2] mx-4 mt-[10px] gap-2 rounded-[12px] p-3'
          : 'gap-3 p-3'
      )}
    >
      <Icon name="pushpin" size={16} className="text-orange-text" />
      <span
        className={cn(
          'font-bold leading-[1.5] text-orange-text',
          compact ? 'text-[12px]' : 'text-[13.5px]'
        )}
      >
        {label}
      </span>
    </div>
  );
}
