import { Button } from '@/components/ui';

import { POD_CREATE_COPY } from '../pod-create-data';
import { desktopInputClass, fieldLabelClass } from '../pod-create-styles';
import type { PodRoleDraft } from '../pod-create-storage';

export function DesktopRolesSection({
  roles,
  onUpdateRole,
  onAddRole,
  onRemoveRole,
  onActivate,
}: {
  roles: PodRoleDraft[];
  onUpdateRole: (id: string, patch: Partial<PodRoleDraft>) => void;
  onAddRole: () => void;
  onRemoveRole: (id: string) => void;
  onActivate: () => void;
}) {
  return (
    <section
      id="pod-section-roles"
      data-pod-section="roles"
      onFocusCapture={onActivate}
      className="flex flex-col gap-4 rounded-[18px] border border-line bg-white p-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-h3 text-ink">{POD_CREATE_COPY.rolesHeading}</h2>
        <Button
          type="button"
          variant="light"
          size="small"
          onClick={onAddRole}
        >
          {POD_CREATE_COPY.addRole}
        </Button>
      </div>

      {roles.map((role, index) => (
        <div
          key={role.id}
          data-pod-role={role.id}
          className="flex flex-col gap-3 rounded-[14px] bg-[#EEF0F6] p-4"
        >
          <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-5">
            <div>
              <label
                htmlFor={`pod-role-${role.id}-desktop`}
                className={fieldLabelClass}
              >
                {POD_CREATE_COPY.roleLabel}
              </label>
              <input
                id={`pod-role-${role.id}-desktop`}
                type="text"
                value={role.role}
                onChange={(event) =>
                  onUpdateRole(role.id, { role: event.target.value })
                }
                className={desktopInputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`pod-hours-${role.id}-desktop`}
                className={fieldLabelClass}
              >
                {POD_CREATE_COPY.hoursLabel}
              </label>
              <input
                id={`pod-hours-${role.id}-desktop`}
                type="text"
                value={role.hours}
                onChange={(event) =>
                  onUpdateRole(role.id, { hours: event.target.value })
                }
                className={desktopInputClass}
              />
            </div>
            <div>
              <label
                htmlFor={`pod-comp-${role.id}-desktop`}
                className={fieldLabelClass}
              >
                {POD_CREATE_COPY.compensationLabel}
              </label>
              <input
                id={`pod-comp-${role.id}-desktop`}
                type="text"
                value={role.compensation}
                onChange={(event) =>
                  onUpdateRole(role.id, {
                    compensation: event.target.value,
                  })
                }
                className={desktopInputClass}
              />
            </div>
          </div>

          {role.includeScreening ? (
            <div>
              <label
                htmlFor={`pod-screening-${role.id}-desktop`}
                className={fieldLabelClass}
              >
                {POD_CREATE_COPY.screeningLabel}
              </label>
              <input
                id={`pod-screening-${role.id}-desktop`}
                type="text"
                value={role.screeningQuestion}
                onChange={(event) =>
                  onUpdateRole(role.id, {
                    screeningQuestion: event.target.value,
                  })
                }
                className={desktopInputClass}
              />
            </div>
          ) : null}

          {index > 1 ? (
            <button
              type="button"
              onClick={() => onRemoveRole(role.id)}
              className="self-end rounded-[10px] px-2 py-1 text-[13px] font-bold leading-[1.5] text-orange-text transition-colors hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {POD_CREATE_COPY.removeRole}
            </button>
          ) : null}
        </div>
      ))}
    </section>
  );
}
