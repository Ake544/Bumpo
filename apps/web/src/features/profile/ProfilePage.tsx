'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';

import { DesktopProfile } from './components/DesktopProfile';
import { EditProfileDialog } from './components/EditProfileDialog';
import { MobileProfile } from './components/MobileProfile';
import {
  copyText,
  getProfileInitials,
  persistProfileEdits,
  readInitialProfile,
} from './profile-actions';
import {
  DEFAULT_PROFILE,
  PROFILE_COPY,
  type DesktopProfileTabKey,
  type MobileProfileTabKey,
  type ProfileModel,
} from './profile-data';

export function ProfilePage() {
  const router = useRouter();

  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<ProfileModel>(DEFAULT_PROFILE);
  const [desktopTab, setDesktopTab] =
    useState<DesktopProfileTabKey>('active');
  const [mobileTab, setMobileTab] = useState<MobileProfileTabKey>('pods');
  const [editOpen, setEditOpen] = useState(false);
  const [navQuery, setNavQuery] = useState('');
  const [liveMessage, setLiveMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/login');
      return;
    }

    setProfile(readInitialProfile());
    setReady(true);
  }, [router]);

  useEffect(
    () => () => {
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    },
    []
  );

  async function handleShare() {
    const success = await copyText(window.location.href);
    if (success) {
      setCopied(true);
      setNotice(PROFILE_COPY.linkCopied);
      setLiveMessage(PROFILE_COPY.profileLinkCopied);
      if (copiedTimer.current) clearTimeout(copiedTimer.current);
      copiedTimer.current = setTimeout(() => setCopied(false), 2200);
    } else {
      setNotice(PROFILE_COPY.profileLinkCopyFailed);
      setLiveMessage(PROFILE_COPY.profileLinkCopyFailed);
    }
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(null), 2200);
  }

  function handleEditSubmit(edits: {
    name: string;
    headline: string;
    city: string;
  }) {
    setProfile((current) => ({
      ...current,
      ...edits,
      initials: getProfileInitials(edits.name),
    }));
    persistProfileEdits(edits);
    setEditOpen(false);
    setLiveMessage(PROFILE_COPY.profileUpdated);
  }

  function handleNavQuerySubmit(value: string) {
    const next = value.trim();
    if (!next) return;
    setNavQuery('');
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  return (
    <main
      data-profile-page
      className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[1400px]"
    >
      {ready ? (
        <>
          <DesktopProfile
            profile={profile}
            activeTab={desktopTab}
            onTabChange={setDesktopTab}
            onEdit={() => setEditOpen(true)}
            onShare={() => {
              void handleShare();
            }}
            copied={copied}
            navQuery={navQuery}
            onNavQueryChange={setNavQuery}
            onNavQuerySubmit={handleNavQuerySubmit}
          />
          <MobileProfile
            profile={profile}
            activeTab={mobileTab}
            onTabChange={setMobileTab}
            onEdit={() => setEditOpen(true)}
            onShare={() => {
              void handleShare();
            }}
            notice={notice}
          />
        </>
      ) : (
        <p role="status" className="sr-only">
          {PROFILE_COPY.loadingLabel}
        </p>
      )}

      {editOpen ? (
        <EditProfileDialog
          profile={profile}
          onClose={() => setEditOpen(false)}
          onSubmit={handleEditSubmit}
        />
      ) : null}

      <p role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </p>
    </main>
  );
}
