import Link from 'next/link';

import { Icon, type IconName } from '@/components/ui';

export type MobileTabKey = 'home' | 'search' | 'network' | 'chats' | 'me';

const TAB_ITEMS: Array<{
  key: Exclude<MobileTabKey, 'home'>;
  label: string;
  href: string;
  icon: IconName;
}> = [
  { key: 'search', label: 'Search', href: '/search', icon: 'search' },
  { key: 'chats', label: 'Chats', href: '/inbox', icon: 'chat' },
  { key: 'me', label: 'Me', href: '/profile', icon: 'user' },
];

function tabClasses(isActive: boolean) {
  return isActive
    ? 'flex flex-1 flex-col items-center justify-center gap-[3px] rounded-[18px] text-[11px] font-bold leading-[1.5] text-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2'
    : 'flex flex-1 flex-col items-center justify-center gap-[3px] rounded-[18px] text-[11px] font-bold leading-[1.5] text-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2';
}

export function MobileTabBar({ active = 'home' }: { active?: MobileTabKey }) {
  const [, chatsTab, meTab] = TAB_ITEMS;
  const secondTab =
    active === 'network'
      ? { key: 'network' as const, label: 'Network', href: '/networking', icon: 'users' as const }
      : TAB_ITEMS[0];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-3 bottom-3 z-40 flex h-[68px] rounded-[26px] border border-white/80 bg-white/[0.64] px-1.5 shadow-glass backdrop-blur-[20px] backdrop-saturate-[1.6]"
    >
      <Link
        href="/feed"
        aria-current={active === 'home' ? 'page' : undefined}
        className={tabClasses(active === 'home')}
      >
        <Icon name="home" size={20} />
        Home
      </Link>

      <Link
        href={secondTab.href}
        prefetch={secondTab.href !== '/search'}
        aria-current={active === secondTab.key ? 'page' : undefined}
        className={tabClasses(active === secondTab.key)}
      >
        <Icon name={secondTab.icon} size={20} />
        {secondTab.label}
      </Link>

      <Link
        href="/pods/create"
        aria-label="Post a Pod"
        className="flex h-[52px] w-[52px] shrink-0 items-center justify-center self-center rounded-[18px] bg-orange text-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
      >
        <Icon name="plus" size={26} />
      </Link>

      <Link
        href={chatsTab.href}
        aria-current={active === 'chats' ? 'page' : undefined}
        className={tabClasses(active === 'chats')}
      >
        <Icon name={chatsTab.icon} size={20} />
        {chatsTab.label}
      </Link>

      <Link
        href={meTab.href}
        aria-current={active === 'me' ? 'page' : undefined}
        className={tabClasses(active === 'me')}
      >
        <Icon name={meTab.icon} size={20} />
        {meTab.label}
      </Link>
    </nav>
  );
}
