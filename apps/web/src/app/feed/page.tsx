import type { Metadata } from 'next';

import { FeedPage } from '@/features/feed/FeedPage';

export const metadata: Metadata = {
  title: 'For You · Bumpo',
  description:
    'Discover Pods that match your skills, city and language on Bumpo.',
};

export default function FeedRoute() {
  return <FeedPage />;
}
