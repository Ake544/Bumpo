'use client';

import { useState } from 'react';

import { WebAppNav } from '@/features/app-shell/WebAppNav';

import type {
  PodWorkspace,
  WorkspaceSettingKey,
} from '../pod-workspace-data';
import { PodWorkspaceHeader } from './PodWorkspaceHeader';
import { WorkspaceAttentionCard } from './WorkspaceAttentionCard';
import { WorkspacePinnedAnnouncement } from './WorkspacePinnedAnnouncement';
import { WorkspaceSettingsCard } from './WorkspaceSettingsCard';
import { WorkspaceShipCard } from './WorkspaceShipCard';
import { WorkspaceSprintPanel } from './WorkspaceSprintPanel';
import { WorkspaceTeamRoster } from './WorkspaceTeamRoster';

function initialSettings(pod: PodWorkspace): Record<WorkspaceSettingKey, boolean> {
  return pod.settings.toggles.reduce(
    (acc, toggle) => {
      acc[toggle.key] = toggle.defaultOn;
      return acc;
    },
    { accepting: true, discover: true } as Record<WorkspaceSettingKey, boolean>
  );
}

export function DesktopPodWorkspace({
  pod,
  initials,
  navQuery,
  onNavQueryChange,
  onNavQuerySubmit,
  onInvite,
  onAnnounce,
}: {
  pod: PodWorkspace;
  initials: string;
  navQuery: string;
  onNavQueryChange: (value: string) => void;
  onNavQuerySubmit: (value: string) => void;
  onInvite: () => void;
  onAnnounce: (message: string) => void;
}) {
  const [settings, setSettings] = useState(() => initialSettings(pod));
  const [shipped, setShipped] = useState(false);

  function handleToggleSetting(key: WorkspaceSettingKey) {
    const toggle = pod.settings.toggles.find((item) => item.key === key);
    if (!toggle) return;
    const next = !settings[key];
    setSettings((current) => ({ ...current, [key]: next }));
    onAnnounce(next ? toggle.onMessage : toggle.offMessage);
  }

  function handleToggleShipped() {
    const next = !shipped;
    setShipped(next);
    onAnnounce(next ? pod.ship.shippedMessage : pod.ship.unshippedMessage);
  }

  return (
    <div
      data-pod-workspace="desktop"
      className="relative z-[1] hidden lg:block"
    >
      <WebAppNav
        active="pods"
        initials={initials}
        searchValue={navQuery}
        onSearchChange={onNavQueryChange}
        onSearchSubmit={onNavQuerySubmit}
      />

      <div className="container-page relative z-[1] pt-7">
        <PodWorkspaceHeader pod={pod} onInvite={onInvite} />
      </div>

      <div className="container-page relative z-[1] pb-16 pt-6">
        <div className="flex items-start gap-6">
          <div
            data-workspace-main
            className="flex min-w-0 flex-1 flex-col gap-5"
          >
            <WorkspaceSprintPanel pod={pod} />
            <WorkspaceTeamRoster pod={pod} />
            <WorkspacePinnedAnnouncement pod={pod} />
          </div>

          <aside className="flex w-[340px] shrink-0 flex-col gap-4">
            <WorkspaceAttentionCard pod={pod} />
            <WorkspaceSettingsCard
              pod={pod}
              settings={settings}
              onToggle={handleToggleSetting}
              onRemoveInactive={() => onAnnounce(pod.copy.removeInactiveHint)}
            />
            <WorkspaceShipCard
              pod={pod}
              shipped={shipped}
              onToggleShipped={handleToggleShipped}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
