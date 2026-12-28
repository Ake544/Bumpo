export function PodDetailBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block"
    >
      <span
        className="absolute block rounded-full bg-blue"
        style={{ width: 520, height: 520, left: -160, top: -300 }}
      />
      <span
        className="absolute block rounded-full bg-orange"
        style={{ width: 260, height: 260, left: 380, top: -120 }}
      />
    </div>
  );
}
