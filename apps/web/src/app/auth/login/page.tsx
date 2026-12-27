import type { Metadata } from 'next';

import { AuthPage } from '@/features/auth/AuthPage';
import { parseBuilderPath } from '@/features/auth/routes';

export const metadata: Metadata = {
  title: 'Log in — Bumpo',
  description: 'Log in to Bumpo and pick up where you left off with your Pod.',
};

type LoginPageProps = {
  searchParams?: { path?: string | string[] };
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  const path = parseBuilderPath(searchParams?.path);

  return <AuthPage mode="login" path={path} />;
}
