import type { Metadata } from 'next';

import { PodGroupChatPage } from '@/features/pod-group-chat/PodGroupChatPage';

export const metadata: Metadata = {
  title: 'Pod group chat — Bumpo',
  description:
    'View and participate in the group chat for this Pod on Bumpo.',
};

export default function PodGroupChatRoute({
  params,
}: {
  params: { id: string };
}) {
  return <PodGroupChatPage podId={params.id} />;
}