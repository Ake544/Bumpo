import type { Metadata } from 'next';

import { NetworkPage } from '@/features/networking/NetworkPage';

export const metadata: Metadata = {
  title: 'Network \u00b7 Bumpo',
  description:
    'Meet builders with your skill or a skill your Pod needs, even without an active Pod.',
};

export default function NetworkingRoute() {
  return <NetworkPage />;
}
