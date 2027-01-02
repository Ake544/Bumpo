'use client';

import { MobileTabBar } from '@/features/app-shell/MobileTabBar';

import {
  DEFAULT_PEER_SKILL,
  MOBILE_PEER_SKILLS,
  NETWORK_COPY,
  getMobilePeers,
  type NetworkConnection,
  type NetworkConnectionState,
  type NetworkMobileTabKey,
  type NetworkPeer,
  type NetworkRequest,
} from '../network-data';
import { MobileRequestsPanel } from './MobileRequestsPanel';
import { NetworkBackdrop } from './NetworkBackdrop';
import { NetworkEmptyState } from './NetworkEmptyState';
import { MobilePeerCard } from './NetworkPeerCards';
import { NetworkSegmented } from './NetworkSegmented';
import { NetworkSkillChips } from './NetworkSkillChips';

export function MobileNetwork({
  activeTab,
  onTabChange,
  activeSkill,
  onSkillChange,
  peers,
  peerStatuses,
  requests,
  connections,
  requestsOpen,
  onToggleRequests,
  onConnect,
  onAcceptRequest,
  onDeclineRequest,
}: {
  activeTab: NetworkMobileTabKey;
  onTabChange: (key: NetworkMobileTabKey) => void;
  activeSkill: string;
  onSkillChange: (skill: string) => void;
  peers: NetworkPeer[];
  peerStatuses: Record<string, NetworkConnectionState>;
  requests: NetworkRequest[];
  connections: NetworkConnection[];
  requestsOpen: boolean;
  onToggleRequests: () => void;
  onConnect: (id: string) => void;
  onAcceptRequest: (id: string) => void;
  onDeclineRequest: (id: string) => void;
}) {
  const visiblePeers = getMobilePeers(peers, activeSkill);
  const tabItems: Array<{ key: NetworkMobileTabKey; label: string }> = [
    { key: 'peers', label: NETWORK_COPY.peerCircles },
    { key: 'connections', label: NETWORK_COPY.connections },
  ];

  return (
    <div
      data-network="mobile"
      className="relative mx-auto flex h-screen min-h-[844px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-ink lg:hidden"
    >
      <NetworkBackdrop variant="mobile" />

      <header className="relative z-[2] flex h-[60px] shrink-0 items-center justify-between px-4">
        <h1 className="text-h3 text-ink">{NETWORK_COPY.title}</h1>
        <button
          type="button"
          aria-expanded={requestsOpen}
          aria-controls={
            requestsOpen ? 'mobile-network-requests' : undefined
          }
          aria-label={
            requestsOpen
              ? NETWORK_COPY.mobileRequestsCloseLabel
              : NETWORK_COPY.mobileRequestsOpenLabel
          }
          onClick={onToggleRequests}
          className="relative inline-flex h-[26px] items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent bg-orange-50 px-2.5 text-xs font-bold leading-[1.5] text-orange-text after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          {NETWORK_COPY.requestsBadge(requests.length)}
        </button>
      </header>

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overflow-x-hidden px-4 pb-[104px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {requestsOpen ? (
          <MobileRequestsPanel
            requests={requests}
            onAccept={onAcceptRequest}
            onDecline={onDeclineRequest}
          />
        ) : null}

        <NetworkSegmented
          items={tabItems}
          active={activeTab}
          onChange={onTabChange}
          ariaLabel={NETWORK_COPY.mobileTabsLabel}
          idPrefix="mobile-network"
          stretch
        />

        {activeTab === 'peers' ? (
          <>
            <NetworkSkillChips
              variant="mobile"
              skills={MOBILE_PEER_SKILLS}
              activeSkill={activeSkill}
              onSkillChange={onSkillChange}
            />

            {visiblePeers.length === 0 ? (
              <NetworkEmptyState
                title={NETWORK_COPY.emptyCircleTitle(activeSkill)}
                body={NETWORK_COPY.emptyCircleBody}
                actionLabel={NETWORK_COPY.backToVideoEditing}
                onAction={() => onSkillChange(DEFAULT_PEER_SKILL)}
                variant="mobile"
              />
            ) : (
              <section
                aria-label={NETWORK_COPY.peerCircles}
                className="flex flex-col gap-3"
              >
                {visiblePeers.map((peer) => (
                  <MobilePeerCard
                    key={peer.id}
                    person={peer}
                    status={peerStatuses[peer.id] ?? 'none'}
                    onConnect={onConnect}
                  />
                ))}
              </section>
            )}
          </>
        ) : connections.length === 0 ? (
          <NetworkEmptyState
            title={NETWORK_COPY.noConnectionsTitle}
            body={NETWORK_COPY.noConnectionsBody}
            variant="mobile"
          />
        ) : (
          <section
            aria-label={NETWORK_COPY.connections}
            className="flex flex-col gap-3"
          >
            {connections.map((connection) => (
              <MobilePeerCard
                key={connection.id}
                person={connection}
                status="connected"
              />
            ))}
          </section>
        )}
      </div>

      <MobileTabBar active="network" />
    </div>
  );
}
