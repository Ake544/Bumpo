'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import { DesktopPodCreate } from './components/DesktopPodCreate';
import { MobileQuickPost } from './components/MobileQuickPost';
import { PodCreateBackdrop } from './components/PodCreateBackdrop';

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

export function PodCreatePage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [initials, setInitials] = useState('HT');
  const [navQuery, setNavQuery] = useState('');

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/login');
      return;
    }

    setInitials(getInitials());
    setReady(true);
  }, [router]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-ink">
      <PodCreateBackdrop variant="desktop" />

      {ready ? (
        <>
          <DesktopPodCreate
            initials={initials}
            navQuery={navQuery}
            onNavQueryChange={setNavQuery}
            onNavQuerySubmit={(value) => {
              const next = value.trim();
              if (next) router.push(`/search?q=${encodeURIComponent(next)}`);
            }}
          />
          <MobileQuickPost />
        </>
      ) : (
        <p role="status" className="sr-only">
          Loading Create a Pod
        </p>
      )}
    </main>
  );
}
