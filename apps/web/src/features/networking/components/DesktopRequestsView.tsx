import { Avatar, Button, Tag } from '@/components/ui';

import {
  NETWORK_COPY,
  type NetworkRequest,
} from '../network-data';
import { NetworkEmptyState } from './NetworkEmptyState';

export function DesktopRequestsView({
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
      aria-labelledby="network-requests-heading"
      className="mt-6 flex flex-col gap-3"
    >
      <div className="flex flex-col gap-1">
        <h2 id="network-requests-heading" className="text-h4 text-ink">
          {NETWORK_COPY.connectionRequests}
        </h2>
        <p className="text-[13.5px] leading-[1.5] text-muted">
          {NETWORK_COPY.connectionRequestsDescription}
        </p>
      </div>

      {requests.length === 0 ? (
        <NetworkEmptyState
          title={NETWORK_COPY.noRequestsTitle}
          body={NETWORK_COPY.noRequestsBody}
        />
      ) : (
        requests.map((request) => (
          <article
            key={request.id}
            data-network-request={request.id}
            className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-5 shadow-card"
          >
            <Avatar
              initials={request.initials}
              tone={request.tone}
              size="lg"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-h4 text-ink">{request.name}</span>
              <span className="text-[13.5px] leading-[1.5] text-muted">
                {request.role}, {request.city}
              </span>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                {request.tags.map((tag) => (
                  <Tag key={tag} variant="blue">
                    {tag}
                  </Tag>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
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
          </article>
        ))
      )}
    </section>
  );
}
