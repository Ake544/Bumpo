import { Avatar } from '@/components/ui';
import { cn } from '@/lib/cn';

import type { PodChatMember } from '../pod-group-chat-data';

export function MembersRail({ members }: { members: PodChatMember[] }) {
  return (
    <section
      data-members-rail
      className="glass flex flex-col gap-3 rounded-[20px] p-5"
    >
      <h2 className="text-[17px] font-bold leading-[1.3] text-ink">Members</h2>

      {members.map((member) => (
        <div key={member.id} className="flex items-center gap-3">
          <Avatar initials={member.initials} tone={member.tone} />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
              {member.name}
            </span>
            <span className="text-[12px] leading-[1.5] text-muted">
              {member.role}
            </span>
          </div>
          <span
            aria-hidden="true"
            className={cn(
              'block h-[9px] w-[9px] shrink-0 rounded-full',
              member.online ? 'bg-green' : 'bg-muted'
            )}
          />
          <span className="sr-only">
            {member.online ? 'Online' : 'Away'}
          </span>
        </div>
      ))}
    </section>
  );
}
