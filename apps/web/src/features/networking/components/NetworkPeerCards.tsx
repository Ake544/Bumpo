'use client';

import { Avatar, Button, Tag } from '@/components/ui';

import {
  NETWORK_COPY,
  getMobilePersonMeta,
  getPersonMeta,
  type NetworkConnection,
  type NetworkConnectionState,
} from '../network-data';

const mobileButtonHitArea =
  "relative shrink-0 after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']";

function StatusControl({
  person,
  status,
  onConnect,
  variant,
}: {
  person: NetworkConnection;
  status: NetworkConnectionState;
  onConnect?: (id: string) => void;
  variant: 'desktop' | 'mobile';
}) {
  if (status === 'connected') {
    return (
      <Tag variant="green" className="shrink-0">
        {NETWORK_COPY.connected}
      </Tag>
    );
  }

  if (status === 'requested') {
    return (
      <Tag variant="grey" className="shrink-0">
        {NETWORK_COPY.requestSent}
      </Tag>
    );
  }

  return (
    <Button
      type="button"
      variant="primary"
      size="small"
      aria-label={`Connect with ${person.name}`}
      onClick={() => onConnect?.(person.id)}
      className={variant === 'mobile' ? mobileButtonHitArea : undefined}
    >
      {NETWORK_COPY.connect}
    </Button>
  );
}

export function DesktopPeerCard({
  person,
  status,
  onConnect,
}: {
  person: NetworkConnection;
  status: NetworkConnectionState;
  onConnect?: (id: string) => void;
}) {
  return (
    <article
      data-network-person={person.id}
      className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-5 shadow-card"
    >
      <div className="flex items-center gap-3">
        <Avatar initials={person.initials} tone={person.tone} size="lg" />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-h4 text-ink">{person.name}</span>
          <span className="text-[13.5px] leading-[1.5] text-muted">
            {getPersonMeta(person)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {person.tags.map((tag) => (
          <Tag key={tag} variant="blue">
            {tag}
          </Tag>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs leading-[1.5] text-muted">{person.note}</span>
        <StatusControl
          person={person}
          status={status}
          onConnect={onConnect}
          variant="desktop"
        />
      </div>
    </article>
  );
}

export function MobilePeerCard({
  person,
  status,
  onConnect,
}: {
  person: NetworkConnection;
  status: NetworkConnectionState;
  onConnect?: (id: string) => void;
}) {
  return (
    <article
      data-network-person={person.id}
      className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-3"
    >
      <Avatar initials={person.initials} tone={person.tone} size="lg" />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="text-[15px] font-bold leading-[1.5] text-ink">
          {person.name}
        </span>
        <span className="text-xs leading-[1.5] text-muted">
          {getMobilePersonMeta(person)}
        </span>
        {person.mobileNote ? (
          <span className="text-xs leading-[1.5] text-muted">
            {person.mobileNote}
          </span>
        ) : null}
      </div>
      <StatusControl
        person={person}
        status={status}
        onConnect={onConnect}
        variant="mobile"
      />
    </article>
  );
}
