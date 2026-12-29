import type { Metadata } from 'next';

import { PodWorkspacePage } from '@/features/pod-workspace/PodWorkspacePage';

export const metadata: Metadata = {
  title: 'Pod workspace \u2014 Bumpo',
  description:
    'Track sprint progress, team roster, pinned announcements and settings for this Pod on Bumpo.',
};

export default function PodWorkspaceRoute({
  params,
}: {
  params: { id: string };
}) {
  return <PodWorkspacePage podId={params.id} />;
}
