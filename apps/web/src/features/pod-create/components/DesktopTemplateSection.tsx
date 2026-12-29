import { Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

import {
  POD_CREATE_COPY,
  TEMPLATE_OPTIONS,
  TEMPLATE_TONE_CLASSES,
  type TemplateId,
} from '../pod-create-data';

export function DesktopTemplateSection({
  templateId,
  onSelect,
  onActivate,
}: {
  templateId: TemplateId;
  onSelect: (templateId: TemplateId) => void;
  onActivate: () => void;
}) {
  return (
    <section
      id="pod-section-template"
      data-pod-section="template"
      onFocusCapture={onActivate}
      className="flex flex-col gap-4 rounded-[18px] border border-line bg-white p-5"
    >
      <h2 className="text-h3 text-ink">{POD_CREATE_COPY.templateHeading}</h2>

      <div className="grid grid-cols-3 gap-5">
        {TEMPLATE_OPTIONS.map((option) => {
          const selected = option.id === templateId;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(option.id)}
              className={cn(
                'flex flex-col gap-2 rounded-[16px] border-2 p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
                selected
                  ? 'border-blue bg-blue-50'
                  : 'border-line bg-transparent hover:border-blue/40'
              )}
            >
              <span
                className={cn(
                  'inline-flex h-11 w-11 items-center justify-center rounded-[12px]',
                  TEMPLATE_TONE_CLASSES[option.tone]
                )}
              >
                <Icon name={option.icon} size={20} />
              </span>
              <span className="block text-[17px] font-bold leading-[1.3] text-ink">
                {option.desktopLabel}
              </span>
              <span className="block text-[13.5px] leading-[1.5] text-muted">
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
