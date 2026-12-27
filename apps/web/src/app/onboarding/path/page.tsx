import type { Metadata } from 'next';

import { OnboardingPathPage } from '@/features/onboarding/OnboardingPathPage';
import { parseBuilderPath } from '@/lib/onboarding-draft';

export const metadata: Metadata = {
  title: 'Where are you building from? — Bumpo',
  description:
    'Set your location and working languages, then choose whether to create a Pod for your idea or set up your builder profile.',
};

type OnboardingPathRouteProps = {
  searchParams?: { path?: string | string[] };
};

export default function OnboardingPathRoute({
  searchParams,
}: OnboardingPathRouteProps) {
  return (
    <OnboardingPathPage initialPath={parseBuilderPath(searchParams?.path)} />
  );
}
