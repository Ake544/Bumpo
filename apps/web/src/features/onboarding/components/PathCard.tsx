import Link from 'next/link';

import { buttonClasses, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';
import type { BuilderPath } from '@/lib/onboarding-draft';

import type { PathCardOption } from '../data';

export function PathCard({
  option,
  selected,
  onSelect,
}: {
  option: PathCardOption;
  selected: boolean;
  onSelect: (path: BuilderPath) => boolean;
}) {
  const isIdea = option.path === 'idea';

  return (
    <Link
      href={option.href}
      prefetch={false}
      aria-current={selected ? 'true' : undefined}
      onClick={(event) => {
        if (!onSelect(option.path)) {
          event.preventDefault();
        }
      }}
      className={cn(
        'group relative flex flex-col gap-2 overflow-hidden rounded-[24px] p-5 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-h-[250px] sm:gap-3 sm:p-7',
        isIdea ? 'bg-blue text-white' : 'bg-orange text-ink',
        selected &&
          'ring-2 ring-ink ring-offset-2 ring-offset-background'
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <span
          className={cn(
            'absolute -bottom-[40px] -right-[30px] block h-[120px] w-[120px] rounded-full sm:-bottom-[60px] sm:-right-[40px] sm:h-[200px] sm:w-[200px]',
            isIdea ? 'bg-blue-dark' : 'bg-orange-100'
          )}
        />
      </span>

      <span
        className={cn(
          'relative z-10 hidden h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white sm:inline-flex',
          isIdea ? 'text-blue' : 'text-ink'
        )}
      >
        <Icon name={option.icon} size={20} />
      </span>

      <h2
        className={cn(
          'relative z-10 text-[17px] font-bold leading-[1.3] sm:text-[24px] sm:font-extrabold sm:leading-[1.2] sm:tracking-[-0.02em]',
          isIdea ? 'text-white' : 'text-ink'
        )}
      >
        {option.title}
      </h2>

      <p
        className={cn(
          'relative z-10 hidden text-[15px] leading-[1.5] sm:block',
          isIdea ? 'text-[#DDE4FF]' : 'text-ink'
        )}
      >
        {option.description}
      </p>

      <p
        className={cn(
          'relative z-10 text-small sm:hidden',
          isIdea ? 'text-[#DDE4FF]' : 'text-ink'
        )}
      >
        {option.shortDescription}
      </p>

      <span className="relative z-10 mt-auto hidden sm:block">
        <span
          className={buttonClasses({
            variant: isIdea ? 'white' : 'dark',
            className: 'pointer-events-none',
          })}
        >
          {option.ctaLabel}
          <Icon
            name="arrow-right"
            size={16}
            className="transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </span>
      </span>
    </Link>
  );
}
