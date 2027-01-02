import { Avatar, Button } from '@/components/ui';

import {
  NETWORK_COPY,
  type NetworkRequest,
} from '../network-data';

const mobileButtonHitArea =
  "relative after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']";

export function MobileRequestsPanel({
  requests,
  onAccept,
  onDecline,
}: {
  requests: NetworkRequest[];
  onAccept: (id: string) => void;
  onDecline: (id: string) => void;
}) {
  return (
    <section
      id="mobile-network-requests"
      aria-labelledby="mobile-network-requests-heading"
      data-network-mobile-requests
      className="flex flex-col gap-3 rounded-[18px] border border-line bg-white/80 p-3 shadow-card backdrop-blur-[20px] backdrop-saturate-[1.6]"
    >
      <h2
        id="mobile-network-requests-heading"
        className="text-[15px] font-bold leading-[1.5] text-ink"
      >
        {NETWORK_COPY.connectionRequests}
      </h2>

      {requests.length === 0 ? (
        <p className="text-xs leading-[1.5] text-muted">
          {NETWORK_COPY.noRequestsBody}
        </p>
      ) : (
        requests.map((request) => (
          <article
            key={request.id}
            data-network-request={request.id}
            className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-3"
          >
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
            </div>
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant="light"
                size="small"
                aria-label={`Decline connection request from ${request.name}`}
                onClick={() => onDecline(request.id)}
                className={mobileButtonHitArea}
              >
                {NETWORK_COPY.decline}
              </Button>
              <Button
                type="button"
                variant="primary"
                size="small"
                aria-label={`Accept connection request from ${request.name}`}
                onClick={() => onAccept(request.id)}
                className={mobileButtonHitArea}
              >
                {NETWORK_COPY.accept}
              </Button>
            </div>
          </article>
        ))
      )}
    </section>
  );
}
