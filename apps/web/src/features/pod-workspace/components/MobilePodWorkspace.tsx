'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { Flag, Icon, IconBox, Tag } from '@/components/ui';
import { cn } from '@/lib/cn';

import {
  workspaceSectionHref,
  type PodWorkspace,
} from '../pod-workspace-data';
import { WorkspaceAvatarStack } from './WorkspaceAvatarStack';

const mobileIconButtonClasses =
  "relative inline-flex h-[38px] w-11 items-center justify-center gap-2 rounded-[10px] bg-transparent text-[13.5px] font-bold leading-[1.5] text-ink shadow-[0_8px_32px_rgba(20,68,245,0.10)] backdrop-blur-[20px] backdrop-saturate-[1.6] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2";

const MOBILE_MENU_ID = 'mobile-pod-workspace-menu';

export function MobilePodWorkspace({
  pod,
  message,
  onInvite,
  onShare,
}: {
  pod: PodWorkspace;
  message: string;
  onInvite: () => void;
  onShare: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  function handleMenuAction(action: () => void) {
    setMenuOpen(false);
    action();
  }

  const { sprint, mobile } = pod;

  return (
    <div
      data-pod-workspace="mobile"
      className="relative mx-auto flex h-screen min-h-[844px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-ink lg:hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-0 h-[200px] overflow-hidden bg-blue"
      >
        <span
          className="absolute block rounded-full bg-orange"
          style={{ width: 180, height: 180, right: -40, top: -70 }}
        />
        <span
          className="absolute block rounded-full bg-white"
          style={{ width: 80, height: 80, left: 30, bottom: -30 }}
        />
      </div>

      <header className="relative z-[2] flex h-[60px] shrink-0 items-center justify-between px-4">
        <Link
          href="/pods"
          prefetch={false}
          aria-label={mobile.backLabel}
          className={mobileIconButtonClasses}
        >
          <Icon name="chevron-left" size={20} />
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          aria-label={mobile.menuLabel}
          aria-haspopup="true"
          aria-expanded={menuOpen}
          aria-controls={MOBILE_MENU_ID}
          onClick={() => setMenuOpen((open) => !open)}
          className={mobileIconButtonClasses}
        >
          <Icon name="dots" size={20} />
        </button>
      </header>

      {menuOpen ? (
        <>
          <button
            type="button"
            aria-label={mobile.closeMenuLabel}
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 z-10 cursor-default"
          />
          <div
            id={MOBILE_MENU_ID}
            role="region"
            aria-label={mobile.menuRegionLabel}
            className="absolute right-4 top-[54px] z-20 flex w-[200px] flex-col rounded-[16px] border border-line bg-white p-2 shadow-card"
          >
            <button
              type="button"
              onClick={() => handleMenuAction(onInvite)}
              className="inline-flex h-11 items-center rounded-[10px] px-3 text-left text-[13.5px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {mobile.menuInviteLabel}
            </button>
            <button
              type="button"
              onClick={() => handleMenuAction(onShare)}
              className="inline-flex h-11 items-center rounded-[10px] px-3 text-left text-[13.5px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {mobile.menuShareLabel}
            </button>
          </div>
        </>
      ) : null}

      <div
        data-workspace-mobile-body
        className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden px-4 pb-6 pt-[104px]"
      >
        <section
          data-workspace-mobile-head
          className="glass flex flex-col gap-2 rounded-[24px] bg-[rgba(255,255,255,0.92)] p-4"
        >
          <h1 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink">
            {pod.shortTitle}
          </h1>

          <div className="flex flex-wrap items-center gap-2">
            <Tag variant="green">{pod.openRolesLabel}</Tag>
            <Tag variant="grey" className="gap-1.5">
              <Flag />
              {pod.city}
            </Tag>
          </div>

          <div className="flex items-center gap-3">
            <div
              role="progressbar"
              aria-label={`${sprint.progressLabel} (${mobile.progressLabel})`}
              aria-valuemin={0}
              aria-valuemax={sprint.totalCount}
              aria-valuenow={sprint.doneCount}
              className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[#E3E7F2]"
            >
              <div
                className="h-full rounded-full bg-blue"
                style={{ width: `${sprint.percent}%` }}
              />
            </div>
            <span className="shrink-0 text-[12px] font-bold leading-[1.5] text-muted">
              {mobile.progressLabel}
            </span>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-[10px]">
          {mobile.tiles.map((tile) => (
            <Link
              key={tile.key}
              href={workspaceSectionHref(pod.id, tile.key)}
              prefetch={false}
              className="flex flex-col gap-2 rounded-[18px] border border-line bg-white p-[14px] text-ink transition-colors hover:bg-background/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              <IconBox icon={tile.icon} tone={tile.tone} />
              <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
                {tile.label}
              </span>
              <span
                className={cn(
                  'text-[12px] leading-[1.5]',
                  tile.statusTone === 'orange'
                    ? 'font-bold text-orange-text'
                    : 'text-muted'
                )}
              >
                {tile.status}
              </span>
            </Link>
          ))}
        </div>

        <span className="text-[17px] font-bold leading-[1.3] text-ink">
          {mobile.teamHeading}
        </span>

        <div className="flex items-center gap-3">
          <WorkspaceAvatarStack people={mobile.teamAvatars} />
          <span className="text-[13.5px] leading-[1.5] text-muted">
            {mobile.teamCountLabel}
          </span>
        </div>
      </div>

      {message ? (
        <div
          aria-hidden="true"
          data-mobile-status
          className={cn(
            'pointer-events-none absolute bottom-6 left-1/2 z-[5] -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-[12px] font-bold leading-[1.5] shadow-[0_8px_32px_rgba(20,68,245,0.10)]',
            message.startsWith('Could not') ? 'text-orange-text' : 'text-green'
          )}
        >
          {message}
        </div>
      ) : null}
    </div>
  );
}
