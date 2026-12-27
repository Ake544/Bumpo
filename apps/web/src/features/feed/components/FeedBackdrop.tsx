export function FeedBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
      >
        <span className="absolute right-[120px] top-[-260px] block h-[420px] w-[420px] rounded-full bg-blue" />
        <span className="absolute left-[140px] top-[-90px] block h-[220px] w-[220px] rounded-full bg-orange" />
        <span className="absolute left-[46%] top-[210px] block h-[120px] w-[120px] rounded-full bg-blue-100" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden"
      >
        <span className="absolute right-[-80px] top-[260px] block h-[240px] w-[240px] rounded-full bg-blue-100" />
        <span className="absolute left-[-60px] top-[560px] block h-[160px] w-[160px] rounded-full bg-orange-100" />
      </div>
    </>
  );
}
