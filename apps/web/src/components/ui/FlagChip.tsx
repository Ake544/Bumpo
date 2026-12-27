import { cn } from '@/lib/cn';

import { Badge, type BadgeProps } from './Badge';
import { Flag } from './Flag';

type FlagChipProps = Omit<BadgeProps, 'children'> & {
  city?: string;
  countryCode?: string;
};

export function FlagChip({
  city,
  countryCode,
  variant = 'grey',
  size = 'md',
  className,
  ...props
}: FlagChipProps) {
  void countryCode;

  return (
    <Badge
      variant={variant}
      size={size}
      className={cn('gap-1.5', className)}
      {...props}
    >
      <Flag />
      {city ? <span>{city}</span> : null}
    </Badge>
  );
}
