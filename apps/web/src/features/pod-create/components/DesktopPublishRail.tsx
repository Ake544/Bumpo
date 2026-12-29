import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';

import {
  POD_CREATE_COPY,
  TEMPLATE_OPTIONS,
  type TemplateId,
} from '../pod-create-data';
import type { PodRoleDraft } from '../pod-create-storage';

export function DesktopPublishRail({
  templateId,
  title,
  roles,
  canPublish,
  statusMessage,
  onPublish,
  onSaveDraft,
}: {
  templateId: TemplateId;
  title: string;
  roles: PodRoleDraft[];
  canPublish: boolean;
  statusMessage: string;
  onPublish: () => void;
  onSaveDraft: () => void;
}) {
  const template =
    TEMPLATE_OPTIONS.find((option) => option.id === templateId) ??
    TEMPLATE_OPTIONS[1];
  const openRoles = roles.filter(
    (role) => role.role.trim().length > 0
  ).length;
  const roleLabel = `${openRoles} open role${openRoles === 1 ? '' : 's'}`;
  const displayTitle = title.trim() || 'Untitled Pod';

  return (
    <aside
      data-pod-region="publish"
      aria-label="Publish Pod"
      className="hidden w-[340px] shrink-0 flex-col gap-4 xl:flex"
    >
      <div className="glass flex flex-col gap-3 rounded-[24px] p-5">
        <span className="block text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-muted">
          {POD_CREATE_COPY.previewEyebrow}
        </span>

        <div className="relative flex min-h-[200px] flex-col gap-2 overflow-hidden rounded-[16px] bg-blue p-5 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <span className="absolute bottom-[-50px] right-[-40px] block h-[140px] w-[140px] rounded-full bg-orange" />
          </div>
          <span className="relative z-[1] block text-[12px] leading-[1.5] text-[#C9D6FF]">
            {`Bumpo · ${template.previewName}`}
          </span>
          <span className="relative z-[1] block text-[17px] font-bold leading-[1.3] text-white">
            {displayTitle}
          </span>
          <span className="relative z-[1] block text-[13.5px] leading-[1.5] text-white">
            {`${roleLabel} · ${POD_CREATE_COPY.previewLocation} · ${POD_CREATE_COPY.previewLanguages}`}
          </span>
        </div>
      </div>

      <Button
        type="button"
        variant="primary"
        size="large"
        disabled={!canPublish}
        style={{ opacity: canPublish ? 1 : 0.55 }}
        onClick={onPublish}
        className="w-full"
      >
        {POD_CREATE_COPY.publish}
      </Button>

      <Button
        type="button"
        variant="light"
        onClick={onSaveDraft}
        className="w-full"
      >
        {POD_CREATE_COPY.saveDraft}
      </Button>

      <span
        data-pod-publish-status
        className={cn(
          'block w-full text-center text-[12px] leading-[1.5]',
          statusMessage
            ? statusMessage.startsWith('Could not')
              ? 'font-bold text-orange-text'
              : 'font-bold text-green'
            : 'text-muted'
        )}
      >
        {statusMessage || POD_CREATE_COPY.publishCaption}
      </span>
    </aside>
  );
}
