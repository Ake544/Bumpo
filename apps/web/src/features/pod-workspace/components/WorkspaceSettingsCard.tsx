import { Button } from '@/components/ui';

import type {
  PodWorkspace,
  WorkspaceSettingKey,
} from '../pod-workspace-data';
import { WorkspaceSwitch } from './WorkspaceSwitch';

export function WorkspaceSettingsCard({
  pod,
  settings,
  onToggle,
  onRemoveInactive,
}: {
  pod: PodWorkspace;
  settings: Record<WorkspaceSettingKey, boolean>;
  onToggle: (key: WorkspaceSettingKey) => void;
  onRemoveInactive: () => void;
}) {
  return (
    <section
      data-workspace-settings
      className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-5"
    >
      <h2 className="text-[17px] font-bold leading-[1.3] text-ink">
        {pod.settings.heading}
      </h2>

      {pod.settings.toggles.map((toggle) => (
        <div
          key={toggle.key}
          className="flex items-center justify-between gap-4"
        >
          <span className="text-[13.5px] leading-[1.5] text-ink">
            {toggle.label}
          </span>
          <WorkspaceSwitch
            label={toggle.label}
            checked={settings[toggle.key]}
            onToggle={() => onToggle(toggle.key)}
          />
        </div>
      ))}

      <div aria-hidden="true" className="h-px w-full bg-line" />

      <Button
        type="button"
        variant="light"
        size="small"
        className="w-full"
        onClick={onRemoveInactive}
      >
        {pod.settings.removeLabel}
      </Button>
    </section>
  );
}
