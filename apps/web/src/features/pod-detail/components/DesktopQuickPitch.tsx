'use client';

import { Button, Icon } from '@/components/ui';

import {
  APPLY_COPY,
  APPLY_PROOF_LINKS,
  getApplySubtitle,
  getDesktopRateLimitNote,
  getScreeningLabel,
  type ApplyRoleConfig,
} from '../apply-data';
import type { PodDetail } from '../pod-detail-data';
import {
  useApplyForm,
  type ApplySubmitPayload,
} from '../use-apply-form';
import { ApplyProofCard } from './ApplyProofCard';
import { ApplyRoleChips } from './ApplyRoleChips';
import { ApplyTextField, ApplyTextarea } from './ApplyFields';

export function DesktopQuickPitch({
  pod,
  roleConfig,
  remaining,
  onRoleChange,
  onClose,
  onSubmit,
}: {
  pod: PodDetail;
  roleConfig: ApplyRoleConfig;
  remaining: number;
  onRoleChange: (roleId: string) => void;
  onClose: () => void;
  onSubmit: (payload: ApplySubmitPayload) => boolean;
}) {
  const form = useApplyForm({
    variant: 'desktop',
    roleConfig,
    remaining,
    onSubmit,
  });
  const proof = APPLY_PROOF_LINKS[form.proofIndex] ?? APPLY_PROOF_LINKS[0];
  const subtitle = getApplySubtitle(pod, roleConfig);
  const screeningLabel = getScreeningLabel(
    pod,
    roleConfig.screeningQuestion
  );

  return (
    <form
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title-desktop"
      tabIndex={-1}
      noValidate
      onSubmit={form.handleSubmit}
      data-apply-dialog="desktop"
      className="glass absolute left-1/2 top-[70px] z-[1] flex max-h-[calc(100vh-100px)] w-[660px] -translate-x-1/2 flex-col gap-4 overflow-hidden rounded-[28px] bg-white/[0.88] p-8 backdrop-blur-[20px] backdrop-saturate-[1.6] focus:outline-none"
    >
      <div className="flex shrink-0 items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-blue">
            {APPLY_COPY.eyebrow}
          </span>
          <h2 id="apply-modal-title-desktop" className="text-h3 text-ink">
            {roleConfig.modalTitle}
          </h2>
          <span className="text-[13.5px] leading-[1.5] text-muted">
            {subtitle}
          </span>
        </div>
        <Button
          type="button"
          variant="light"
          size="small"
          aria-label={APPLY_COPY.closeLabel}
          onClick={onClose}
          className="w-11 shrink-0 !px-0"
        >
          <Icon name="close" size={20} />
        </Button>
      </div>

      <div
        data-apply-scroll="desktop"
        className="min-h-0 overflow-y-auto [scrollbar-color:#c3c9da_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#c3c9da] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-1.5"
      >
        <div className="flex flex-col gap-4">
          <ApplyRoleChips
            pod={pod}
            roleConfig={roleConfig}
            onRoleChange={onRoleChange}
          />

          <div>
            <span className="mb-[6px] block text-[13px] font-bold leading-[1.5] text-ink">
              {APPLY_COPY.proofLabel}
            </span>
            <ApplyProofCard
              variant="desktop"
              title={proof.desktopTitle}
              meta={proof.desktopMeta}
              onChange={form.cycleProof}
            />
          </div>

          <ApplyTextarea
            id={form.ids.pitch}
            label={APPLY_COPY.pitchLabel}
            value={form.pitch}
            onChange={form.setPitch}
            error={form.errors.pitch}
            hint={`${form.pitchCount} of ${APPLY_COPY.characterLimit} characters`}
            hintId={form.ids.pitchHint}
          />

          <div className="grid grid-cols-2 gap-5">
            <ApplyTextField
              id={form.ids.hours}
              label={APPLY_COPY.hoursDesktopLabel}
              value={form.hours}
              onChange={form.setHours}
              error={form.errors.hours}
            />
            <ApplyTextField
              id={form.ids.start}
              label={APPLY_COPY.startingDesktopLabel}
              value={form.start}
              onChange={form.setStart}
              error={form.errors.start}
            />
          </div>

          <ApplyTextField
            id={form.ids.question}
            label={screeningLabel}
            value={form.question}
            onChange={form.setQuestion}
            error={form.errors.question}
          />

          {form.formError ? (
            <p role="alert" className="text-xs leading-[1.5] text-orange-text">
              {form.formError}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4">
        <span className="max-w-[260px] text-xs leading-[1.5] text-muted">
          {getDesktopRateLimitNote(remaining)}
        </span>
        <div className="flex items-center gap-3">
          <Button type="button" variant="light" onClick={onClose}>
            {APPLY_COPY.cancel}
          </Button>
          <Button type="submit" variant="primary" disabled={remaining <= 0}>
            {APPLY_COPY.send}
          </Button>
        </div>
      </div>
    </form>
  );
}
