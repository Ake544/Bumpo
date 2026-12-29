export function WorkspaceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <span
        className="absolute right-[-100px] top-[-120px] block h-[420px] w-[420px] rounded-full bg-blue-100"
      />
      <span
        className="absolute left-[-60px] top-[360px] block h-[200px] w-[200px] rounded-full bg-orange-100"
      />
    </div>
  );
}
