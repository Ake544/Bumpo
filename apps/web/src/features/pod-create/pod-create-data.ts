import type { IconName } from '@/components/ui';

export type PodCreateVariant = 'desktop' | 'mobile';
export type TemplateId = 'startup' | 'creator' | 'sprint';

export type TemplateOption = {
  id: TemplateId;
  desktopLabel: string;
  mobileLabel: string;
  description: string;
  icon: IconName;
  tone: 'blue' | 'orange' | 'green';
  previewName: string;
};

export const TEMPLATE_OPTIONS: TemplateOption[] = [
  {
    id: 'startup',
    desktopLabel: 'Startup / Tech MVP',
    mobileLabel: 'Startup',
    description: 'Problem, audience, stage, stack',
    icon: 'layers',
    tone: 'blue',
    previewName: 'Startup Pod',
  },
  {
    id: 'creator',
    desktopLabel: 'Creator / Automation',
    mobileLabel: 'Creator',
    description: 'Niche, platform, cadence, goal',
    icon: 'video',
    tone: 'orange',
    previewName: 'Creator Pod',
  },
  {
    id: 'sprint',
    desktopLabel: 'Portfolio / Learning Sprint',
    mobileLabel: 'Sprint',
    description: '2 or 4 weeks, one shipped project',
    icon: 'document',
    tone: 'green',
    previewName: 'Sprint Pod',
  },
];

export const TEMPLATE_TONE_CLASSES: Record<
  TemplateOption['tone'],
  string
> = {
  blue: 'bg-blue-50 text-blue',
  orange: 'bg-orange-50 text-orange-text',
  green: 'bg-green-50 text-green',
};

export const DESKTOP_READINESS_OPTIONS = [
  'Has scripts',
  'Has a reference channel',
  'Has a prototype',
  'Has an audience',
  'Starting from scratch',
];

export const MOBILE_READINESS_OPTIONS = [
  'Has scripts',
  'Has prototype',
  'Has audience',
];

export const MOBILE_COMPENSATION_OPTIONS = [
  'Rev-share',
  'Equity',
  'Portfolio',
  'Paid later',
];

export type PodCreateStep = {
  number: number;
  label: string;
  sectionId: string;
};

export const POD_CREATE_STEPS: PodCreateStep[] = [
  { number: 1, label: 'Template', sectionId: 'pod-section-template' },
  { number: 2, label: 'The problem', sectionId: 'pod-section-problem' },
  { number: 3, label: 'Open roles', sectionId: 'pod-section-roles' },
  { number: 4, label: 'First 14 days', sectionId: 'pod-section-deliverable' },
  {
    number: 5,
    label: 'Readiness and review',
    sectionId: 'pod-section-readiness',
  },
];

export const POD_CREATE_COPY = {
  title: 'Create a Pod',
  subtitle:
    'Three things are needed before you can publish: the problem, one open role and a first 14-day deliverable.',
  publishChecklist: 'Publish checklist',
  checklistConcept: 'Concept summary',
  checklistRole: '1 open role',
  checklistDeliverable: '14-day deliverable',
  statusDone: 'Done',
  statusMissing: 'Missing',
  templateHeading: '1. Choose a template',
  problemHeading: '2. The problem',
  titleLabel: 'Pod title',
  summaryLabel: 'Problem or concept summary',
  nicheLabel: 'Niche',
  platformLabel: 'Platform',
  cadenceLabel: 'Upload cadence',
  monetizationLabel: 'Monetization goal',
  referenceLabel: 'Reference channel link',
  rolesHeading: '3. Open roles',
  addRole: '+ Add role',
  roleLabel: 'Role',
  hoursLabel: 'Hours per week',
  compensationLabel: 'Compensation',
  screeningLabel: 'Screening question (optional)',
  removeRole: 'Remove role',
  deliverableHeading: '4. First 14-day deliverable',
  deliverableLabel: 'What will the team have shipped by day 14?',
  deliverablePlaceholder:
    'Example: ten edited reels for the first pilot client',
  deliverableHint: 'Required to publish.',
  readinessHeading: '5. What you already bring',
  previewEyebrow: 'Share card preview',
  previewLocation: 'Addis Ababa',
  previewLanguages: 'Amharic, English',
  publish: 'Publish Pod',
  saveDraft: 'Save draft',
  publishCaption:
    'Publishing embeds your Pod so the right builders see it.',
  draftSaved: 'Draft saved.',
  podPublished: 'Pod published.',
} as const;

export const MOBILE_QUICK_POST_COPY = {
  closeLabel: 'Close',
  title: 'Quick post a Pod',
  draft: 'Draft',
  titleLabel: 'Title',
  problemLabel: 'The problem',
  openRole: 'Open role',
  addRole: '+ Add',
  roleAriaLabel: 'Role',
  hoursAriaLabel: 'Hours',
  deliverableLabel: 'First 14-day deliverable',
  deliverablePlaceholder: 'What ships by day 14?',
  publish: 'Publish Pod',
  removeRole: 'Remove role',
  draftSaved: 'Draft saved.',
  podPublished: 'Pod published.',
} as const;
