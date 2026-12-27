'use client';

import { Button, Flag, Icon } from '@/components/ui';
import type { ProfileSkill } from '@/lib/onboarding-draft';

import { getSkillLevelLabel, PROFILE_COPY } from '../profile-data';

export function ProfileLivePreview({
  name,
  initials,
  locationLabel,
  usesEthiopianFlag,
  headline,
  skills,
  languageLabels,
  onBack,
  onSave,
}: {
  name: string;
  initials: string;
  locationLabel: string;
  usesEthiopianFlag: boolean;
  headline: string;
  skills: ProfileSkill[];
  languageLabels: string[];
  onBack: () => void;
  onSave: () => void;
}) {
  const trimmedHeadline = headline.trim();
  const languagesText =
    languageLabels.length > 0
      ? languageLabels.join(', ')
      : PROFILE_COPY.languagesPreviewFallback;

  return (
    <aside
      aria-label="Live profile preview"
      className="hidden w-[380px] shrink-0 flex-col gap-4 lg:flex"
    >
      <span className="text-eyebrow text-muted">
        {PROFILE_COPY.livePreview}
      </span>

      <div
        role="group"
        aria-label={PROFILE_COPY.previewLabel}
        className="glass flex flex-col gap-3 rounded-[24px] p-6"
      >
        <div className="flex items-center gap-4">
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue text-[19px] font-extrabold leading-none text-white">
            {initials}
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-[17px] font-bold leading-[1.3] text-ink">
              {name}
            </span>
            <span className="mt-1 inline-flex h-[26px] max-w-full items-center gap-1.5 self-start rounded-full bg-[#EEF0F5] px-2.5 text-xs font-bold text-ink-2">
              {usesEthiopianFlag ? (
                <Flag />
              ) : (
                <Icon name="pin" size={12} className="text-muted" />
              )}
              <span className="truncate">{locationLabel}</span>
            </span>
          </div>
        </div>

        <p className="text-small text-ink-2">
          {trimmedHeadline || PROFILE_COPY.headlinePreviewFallback}
        </p>

        {skills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.name}
                className="inline-flex h-[26px] items-center rounded-full bg-blue-50 px-2.5 text-xs font-bold leading-none text-blue"
              >
                {skill.name} · {getSkillLevelLabel(skill.level)}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-muted">
            {PROFILE_COPY.skillsPreviewFallback}
          </p>
        )}

        <div className="h-px w-full bg-line" role="presentation" />

        <div className="flex items-center justify-between gap-3">
          <span className="text-small text-muted">
            {PROFILE_COPY.shippedCollabs}
          </span>
          <span className="text-[15px] font-bold text-ink">
            {PROFILE_COPY.shippedCollabsValue}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-small text-muted">
            {PROFILE_COPY.languages}
          </span>
          <span className="text-right text-[15px] font-bold text-ink">
            {languagesText}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-[20px] bg-blue p-4 text-white">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white text-blue">
          <Icon name="check" size={20} />
        </span>
        <span className="text-small font-bold leading-[1.5]">
          {PROFILE_COPY.feedReadyNote}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="light"
          onClick={onBack}
          className="min-w-0 flex-1"
        >
          {PROFILE_COPY.back}
        </Button>
        <Button
          type="button"
          variant="primary"
          onClick={onSave}
          className="min-w-0 flex-1"
        >
          {PROFILE_COPY.save}
        </Button>
      </div>
    </aside>
  );
}
