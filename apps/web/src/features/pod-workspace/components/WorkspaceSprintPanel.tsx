import Link from 'next/link';

import {
  workspaceSectionHref,
  type PodWorkspace,
} from '../pod-workspace-data';

export function WorkspaceSprintPanel({ pod }: { pod: PodWorkspace }) {
  const { sprint } = pod;

  return (
    <section
      data-workspace-sprint
      className="relative flex items-center justify-between gap-6 overflow-hidden rounded-[24px] bg-blue p-6 text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span
          className="absolute block rounded-full bg-blue-dark"
          style={{ width: 200, height: 200, right: 140, top: -90 }}
        />
      </div>

      <div className="relative z-[1] flex min-w-0 flex-col gap-2">
        <span className="text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-[#C9D6FF]">
          {sprint.eyebrow}
        </span>
        <h2 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-white">
          {sprint.heading}
        </h2>
        <div
          role="progressbar"
          aria-label={sprint.progressLabel}
          aria-valuemin={0}
          aria-valuemax={sprint.totalCount}
          aria-valuenow={sprint.doneCount}
          className="h-2 w-[420px] max-w-full overflow-hidden rounded-full bg-white/30"
        >
          <div
            className="h-full rounded-full bg-white"
            style={{ width: `${sprint.percent}%` }}
          />
        </div>
      </div>

      <Link
        href={workspaceSectionHref(pod.id, 'sprint')}
        className="relative z-[1] inline-flex h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] border border-transparent bg-orange px-5 text-[15px] font-bold leading-[1.5] text-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue"
      >
        {sprint.actionLabel}
      </Link>
    </section>
  );
}
