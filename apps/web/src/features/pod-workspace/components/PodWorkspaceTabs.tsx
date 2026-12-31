import Link from 'next/link';

import { cn } from '@/lib/cn';

import {
  workspaceSectionHref,
  type PodWorkspace,
  type WorkspaceSectionKey,
} from '../pod-workspace-data';

export function PodWorkspaceTabs({
  pod,
  active,
}: {
  pod: PodWorkspace;
  active: WorkspaceSectionKey;
}) {
  return (
    <nav aria-label="Pod workspace" className="flex h-[50px] gap-1">
      {pod.tabs.map((tab) => {
        const isActive = tab.key === active;
        return (
          <Link
            key={tab.key}
            href={workspaceSectionHref(pod.id, tab.key)}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'mb-[-1px] block h-[51px] whitespace-nowrap rounded-t-[6px] border-b-2 px-4 py-[13px] text-[14.5px] font-bold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
              isActive
                ? 'border-blue text-blue'
                : 'border-transparent text-muted hover:text-ink'
            )}
          >
            {tab.label}
            {typeof tab.count === 'number' ? (
              <>
                {' '}
                <span className="inline-flex h-[22px] items-center rounded-full border border-transparent bg-orange-50 px-2 text-[12px] font-bold leading-[1.5] text-orange-text">
                  {tab.count}
                </span>
              </>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
