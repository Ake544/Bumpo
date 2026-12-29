import type { Metadata } from 'next';

import { PodCreatePage } from '@/features/pod-create/PodCreatePage';

export const metadata: Metadata = {
  title: 'Create a Pod · Bumpo',
  description:
    'Choose a template, frame the problem, add an open role and define the first 14-day deliverable before publishing your Pod.',
};

export default function PodCreateRoute() {
  return <PodCreatePage />;
}
