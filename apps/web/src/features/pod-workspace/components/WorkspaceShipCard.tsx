import { Button } from '@/components/ui';

import type { PodWorkspace } from '../pod-workspace-data';

export function WorkspaceShipCard({
  pod,
  shipped,
  onToggleShipped,
}: {
  pod: PodWorkspace;
  shipped: boolean;
  onToggleShipped: () => void;
}) {
  return (
    <section
      data-workspace-ship
      className="flex flex-col gap-3 rounded-[20px] bg-orange p-5 text-ink"
    >
      <h2 className="text-[17px] font-bold leading-[1.3] text-ink">
        {pod.ship.heading}
      </h2>
      <p className="text-[13.5px] leading-[1.5] text-ink">{pod.ship.body}</p>
      <Button
        type="button"
        variant="dark"
        className="w-full"
        aria-pressed={shipped}
        onClick={onToggleShipped}
      >
        {shipped ? pod.ship.shippedLabel : pod.ship.actionLabel}
      </Button>
    </section>
  );
}
