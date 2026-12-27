'use client';

import * as React from 'react';

import { cn } from '@/lib/cn';

import { Icon } from './ui/Icon';

type ToastProps = {
  open: boolean;
  onClose: () => void;
  message: string;
  type?: 'success' | 'error' | 'info';
};

export function Toast({
  open,
  onClose,
  message,
  type = 'info',
}: ToastProps) {
  if (!open) return null;

  const styles: Record<NonNullable<ToastProps['type']>, string> = {
    success: 'border-green/20 bg-green-50 text-green',
    error: 'border-orange-text/20 bg-orange-50 text-orange-text',
    info: 'border-blue/20 bg-blue-50 text-blue',
  };

  return (
    <div
      className={cn(
        'fixed bottom-6 right-6 z-50 flex min-w-[300px] items-center gap-3 rounded-lg border p-4 shadow-card',
        styles[type]
      )}
      role="alert"
    >
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="rounded-md p-1 transition-opacity hover:opacity-70"
        aria-label="Dismiss notification"
      >
        <Icon name="close" size={18} />
      </button>
    </div>
  );
}
