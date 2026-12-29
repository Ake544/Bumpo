import Link from 'next/link';

import { Avatar, Flag, Tag, buttonClasses } from '@/components/ui';

import {
  workspaceSectionHref,
  type PodWorkspace,
  type WorkspaceMember,
} from '../pod-workspace-data';

function MemberTile({ member }: { member: WorkspaceMember }) {
  return (
    <div
      data-workspace-member={member.id}
      className="flex items-center gap-3 rounded-[14px] bg-surface-soft p-4"
    >
      <Avatar
        initials={member.initials}
        tone={member.tone}
        size="lg"
        className="leading-[1.5]"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] font-bold leading-[1.5] text-ink">
          {member.name}
        </span>
        <span className="text-[13.5px] leading-[1.5] text-muted">
          {member.role}
        </span>
        <span className="block text-[12px] leading-[1.5] text-muted">
          <Flag className="mr-1.5" />
          {member.city}
        </span>
      </div>
      <Tag variant={member.status.variant} className="shrink-0">
        {member.status.label}
      </Tag>
    </div>
  );
}

export function WorkspaceTeamRoster({ pod }: { pod: PodWorkspace }) {
  const { roster } = pod;

  return (
    <section
      data-workspace-roster
      className="flex flex-col gap-4 rounded-[18px] border border-line bg-white p-5"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink">
          {roster.heading}
        </h2>
        <span className="text-[13.5px] leading-[1.5] text-muted">
          {roster.seatsLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {roster.members.map((member) => (
          <MemberTile key={member.id} member={member} />
        ))}

        <div
          data-workspace-open-seat
          className="flex items-center gap-3 rounded-[16px] border-2 border-dashed border-blue-100 p-4"
        >
          <Avatar
            initials="+"
            tone={5}
            size="lg"
            className="leading-[1.5]"
          />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[15px] font-bold leading-[1.5] text-ink">
              {roster.openSeat.role}
            </span>
            <span className="text-[13.5px] leading-[1.5] text-muted">
              {roster.openSeat.meta}
            </span>
          </div>
          <Link
            href={workspaceSectionHref(pod.id, 'applications')}
            className={buttonClasses({
              variant: 'primary',
              size: 'small',
              className: 'shrink-0',
            })}
          >
            {roster.openSeat.actionLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
