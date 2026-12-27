import { cn } from '@/lib/cn';

export type SearchChipVisual = 'neutral' | 'selected' | 'recommended';

export const desktopFilterChipBase =
  'inline-flex h-[34px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[999px] border px-[14px] text-[13px] font-semibold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2';

export function desktopFilterChipClasses(
  visual: SearchChipVisual,
  className?: string
): string {
  return cn(
    desktopFilterChipBase,
    visual === 'selected'
      ? 'border-ink bg-ink text-white'
      : visual === 'recommended'
        ? 'border-transparent bg-blue-50 text-blue hover:bg-blue-100'
        : 'border-line bg-white text-ink-2 hover:bg-background',
    className
  );
}

export const optionChipBase =
  'inline-flex h-[26px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-[999px] border px-2.5 text-xs font-bold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2';

export function optionChipClasses(
  visual: SearchChipVisual,
  className?: string
): string {
  return cn(
    optionChipBase,
    visual === 'selected'
      ? 'border-ink bg-ink text-white'
      : visual === 'recommended'
        ? 'border-transparent bg-blue-50 text-blue hover:bg-blue-100'
        : 'border-line bg-white text-ink-2 hover:bg-background',
    className
  );
}

export const extendChipHitArea =
  "relative after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']";
