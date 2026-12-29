'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { WebAppNav } from '@/features/app-shell/WebAppNav';
import { hasAuthSession } from '@/features/auth/storage';
import { readSavedPods, writeSavedPods } from '@/features/feed/feed-storage';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import {
  getApplyRoleConfig,
  getDefaultApplyRoleId,
} from './apply-data';
import {
  getRemainingApplications,
  recordApplication,
} from './apply-storage';
import { MobilePodDetail } from './components/MobilePodDetail';
import { PodDetailAside } from './components/PodDetailAside';
import { PodDetailBackdrop } from './components/PodDetailBackdrop';
import { PodDetailHeader } from './components/PodDetailHeader';
import { PodDetailMain } from './components/PodDetailMain';
import { QuickPitchModal } from './components/QuickPitchModal';
import { POD_DETAIL_COPY, getPodDetail } from './pod-detail-data';
import type { ApplySubmitPayload } from './use-apply-form';

function getInitials(): string {
  const draft = readOnboardingDraft();
  const fullName = draft?.fullName?.trim();
  if (fullName) {
    const initials = fullName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
    if (initials) return initials;
  }
  return 'HT';
}

async function writeClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back to the selection-based copy below.
  }

  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    area.style.pointerEvents = 'none';
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(area);
    return copied;
  } catch {
    return false;
  }
}

export function PodDetailPage({ podId }: { podId: string }) {
  const router = useRouter();
  const pod = getPodDetail(podId);

  const [ready, setReady] = useState(false);
  const [initials, setInitials] = useState('HT');
  const [navQuery, setNavQuery] = useState('');
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liveMessage, setLiveMessage] = useState('');
  const [applyRoleId, setApplyRoleId] = useState<string | null>(null);
  const [remainingApplications, setRemainingApplications] = useState(4);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/login');
      return;
    }

    setInitials(getInitials());
    setSaved(readSavedPods().includes(pod.id));
    setRemainingApplications(getRemainingApplications());
    setReady(true);
  }, [pod.id, router]);

  useEffect(
    () => () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    },
    []
  );

  function handleToggleSave() {
    const current = readSavedPods();
    const isSaved = current.includes(pod.id);
    const next = isSaved
      ? current.filter((id) => id !== pod.id)
      : [...current, pod.id];

    writeSavedPods(next);
    setSaved(!isSaved);
    setLiveMessage(isSaved ? 'Removed from saved Pods.' : 'Saved for later.');
  }

  async function handleCopyLink() {
    const copiedOk = await writeClipboard(window.location.href);
    if (!copiedOk) {
      setLiveMessage('Could not copy link.');
      return;
    }

    setCopied(true);
    setLiveMessage('Link copied.');
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopied(false), 2000);
  }

  function handleShareTelegram() {
    const url = window.location.href;
    const text = `${pod.share.title} · ${pod.share.meta}`;
    window.open(
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setLiveMessage('Opening Telegram share.');
  }

  function handleShareWhatsApp() {
    const url = window.location.href;
    const text = `${pod.share.title} · ${pod.share.meta}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
      '_blank',
      'noopener,noreferrer'
    );
    setLiveMessage('Opening WhatsApp share.');
  }

  async function handleMobileShare() {
    const shareData = {
      title: pod.share.title,
      text: `${pod.share.title} · ${pod.share.meta}`,
      url: window.location.href,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        setLiveMessage('Shared.');
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }

    await handleCopyLink();
  }

  function handleApply(roleId?: string) {
    const isKnownRole =
      roleId && pod.roles.items.some((role) => role.id === roleId);
    setApplyRoleId(isKnownRole ? roleId : getDefaultApplyRoleId(pod));
  }

  function handleCloseApply() {
    setApplyRoleId(null);
  }

  function handleSubmitApplication(payload: ApplySubmitPayload): boolean {
    if (!recordApplication()) {
      setLiveMessage('Daily application limit reached.');
      return false;
    }

    setRemainingApplications(getRemainingApplications());
    setApplyRoleId(null);
    const podName = pod.title.split(':')[0] ?? pod.title;
    setLiveMessage(
      `Application sent to ${podName} for ${payload.roleTitle}.`
    );
    return true;
  }

  function handleReport() {
    setLiveMessage('Report form is ready to open.');
  }

  function handleNavSearchSubmit() {
    const next = navQuery.trim();
    if (!next) return;
    setNavQuery('');
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  if (!ready) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[1700px]">
        <PodDetailBackdrop />
        <p role="status" className="sr-only">
          {POD_DETAIL_COPY.loadingLabel}
        </p>
      </main>
    );
  }

  const selectedRoleConfig = applyRoleId
    ? getApplyRoleConfig(applyRoleId, pod)
    : null;

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[1700px]">
      <PodDetailBackdrop />

      <div className="relative z-[1] hidden lg:block">
        <WebAppNav
          active="discover"
          initials={initials}
          searchValue={navQuery}
          onSearchChange={setNavQuery}
          onSearchSubmit={handleNavSearchSubmit}
        />

        <div className="container-page relative z-[1] pb-16 pt-7">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[13.5px] leading-[1.5] text-muted"
          >
            <Link
              href="/feed"
              className="rounded-sm font-bold text-blue transition-colors hover:text-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {pod.breadcrumb.discover}
            </Link>
            <span aria-hidden="true">/</span>
            <span>{pod.breadcrumb.section}</span>
            <span aria-hidden="true">/</span>
            <span>{pod.breadcrumb.current}</span>
          </nav>

          <div className="mt-4 flex items-start gap-6">
            <div
              data-pod-main
              className="flex min-w-0 flex-1 flex-col gap-5"
            >
              <PodDetailHeader pod={pod} />
              <PodDetailMain pod={pod} onApply={handleApply} />
            </div>

            <PodDetailAside
              pod={pod}
              saved={saved}
              copied={copied}
              onToggleSave={handleToggleSave}
              onCopyLink={handleCopyLink}
              onShareTelegram={handleShareTelegram}
              onShareWhatsApp={handleShareWhatsApp}
              onReport={handleReport}
              onApply={() => handleApply()}
            />
          </div>
        </div>
      </div>

      <div
        data-pod-mobile
        className="relative z-[1] flex h-screen flex-col overflow-hidden bg-background lg:hidden"
      >
        <MobilePodDetail
          pod={pod}
          saved={saved}
          onToggleSave={handleToggleSave}
          onShare={handleMobileShare}
          onApply={() => handleApply()}
        />
      </div>

      {applyRoleId && selectedRoleConfig ? (
        <QuickPitchModal
          pod={pod}
          roleConfig={selectedRoleConfig}
          remaining={remainingApplications}
          onRoleChange={setApplyRoleId}
          onClose={handleCloseApply}
          onSubmit={handleSubmitApplication}
        />
      ) : null}

      <p role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </p>
    </main>
  );
}
