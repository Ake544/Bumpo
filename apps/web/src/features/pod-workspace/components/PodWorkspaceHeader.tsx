import Link from 'next/link';

import {
  Button,
  CoverCircle,
  Flag,
  Icon,
  PodCover,
  Tag,
  buttonClasses,
} from '@/components/ui';

import {
  workspaceSectionHref,
  type PodWorkspace,
  type WorkspaceSectionKey,
} from '../pod-workspace-data';
import { PodWorkspaceTabs } from './PodWorkspaceTabs';
import { WorkspaceAvatarStack } from './WorkspaceAvatarStack';

export function PodWorkspaceHeader({
  pod,
  onInvite,
  active = 'overview',
}: {
  pod: PodWorkspace;
  onInvite: () => void;
  active?: WorkspaceSectionKey;
}) {
  return (
    <header
      data-pod-header
      className="glass flex flex-col gap-4 rounded-[24px] px-6 pb-0 pt-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-5">
          <PodCover tone="blue" className="h-24 w-24 shrink-0">
            <CoverCircle
              tone="orange"
              style={{ width: 80, height: 80, right: -20, top: -20 }}
            />
            <CoverCircle
              tone="white"
              style={{ width: 40, height: 40, left: 12, bottom: -12 }}
            />
          </PodCover>

          <div className="flex min-w-0 flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Tag variant="orange">{pod.categoryLabel}</Tag>
              <Tag variant="green">{pod.openRolesLabel}</Tag>
              <Tag variant="grey" className="gap-1.5">
                <Flag />
                {pod.city}
              </Tag>
              <Tag variant="grey">{pod.languages}</Tag>
            </div>
            <h1 className="text-[30px] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink">
              {pod.title}
            </h1>
            <span className="text-[13.5px] leading-[1.5] text-muted">
              {pod.progressLine}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <WorkspaceAvatarStack people={pod.headerAvatars} />
          <Link
            href={workspaceSectionHref(pod.id, 'resources')}
            prefetch={false}
            className={buttonClasses({ variant: 'light', size: 'small' })}
          >
            <Icon name="telegram" size={16} />
            {pod.copy.telegramGroup}
          </Link>
          <Button
            type="button"
            variant="primary"
            size="small"
            onClick={onInvite}
          >
            {pod.copy.invite}
          </Button>
        </div>
      </div>

      <PodWorkspaceTabs pod={pod} active={active} />
    </header>
  );
}
