import type { AuthTokens } from './types';

const ACCESS_TOKEN_KEY = 'bumpo_token';
const REFRESH_TOKEN_KEY = 'bumpo_refresh';

export function saveAuthSession(tokens: AuthTokens) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(ACCESS_TOKEN_KEY, tokens.access_token);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refresh_token);
}

export function hasAuthSession(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.localStorage.getItem(ACCESS_TOKEN_KEY));
}
