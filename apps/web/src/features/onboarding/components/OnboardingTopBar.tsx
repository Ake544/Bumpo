'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

import { BrandMark, Icon, ProgressBar } from '@/components/ui';
import { cn } from '@/lib/cn';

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
  const [scrolled, setScrolled] = useState(false);
  const stepLabel = `Step ${step} of ${total}`;
  const progressLabel = `Onboarding progress: step ${step} of ${total}`;

  useEffect(() => {
    function updateScrolled() {
      setScrolled(window.scrollY > 4);
    }

    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-colors',
          scrolled
            ? 'bg-background/85 shadow-[0_1px_0_rgba(227,230,238,0.9)] backdrop-blur-[16px]'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-4 px-4 pb-2 pt-2 sm:px-8 sm:pb-4 sm:pt-7">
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
        </div>
      </header>
      <div aria-hidden="true" className="h-11 lg:h-[38px]" />
    </>
  );
}
