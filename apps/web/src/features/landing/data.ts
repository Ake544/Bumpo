import type { BadgeVariant, CoverTone, IconName } from '@/components/ui';
import type { AvatarPerson } from '@/components/ui';
import type { IconBoxTone } from '@/components/ui/IconBox';

export const landingNavLinks = [
  { label: 'How it works', href: '#how' },
  { label: 'Pods', href: '#pods' },
  { label: 'Builders', href: '#builders' },
  { label: 'Trust and safety', href: '#safety' },
] as const;

export const heroAvatars: AvatarPerson[] = [
  { initials: 'HT', tone: 2 },
  { initials: 'DB', tone: 5 },
  { initials: 'SA', tone: 4 },
  { initials: 'YG', tone: 3 },
];

export const landingStats = [
  {
    value: '14 days',
    description: 'to a first shipped deliverable, built into every Pod',
    tone: 'blue',
  },
  {
    value: '1 click',
    description: 'to accept an applicant and open the team chat',
    tone: 'orange',
  },
  {
    value: '0 cold spam',
    description: 'direct messages unlock only after a match',
    tone: 'ink',
  },
] as const;

export const howItWorksSteps: Array<{
  title: string;
  description: string;
  icon: IconName;
  tone: IconBoxTone;
}> = [
  {
    title: '1. Post a Pod',
    description:
      'Describe the problem, add open roles and set the first 14-day deliverable.',
    icon: 'plus',
    tone: 'blue',
  },
  {
    title: '2. Get discovered',
    description:
      'Bumpo matches meaning, not keywords, across skills, languages and location.',
    icon: 'search',
    tone: 'orange',
  },
  {
    title: '3. Apply with proof',
    description:
      'A Quick Pitch with one proof-of-work link and your weekly time commitment.',
    icon: 'link',
    tone: 'blue',
  },
  {
    title: '4. Accept and ship',
    description:
      'One click builds the team, opens the chat and starts the sprint board.',
    icon: 'users',
    tone: 'green',
  },
];

export const whyBumpoFeatures: Array<{
  title: string;
  description: string;
  icon: IconName;
  tone: IconBoxTone;
}> = [
  {
    title: 'Verified shipped collabs',
    description:
      'The counter rises only when a Pod marks a project as shipped.',
    icon: 'shield',
    tone: 'ink',
  },
  {
    title: 'Your languages',
    description:
      'Amharic, Afaan Oromo, English, Swahili and more, matched in search.',
    icon: 'globe',
    tone: 'blue',
  },
  {
    title: 'Local first',
    description: 'Same city, then same country, then remote, ranked for you.',
    icon: 'pin',
    tone: 'orange',
  },
  {
    title: 'Links, not uploads',
    description: 'Drive, GitHub and Figma links keep Bumpo light on data.',
    icon: 'folder',
    tone: 'green',
  },
];

export const podTypes: Array<{
  id: 'startup' | 'creator' | 'sprint';
  badge: string;
  badgeVariant: BadgeVariant;
  coverTone: CoverTone;
  title: string;
  description: string;
}> = [
  {
    id: 'startup',
    badge: 'Startup / Tech MVP',
    badgeVariant: 'blue',
    coverTone: 'blue',
    title: 'Problem, stage, tech stack',
    description:
      'Idea only, wireframe, prototype or live. Roles for developers, designers and growth.',
  },
  {
    id: 'creator',
    badge: 'Creator / Automation',
    badgeVariant: 'orange',
    coverTone: 'orange',
    title: 'Niche, platform, upload cadence',
    description:
      'TikTok, Reels and YouTube automation with editors, scriptwriters and voice artists.',
  },
  {
    id: 'sprint',
    badge: 'Portfolio / Learning Sprint',
    badgeVariant: 'grey',
    coverTone: 'ink',
    title: 'Two or four weeks, one shipped project',
    description: 'Build a résumé-ready project with peers at your level.',
  },
];

export const safetyPoints = [
  'Rate limits on applications and DMs',
  'Report and flag on everything',
  'Stale Pods archive after 21 days',
] as const;

export const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Pods', href: '/#pods' },
      { label: 'Builders', href: '/#builders' },
      { label: 'Peer circles', href: '/networking' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/#how' },
      { label: 'Safety', href: '/#safety' },
      { label: 'Contact', href: 'mailto:hello@bumpo.app' },
    ],
  },
  {
    title: 'Languages',
    links: [
      { label: 'English', href: '/?lang=en' },
      { label: 'Amharic', href: '/?lang=am' },
      { label: 'Afaan Oromo', href: '/?lang=om' },
    ],
  },
] as const;
