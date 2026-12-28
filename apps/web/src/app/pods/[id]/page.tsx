import type { Metadata } from 'next';

import { PodDetailPage } from '@/features/pod-detail/PodDetailPage';

export const metadata: Metadata = {
  title: 'Pod detail — Bumpo',
  description:
    'See the problem, first 14-day deliverable and open roles for this Pod on Bumpo.',
};

export default function PodDetailRoute({
  params,
}: {
  params: { id: string };
}) {
  return <PodDetailPage podId={params.id} />;
}
