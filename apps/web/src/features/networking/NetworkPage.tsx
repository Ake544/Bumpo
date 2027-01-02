'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import { hasAuthSession } from '@/features/auth/storage';
import { readOnboardingDraft } from '@/lib/onboarding-draft';

import { DesktopNetwork } from './components/DesktopNetwork';
import { MobileNetwork } from './components/MobileNetwork';
import {
  createInitialPeerStatuses,
  readNetworkInitials,
} from './network-actions';
import {
  DEFAULT_MOBILE_NETWORK_TAB,
  DEFAULT_NETWORK_TAB,
  DEFAULT_PEER_SKILL,
  INITIAL_CONNECTIONS_COUNT,
  INITIAL_CONNECTION_REQUESTS,
  INITIAL_NETWORK_CONNECTIONS,
  NETWORK_COPY,
  NETWORK_PEERS,
  requestToConnection,
  type NetworkConnection,
  type NetworkConnectionState,
  type NetworkMobileTabKey,
  type NetworkRequest,
  type NetworkTabKey,
} from './network-data';

export function NetworkPage() {
  const router = useRouter();

  const [ready, setReady] = useState(false);
  const [initials, setInitials] = useState('HT');
  const [desktopTab, setDesktopTab] =
    useState<NetworkTabKey>(DEFAULT_NETWORK_TAB);
  const [mobileTab, setMobileTab] = useState<NetworkMobileTabKey>(
    DEFAULT_MOBILE_NETWORK_TAB
  );
  const [activeSkill, setActiveSkill] = useState(DEFAULT_PEER_SKILL);
  const [peerStatuses, setPeerStatuses] = useState<
    Record<string, NetworkConnectionState>
  >(() => createInitialPeerStatuses(NETWORK_PEERS));
  const [requests, setRequests] = useState<NetworkRequest[]>(() => [
    ...INITIAL_CONNECTION_REQUESTS,
  ]);
  const [connections, setConnections] = useState<NetworkConnection[]>(
    () => [...INITIAL_NETWORK_CONNECTIONS]
  );
  const [connectionsCount, setConnectionsCount] = useState(
    INITIAL_CONNECTIONS_COUNT
  );
  const [mobileRequestsOpen, setMobileRequestsOpen] = useState(false);
  const [navQuery, setNavQuery] = useState('');
  const [liveMessage, setLiveMessage] = useState('');

  useEffect(() => {
    if (!hasAuthSession()) {
      router.replace('/auth/login');
      return;
    }

    setInitials(readNetworkInitials(readOnboardingDraft()?.fullName));
    setReady(true);
  }, [router]);

  function handleConnect(id: string) {
    const peer = NETWORK_PEERS.find((item) => item.id === id);
    if (!peer || peerStatuses[id] !== 'none') return;

    setPeerStatuses((current) => ({ ...current, [id]: 'requested' }));
    setLiveMessage(NETWORK_COPY.requestSentMessage(peer.name));
  }

  function handleAcceptRequest(id: string) {
    const request = requests.find((item) => item.id === id);
    if (!request) return;

    setRequests((current) => current.filter((item) => item.id !== id));
    setConnections((current) => [
      requestToConnection(request),
      ...current.filter((item) => item.id !== id),
    ]);
    setConnectionsCount((current) => current + 1);
    setLiveMessage(NETWORK_COPY.acceptedMessage(request.name));
  }

  function handleDeclineRequest(id: string) {
    const request = requests.find((item) => item.id === id);
    if (!request) return;

    setRequests((current) => current.filter((item) => item.id !== id));
    setLiveMessage(NETWORK_COPY.declinedMessage(request.name));
  }

  function handleMobileTabChange(key: NetworkMobileTabKey) {
    setMobileTab(key);
    setMobileRequestsOpen(false);
  }

  function handleNavQuerySubmit(value: string) {
    const next = value.trim();
    if (!next) return;
    setNavQuery('');
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  return (
    <main
      data-network-page
      className="relative min-h-screen overflow-hidden bg-background text-ink lg:min-h-[1100px]"
    >
      {ready ? (
        <>
          <DesktopNetwork
            initials={initials}
            navQuery={navQuery}
            onNavQueryChange={setNavQuery}
            onNavQuerySubmit={handleNavQuerySubmit}
            activeTab={desktopTab}
            onTabChange={setDesktopTab}
            activeSkill={activeSkill}
            onSkillChange={setActiveSkill}
            peers={NETWORK_PEERS}
            peerStatuses={peerStatuses}
            requests={requests}
            connections={connections}
            connectionsCount={connectionsCount}
            onConnect={handleConnect}
            onAcceptRequest={handleAcceptRequest}
            onDeclineRequest={handleDeclineRequest}
          />
          <MobileNetwork
            activeTab={mobileTab}
            onTabChange={handleMobileTabChange}
            activeSkill={activeSkill}
            onSkillChange={setActiveSkill}
            peers={NETWORK_PEERS}
            peerStatuses={peerStatuses}
            requests={requests}
            connections={connections}
            requestsOpen={mobileRequestsOpen}
            onToggleRequests={() =>
              setMobileRequestsOpen((current) => !current)
            }
            onConnect={handleConnect}
            onAcceptRequest={handleAcceptRequest}
            onDeclineRequest={handleDeclineRequest}
          />
        </>
      ) : (
        <p role="status" className="sr-only">
          {NETWORK_COPY.loadingLabel}
        </p>
      )}

      <p role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </p>
    </main>
  );
}
