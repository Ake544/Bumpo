import { Avatar, Tag } from '@/components/ui';

import type {
  BuilderConnectionState,
  FeedBuilder,
} from '../feed-data';
import { ConnectButton } from './ConnectButton';

export function FeedBuilderCard({
  builder,
  connection,
  onCycleConnect,
}: {
  builder: FeedBuilder;
  connection?: BuilderConnectionState;
  onCycleConnect: (builderId: string) => void;
}) {
  return (
    <article
      data-builder-id={builder.id}
      className="flex items-center gap-4 rounded-[18px] border border-line bg-white p-5 shadow-card"
    >
      <Avatar
        initials={builder.initials}
        tone={builder.tone}
        size="lg"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="text-[17px] font-bold leading-[1.3] text-ink">
          {builder.name}
        </h3>
        <p className="text-[13.5px] leading-[1.5] text-muted">
          {builder.role} · {builder.city}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          {builder.skills.map((skill, index) => (
            <Tag key={skill} variant={index === 0 ? 'blue' : 'neutral'}>
              {skill}
            </Tag>
          ))}
        </div>
      </div>

      <ConnectButton
        builderName={builder.name}
        state={connection}
        onCycle={() => onCycleConnect(builder.id)}
      />
    </article>
  );
}
