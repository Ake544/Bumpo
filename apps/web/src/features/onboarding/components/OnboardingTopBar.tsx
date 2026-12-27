import Link from 'next/link';

import { BrandMark, Icon, ProgressBar } from '@/components/ui';

import { ONBOARDING_COPY, ONBOARDING_STEP } from '../data';

export function OnboardingTopBar({
  step = ONBOARDING_STEP.current,
  total = ONBOARDING_STEP.total,
  percent = ONBOARDING_STEP.percent,
  backHref = '/',
  backLabel = ONBOARDING_COPY.backLabel,
}: {
  step?: number;
  total?: number;
  percent?: number;
  backHref?: string;
  backLabel?: string;
}) {
  const stepLabel = `Step ${step} of ${total}`;
  const progressLabel = `Onboarding progress: step ${step} of ${total}`;

  return (
    <header className="flex items-center justify-between gap-4">
      <div className="hidden lg:flex">
        <BrandMark href="/" size="compact" priority />
      </div>

      <Link
        href={backHref}
        aria-label={backLabel}
        className="inline-flex h-11 w-11 items-center justify-center rounded-[12px] border border-line bg-white text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 lg:hidden"
      >
        <Icon name="chevron-left" size={20} />
      </Link>

      <div className="flex items-center gap-2 sm:gap-3">
        <span className="text-xs font-bold leading-[1.5] text-muted sm:text-small">
          {stepLabel}
        </span>
        <ProgressBar
          value={percent}
          label={progressLabel}
          className="w-20 sm:w-40"
        />
      </div>
    </header>
  );
}
