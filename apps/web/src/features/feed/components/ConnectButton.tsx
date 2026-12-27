import { cn } from '@/lib/cn';

import { FEED_COPY, type BuilderConnectionState } from '../feed-data';

export function ConnectButton({
  builderName,
  state,
  onCycle,
  className,
}: {
  builderName: string;
  state?: BuilderConnectionState;
  onCycle: () => void;
  className?: string;
}) {
  const label =
    state === 'requested'
      ? FEED_COPY.requested
      : state === 'connected'
        ? FEED_COPY.connected
        : FEED_COPY.connect;

  const ariaLabel =
    state === 'requested'
      ? `Requested to connect with ${builderName}`
      : state === 'connected'
        ? `Connected with ${builderName}`
        : `Connect with ${builderName}`;

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-pressed={Boolean(state)}
      onClick={onCycle}
      className={cn(
        "relative inline-flex h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border px-3.5 text-[13.5px] font-bold leading-[1.5] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2",
        state === 'connected'
          ? 'border-transparent bg-green-50 text-green'
          : state === 'requested'
            ? 'border-blue-100 bg-blue-50 text-blue'
            : 'border-line bg-white text-ink hover:bg-background',
        className
      )}
    >
      {label}
    </button>
  );
}
