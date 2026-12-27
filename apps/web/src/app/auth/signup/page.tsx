import type { Metadata } from 'next';

import { AuthPage } from '@/features/auth/AuthPage';
import { parseBuilderPath } from '@/features/auth/routes';

export const metadata: Metadata = {
  title: 'Create your Bumpo account',
  description:
    'Join free and start matching with builders and creators across Ethiopia in under three minutes.',
};

type SignupPageProps = {
  searchParams?: { path?: string | string[] };
};

export default function SignupPage({ searchParams }: SignupPageProps) {
  const path = parseBuilderPath(searchParams?.path);

  return <AuthPage mode="signup" path={path} />;
}
