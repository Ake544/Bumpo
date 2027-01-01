'use client';

import {
  Avatar,
  Badge,
  Button,
  CoverCircle,
  Flag,
  PodCover,
  ProgressBar,
} from '@/components/ui';
import { WebAppNav } from '@/features/app-shell/WebAppNav';

import {
  DESKTOP_ACTIVE_POD,
  DESKTOP_COMPLETED_POD,
  DESKTOP_TABS,
  PROFILE_COPY,
  type DesktopProfileTabKey,
  type ProfileModel,
  type ProfilePodItem,
} from '../profile-data';
import { DesktopProfileAside } from './DesktopProfileAside';
import { ProfileBackdrop } from './ProfileBackdrop';
import { ProfileEndorsementCard } from './ProfileEndorsementCard';
import { ProfileTabs } from './ProfileTabs';

function DesktopActivePodCard({ pod }: { pod: ProfilePodItem }) {
  return (
    <article
      data-profile-pod={pod.id}
      className="flex items-center gap-4 rounded-[18px] border border-line bg-white p-5 shadow-card"
    >
      <PodCover
        tone={pod.cover.tone}
        className="h-[90px] w-[120px] shrink-0"
      >
        <CoverCircle
          tone={pod.cover.circleTone}
          className="right-[-14px] top-[-14px]"
          style={{ width: 70, height: 70 }}
        />
      </PodCover>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[17px] font-bold leading-[1.3] text-ink">
          {pod.name}
        </span>
        <span className="text-[13.5px] leading-[1.5] text-muted">
          {pod.meta}
        </span>
        {typeof pod.progress === 'number' ? (
          <ProgressBar
            value={pod.progress}
            label={pod.progressLabel}
            className="mt-2 w-[240px]"
          />
        ) : null}
      </div>
      <Button href={pod.href} variant="light" size="small">
        Open
      </Button>
    </article>
  );
}

function DesktopCompletedPodCard({ pod }: { pod: ProfilePodItem }) {
  return (
    <article
      data-profile-pod={pod.id}
      className="flex items-center gap-4 rounded-[18px] border border-line bg-white p-5 shadow-card"
    >
      <PodCover
        tone={pod.cover.tone}
        className="h-[90px] w-[120px] shrink-0"
      >
        <CoverCircle
          tone={pod.cover.circleTone}
          className="bottom-[-14px] left-[-14px]"
          style={{ width: 70, height: 70 }}
        />
      </PodCover>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-[17px] font-bold leading-[1.3] text-ink">
          {pod.name}
        </span>
        <span className="text-[13.5px] leading-[1.5] text-muted">
          {pod.meta}
        </span>
      </div>
      <Badge variant="green" size="md">
        {pod.status.label}
      </Badge>
    </article>
  );
}

export function DesktopProfile({
  profile,
  activeTab,
  onTabChange,
  onEdit,
  onShare,
  copied,
  navQuery,
  onNavQueryChange,
  onNavQuerySubmit,
}: {
  profile: ProfileModel;
  activeTab: DesktopProfileTabKey;
  onTabChange: (key: DesktopProfileTabKey) => void;
  onEdit: () => void;
  onShare: () => void;
  copied: boolean;
  navQuery: string;
  onNavQueryChange: (value: string) => void;
  onNavQuerySubmit: (value: string) => void;
}) {
  function handleTabChange(key: DesktopProfileTabKey) {
    onTabChange(key);
    const section = document.getElementById(`desktop-panel-${key}`);
    if (!section) return;
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    section.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  return (
    <div
      data-profile="desktop"
      className="relative hidden min-h-[1400px] overflow-hidden lg:block"
    >
      <ProfileBackdrop />

      <WebAppNav
        active={null}
        initials={profile.initials}
        searchValue={navQuery}
        onSearchChange={onNavQueryChange}
        onSearchSubmit={onNavQuerySubmit}
      />

      <div className="container-page relative z-[1] pb-16 pt-[60px]">
        <header className="glass flex items-start gap-6 rounded-[28px] p-6">
          <Avatar initials={profile.initials} tone={1} size="xl" />
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <h1 className="text-[38px] font-extrabold leading-[1.1] tracking-[-0.03em] text-ink">
                  {profile.name}
                </h1>
                <span className="text-[17px] leading-[1.55] text-ink-2">
                  {profile.headline}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Button type="button" variant="light" onClick={onEdit}>
                  {PROFILE_COPY.editProfile}
                </Button>
                <Button type="button" variant="primary" onClick={onShare}>
                  {copied ? PROFILE_COPY.linkCopied : PROFILE_COPY.share}
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="grey" size="md" className="gap-1.5">
                <Flag />
                {profile.city}
              </Badge>
              <Badge variant="grey" size="md">
                {profile.languages}
              </Badge>
              <Badge variant="green" size="md">
                {profile.availabilityDesktop}
              </Badge>
              <Badge variant="orange" size="md">
                {profile.shippedCollabsDesktop}
              </Badge>
            </div>
          </div>
        </header>

        <div className="mt-6 flex items-start gap-6">
          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <ProfileTabs
              tabs={DESKTOP_TABS}
              active={activeTab}
              onChange={handleTabChange}
              ariaLabel={PROFILE_COPY.desktopTabsLabel}
              idPrefix="desktop"
            />

            <section
              id="desktop-panel-active"
              role="region"
              aria-label="Active Pod"
              data-profile-panel="desktop-active"
              className="scroll-mt-6"
            >
              <DesktopActivePodCard pod={DESKTOP_ACTIVE_POD} />
            </section>

            <section
              id="desktop-panel-completed"
              role="region"
              aria-label="Completed Pod"
              data-profile-panel="desktop-completed"
              className="scroll-mt-6"
            >
              <DesktopCompletedPodCard pod={DESKTOP_COMPLETED_POD} />
            </section>

            <section
              id="desktop-panel-endorsements"
              role="region"
              aria-label="Endorsements"
              data-profile-panel="desktop-endorsements"
              className="scroll-mt-6"
            >
              <ProfileEndorsementCard />
            </section>
          </div>

          <DesktopProfileAside />
        </div>
      </div>
    </div>
  );
}
