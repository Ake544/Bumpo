'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';
import {
  copyText,
  readWorkspaceInitials,
} from '@/features/pod-workspace/pod-workspace-actions';
import { getPodWorkspace } from '@/features/pod-workspace/pod-workspace-data';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import { AddCardDialog } from './components/AddCardDialog';
import { DesktopSprintBoard } from './components/DesktopSprintBoard';
import { MobileSprintBoard } from './components/MobileSprintBoard';
import {
  SPRINT_CARD_TAGS,
  SPRINT_CARDS,
  SPRINT_COPY,
  getSprintColumnLabel,
  nextSprintColumn,
  type SprintCard,
  type SprintCardTagKey,
  type SprintColumnKey,
} from './sprint-board-data';

export function SprintBoardPage({ podId }: { podId: string }) {
  const router = useRouter();
  const pod = getPodWorkspace(podId);

  const [ready, setReady] = useState(false);
  const [initials, setInitials] = useState('HT');
  const [cards, setCards] = useState<SprintCard[]>(SPRINT_CARDS);
  const [shipped, setShipped] = useState(false);
  const [activeMobileColumn, setActiveMobileColumn] =
    useState<SprintColumnKey>('doing');
  const [addCardOpen, setAddCardOpen] = useState(false);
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

  function handleToggleShipped() {
    const next = !shipped;
    setShipped(next);
    setLiveMessage(next ? pod.ship.shippedMessage : pod.ship.unshippedMessage);
  }

  function handleAddCard(title: string, tagKey: SprintCardTagKey) {
    const newCard: SprintCard = {
      id: `local-${Date.now()}-${cards.length}`,
      title,
      column: 'todo',
      tag: SPRINT_CARD_TAGS[tagKey],
    };
    setCards((current) => [...current, newCard]);
    setAddCardOpen(false);
    setActiveMobileColumn('todo');
    setLiveMessage(SPRINT_COPY.addCard.addedMessage);
  }

  function handleMoveCardForward(cardId: string) {
    const card = cards.find((item) => item.id === cardId);
    if (!card) return;
    const destination = nextSprintColumn(card.column);
    if (!destination) return;

    setCards((current) =>
      current.map((item) =>
        item.id === cardId ? { ...item, column: destination } : item
      )
    );
    setLiveMessage(
      `${card.title} moved to ${getSprintColumnLabel(destination, true)}.`
    );
  }

  function handleNavQuerySubmit(value: string) {
    const next = value.trim();
    if (!next) return;
    setNavQuery('');
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[1000px]">
      {ready ? (
        <>
          <DesktopSprintBoard
            pod={pod}
            cards={cards}
            shipped={shipped}
            initials={initials}
            navQuery={navQuery}
            onNavQueryChange={setNavQuery}
            onNavQuerySubmit={handleNavQuerySubmit}
            onInvite={() => {
              void handleInvite();
            }}
            onOpenAddCard={() => setAddCardOpen(true)}
            onToggleShipped={handleToggleShipped}
          />
          <MobileSprintBoard
            podId={pod.id}
            cards={cards}
            activeColumn={activeMobileColumn}
            shipped={shipped}
            onColumnChange={setActiveMobileColumn}
            onMoveCardForward={handleMoveCardForward}
            onOpenAddCard={() => setAddCardOpen(true)}
            onToggleShipped={handleToggleShipped}
          />
        </>
      ) : (
        <p role="status" className="sr-only">
          {SPRINT_COPY.loadingLabel}
        </p>
      )}

      {addCardOpen ? (
        <AddCardDialog
          onClose={() => setAddCardOpen(false)}
          onSubmit={handleAddCard}
        />
      ) : null}

      <p role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </p>
    </main>
  );
}
