import { IconBox } from '@/components/ui';

import type { PodWorkspace } from '../pod-workspace-data';

export function WorkspacePinnedAnnouncement({ pod }: { pod: PodWorkspace }) {
  const { announcement } = pod;

  return (
    <section
      data-workspace-announcement
      className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-5"
    >
      <h2 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink">
        {announcement.heading}
      </h2>
      <div className="flex items-start gap-3 rounded-[14px] bg-surface-soft p-4">
        <IconBox icon={announcement.icon} tone="orange" />
        <div className="flex min-w-0 flex-col">
          <span className="text-[15px] font-bold leading-[1.5] text-ink">
            {announcement.title}
          </span>
          <span className="text-[13.5px] leading-[1.5] text-muted">
            {announcement.body}
          </span>
        </div>
      </div>
    </section>
  );
}
