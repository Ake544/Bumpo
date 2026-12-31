import type { NotificationVariant } from '../notifications-data';

export function NotificationsBackdrop({
  variant,
}: {
  variant: NotificationVariant;
}) {
  if (variant === 'mobile') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <span className="absolute right-[-70px] top-[320px] block h-[220px] w-[220px] rounded-full bg-blue-100" />
        <span className="absolute left-[-50px] top-[620px] block h-[150px] w-[150px] rounded-full bg-orange-100" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <span className="absolute right-[-80px] top-[-100px] block h-[360px] w-[360px] rounded-full bg-blue-100" />
      <span className="absolute left-[-60px] top-[420px] block h-[220px] w-[220px] rounded-full bg-orange-100" />
    </div>
  );
}
