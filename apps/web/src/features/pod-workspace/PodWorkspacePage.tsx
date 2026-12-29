'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import { DesktopPodWorkspace } from './components/DesktopPodWorkspace';
import { MobilePodWorkspace } from './components/MobilePodWorkspace';
import { WorkspaceBackdrop } from './components/WorkspaceBackdrop';
import { copyText, readWorkspaceInitials } from './pod-workspace-actions';
import { getPodWorkspace } from './pod-workspace-data';

export function PodWorkspacePage({ podId }: { podId: string }) {
  const router = useRouter();
  const pod = getPodWorkspace(podId);

  const [ready, setReady] = useState(false);
  const [initials, setInitials] = useState('HT');
  const [navQuery, setNavQuery] = useState('');
  const [liveMessage, setLiveMessage] = useState('');

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/login');
      return;
    }

    setInitials(readWorkspaceInitials(readOnboardingDraft()?.fullName));
    setReady(true);
  }, [router]);

  async function handleInvite() {
    const copied = await copyText(window.location.href);
    setLiveMessage(copied ? pod.copy.inviteCopied : pod.copy.inviteCopyFailed);
  }

  async function handleShare() {
    const shareData = {
      title: pod.title,
      text: `${pod.shortTitle} \u00b7 ${pod.mobile.progressLabel}`,
      url: window.location.href,
    };

    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        setLiveMessage(pod.copy.sharedMessage);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
      }
    }

    const copied = await copyText(window.location.href);
    setLiveMessage(copied ? pod.copy.podLinkCopied : pod.copy.inviteCopyFailed);
  }

  function handleNavQuerySubmit(value: string) {
    const next = value.trim();
    if (!next) return;
    setNavQuery('');
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[1100px]">
      <WorkspaceBackdrop />

      {ready ? (
        <>
          <DesktopPodWorkspace
            pod={pod}
            initials={initials}
            navQuery={navQuery}
            onNavQueryChange={setNavQuery}
            onNavQuerySubmit={handleNavQuerySubmit}
            onInvite={() => {
              void handleInvite();
            }}
            onAnnounce={setLiveMessage}
          />
          <MobilePodWorkspace
            pod={pod}
            message={liveMessage}
            onInvite={() => {
              void handleInvite();
            }}
            onShare={() => {
              void handleShare();
            }}
          />
        </>
      ) : (
        <p role="status" className="sr-only">
          {pod.copy.loadingLabel}
        </p>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </p>
    </main>
  );
}
