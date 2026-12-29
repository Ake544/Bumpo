'use client';

import { useEffect, useRef } from 'react';

import type { ApplyRoleConfig } from '../apply-data';
import type { PodDetail } from '../pod-detail-data';
import type { ApplySubmitPayload } from '../use-apply-form';
import { DesktopQuickPitch } from './DesktopQuickPitch';
import { MobileApplySheet } from './MobileApplySheet';

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((element) => element.offsetParent !== null);
}

export function QuickPitchModal({
  pod,
  roleConfig,
  remaining,
  onRoleChange,
  onClose,
  onSubmit,
}: {
  pod: PodDetail;
  roleConfig: ApplyRoleConfig;
  remaining: number;
  onRoleChange: (roleId: string) => void;
  onClose: () => void;
  onSubmit: (payload: ApplySubmitPayload) => boolean;
}) {
  const desktopWrapperRef = useRef<HTMLDivElement | null>(null);
  const mobileWrapperRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function getActiveWrapper(): HTMLDivElement | null {
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      return isDesktop
        ? desktopWrapperRef.current
        : mobileWrapperRef.current;
    }

    function getActiveDialog(): HTMLElement | null {
      return (
        getActiveWrapper()?.querySelector<HTMLElement>('[role="dialog"]') ??
        null
      );
    }

    const rafId = window.requestAnimationFrame(() => {
      getActiveDialog()?.focus();
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab') return;

      const dialog = getActiveDialog();
      if (!dialog) return;

      const focusable = getFocusableElements(dialog);
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const active = document.activeElement as HTMLElement | null;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!active || active === dialog || !dialog.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus && document.contains(previousFocus)) {
        previousFocus.focus();
      }
    };
  }, []);

  return (
    <>
      <div
        ref={desktopWrapperRef}
        data-apply-overlay="desktop"
        className="fixed inset-0 z-[60] hidden lg:block"
      >
        <div
          aria-hidden="true"
          data-apply-scrim="desktop"
          className="absolute inset-0 bg-ink/40 backdrop-blur-[8px]"
          onClick={onClose}
        />
        <DesktopQuickPitch
          pod={pod}
          roleConfig={roleConfig}
          remaining={remaining}
          onRoleChange={onRoleChange}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </div>

      <div
        ref={mobileWrapperRef}
        data-apply-overlay="mobile"
        className="fixed inset-0 z-[60] lg:hidden"
      >
        <div
          aria-hidden="true"
          data-apply-scrim="mobile"
          className="absolute inset-0 bg-ink/40 backdrop-blur-[8px]"
          onClick={onClose}
        />
        <MobileApplySheet
          pod={pod}
          roleConfig={roleConfig}
          remaining={remaining}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      </div>
    </>
  );
}
