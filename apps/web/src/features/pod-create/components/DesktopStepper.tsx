import { Avatar } from '@/components/ui';

import {
  POD_CREATE_COPY,
  POD_CREATE_STEPS,
  type PodCreateStep,
} from '../pod-create-data';
import type { PodCreateChecklist } from '../use-pod-create-form';

function ChecklistRow({
  done,
  label,
  checkKey,
}: {
  done: boolean;
  label: string;
  checkKey: string;
}) {
  return (
    <div
      data-pod-check={checkKey}
      data-pod-check-status={done ? 'done' : 'missing'}
      className="flex items-center gap-2 text-[13.5px] leading-[1.5] text-ink"
    >
      <span
        className={
          done
            ? 'font-bold leading-[1.5] text-green'
            : 'font-bold leading-[1.5] text-orange-text'
        }
      >
        {done ? POD_CREATE_COPY.statusDone : POD_CREATE_COPY.statusMissing}
      </span>
      {label}
    </div>
  );
}

export function DesktopStepper({
  activeStep,
  checklist,
  onStepSelect,
}: {
  activeStep: number;
  checklist: PodCreateChecklist;
  onStepSelect: (step: PodCreateStep) => void;
}) {
  return (
    <aside
      data-pod-region="stepper"
      aria-label="Pod creation steps"
      className="glass hidden w-[260px] shrink-0 flex-col gap-2 rounded-[20px] p-5 xl:flex"
    >
      <div className="flex flex-col gap-2">
        {POD_CREATE_STEPS.map((step) => {
          const active = activeStep === step.number;
          return (
            <button
              key={step.number}
              type="button"
              aria-current={active ? 'step' : undefined}
              onClick={() => onStepSelect(step)}
              className={
                active
                  ? 'flex w-full items-center gap-3 rounded-[12px] bg-blue-50 px-[14px] py-[11px] text-left text-[15px] font-bold leading-[1.5] text-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2'
                  : 'flex w-full items-center gap-3 rounded-[12px] px-[14px] py-[11px] text-left text-[15px] font-bold leading-[1.5] text-ink-2 transition-colors hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2'
              }
            >
              <Avatar
                initials={String(step.number)}
                tone={active ? 1 : 5}
                size="sm"
              />
              <span className="min-w-0 flex-1">{step.label}</span>
            </button>
          );
        })}
      </div>

      <div className="h-px w-full bg-line" />

      <div className="flex flex-col gap-2">
        <span className="block text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-muted">
          {POD_CREATE_COPY.publishChecklist}
        </span>
        <ChecklistRow
          done={checklist.conceptDone}
          label={POD_CREATE_COPY.checklistConcept}
          checkKey="concept"
        />
        <ChecklistRow
          done={checklist.roleDone}
          label={POD_CREATE_COPY.checklistRole}
          checkKey="role"
        />
        <ChecklistRow
          done={checklist.deliverableDone}
          label={POD_CREATE_COPY.checklistDeliverable}
          checkKey="deliverable"
        />
      </div>
    </aside>
  );
}
