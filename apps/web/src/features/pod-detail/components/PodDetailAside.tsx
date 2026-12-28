import { Button, Card, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

import type { PodDetail } from '../pod-detail-data';

export function PodDetailAside({
  pod,
  saved,
  copied,
  onToggleSave,
  onCopyLink,
  onShareTelegram,
  onShareWhatsApp,
  onReport,
  onApply,
}: {
  pod: PodDetail;
  saved: boolean;
  copied: boolean;
  onToggleSave: () => void;
  onCopyLink: () => void;
  onShareTelegram: () => void;
  onShareWhatsApp: () => void;
  onReport: () => void;
  onApply: () => void;
}) {
  const { creator, share } = pod;

  return (
    <aside
      data-pod-aside
      className="flex w-[380px] shrink-0 flex-col gap-4"
    >
      <section className="glass flex flex-col gap-4 rounded-[24px] p-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-orange text-[19px] font-extrabold leading-[1.5] text-ink"
          >
            {creator.initials}
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="text-[17px] font-bold leading-[1.3] text-ink">
              {creator.name}
            </span>
            <span className="text-[13.5px] leading-[1.5] text-muted">
              {creator.subtitle}
            </span>
          </div>
        </div>

        <Button
          type="button"
          variant="primary"
          size="large"
          className="w-full"
          onClick={onApply}
        >
          {pod.actions.applyPod}
        </Button>

        <Button
          type="button"
          variant="light"
          className="w-full"
          aria-pressed={saved}
          onClick={onToggleSave}
        >
          {saved ? pod.actions.saved : pod.actions.save}
        </Button>

        <div className="h-px w-full bg-line" />

        <div className="flex flex-col gap-2 text-[13.5px] leading-[1.5]">
          {creator.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-center justify-between gap-3"
            >
              <span className="text-muted">{fact.label}</span>
              <span
                className={cn(
                  'font-bold',
                  fact.highlight ? 'text-green' : 'text-ink'
                )}
              >
                {fact.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      <Card className="flex flex-col gap-3">
        <span className="text-xs font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-muted">
          {share.eyebrow}
        </span>

        <div className="relative flex min-h-[170px] flex-col gap-2 overflow-hidden rounded-[16px] bg-blue p-4 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <span
              className="absolute block rounded-full bg-orange"
              style={{ width: 120, height: 120, right: -30, bottom: -40 }}
            />
          </div>
          <span className="relative z-[1] text-xs leading-[1.5] text-[#C9D6FF]">
            {share.cardLabel}
          </span>
          <span className="relative z-[1] text-[15px] font-bold leading-[1.5] text-white">
            {share.title}
          </span>
          <span className="relative z-[1] text-[13.5px] leading-[1.5] text-white">
            {share.meta}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="light"
            size="small"
            className="flex-1"
            onClick={onShareTelegram}
          >
            {share.telegram}
          </Button>
          <Button
            type="button"
            variant="light"
            size="small"
            className="flex-1"
            onClick={onShareWhatsApp}
          >
            {share.whatsapp}
          </Button>
          <Button
            type="button"
            variant="light"
            size="small"
            className="flex-1"
            onClick={onCopyLink}
          >
            {copied ? share.copied : share.copyLink}
          </Button>
        </div>
      </Card>

      <button
        type="button"
        onClick={onReport}
        className="relative flex items-center gap-2 self-center text-[13.5px] leading-[1.5] text-muted transition-colors after:absolute after:inset-x-0 after:-inset-y-3 after:content-[''] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
      >
        <Icon name="flag" size={16} />
        {pod.actions.report}
      </button>
    </aside>
  );
}
