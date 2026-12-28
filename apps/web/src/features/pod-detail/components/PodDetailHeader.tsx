import { Flag, Tag } from '@/components/ui';

import type { PodDetail } from '../pod-detail-data';

export function PodDetailHeader({ pod }: { pod: PodDetail }) {
  return (
    <header
      data-pod-header
      className="glass flex flex-col gap-4 rounded-[24px] p-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Tag variant="orange">{pod.categoryLabel}</Tag>
        <Tag variant="green">{pod.openRolesLabel}</Tag>
        <Tag variant="grey" className="gap-1.5">
          <Flag />
          {pod.location}
        </Tag>
        <Tag variant="grey">{pod.languages}</Tag>
        <Tag variant="blue">{pod.matchDesktop}</Tag>
      </div>

      <h1 className="text-h2 text-ink">{pod.title}</h1>
      <p className="text-lead">{pod.lead}</p>
    </header>
  );
}
