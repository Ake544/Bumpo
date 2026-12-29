'use client';

import { cn } from '@/lib/cn';

import {
  APPLY_COPY,
  getApplyRoleConfig,
  type ApplyRoleConfig,
} from '../apply-data';
import type { PodDetail } from '../pod-detail-data';

export function ApplyRoleChips({
  pod,
  roleConfig,
  onRoleChange,
}: {
  pod: PodDetail;
  roleConfig: ApplyRoleConfig;
  onRoleChange: (roleId: string) => void;
}) {
  const openRoles = pod.roles.items.filter((role) => role.status === 'open');

  return (
    <div>
      <span className="mb-[6px] block text-[13px] font-bold leading-[1.5] text-ink">
        {APPLY_COPY.roleLabel}
      </span>
      <div
        role="group"
        aria-label={APPLY_COPY.roleLabel}
        className="flex items-center gap-2"
      >
        {openRoles.map((role) => {
          const config = getApplyRoleConfig(role.id, pod);
          const selected = role.id === roleConfig.id;

          return (
            <button
              key={role.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onRoleChange(role.id)}
              className={cn(
                'inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[13px] font-semibold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
                selected
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-white text-ink-2 hover:border-ink/30'
              )}
            >
              {config.chipLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
