import { cn } from '@/lib/cn';

import { Icon, type IconName } from './Icon';

export type IconBoxTone = 'blue' | 'orange' | 'green' | 'ink';

const toneClasses: Record<IconBoxTone, string> = {
  blue: 'bg-blue-50 text-blue',
  orange: 'bg-orange-50 text-orange-text',
  green: 'bg-green-50 text-green',
  ink: 'bg-ink text-white',
};

export function IconBox({
  icon,
  tone = 'blue',
  className,
  size = 'md',
}: {
  icon: IconName;
  tone?: IconBoxTone;
  className?: string;
  size?: 'md' | 'lg';
}) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center justify-center rounded-[12px]',
        size === 'lg' ? 'h-12 w-12' : 'h-11 w-11',
        toneClasses[tone],
        className
      )}
    >
      <Icon name={icon} size={size === 'lg' ? 22 : 20} />
    </span>
  );
}
