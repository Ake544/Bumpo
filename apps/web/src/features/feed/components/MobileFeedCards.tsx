import Link from 'next/link';

import {
  Avatar,
  CoverCircle,
  Flag,
  PodCover,
  Tag,
} from '@/components/ui';

import {
  FEED_COPY,
  type BuilderConnectionState,
  type FeedBuilder,
  type FeedPod,
} from '../feed-data';
import { ConnectButton } from './ConnectButton';

export function MobileBigPodCard({ pod }: { pod: FeedPod }) {
  return (
    <article
      data-pod-id={pod.id}
      className="relative flex flex-col gap-3 rounded-[18px] border border-line bg-white p-3.5 shadow-card"
    >
      <PodCover
        tone={pod.mobileBigCover.tone}
        className="h-[150px] w-full shrink-0"
      >
        {pod.mobileBigCover.circles.map((circle, index) => (
          <CoverCircle
            key={index}
            tone={circle.tone}
            className={circle.className}
            style={{ width: circle.size, height: circle.size }}
          />
        ))}
        <Tag variant="darkGlass" className="absolute left-3 top-3">
          {pod.match}% match
        </Tag>
      </PodCover>

      <div className="flex items-center justify-between gap-3">
        <Tag variant={pod.categoryVariant}>{pod.categoryLabel}</Tag>
        <Tag variant="grey">
          <Flag />
          {pod.city}
        </Tag>
      </div>

      <h3 className="text-[17px] font-bold leading-[1.3] text-ink">
        <Link
          href={`/pods/${pod.id}`}
          className="rounded-sm transition-colors hover:text-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {pod.title}
        </Link>
      </h3>

      <div className="flex flex-wrap items-center gap-2">
        {pod.mobileRoles.map((role) => (
          <Tag key={role} variant="blue">
            {role}
          </Tag>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Avatar
            initials={pod.creator.initials}
            tone={pod.creator.tone}
            size="sm"
          />
          <span className="min-w-0 text-[12px] leading-[1.5] text-muted">
            {pod.creator.shortName} · {pod.creator.shortReadiness}
          </span>
        </div>

        <Link
          href={`/pods/${pod.id}`}
          className="relative inline-flex h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border border-transparent bg-blue px-3.5 text-[13.5px] font-bold leading-[1.5] text-white transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {FEED_COPY.apply}
        </Link>
      </div>
    </article>
  );
}

export function MobileCompactPodCard({ pod }: { pod: FeedPod }) {
  return (
    <Link
      href={`/pods/${pod.id}`}
      data-pod-id={pod.id}
      className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-3 shadow-card transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
    >
      <PodCover
        tone={pod.compactCover.tone}
        className="h-[84px] w-[84px] shrink-0"
      >
        {pod.compactCover.circles.map((circle, index) => (
          <CoverCircle
            key={index}
            tone={circle.tone}
            className={circle.className}
            style={{ width: circle.size, height: circle.size }}
          />
        ))}
      </PodCover>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <Tag variant={pod.categoryVariant}>{pod.categoryLabel}</Tag>
          <Tag variant="green" className="shrink-0">
            {pod.match}%
          </Tag>
        </div>
        <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
          {pod.mobileTitle ?? pod.title}
        </span>
        <span className="text-[12px] leading-[1.5] text-muted">
          {pod.compactRoles}
        </span>
      </div>
    </Link>
  );
}

export function MobileBuilderCard({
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
      className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-3.5 shadow-card"
    >
      <Avatar
        initials={builder.initials}
        tone={builder.tone}
        size="md"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-[13.5px] font-bold leading-[1.5] text-ink">
          {builder.name}
        </h3>
        <span className="text-[12px] leading-[1.5] text-muted">
          {builder.role} · {builder.city}
        </span>
      </div>
      <ConnectButton
        builderName={builder.name}
        state={connection}
        onCycle={() => onCycleConnect(builder.id)}
      />
    </article>
  );
}
