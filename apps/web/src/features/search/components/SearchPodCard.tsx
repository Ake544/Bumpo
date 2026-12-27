import Link from 'next/link';

import { CoverCircle, Flag, PodCover, Tag } from '@/components/ui';

import { SEARCH_COPY, type SearchPod } from '../search-data';

export function SearchPodCard({ pod }: { pod: SearchPod }) {
  return (
    <article
      data-pod-id={pod.id}
      className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-5 shadow-card"
    >
      <PodCover tone={pod.cover.tone} className="h-[132px] w-full shrink-0">
        {pod.cover.circles.map((circle, index) => (
          <CoverCircle
            key={index}
            tone={circle.tone}
            className={circle.className}
            style={{ width: circle.size, height: circle.size }}
          />
        ))}
      </PodCover>

      <div className="flex items-center justify-between gap-3">
        <Tag variant={pod.categoryVariant}>{pod.categoryLabel}</Tag>
        <Tag variant="green" className="shrink-0">
          {pod.match}% match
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

      <p className="text-[13.5px] leading-[1.5] text-muted">{pod.description}</p>

      <Tag variant="blue" className="self-start">
        {SEARCH_COPY.whyPrefix} {pod.why}
      </Tag>

      <div className="flex items-center justify-between gap-3">
        <span className="text-[13.5px] leading-[1.5] text-muted">
          <Flag /> {pod.city}
        </span>

        <Link
          href={`/pods/${pod.id}`}
          className="inline-flex h-[38px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border border-transparent bg-blue px-[14px] text-[13.5px] font-bold leading-[1.5] text-white transition-colors hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {SEARCH_COPY.view}
        </Link>
      </div>
    </article>
  );
}
