import { Avatar, Button } from '@/components/ui';

import {
  NETWORK_COPY,
  type NetworkRequest,
} from '../network-data';

export function NetworkPendingPanel({
  request,
  onAccept,
  onDecline,
}: {
  request: NetworkRequest | undefined;
  onAccept: (id: string) => void;
  onDecline: (id: string) => void;
}) {
  if (!request) return null;

  return (
    <section
      aria-labelledby="network-pending-heading"
      data-network-pending
      className="glass mt-6 flex flex-col gap-3 rounded-[20px] p-5"
    >
      <h2 id="network-pending-heading" className="text-h4 text-ink">
        {NETWORK_COPY.pendingRequests}
      </h2>
      <div className="flex items-center gap-3">
        <Avatar
          initials={request.initials}
          tone={request.tone}
          size="md"
        />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
            {request.name}
          </span>
          <span className="text-xs leading-[1.5] text-muted">
            {NETWORK_COPY.wantsToConnect(request.role)}
          </span>
        </div>
        <Button
          type="button"
          variant="light"
          size="small"
          aria-label={`Decline connection request from ${request.name}`}
          onClick={() => onDecline(request.id)}
        >
          {NETWORK_COPY.decline}
        </Button>
        <Button
          type="button"
          variant="primary"
          size="small"
          aria-label={`Accept connection request from ${request.name}`}
          onClick={() => onAccept(request.id)}
        >
          {NETWORK_COPY.accept}
        </Button>
      </div>
    </section>
  );
}
