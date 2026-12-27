import type { BuilderPath, OnboardingDraft } from '@/lib/onboarding-draft';

export type { BuilderPath, OnboardingDraft };

export type AuthMode = 'signup' | 'login';

export type AuthTokens = {
  access_token: string;
  refresh_token: string;
  token_type?: string;
};

export type SignupPayload = {
  email: string;
  password: string;
  country_code: string;
  city?: string;
  language?: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};
