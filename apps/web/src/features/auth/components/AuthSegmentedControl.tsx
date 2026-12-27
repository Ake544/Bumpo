import Link from 'next/link';

import { cn } from '@/lib/cn';

import { authNavItems } from '../data';
import { authHref } from '../routes';
import type { AuthMode, BuilderPath } from '../types';

export function AuthSegmentedControl({
  mode,
  path,
}: {
  mode: AuthMode;
  path?: BuilderPath;
}) {
  return (
    <nav
      aria-label="Account access"
      className="flex w-full gap-0.5 rounded-[13px] bg-surface-field p-1"
    >
      {authNavItems.map((item) => {
        const active = item.mode === mode;

        return (
          <Link
            key={item.mode}
            href={authHref(item.mode, path)}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-[10px] px-[18px] text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
              active
                ? 'bg-white text-ink shadow-seg'
                : 'text-muted hover:text-ink-2'
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
