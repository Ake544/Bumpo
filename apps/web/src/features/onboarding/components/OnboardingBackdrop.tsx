export function OnboardingBackdrop({
  variant = 'path',
}: {
  variant?: 'path' | 'profile';
}) {
  if (variant === 'profile') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <span className="absolute left-[-90px] top-[-70px] block h-60 w-60 rounded-full bg-blue-100 lg:left-auto lg:right-[-140px] lg:top-[-120px] lg:h-[460px] lg:w-[460px]" />
        <span className="absolute bottom-[120px] right-[-50px] block h-40 w-40 rounded-full bg-orange-100 lg:bottom-[-60px] lg:left-[-80px] lg:right-auto lg:h-[280px] lg:w-[280px]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <span className="absolute right-[-80px] top-[-60px] block h-60 w-60 rounded-full bg-blue-100 lg:left-[-120px] lg:right-auto lg:top-[-100px] lg:h-[420px] lg:w-[420px]" />
      <span className="absolute bottom-[140px] left-[-50px] block h-40 w-40 rounded-full bg-orange-100 lg:bottom-[-100px] lg:left-auto lg:right-[-80px] lg:h-[320px] lg:w-[320px]" />
      <span className="absolute right-[220px] top-[120px] hidden h-20 w-20 rounded-full bg-blue min-[1360px]:block" />
    </div>
  );
}
