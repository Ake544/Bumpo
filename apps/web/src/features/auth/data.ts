import type { IconName } from '@/components/ui';

import type { AuthMode, BuilderPath } from './types';

export const DEFAULT_COUNTRY_CODE = 'ET';

export const builderIntentCopy: Record<
  BuilderPath,
  { label: string; signupSubtitle: string; loginSubtitle: string }
> = {
  idea: {
    label: 'I have an idea',
    signupSubtitle: 'Create your account, then set up your idea.',
    loginSubtitle: 'Log in, then continue with your idea.',
  },
  skill: {
    label: 'I have a skill',
    signupSubtitle: 'Create your account, then set up your profile.',
    loginSubtitle: 'Log in, then continue with your profile.',
  },
};

export const brandPanelContent = {
  headline: 'Teams that actually start.',
  testimonial: {
    quote:
      '"I posted my reel-editing idea on Sunday. By Wednesday I had a scriptwriter, an editor and a group chat."',
    initials: 'DB',
    name: 'Dawit Bekele',
    role: 'Founder, Adama',
  },
  proof: "3 shipped collabs on Hana's profile",
  disclaimer: 'Free for builders in Ethiopia and across Africa',
} as const;

export const authNavItems: Array<{
  mode: AuthMode;
  label: string;
  href: string;
}> = [
  { mode: 'signup', label: 'Sign up', href: '/auth/signup' },
  { mode: 'login', label: 'Log in', href: '/auth/login' },
];

export const socialProviders: Array<{
  id: 'google' | 'telegram';
  label: string;
  icon: IconName;
  comingSoonMessage: string;
}> = [
  {
    id: 'google',
    label: 'Continue with Google',
    icon: 'google',
    comingSoonMessage:
      "Google sign-in isn't connected yet. Continue with email for now.",
  },
  {
    id: 'telegram',
    label: 'Continue with Telegram',
    icon: 'telegram',
    comingSoonMessage:
      "Telegram sign-in isn't connected yet. Continue with email for now.",
  },
];

type AuthCopy = {
  title: string;
  subtitle: string;
  submitLabel: string;
  submittingLabel: string;
  passwordPlaceholder: string;
  passwordHint?: string;
  terms: string;
};

export const authCopy: Record<AuthMode, AuthCopy> = {
  signup: {
    title: 'Create your Bumpo account',
    subtitle: 'Start matching in under three minutes.',
    submitLabel: 'Create account',
    submittingLabel: 'Creating account...',
    passwordPlaceholder: 'At least 8 characters',
    passwordHint:
      'At least 8 characters. We can also send a one-time code to your phone.',
    terms: 'By continuing you agree to the Terms and Privacy Policy.',
  },
  login: {
    title: 'Welcome back',
    subtitle: 'Log in to pick up where you left off.',
    submitLabel: 'Log in',
    submittingLabel: 'Logging in...',
    passwordPlaceholder: 'Your password',
    terms: 'By continuing you agree to the Terms and Privacy Policy.',
  },
};
