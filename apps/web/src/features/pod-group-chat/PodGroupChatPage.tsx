'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import { DesktopPodGroupChat } from './components/DesktopPodGroupChat';
import { MobilePodGroupChat } from './components/MobilePodGroupChat';
import { copyText, readWorkspaceInitials } from './pod-group-chat-actions';
import { getPodGroupChat, type PodChatMessage } from './pod-group-chat-data';

export function PodGroupChatPage({ podId }: { podId: string }) {
  const router = useRouter();
  const pod = getPodGroupChat(podId);

  const [ready, setReady] = useState(false);
  const [initials, setInitials] = useState('HT');
  const [messages, setMessages] = useState<PodChatMessage[]>(
    pod.chat.messages
  );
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

  function handleSend(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [
      ...current,
      {
        id: `local-${Date.now()}-${current.length}`,
        kind: 'outgoing',
        text: trimmed,
        mobileText: trimmed,
      },
    ]);
    setLiveMessage(pod.chat.copy.messageSent);
  }

  function handleNavQuerySubmit(value: string) {
    const next = value.trim();
    if (!next) return;
    setNavQuery('');
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[900px]">
      {ready ? (
        <>
          <DesktopPodGroupChat
            pod={pod}
            initials={initials}
            navQuery={navQuery}
            onNavQueryChange={setNavQuery}
            onNavQuerySubmit={handleNavQuerySubmit}
            onInvite={() => {
              void handleInvite();
            }}
            messages={messages}
            onSend={handleSend}
            onAnnounce={setLiveMessage}
          />
          <MobilePodGroupChat
            pod={pod}
            messages={messages}
            onSend={handleSend}
            onAnnounce={setLiveMessage}
          />
        </>
      ) : (
        <p role="status" className="sr-only">
          {pod.chat.copy.loadingLabel}
        </p>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </p>
    </main>
  );
}
