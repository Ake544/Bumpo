import type { Metadata } from 'next';

import { OnboardingProfilePage } from '@/features/onboarding/OnboardingProfilePage';

export const metadata: Metadata = {
  title: 'Show what you can do — Bumpo',
  description:
    'Pick your skills and level, add one proof-of-work link, and preview the profile that builds your match feed.',
};

export default function OnboardingProfileRoute() {
  return <OnboardingProfilePage />;
}
