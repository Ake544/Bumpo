import Link from 'next/link';

import {
  Avatar,
  CoverCircle,
  Flag,
  Icon,
  PodCover,
  Tag,
} from '@/components/ui';
import { cn } from '@/lib/cn';

import { FEED_COPY, type FeedPod } from '../feed-data';

export function FeedPodCard({
  pod,
  saved,
  onToggleSave,
}: {
  pod: FeedPod;
  saved: boolean;
  onToggleSave: (podId: string) => void;
}) {
  return (
    <article
      data-pod-id={pod.id}
      className="flex items-start gap-5 rounded-[18px] border border-line bg-white p-5 shadow-card"
    >
      <PodCover
        tone={pod.cover.tone}
        className="h-[170px] w-[150px] shrink-0"
      >
        {pod.cover.circles.map((circle, index) => (
          <CoverCircle
            key={index}
            tone={circle.tone}
            className={circle.className}
            style={{ width: circle.size, height: circle.size }}
          />
        ))}
      </PodCover>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Tag variant={pod.categoryVariant}>{pod.categoryLabel}</Tag>
            <Tag variant="grey">
              <Flag />
              {pod.city}
            </Tag>
          </div>
          <Tag variant="green" className="shrink-0">
            {pod.match}% match
          </Tag>
        </div>

        <h3 className="text-[19px] font-bold leading-[1.3] text-ink">
          <Link
            href={`/pods/${pod.id}`}
            className="rounded-sm transition-colors hover:text-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
          >
            {pod.title}
          </Link>
        </h3>

        <p className="text-[13.5px] leading-[1.5] text-muted">
          {pod.description}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {pod.roles.map((role) => (
            <Tag key={role.label} variant="blue">
              {role.label} · {role.hours}
            </Tag>
          ))}
          <Tag variant="neutral">{pod.compensation}</Tag>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <Avatar
              initials={pod.creator.initials}
              tone={pod.creator.tone}
              size="sm"
            />
            <span className="min-w-0 text-[13.5px] leading-[1.5] text-ink">
              <b className="font-bold">{pod.creator.name}</b> ·{' '}
              {pod.creator.readiness}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label={saved ? FEED_COPY.unsaveLabel : FEED_COPY.saveLabel}
              aria-pressed={saved}
              onClick={() => onToggleSave(pod.id)}
              className={cn(
                'inline-flex h-[38px] w-11 items-center justify-center rounded-[10px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
                saved
                  ? 'border-blue-100 bg-blue-50 text-blue'
                  : 'border-line bg-white text-ink hover:bg-background'
              )}
            >
              <Icon
                name="bookmark"
                size={20}
                className={saved ? 'fill-current' : undefined}
              />
            </button>

            <Link
              href={`/pods/${pod.id}`}
              className="inline-flex h-[38px] items-center justify-center whitespace-nowrap rounded-[10px] border border-transparent bg-blue px-3.5 text-[13.5px] font-bold leading-[1.5] text-white transition-colors hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {FEED_COPY.viewPod}
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
