'use client';

import { Button, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

import type { PathCardOption } from '../data';

export function SelectedPathBanner({
  option,
  onChange,
  onContinue,
}: {
  option: PathCardOption;
  onChange: () => void;
  onContinue: () => void;
}) {
  const isIdea = option.path === 'idea';

  return (
    <section
      aria-label="Your selected path"
      className="glass mx-auto mt-4 w-full max-w-[920px] rounded-[20px] p-4 sm:mt-8 sm:rounded-[24px] sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]',
              isIdea
                ? 'bg-blue-50 text-blue'
                : 'bg-orange-50 text-orange-text'
            )}
          >
            <Icon name={option.icon} size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-eyebrow text-muted">Your path</p>
            <p className="mt-0.5 text-[15px] font-bold leading-[1.35] text-ink sm:text-[17px]">
              {option.title}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="light"
            onClick={onChange}
            className="flex-1 sm:flex-none"
          >
            Change path
          </Button>
          <Button
            type="button"
            variant={isIdea ? 'primary' : 'dark'}
            onClick={onContinue}
            className="flex-1 sm:flex-none"
          >
            {option.ctaLabel}
            <Icon name="arrow-right" size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
