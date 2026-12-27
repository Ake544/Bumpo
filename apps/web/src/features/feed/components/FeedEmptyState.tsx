export function FeedEmptyState({
  title,
  body,
  actionLabel,
  onAction,
}: {
  title: string;
  body: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div
      data-testid="feed-empty-state"
      className="flex flex-col items-center gap-2 rounded-[18px] border border-line bg-white px-6 py-8 text-center shadow-card"
    >
      <h3 className="text-[17px] font-bold leading-[1.3] text-ink">
        {title}
      </h3>
      <p className="max-w-[320px] text-[13.5px] leading-[1.5] text-muted">
        {body}
      </p>
      <button
        type="button"
        onClick={onAction}
        className="mt-2 inline-flex h-[38px] items-center justify-center whitespace-nowrap rounded-[10px] border border-line bg-white px-3.5 text-[13.5px] font-bold leading-[1.5] text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
      >
        {actionLabel}
      </button>
    </div>
  );
}
