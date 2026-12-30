export function TelegramBridgeCard({
  telegram,
}: {
  telegram: { eyebrow: string; handle: string; note: string };
}) {
  return (
    <section
      data-telegram-bridge
      className="flex flex-col gap-2 rounded-[18px] border border-line bg-white p-5"
    >
      <span className="text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-muted">
        {telegram.eyebrow}
      </span>
      <span className="text-[13.5px] leading-[1.5] text-ink">
        {telegram.handle}
      </span>
      <span className="text-[12px] leading-[1.5] text-muted">
        {telegram.note}
      </span>
    </section>
  );
}
