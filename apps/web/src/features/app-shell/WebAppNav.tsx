import Link from 'next/link';

import { Avatar, BrandMark, Icon } from '@/components/ui';

const NAV_LINKS = [
  { key: 'discover', label: 'Discover', href: '/feed' },
  { key: 'pods', label: 'My Pods', href: '/pods' },
  { key: 'network', label: 'Network', href: '/networking' },
  { key: 'messages', label: 'Messages', href: '/inbox' },
] as const;

export type WebNavKey = (typeof NAV_LINKS)[number]['key'];

export function WebAppNav({
  active = 'discover',
  initials = 'HT',
  searchValue = '',
  onSearchChange,
  onSearchSubmit,
}: {
  active?: WebNavKey | null;
  initials?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
}) {
  return (
    <>
      <nav
        aria-label="Primary"
        className="nav-glass fixed left-6 right-6 top-[14px] z-40 flex h-[60px] items-center justify-between py-[10px] pl-[18px] pr-4"
      >
      <div className="flex items-center gap-8">
        <BrandMark href="/" size="compact" priority />

        <div className="flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = active !== null && link.key === active;
            return (
              <Link
                key={link.key}
                href={link.href}
                prefetch={link.key !== 'pods'}
                aria-current={isActive ? 'page' : undefined}
                className={
                  isActive
                    ? 'inline-flex items-center rounded-[10px] bg-blue-50 px-[14px] py-[9px] text-[14.5px] font-bold leading-[1.5] text-blue transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2'
                    : 'inline-flex items-center rounded-[10px] px-[14px] py-[9px] text-[14.5px] font-bold leading-[1.5] text-ink-2 transition-colors hover:bg-white/60 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2'
                }
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>

      <label className="hidden h-10 w-[320px] items-center gap-2 rounded-[12px] border border-line bg-white/70 px-[14px] focus-within:border-blue focus-within:ring-1 focus-within:ring-blue xl:flex">
        <Icon name="search" size={16} className="text-muted" />
        <input
          type="text"
          value={searchValue}
          onChange={(event) => onSearchChange?.(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && onSearchSubmit) {
              event.preventDefault();
              onSearchSubmit(searchValue);
            }
          }}
          aria-label="Search"
          placeholder="Search skills, Pods or builders"
          autoComplete="off"
          className="min-w-0 flex-1 border-0 bg-transparent px-0.5 py-px text-[15px] leading-[1.5] text-ink outline-none placeholder:text-[#757575]"
        />
      </label>

      <div className="flex items-center gap-3">
        <Link
          href="/notifications"
          aria-label="Notifications"
          className="relative inline-flex h-[38px] w-11 items-center justify-center rounded-[10px] border border-line bg-white text-ink transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          <Icon name="bell" size={20} />
          <span
            aria-hidden="true"
            className="absolute right-[9px] top-[8px] block h-[9px] w-[9px] rounded-full bg-orange"
          />
        </Link>

        <Link
          href="/pods/create"
          className="inline-flex h-[38px] items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-transparent bg-orange px-[14px] text-[13.5px] font-bold leading-[1.5] text-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
        >
          <Icon name="plus" size={16} />
          Post a Pod
        </Link>

        <Link
          href="/profile"
          aria-label="Your profile"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          <Avatar initials={initials} tone={1} />
        </Link>
      </div>
      </nav>
      <div aria-hidden="true" className="mx-6 mt-[14px] h-[60px]" />
    </>
  );
}
