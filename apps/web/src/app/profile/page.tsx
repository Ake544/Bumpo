import type { Metadata } from 'next';

import { ProfilePage } from '@/features/profile/ProfilePage';

export const metadata: Metadata = {
  title: 'Profile \u2014 Bumpo',
  description:
    'See a builder profile with active Pods, peer endorsements, skills and proof of work on Bumpo.',
};

export default function ProfileRoute() {
  return <ProfilePage />;
}
