import type { Metadata } from 'next';

import { SearchPage } from '@/features/search/SearchPage';

export const metadata: Metadata = {
  title: 'Search · Bumpo',
  description: 'Search Pods by skill, city and language on Bumpo.',
};

export default function SearchRoute() {
  return <SearchPage />;
}
