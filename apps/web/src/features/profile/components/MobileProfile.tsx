'use client';

import { useEffect, useRef, useState } from 'react';

import {
  Avatar,
  CoverCircle,
  Flag,
  Icon,
  PodCover,
  Tag,
} from '@/components/ui';
import { MobileTabBar } from '@/features/app-shell/MobileTabBar';

import {
  MOBILE_DEFAULT_SKILLS,
  MOBILE_PODS,
  MOBILE_TABS,
  PROFILE_COPY,
  PROFILE_PROOF,
  type MobileProfileTabKey,
  type ProfileModel,
  type ProfilePodItem,
  type ProfileProofItem,
  type ProfileSkillItem,
} from '../profile-data';
import { ProfileTabs } from './ProfileTabs';

const MOBILE_MENU_ID = 'mobile-profile-settings-menu';

function MobilePodCard({ pod }: { pod: ProfilePodItem }) {
  const isActivePod = pod.id === 'facecut';
  return (
    <article
      data-profile-pod={pod.id}
      className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-3"
    >
      <PodCover
        tone={pod.cover.tone}
        className="h-[60px] w-[60px] shrink-0"
      >
        <CoverCircle
          tone={pod.cover.circleTone}
          className={
            isActivePod
              ? 'right-[-10px] top-[-10px]'
              : 'bottom-[-10px] left-[-10px]'
          }
          style={{ width: 40, height: 40 }}
        />
      </PodCover>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
          {pod.name}
        </span>
        <span className="text-[12px] leading-[1.5] text-muted">
          {pod.meta}
        </span>
      </div>
      <Tag variant={pod.status.variant}>{pod.status.label}</Tag>
    </article>
  );
}

function MobileSkillRow({ skill }: { skill: ProfileSkillItem }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[15px] font-bold leading-[1.5] text-ink">
        {skill.name}
      </span>
      <Tag variant={skill.tone}>{skill.level}</Tag>
    </div>
  );
}

function MobileProofRow({ item }: { item: ProfileProofItem }) {
  return (
    <div className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-3">
      <PodCover
        tone={item.coverTone}
        className="h-[60px] w-[60px] shrink-0"
      >
        <CoverCircle
          tone={item.circleTone}
          className="left-[15px] top-[15px]"
          style={{ width: 30, height: 30 }}
        />
      </PodCover>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
          {item.title}
        </span>
        <span className="text-[12px] leading-[1.5] text-muted">
          {item.source}
        </span>
      </div>
    </div>
  );
}

export function MobileProfile({
  profile,
  activeTab,
  onTabChange,
  onEdit,
  onShare,
  notice,
}: {
  profile: ProfileModel;
  activeTab: MobileProfileTabKey;
  onTabChange: (key: MobileProfileTabKey) => void;
  onEdit: () => void;
  onShare: () => void;
  notice: string | null;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const skipInitialTabScrollRef = useRef(true);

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

  useEffect(() => {
    if (skipInitialTabScrollRef.current) {
      skipInitialTabScrollRef.current = false;
      return;
    }

    const scroller = bodyRef.current;
    const target = document.getElementById(`mobile-panel-${activeTab}`);
    if (!scroller || !target) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const behavior = reduceMotion ? 'auto' : 'smooth';

    if (activeTab === 'pods') {
      scroller.scrollTo({ top: 0, behavior });
      return;
    }

    const top =
      target.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop;
    scroller.scrollTo({ top: Math.max(0, top), behavior });
  }, [activeTab]);

  function handleMenuAction(action: () => void) {
    setMenuOpen(false);
    action();
  }

  return (
    <div
      data-profile="mobile"
      className="relative mx-auto flex h-screen min-h-[844px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-ink lg:hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-0 h-[190px] overflow-hidden bg-blue"
      >
        <span
          className="absolute block rounded-full bg-orange"
          style={{ width: 180, height: 180, right: -40, top: -70 }}
        />
      </div>

      <header className="relative z-[2] flex h-[60px] shrink-0 items-center justify-between px-4">
        <span />
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={PROFILE_COPY.settings.label}
          aria-haspopup="true"
          aria-expanded={menuOpen}
          aria-controls={MOBILE_MENU_ID}
          onClick={() => setMenuOpen((open) => !open)}
          className="relative inline-flex h-[38px] w-11 items-center justify-center rounded-[10px] border border-transparent bg-transparent text-ink shadow-glass backdrop-blur-[20px] backdrop-saturate-[1.6] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
        >
          <Icon name="settings" size={20} />
        </button>
      </header>

      {menuOpen ? (
        <>
          <button
            type="button"
            aria-label={PROFILE_COPY.settings.closeMenuLabel}
            tabIndex={-1}
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 z-10 cursor-default"
          />
          <div
            id={MOBILE_MENU_ID}
            role="region"
            aria-label={PROFILE_COPY.settings.menuLabel}
            className="absolute right-4 top-[54px] z-20 flex w-[200px] flex-col rounded-[16px] border border-line bg-white p-2 shadow-card"
          >
            <button
              type="button"
              onClick={() => handleMenuAction(onEdit)}
              className="inline-flex h-11 items-center rounded-[10px] px-3 text-left text-[13.5px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {PROFILE_COPY.settings.edit}
            </button>
            <button
              type="button"
              onClick={() => handleMenuAction(onShare)}
              className="inline-flex h-11 items-center rounded-[10px] px-3 text-left text-[13.5px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {PROFILE_COPY.settings.share}
            </button>
          </div>
        </>
      ) : null}

      <div
        ref={bodyRef}
        data-profile-mobile-body
        className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden px-4 pb-[104px] pt-[70px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <section className="glass flex flex-col gap-2 rounded-[28px] bg-[rgba(255,255,255,0.92)] p-5">
          <div className="flex items-center gap-3">
            <Avatar
              initials={profile.initials}
              tone={1}
              size="lg"
              className="border-[3px] border-white"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <h1 className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink">
                {profile.name}
              </h1>
              <Tag variant="grey" className="gap-1.5 self-start">
                <Flag />
                {profile.city}
              </Tag>
            </div>
          </div>
          <p className="text-[13.5px] leading-[1.5] text-ink-2">
            {profile.headline}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Tag variant="green">{profile.openToCollabsMobile}</Tag>
            <Tag variant="orange">{profile.shippedCollabsMobile}</Tag>
          </div>
        </section>

        <ProfileTabs
          tabs={MOBILE_TABS}
          active={activeTab}
          onChange={onTabChange}
          ariaLabel={PROFILE_COPY.mobileTabsLabel}
          idPrefix="mobile"
        />

        <section
          id="mobile-panel-pods"
          role="region"
          aria-label="Pods"
          data-profile-panel="mobile-pods"
          className="flex flex-col gap-3"
        >
          {MOBILE_PODS.map((pod) => (
            <MobilePodCard key={pod.id} pod={pod} />
          ))}
        </section>

        <section
          id="mobile-panel-skills"
          role="region"
          aria-label="Skills"
          data-profile-panel="mobile-skills"
          className="flex flex-col gap-3"
        >
          {MOBILE_DEFAULT_SKILLS.map((skill) => (
            <MobileSkillRow key={skill.name} skill={skill} />
          ))}
        </section>

        <section
          id="mobile-panel-proof"
          role="region"
          aria-label="Proof of work"
          data-profile-panel="mobile-proof"
          hidden={activeTab !== 'proof'}
          className={
            activeTab === 'proof' ? 'flex flex-col gap-3' : 'hidden'
          }
        >
          {PROFILE_PROOF.map((item) => (
            <MobileProofRow key={item.id} item={item} />
          ))}
        </section>
      </div>

      <MobileTabBar active="me" />

      {notice ? (
        <div
          aria-hidden="true"
          data-profile-notice
          className="pointer-events-none absolute bottom-[92px] left-1/2 z-[5] -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-[12px] font-bold leading-[1.5] text-green shadow-glass"
        >
          {notice}
        </div>
      ) : null}
    </div>
  );
}
