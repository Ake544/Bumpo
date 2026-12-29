export function PodCreateBackdrop({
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
        <span className="absolute right-[-70px] top-[-50px] block h-[220px] w-[220px] rounded-full bg-orange-100" />
        <span className="absolute bottom-[100px] left-[-50px] block h-40 w-40 rounded-full bg-blue-100" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <span className="absolute right-[-80px] top-[-120px] block h-[360px] w-[360px] rounded-full bg-blue-100" />
      <span className="absolute left-[-70px] top-[520px] block h-[240px] w-[240px] rounded-full bg-orange-100" />
    </div>
  );
}
