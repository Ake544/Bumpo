import { Button, Card, IconBox, Tag } from '@/components/ui';
import { cn } from '@/lib/cn';

import {
  POD_DETAIL_COPY,
  type PodDetail,
  type PodDetailChip,
} from '../pod-detail-data';
import { PillChip } from './PodDetailChip';

function ReadinessChip({
  chip,
  className,
}: {
  chip: PodDetailChip;
  className?: string;
}) {
  return (
    <PillChip variant={chip.variant} className={className}>
      {chip.label}
    </PillChip>
  );
}

export function PodDetailMain({
  pod,
  onApply,
}: {
  pod: PodDetail;
  onApply: (roleTitle?: string) => void;
}) {
  return (
    <>
      <Card className="flex flex-col gap-3">
        <h2 className="text-h3 text-ink">{pod.problem.heading}</h2>
        <p className="text-[15px] leading-[1.5] text-ink-2">
          {pod.problem.body}
        </p>
        <div className="grid grid-cols-3 gap-5">
          {pod.problem.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-1 rounded-[14px] bg-[#EEF0F6] p-4"
            >
              <span className="text-xs font-bold leading-[1.5] text-muted">
                {fact.label}
              </span>
              <span className="text-[15px] font-bold leading-[1.5] text-ink">
                {fact.value}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <section className="relative flex flex-col gap-3 overflow-hidden rounded-[20px] bg-blue p-6 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <span
            className="absolute block rounded-full bg-blue-dark"
            style={{ width: 180, height: 180, right: -30, top: -50 }}
          />
        </div>
        <span className="relative z-[1] text-xs font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-[#C9D6FF]">
          {pod.deliverable.eyebrow}
        </span>
        <h2 className="relative z-[1] text-h3 text-white">
          {pod.deliverable.heading}
        </h2>
        <div className="relative z-[1] flex flex-wrap items-center gap-3">
          {pod.deliverable.chips.map((chip) => (
            <Tag key={chip} variant="whiteGlass">
              {chip}
            </Tag>
          ))}
        </div>
      </section>

      <Card className="flex flex-col gap-3">
        <h2 className="text-h3 text-ink">{pod.readiness.heading}</h2>
        <div className="flex flex-wrap items-center gap-2">
          {pod.readiness.desktopChips.map((chip) => (
            <ReadinessChip key={chip.label} chip={chip} />
          ))}
        </div>
      </Card>

      <Card className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-h3 text-ink">{pod.roles.heading}</h2>
          <span className="text-[13.5px] leading-[1.5] text-muted">
            {pod.roles.countLabel}
          </span>
        </div>

        {pod.roles.items.map((role) => {
          const filled = role.status === 'filled';

          return (
            <div
              key={role.id}
              data-role-id={role.id}
              className={cn(
                'flex items-center gap-4 rounded-[14px] bg-[#EEF0F6] p-4',
                filled && 'opacity-70'
              )}
            >
              <IconBox icon={role.icon} tone={role.tone} />

              <div className="flex min-w-0 flex-1 flex-col">
                <span className="text-[17px] font-bold leading-[1.3] text-ink">
                  {role.title}
                </span>
                <span className="text-[13.5px] leading-[1.5] text-muted">
                  {role.description}
                </span>

                {role.desktopTags.length > 0 ? (
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {role.desktopTags.map((tag) => (
                      <Tag key={tag.label} variant={tag.variant}>
                        {tag.label}
                      </Tag>
                    ))}
                  </div>
                ) : null}
              </div>

              {filled ? (
                <PillChip variant="green">
                  {POD_DETAIL_COPY.filledLabel}
                </PillChip>
              ) : (
                <Button
                  variant="primary"
                  type="button"
                  onClick={() => onApply(role.title)}
                >
                  {pod.actions.applyRole}
                </Button>
              )}
            </div>
          );
        })}
      </Card>

      <Card className="flex flex-col gap-3">
        <h2 className="text-h3 text-ink">{pod.team.heading}</h2>
        <div className="flex items-center gap-4">
          {pod.team.members.map((member) => (
            <div key={member.name} className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={cn(
                  'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] leading-[1.5] font-extrabold',
                  member.tone === 2
                    ? 'bg-orange text-ink'
                    : 'bg-orange-100 text-orange-text'
                )}
              >
                {member.initials}
              </span>
              <div className="flex flex-col">
                <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
                  {member.name}
                </span>
                <span className="text-xs leading-[1.5] text-muted">
                  {member.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}
