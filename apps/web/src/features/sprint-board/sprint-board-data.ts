import type { AvatarTone } from '@/components/ui';

export type SprintColumnKey = 'todo' | 'doing' | 'done';

export type SprintTagTone = 'blue' | 'orange' | 'green';

export type SprintTag = {
  label: string;
  tone: SprintTagTone;
};

export type SprintCardTagKey = 'script' | 'voice' | 'edit';

export type SprintCard = {
  id: string;
  title: string;
  column: SprintColumnKey;
  tag: SprintTag;
  assignee?: {
    initials: string;
    tone: AvatarTone;
  };
  progress?: number;
  dueLabel?: string;
  highlighted?: boolean;
};

export type SprintColumn = {
  key: SprintColumnKey;
  desktopLabel: string;
  mobileLabel: string;
  countTone: 'grey' | 'blue' | 'green';
};

export const SPRINT_COPY = {
  loadingLabel: 'Loading sprint board',
  desktopHeading: 'First 14-day deliverable: ten edited reels',
  mobileHeading: '14-day sprint',
  mobileSummary: 'Ten edited reels',
  dayLabel: 'Day 6 of 14',
  progressLabel: 'Sprint progress: 4 of 10 reels done',
  progressValue: 40,
  addCardDesktop: '+ Add card',
  addCardLabel: 'Add card',
  markShipped: 'Mark as Shipped',
  markedShipped: 'Marked as Shipped',
  markShippedMobile: 'Mark Pod as Shipped',
  markedShippedMobile: 'Pod marked as Shipped',
  swipeHint: 'Swipe a card right to move it forward.',
  backLabel: 'Back',
  columnsLabel: 'Sprint columns',
  emptyColumn: 'No cards in this column yet.',
  addCard: {
    title: 'Add a card',
    description: 'New cards start in the To do column.',
    titleLabel: 'Card title',
    titlePlaceholder: 'Reel 11: export and captions',
    tagLabel: 'Tag',
    submit: 'Add card',
    cancel: 'Cancel',
    addedMessage: 'Card added to To do.',
  },
} as const;

export const SPRINT_COLUMNS: SprintColumn[] = [
  {
    key: 'todo',
    desktopLabel: 'To do',
    mobileLabel: 'To do',
    countTone: 'grey',
  },
  {
    key: 'doing',
    desktopLabel: 'In progress',
    mobileLabel: 'Doing',
    countTone: 'blue',
  },
  {
    key: 'done',
    desktopLabel: 'Done',
    mobileLabel: 'Done',
    countTone: 'green',
  },
];

export const SPRINT_CARD_TAGS: Record<SprintCardTagKey, SprintTag> = {
  script: { label: 'Script', tone: 'blue' },
  voice: { label: 'Voice', tone: 'orange' },
  edit: { label: 'Edit', tone: 'blue' },
};

export const SPRINT_TAG_OPTIONS: Array<{
  key: SprintCardTagKey;
  label: string;
}> = [
  { key: 'script', label: SPRINT_CARD_TAGS.script.label },
  { key: 'voice', label: SPRINT_CARD_TAGS.voice.label },
  { key: 'edit', label: SPRINT_CARD_TAGS.edit.label },
];

function doneTag(): SprintTag {
  return { label: 'Done', tone: 'green' };
}

export const SPRINT_CARDS: SprintCard[] = [
  {
    id: 'reel-7',
    title: 'Reel 7: hook and script',
    column: 'todo',
    tag: SPRINT_CARD_TAGS.script,
    assignee: { initials: 'SA', tone: 5 },
  },
  {
    id: 'reel-8',
    title: 'Reel 8: voice recording',
    column: 'todo',
    tag: SPRINT_CARD_TAGS.voice,
    assignee: { initials: 'AM', tone: 4 },
  },
  {
    id: 'reel-9-10',
    title: 'Reel 9 and 10: rough cut',
    column: 'todo',
    tag: SPRINT_CARD_TAGS.edit,
  },
  {
    id: 'reel-5',
    title: 'Reel 5: captions in Amharic',
    column: 'doing',
    tag: SPRINT_CARD_TAGS.edit,
    assignee: { initials: 'HT', tone: 1 },
    progress: 60,
    highlighted: true,
  },
  {
    id: 'reel-6',
    title: 'Reel 6: music and pacing pass',
    column: 'doing',
    tag: SPRINT_CARD_TAGS.edit,
    assignee: { initials: 'DB', tone: 2 },
    dueLabel: 'Due tomorrow',
  },
  {
    id: 'reel-1',
    title: 'Reel 1: opening hook',
    column: 'done',
    tag: doneTag(),
    assignee: { initials: 'HT', tone: 1 },
  },
  {
    id: 'reel-2',
    title: 'Reel 2: product demo',
    column: 'done',
    tag: doneTag(),
    assignee: { initials: 'HT', tone: 1 },
  },
  {
    id: 'reel-3',
    title: 'Reel 3: client testimonial',
    column: 'done',
    tag: doneTag(),
    assignee: { initials: 'SA', tone: 5 },
  },
  {
    id: 'reel-4',
    title: 'Reel 4: before and after',
    column: 'done',
    tag: doneTag(),
    assignee: { initials: 'DB', tone: 2 },
  },
];

export function getSprintColumnLabel(
  column: SprintColumnKey,
  mobile = false
): string {
  const meta = SPRINT_COLUMNS.find((item) => item.key === column);
  if (!meta) return column;
  return mobile ? meta.mobileLabel : meta.desktopLabel;
}

export function countSprintCards(
  cards: SprintCard[],
  column: SprintColumnKey
): number {
  return cards.filter((card) => card.column === column).length;
}

export function nextSprintColumn(
  column: SprintColumnKey
): SprintColumnKey | null {
  if (column === 'todo') return 'doing';
  if (column === 'doing') return 'done';
  return null;
}
