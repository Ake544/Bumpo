export function NetworkBackdrop({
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
        <span
          className="absolute block rounded-full bg-blue-100"
          style={{ width: 220, height: 220, right: -70, top: 300 }}
        />
        <span
          className="absolute block rounded-full bg-orange-100"
          style={{ width: 150, height: 150, left: -50, top: 600 }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <span
        className="absolute block rounded-full bg-blue-100"
        style={{ width: 360, height: 360, right: -80, top: -100 }}
      />
      <span
        className="absolute block rounded-full bg-orange-100"
        style={{ width: 220, height: 220, left: -60, top: 480 }}
      />
    </div>
  );
}
