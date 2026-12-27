import { cn } from '@/lib/cn';

export function Flag({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex h-[13px] w-[18px] shrink-0 flex-col overflow-hidden rounded-[3px]',
        className
      )}
    >
      <span className="block flex-1 bg-[#2E9E44]" />
      <span className="block flex-1 bg-[#FFD400]" />
      <span className="block flex-1 bg-[#E5322D]" />
    </span>
  );
}
