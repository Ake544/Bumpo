import { POD_CREATE_COPY } from '../pod-create-data';
import {
  desktopInputClass,
  desktopTextareaClass,
  fieldLabelClass,
} from '../pod-create-styles';
import type { PodCreateDraft } from '../pod-create-storage';

type ProblemField = keyof Pick<
  PodCreateDraft,
  | 'title'
  | 'summary'
  | 'niche'
  | 'platform'
  | 'cadence'
  | 'monetization'
  | 'referenceLink'
>;

export function DesktopProblemSection({
  draft,
  onChange,
  onActivate,
}: {
  draft: PodCreateDraft;
  onChange: (field: ProblemField, value: string) => void;
  onActivate: () => void;
}) {
  return (
    <section
      id="pod-section-problem"
      data-pod-section="problem"
      onFocusCapture={onActivate}
      className="flex flex-col gap-4 rounded-[18px] border border-line bg-white p-5"
    >
      <h2 className="text-h3 text-ink">{POD_CREATE_COPY.problemHeading}</h2>

      <div>
        <label htmlFor="pod-title-desktop" className={fieldLabelClass}>
          {POD_CREATE_COPY.titleLabel}
        </label>
        <input
          id="pod-title-desktop"
          type="text"
          value={draft.title}
          onChange={(event) => onChange('title', event.target.value)}
          className={desktopInputClass}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="pod-summary-desktop" className={fieldLabelClass}>
          {POD_CREATE_COPY.summaryLabel}
        </label>
        <textarea
          id="pod-summary-desktop"
          rows={3}
          value={draft.summary}
          onChange={(event) => onChange('summary', event.target.value)}
          className={desktopTextareaClass}
        />
      </div>

      <div className="grid grid-cols-3 gap-5">
        <div>
          <label htmlFor="pod-niche-desktop" className={fieldLabelClass}>
            {POD_CREATE_COPY.nicheLabel}
          </label>
          <input
            id="pod-niche-desktop"
            type="text"
            value={draft.niche}
            onChange={(event) => onChange('niche', event.target.value)}
            className={desktopInputClass}
          />
        </div>
        <div>
          <label htmlFor="pod-platform-desktop" className={fieldLabelClass}>
            {POD_CREATE_COPY.platformLabel}
          </label>
          <input
            id="pod-platform-desktop"
            type="text"
            value={draft.platform}
            onChange={(event) => onChange('platform', event.target.value)}
            className={desktopInputClass}
          />
        </div>
        <div>
          <label htmlFor="pod-cadence-desktop" className={fieldLabelClass}>
            {POD_CREATE_COPY.cadenceLabel}
          </label>
          <input
            id="pod-cadence-desktop"
            type="text"
            value={draft.cadence}
            onChange={(event) => onChange('cadence', event.target.value)}
            className={desktopInputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="pod-monetization-desktop"
            className={fieldLabelClass}
          >
            {POD_CREATE_COPY.monetizationLabel}
          </label>
          <input
            id="pod-monetization-desktop"
            type="text"
            value={draft.monetization}
            onChange={(event) =>
              onChange('monetization', event.target.value)
            }
            className={desktopInputClass}
          />
        </div>
        <div>
          <label htmlFor="pod-reference-desktop" className={fieldLabelClass}>
            {POD_CREATE_COPY.referenceLabel}
          </label>
          <input
            id="pod-reference-desktop"
            type="text"
            value={draft.referenceLink}
            onChange={(event) =>
              onChange('referenceLink', event.target.value)
            }
            className={desktopInputClass}
          />
        </div>
      </div>
    </section>
  );
}
