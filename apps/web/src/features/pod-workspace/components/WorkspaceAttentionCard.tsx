import Link from 'next/link';

import { IconBox } from '@/components/ui';

import {
  workspaceSectionHref,
  type PodWorkspace,
} from '../pod-workspace-data';

export function WorkspaceAttentionCard({ pod }: { pod: PodWorkspace }) {
  return (
    <section
      data-workspace-attention
      className="glass flex flex-col gap-3 rounded-[20px] p-5"
    >
      <h2 className="text-[17px] font-bold leading-[1.3] text-ink">
        {pod.attention.heading}
      </h2>

      {pod.attention.items.map((item) => (
        <Link
          key={item.id}
          href={workspaceSectionHref(pod.id, item.section)}
          className="flex items-center gap-3 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          <IconBox icon={item.icon} tone={item.tone} />
          <div className="flex min-w-0 flex-col">
            <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
              {item.title}
            </span>
            <span className="text-[12px] leading-[1.5] text-muted">
              {item.subtitle}
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}
