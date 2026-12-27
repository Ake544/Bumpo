import { Avatar } from '@/components/ui';

import {
  FEED_BUILDERS,
  FEED_COPY,
  type BuilderConnectionState,
} from '../feed-data';
import { ConnectButton } from './ConnectButton';

export function FeedRail({
  connections,
  onCycleConnect,
}: {
  connections: Record<string, BuilderConnectionState>;
  onCycleConnect: (builderId: string) => void;
}) {
  return (
    <aside
      aria-label="Feed highlights"
      className="hidden w-[320px] shrink-0 flex-col gap-4 xl:flex"
    >
      <section
        aria-labelledby="feed-profile-strength-heading"
        className="relative flex flex-col gap-3 overflow-hidden rounded-[20px] bg-blue p-5 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="absolute bottom-[-50px] right-[-40px] block h-[140px] w-[140px] rounded-full bg-orange" />
        </div>

        <span
          id="feed-profile-strength-heading"
          className="relative z-[1] text-[15px] font-bold leading-[1.5]"
        >
          {FEED_COPY.profileStrength}
        </span>

        <div className="relative z-[1] flex items-center justify-between gap-3">
          <span className="text-[34px] font-extrabold leading-[1.5]">
            {FEED_COPY.profileStrengthValue}
          </span>
          <span className="text-[13.5px] leading-[1.5] text-[#DDE4FF]">
            {FEED_COPY.profileStrengthHint}
          </span>
        </div>

        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={80}
          aria-label={FEED_COPY.profileStrength}
          className="relative z-[1] h-2 overflow-hidden rounded-full bg-white/30"
        >
          <span className="block h-full w-[80%] rounded-full bg-white" />
        </div>
      </section>

      <section
        aria-labelledby="feed-builders-heading"
        className="glass flex flex-col gap-3 rounded-[20px] p-5"
      >
        <h2
          id="feed-builders-heading"
          className="text-[17px] font-bold leading-[1.3] text-ink"
        >
          {FEED_COPY.buildersToMeet}
        </h2>

        {FEED_BUILDERS.map((builder) => (
          <div key={builder.id} className="flex items-center gap-3">
            <Avatar
              initials={builder.initials}
              tone={builder.tone}
              size="md"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
                {builder.name}
              </span>
              <span className="text-[12px] leading-[1.5] text-muted">
                {builder.role}, {builder.city}
              </span>
            </div>
            <ConnectButton
              builderName={builder.name}
              state={connections[builder.id]}
              onCycle={() => onCycleConnect(builder.id)}
            />
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2 rounded-[18px] border border-line bg-white p-5">
        <span className="text-eyebrow text-muted">{FEED_COPY.whyLabel}</span>
        <p className="text-[13.5px] leading-[1.5] text-ink-2">
          {FEED_COPY.whyText}
        </p>
      </section>
    </aside>
  );
}
