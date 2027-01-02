import type { NetworkConnection } from '../network-data';
import { NETWORK_COPY } from '../network-data';
import { DesktopPeerCard } from './NetworkPeerCards';
import { NetworkEmptyState } from './NetworkEmptyState';

export function DesktopConnectionsView({
  connections,
}: {
  connections: NetworkConnection[];
}) {
  if (connections.length === 0) {
    return (
      <div className="mt-6">
        <NetworkEmptyState
          title={NETWORK_COPY.noConnectionsTitle}
          body={NETWORK_COPY.noConnectionsBody}
        />
      </div>
    );
  }

  return (
    <section aria-label={NETWORK_COPY.connections} className="mt-6">
      <div className="grid grid-cols-3 gap-5">
        {connections.map((connection) => (
          <DesktopPeerCard
            key={connection.id}
            person={connection}
            status="connected"
          />
        ))}
      </div>
    </section>
  );
}
