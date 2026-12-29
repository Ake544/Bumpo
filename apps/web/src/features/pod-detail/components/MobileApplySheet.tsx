'use client';

import { Button, Icon } from '@/components/ui';

import {
  APPLY_COPY,
  APPLY_PROOF_LINKS,
  getMobileRateLimitNote,
  type ApplyRoleConfig,
} from '../apply-data';
import type { PodDetail } from '../pod-detail-data';
import {
  useApplyForm,
  type ApplySubmitPayload,
} from '../use-apply-form';
import { ApplyProofCard } from './ApplyProofCard';
import { ApplyTextField, ApplyTextarea } from './ApplyFields';

const closeButtonClasses =
  "relative inline-flex h-[38px] w-11 shrink-0 items-center justify-center rounded-[10px] border border-line bg-white text-ink transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2";

export function MobileApplySheet({
  pod,
  roleConfig,
  remaining,
  onClose,
  onSubmit,
}: {
  pod: PodDetail;
  roleConfig: ApplyRoleConfig;
  remaining: number;
  onClose: () => void;
  onSubmit: (payload: ApplySubmitPayload) => boolean;
}) {
  const form = useApplyForm({
    variant: 'mobile',
    roleConfig,
    remaining,
    onSubmit,
  });
  const proof = APPLY_PROOF_LINKS[form.proofIndex] ?? APPLY_PROOF_LINKS[0];

  return (
    <form
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-sheet-title-mobile"
      tabIndex={-1}
      noValidate
      onSubmit={form.handleSubmit}
      data-apply-dialog="mobile"
      className="glass absolute inset-x-0 bottom-0 z-[1] max-h-[760px] overflow-y-auto rounded-t-[30px] rounded-b-none border-white/80 bg-white/[0.94] px-5 pb-7 pt-3 backdrop-blur-[20px] backdrop-saturate-[1.6] focus:outline-none"
    >
      <div
        aria-hidden="true"
        className="mx-auto mb-4 h-[5px] w-[42px] rounded-[3px] bg-[#C3C9DA]"
      />

      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-blue">
            {APPLY_COPY.eyebrow}
          </span>
          <span id="apply-sheet-title-mobile" className="text-h4 text-ink">
            {roleConfig.modalTitle}
          </span>
        </div>
        <button
          type="button"
          aria-label={APPLY_COPY.closeLabel}
          onClick={onClose}
          className={closeButtonClasses}
        >
          <Icon name="close" size={20} />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        <ApplyProofCard
          variant="mobile"
          title={proof.mobileTitle}
          meta={proof.mobileMeta}
          onChange={form.cycleProof}
        />

        <ApplyTextarea
          id={form.ids.pitch}
          label={APPLY_COPY.pitchLabel}
          value={form.pitch}
          onChange={form.setPitch}
          error={form.errors.pitch}
          wrapperClassName="pb-[5.5px]"
        />

        <div className="grid grid-cols-2 gap-[10px]">
          <ApplyTextField
            id={form.ids.hours}
            label={APPLY_COPY.hoursMobileLabel}
            value={form.hours}
            onChange={form.setHours}
            error={form.errors.hours}
            inputMode="numeric"
          />
          <ApplyTextField
            id={form.ids.start}
            label={APPLY_COPY.startingMobileLabel}
            value={form.start}
            onChange={form.setStart}
            error={form.errors.start}
          />
        </div>

        <ApplyTextField
          id={form.ids.question}
          label={roleConfig.screeningQuestion}
          value={form.question}
          onChange={form.setQuestion}
          error={form.errors.question}
        />

        {form.formError ? (
          <p role="alert" className="text-xs leading-[1.5] text-orange-text">
            {form.formError}
          </p>
        ) : null}

        <Button
          type="submit"
          variant="primary"
          size="large"
          className="w-full"
          disabled={remaining <= 0}
        >
          {APPLY_COPY.send}
        </Button>
        <span className="block text-center text-xs leading-[1.5] text-muted">
          {getMobileRateLimitNote(remaining)}
        </span>
      </div>
    </form>
  );
}
