import type { AuthMode, BuilderPath } from './types';

export { parseBuilderPath } from '@/lib/onboarding-draft';

export function authHref(mode: AuthMode, path?: BuilderPath): string {
  return path ? `/auth/${mode}?path=${path}` : `/auth/${mode}`;
}

export function postAuthHref(mode: AuthMode, path?: BuilderPath): string {
  if (mode === 'login' && !path) return '/feed';
  return path ? `/onboarding/path?path=${path}` : '/onboarding/path';
}
