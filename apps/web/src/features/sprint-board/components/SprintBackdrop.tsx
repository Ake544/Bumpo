export function SprintBackdrop({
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
        <span className="absolute right-[-70px] top-[250px] block h-[220px] w-[220px] rounded-full bg-blue-100" />
        <span className="absolute left-[-50px] top-[560px] block h-[150px] w-[150px] rounded-full bg-orange-100" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <span className="absolute left-[-80px] top-[300px] block h-[340px] w-[340px] rounded-full bg-blue-100" />
      <span className="absolute right-[-60px] top-[360px] block h-[260px] w-[260px] rounded-full bg-orange-100" />
    </div>
  );
}
