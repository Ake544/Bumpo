export function ChatBackdrop({
  variant,
}: {
  variant: 'desktop' | 'mobile';
}) {
  if (variant === 'mobile') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <span className="absolute right-[-80px] top-[300px] block h-[240px] w-[240px] rounded-full bg-blue-100" />
        <span className="absolute left-[-50px] top-[560px] block h-[150px] w-[150px] rounded-full bg-orange-100" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <span className="absolute right-[-60px] top-[280px] block h-[360px] w-[360px] rounded-full bg-blue-100" />
      <span className="absolute left-[-50px] top-[420px] block h-[200px] w-[200px] rounded-full bg-orange-100" />
    </div>
  );
}
