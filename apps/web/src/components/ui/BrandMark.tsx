import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@/lib/cn';

type BrandMarkSize = 'sm' | 'compact' | 'md' | 'lg';

const tileSizeClasses: Record<BrandMarkSize, string> = {
  sm: 'h-[34px] w-[34px] rounded-[10px]',
  compact: 'h-[38px] w-[38px] rounded-[11px]',
  md: 'h-10 w-10 rounded-[12px]',
  lg: 'h-[60px] w-[60px] rounded-[18px]',
};

const wordmarkSizeClasses: Record<BrandMarkSize, string> = {
  sm: 'text-[20px]',
  compact: 'text-[23px]',
  md: 'text-[24px]',
  lg: 'text-[32px]',
};

const imageSize: Record<BrandMarkSize, number> = {
  sm: 24,
  compact: 28,
  md: 30,
  lg: 44,
};

export function BrandMark({
  theme = 'light',
  size = 'md',
  href,
  className,
  priority = false,
}: {
  theme?: 'light' | 'dark';
  size?: BrandMarkSize;
  href?: string;
  className?: string;
  priority?: boolean;
}) {
  const content = (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <span
        className={cn(
          'inline-flex shrink-0 items-center justify-center border border-line bg-white',
          tileSizeClasses[size]
        )}
      >
        <Image
          src="/brand/bumpo-mark.png"
          alt=""
          width={imageSize[size]}
          height={imageSize[size]}
          className="object-contain"
          priority={priority}
        />
      </span>
      <span
        className={cn(
          'font-extrabold lowercase leading-none tracking-[-0.03em]',
          wordmarkSizeClasses[size],
          theme === 'dark' ? 'text-white' : 'text-blue'
        )}
      >
        bumpo
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} aria-label="Bumpo home" className="inline-flex">
        {content}
      </Link>
    );
  }

  return content;
}
