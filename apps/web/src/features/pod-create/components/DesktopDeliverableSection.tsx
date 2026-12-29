import { POD_CREATE_COPY } from '../pod-create-data';
import { desktopInputClass, fieldLabelClass } from '../pod-create-styles';

export function DesktopDeliverableSection({
  value,
  onChange,
  onActivate,
}: {
  value: string;
  onChange: (value: string) => void;
  onActivate: () => void;
}) {
  return (
    <section
      id="pod-section-deliverable"
      data-pod-section="deliverable"
      onFocusCapture={onActivate}
      className="flex flex-col gap-4 rounded-[18px] border-2 border-orange bg-white p-5"
    >
      <h2 className="text-h3 text-ink">
        {POD_CREATE_COPY.deliverableHeading}
      </h2>

      <div>
        <label htmlFor="pod-deliverable-desktop" className={fieldLabelClass}>
          {POD_CREATE_COPY.deliverableLabel}
        </label>
        <input
          id="pod-deliverable-desktop"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={POD_CREATE_COPY.deliverablePlaceholder}
          className={desktopInputClass}
        />
        <div className="mt-[6px] text-[12.5px] leading-[1.5] text-muted">
          {POD_CREATE_COPY.deliverableHint}
        </div>
      </div>
    </section>
  );
}
