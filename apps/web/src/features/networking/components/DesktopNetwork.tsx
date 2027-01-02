'use client';

import { WebAppNav } from '@/features/app-shell/WebAppNav';

import {
  DESKTOP_PEER_SKILLS,
  DEFAULT_PEER_SKILL,
  NETWORK_COPY,
  type NetworkConnection,
  type NetworkConnectionState,
  type NetworkPeer,
  type NetworkRequest,
  type NetworkTabKey,
} from '../network-data';
import { DesktopConnectionsView } from './DesktopConnectionsView';
import { DesktopRequestsView } from './DesktopRequestsView';
import { NetworkBackdrop } from './NetworkBackdrop';
import { NetworkEmptyState } from './NetworkEmptyState';
import { NetworkPendingPanel } from './NetworkPendingPanel';
import { DesktopPeerCard } from './NetworkPeerCards';
import { NetworkSegmented } from './NetworkSegmented';
import { NetworkSkillChips } from './NetworkSkillChips';

export function DesktopNetwork({
  initials,
  navQuery,
  onNavQueryChange,
  onNavQuerySubmit,
  activeTab,
  onTabChange,
  activeSkill,
  onSkillChange,
  peers,
  peerStatuses,
  requests,
  connections,
  connectionsCount,
  onConnect,
  onAcceptRequest,
  onDeclineRequest,
}: {
  initials: string;
  navQuery: string;
  onNavQueryChange: (value: string) => void;
  onNavQuerySubmit: (value: string) => void;
  activeTab: NetworkTabKey;
  onTabChange: (key: NetworkTabKey) => void;
  activeSkill: string;
  onSkillChange: (skill: string) => void;
  peers: NetworkPeer[];
  peerStatuses: Record<string, NetworkConnectionState>;
  requests: NetworkRequest[];
  connections: NetworkConnection[];
  connectionsCount: number;
  onConnect: (id: string) => void;
  onAcceptRequest: (id: string) => void;
  onDeclineRequest: (id: string) => void;
}) {
  const visiblePeers = peers.filter((peer) =>
    peer.circles.includes(activeSkill)
  );
  const tabItems: Array<{ key: NetworkTabKey; label: string }> = [
    { key: 'peers', label: NETWORK_COPY.peerCircles },
    {
      key: 'connections',
      label: `${NETWORK_COPY.connections} \u00b7 ${connectionsCount}`,
    },
    {
      key: 'requests',
      label: `${NETWORK_COPY.requests} \u00b7 ${requests.length}`,
    },
  ];

  return (
    <div
      data-network="desktop"
      className="relative hidden min-h-[1100px] overflow-hidden lg:block"
    >
      <NetworkBackdrop variant="desktop" />

      <WebAppNav
        active="network"
        initials={initials}
        searchValue={navQuery}
        onSearchChange={onNavQueryChange}
        onSearchSubmit={onNavQuerySubmit}
      />

      <div className="container-page relative z-[1] pb-16 pt-9">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-h2 text-ink">{NETWORK_COPY.title}</h1>
            <p className="text-[15px] leading-[1.5] text-muted">
              {NETWORK_COPY.subtitle}
            </p>
          </div>

          <NetworkSegmented
            items={tabItems}
            active={activeTab}
            onChange={onTabChange}
            ariaLabel={NETWORK_COPY.tabsLabel}
            idPrefix="desktop-network"
          />
        </div>

        {activeTab === 'peers' ? (
          <>
            <NetworkSkillChips
              variant="desktop"
              skills={DESKTOP_PEER_SKILLS}
              activeSkill={activeSkill}
              onSkillChange={onSkillChange}
            />

            {visiblePeers.length === 0 ? (
              <div className="mt-6">
                <NetworkEmptyState
                  title={NETWORK_COPY.emptyCircleTitle(activeSkill)}
                  body={NETWORK_COPY.emptyCircleBody}
                  actionLabel={NETWORK_COPY.backToVideoEditing}
                  onAction={() => onSkillChange(DEFAULT_PEER_SKILL)}
                />
              </div>
            ) : (
              <section
                aria-label={NETWORK_COPY.peerCircles}
                className="mt-6 grid grid-cols-3 gap-5"
              >
                {visiblePeers.map((peer) => (
                  <DesktopPeerCard
                    key={peer.id}
                    person={peer}
                    status={peerStatuses[peer.id] ?? 'none'}
                    onConnect={onConnect}
                  />
                ))}
              </section>
            )}

            <NetworkPendingPanel
              request={requests[0]}
              onAccept={onAcceptRequest}
              onDecline={onDeclineRequest}
            />
          </>
        ) : activeTab === 'connections' ? (
          <DesktopConnectionsView connections={connections} />
        ) : (
          <DesktopRequestsView
            requests={requests}
            onAccept={onAcceptRequest}
            onDecline={onDeclineRequest}
          />
        )}
      </div>
    </div>
  );
}
