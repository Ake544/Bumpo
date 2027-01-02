import type { NetworkConnectionState, NetworkPeer } from './network-data';

export function readNetworkInitials(fullName: string | undefined): string {
  const name = fullName?.trim();
  if (!name) return 'HT';
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
  return initials || 'HT';
}

export function createInitialPeerStatuses(
  peers: NetworkPeer[]
): Record<string, NetworkConnectionState> {
  return Object.fromEntries(
    peers.map((peer) => [peer.id, peer.initialStatus])
  );
}
