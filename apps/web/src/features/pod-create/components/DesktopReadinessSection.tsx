import { cn } from '@/lib/cn';

import {
  DESKTOP_READINESS_OPTIONS,
  POD_CREATE_COPY,
} from '../pod-create-data';

export function DesktopReadinessSection({
  selected,
  onToggle,
  onActivate,
}: {
  selected: string[];
  onToggle: (label: string) => void;
  onActivate: () => void;
}) {
  return (
    <section
      id="pod-section-readiness"
      data-pod-section="readiness"
      onFocusCapture={onActivate}
      className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-5"
    >
      <h2 className="text-h3 text-ink">{POD_CREATE_COPY.readinessHeading}</h2>

      <div className="flex flex-wrap items-center gap-2">
        {DESKTOP_READINESS_OPTIONS.map((label) => {
          const active = selected.includes(label);
          return (
            <button
              key={label}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(label)}
              className={cn(
                'inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-[999px] border px-3.5 text-[13px] font-semibold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
                active
                  ? 'border-transparent bg-green-50 text-green'
                  : 'border-line bg-white text-ink-2 hover:border-ink/30'
              )}
            >
              {label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
