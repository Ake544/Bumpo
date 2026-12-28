import Link from 'next/link';

import { Button, Flag, Icon, IconBox, Tag } from '@/components/ui';

import { POD_DETAIL_COPY, type PodDetail } from '../pod-detail-data';

const mobileIconButtonClasses =
  "relative inline-flex h-[38px] w-11 items-center justify-center gap-2 rounded-[10px] bg-transparent text-[13.5px] font-bold leading-[1.5] text-ink shadow-[0_8px_32px_rgba(20,68,245,0.10)] backdrop-blur-[20px] backdrop-saturate-[1.6] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2";

export function MobilePodDetail({
  pod,
  saved,
  onToggleSave,
  onShare,
  onApply,
}: {
  pod: PodDetail;
  saved: boolean;
  onToggleSave: () => void;
  onShare: () => void;
  onApply: () => void;
}) {
  const openRoles = pod.roles.items.filter(
    (role) => role.status === 'open'
  );

  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-0 h-[230px] overflow-hidden bg-blue"
      >
        <span
          className="absolute block rounded-full bg-orange"
          style={{ width: 200, height: 200, right: -50, top: -60 }}
        />
        <span
          className="absolute block rounded-full bg-white"
          style={{ width: 90, height: 90, left: 24, bottom: -30 }}
        />
      </div>

      <div aria-hidden="true" className="h-[60px] shrink-0" />

      <header className="fixed inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between px-4">
        <Link
          href="/feed"
          aria-label={pod.mobile.backLabel}
          className={mobileIconButtonClasses}
        >
          <Icon name="chevron-left" size={20} />
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={pod.mobile.saveLabel}
            aria-pressed={saved}
            onClick={onToggleSave}
            className={mobileIconButtonClasses}
          >
            <Icon
              name="bookmark"
              size={20}
              className={saved ? 'fill-current' : undefined}
            />
          </button>
          <button
            type="button"
            aria-label={pod.mobile.shareLabel}
            onClick={onShare}
            className={mobileIconButtonClasses}
          >
            <Icon name="share" size={20} />
          </button>
        </div>
      </header>

      <div
        data-pod-mobile-body
        className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 pt-[140px]"
      >
        <section
          data-pod-mobile-head
          className="glass flex flex-col gap-2 rounded-[24px] border-white/80 bg-white/90 p-4"
        >
          <div className="flex flex-wrap items-center gap-2">
            <Tag variant="orange">{pod.categoryLabel}</Tag>
            <Tag variant="green">{pod.matchMobile}</Tag>
            <Tag variant="grey" className="gap-1.5">
              <Flag />
              {pod.location}
            </Tag>
          </div>
          <h1 className="text-h3 text-ink">{pod.title}</h1>
          <p className="text-[13.5px] leading-[1.5] text-muted">
            {pod.mobileDescription}
          </p>
        </section>

        <section className="flex flex-col gap-1 rounded-[20px] bg-blue p-4 text-white">
          <span className="text-xs font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-[#C9D6FF]">
            {pod.deliverable.eyebrow}
          </span>
          <span className="text-[15px] font-bold leading-[1.5] text-white">
            {pod.mobile.deliverableHeading}
          </span>
        </section>

        <div className="flex flex-wrap items-center gap-2">
          {pod.readiness.mobileChips.map((chip) => (
            <Tag key={chip.label} variant="green">
              {chip.label}
            </Tag>
          ))}
        </div>

        <span className="text-[17px] font-bold leading-[1.3] text-ink">
          {pod.mobile.openRolesHeading}
        </span>

        {openRoles.map((role) => (
          <article
            key={role.id}
            data-role-id={role.id}
            className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-3"
          >
            <IconBox icon={role.mobileIcon ?? role.icon} tone={role.tone} />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-[15px] font-bold leading-[1.5] text-ink">
                {role.title}
              </span>
              <span className="text-xs leading-[1.5] text-muted">
                {role.mobileSummary}
              </span>
            </div>
            <Tag variant="green">{POD_DETAIL_COPY.openLabel}</Tag>
          </article>
        ))}
      </div>

      <div
        data-pod-mobile-bottom
        className="glass fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-white/80 bg-white/90 px-4 pb-6 pt-3"
      >
        <Link
          href="/inbox"
          aria-label={pod.mobile.messageLabel}
          className="inline-flex h-[54px] w-11 shrink-0 items-center justify-center gap-2 rounded-[14px] border border-line bg-white text-[16px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          <Icon name="chat" size={20} />
        </Link>
        <Button
          type="button"
          variant="primary"
          size="large"
          className="flex-1"
          onClick={onApply}
        >
          {pod.mobile.applyLabel}
        </Button>
      </div>
    </>
  );
}
