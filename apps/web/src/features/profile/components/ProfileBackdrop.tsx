export function ProfileBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <span
        className="absolute block h-[700px] w-[700px] rounded-full bg-blue"
        style={{ left: -200, top: -440 }}
      />
      <span
        className="absolute block h-[300px] w-[300px] rounded-full bg-orange"
        style={{ right: 120, top: -160 }}
      />
    </div>
  );
}
