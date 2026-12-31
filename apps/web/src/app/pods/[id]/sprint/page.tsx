import type { Metadata } from 'next';

import { SprintBoardPage } from '@/features/sprint-board/SprintBoardPage';

export const metadata: Metadata = {
  title: 'Sprint board \u2014 Bumpo',
  description:
    'Track the 14-day deliverable, active cards and completed reels for this Pod on Bumpo.',
};

export default function PodSprintBoardRoute({
  params,
}: {
  params: { id: string };
}) {
  return <SprintBoardPage podId={params.id} />;
}
