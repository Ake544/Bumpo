import Link from 'next/link';

import { Flag, Tag } from '@/components/ui';

import type { SearchPod } from '../search-data';

export function MobileSearchCard({ pod }: { pod: SearchPod }) {
  return (
    <article
      data-pod-id={pod.id}
      className="relative flex flex-col gap-2 rounded-[18px] border border-line bg-white p-[14px] shadow-card"
    >
      <div className="flex items-center justify-between gap-3">
        <Tag variant={pod.categoryVariant}>{pod.categoryLabel}</Tag>
        <Tag variant="green" className="shrink-0">
          {pod.match}%
        </Tag>
      </div>

      <h3 className="text-[15px] font-bold leading-[1.5] text-ink">
        <Link
          href={`/pods/${pod.id}`}
          className="rounded-sm after:absolute after:inset-0 after:rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {pod.title}
        </Link>
      </h3>

      <span className="text-[12px] leading-[1.5] text-muted">
        <Flag /> {pod.city} · {pod.mobileRole}
      </span>
    </article>
  );
}
