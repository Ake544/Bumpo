import type { AuthMode } from './types';

export type AuthFieldErrors = {
  fullName?: string;
  identifier?: string;
  password?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,}$/;

export function validateAuthForm(
  mode: AuthMode,
  values: { fullName: string; identifier: string; password: string }
): AuthFieldErrors {
  const errors: AuthFieldErrors = {};
  const identifier = values.identifier.trim();
  const isSignup = mode === 'signup';

  if (isSignup && values.fullName.trim().length < 2) {
    errors.fullName = 'Enter your full name.';
  }

  if (!identifier) {
    errors.identifier = 'Enter your email.';
  } else if (PHONE_PATTERN.test(identifier)) {
    errors.identifier = `Phone ${
      isSignup ? 'sign-up' : 'log in'
    } isn't available yet. Use your email for now.`;
  } else if (!EMAIL_PATTERN.test(identifier)) {
    errors.identifier = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Enter your password.';
  } else if (isSignup && values.password.length < 8) {
    errors.password = 'Use at least 8 characters.';
  }

  return errors;
}
