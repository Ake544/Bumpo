export function SearchBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
      >
        <span className="absolute left-[-100px] top-[-120px] block h-[380px] w-[380px] rounded-full bg-blue-100" />
        <span className="absolute right-[80px] top-[30px] block h-[260px] w-[260px] rounded-full bg-orange-100" />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden lg:hidden"
      >
        <span className="absolute right-[-70px] top-[-40px] block h-[220px] w-[220px] rounded-full bg-blue-100" />
      </div>
    </>
  );
}
