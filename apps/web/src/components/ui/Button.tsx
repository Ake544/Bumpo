import Link from 'next/link';
import * as React from 'react';

import { cn } from '@/lib/cn';

export type ButtonVariant =
  | 'primary'
  | 'accent'
  | 'light'
  | 'dark'
  | 'danger-soft'
  | 'glass'
  | 'glass-light'
  | 'white'
  | 'text';

export type ButtonSize = 'small' | 'default' | 'large' | 'icon';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'border-transparent bg-blue text-white hover:bg-blue-dark focus-visible:ring-blue',
  accent:
    'border-transparent bg-orange text-ink hover:opacity-90 focus-visible:ring-ink',
  light:
    'border-line bg-white text-ink hover:bg-background focus-visible:ring-blue',
  dark: 'border-transparent bg-ink text-white hover:bg-[#1A2135] focus-visible:ring-white',
  'danger-soft':
    'border-orange-100 bg-white text-orange-text hover:bg-orange-50 focus-visible:ring-orange',
  glass:
    'border-white/40 bg-white/15 text-white backdrop-blur-[12px] hover:bg-white/25 focus-visible:ring-white',
  'glass-light':
    'border-ink/20 bg-white/60 text-ink backdrop-blur-[12px] hover:bg-white/75 focus-visible:ring-ink',
  white:
    'border-transparent bg-white text-blue hover:bg-blue-50 focus-visible:ring-blue',
  text: 'border-transparent bg-transparent text-blue hover:underline focus-visible:ring-blue',
};

const sizeClasses: Record<ButtonSize, string> = {
  small: 'h-[38px] rounded-[10px] px-3.5 text-[13.5px]',
  default: 'h-[46px] rounded-[12px] px-5 text-[15px]',
  large: 'h-[54px] rounded-[14px] px-7 text-[16px]',
  icon: 'h-11 w-11 rounded-[12px] px-0 text-[15px]',
};

export function buttonClasses({
  variant = 'primary',
  size = 'default',
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap border font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    variant === 'text' && size !== 'icon' && 'px-2',
    className
  );
}

type CommonButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: React.ReactNode;
};

type ButtonAsButton = CommonButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type ButtonAsLink = CommonButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children' | 'href'> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'default', className, children, ...rest } =
    props;
  const classes = buttonClasses({ variant, size, className });

  if ('href' in props && typeof props.href === 'string') {
    const linkRest = rest as Omit<ButtonAsLink, 'variant' | 'size' | 'className' | 'children' | 'href'>;
    return (
      <Link href={props.href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<ButtonAsButton, 'variant' | 'size' | 'className' | 'children' | 'href'>;
  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
