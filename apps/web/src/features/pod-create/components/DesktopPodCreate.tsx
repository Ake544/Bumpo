'use client';

import { useState } from 'react';

import { WebAppNav } from '@/features/app-shell/WebAppNav';

import {
  POD_CREATE_COPY,
  type PodCreateStep,
} from '../pod-create-data';
import { usePodCreateForm } from '../use-pod-create-form';
import { DesktopDeliverableSection } from './DesktopDeliverableSection';
import { DesktopProblemSection } from './DesktopProblemSection';
import { DesktopPublishRail } from './DesktopPublishRail';
import { DesktopReadinessSection } from './DesktopReadinessSection';
import { DesktopRolesSection } from './DesktopRolesSection';
import { DesktopStepper } from './DesktopStepper';
import { DesktopTemplateSection } from './DesktopTemplateSection';

export function DesktopPodCreate({
  initials,
  navQuery,
  onNavQueryChange,
  onNavQuerySubmit,
}: {
  initials: string;
  navQuery: string;
  onNavQueryChange: (value: string) => void;
  onNavQuerySubmit: (value: string) => void;
}) {
  const form = usePodCreateForm('desktop');
  const [activeStep, setActiveStep] = useState(1);

  function handleStepSelect(step: PodCreateStep) {
    setActiveStep(step.number);
    const section = document.getElementById(step.sectionId);
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div
      data-pod-create="desktop"
      className="relative z-[1] hidden lg:block"
    >
      <WebAppNav
        active="pods"
        initials={initials}
        searchValue={navQuery}
        onSearchChange={onNavQueryChange}
        onSearchSubmit={onNavQuerySubmit}
      />

      <div className="container-page relative z-[1] pb-16 pt-9">
        <div className="flex flex-col gap-1">
          <h1 className="text-h2 text-ink">{POD_CREATE_COPY.title}</h1>
          <p className="text-[15px] leading-[1.5] text-muted">
            {POD_CREATE_COPY.subtitle}
          </p>
        </div>

        <div className="mt-6 flex items-start gap-6">
          <DesktopStepper
            activeStep={activeStep}
            checklist={form.checklist}
            onStepSelect={handleStepSelect}
          />

          <div className="flex min-w-0 flex-1 flex-col gap-5">
            <DesktopTemplateSection
              templateId={form.draft.templateId}
              onSelect={form.selectTemplate}
              onActivate={() => setActiveStep(1)}
            />
            <DesktopProblemSection
              draft={form.draft}
              onChange={(field, value) => form.updateField(field, value)}
              onActivate={() => setActiveStep(2)}
            />
            <DesktopRolesSection
              roles={form.draft.roles}
              onUpdateRole={form.updateRole}
              onAddRole={form.addRole}
              onRemoveRole={form.removeRole}
              onActivate={() => setActiveStep(3)}
            />
            <DesktopDeliverableSection
              value={form.draft.deliverable}
              onChange={(value) => form.updateField('deliverable', value)}
              onActivate={() => setActiveStep(4)}
            />
            <DesktopReadinessSection
              selected={form.draft.readiness}
              onToggle={form.toggleReadiness}
              onActivate={() => setActiveStep(5)}
            />
          </div>

          <DesktopPublishRail
            templateId={form.draft.templateId}
            title={form.draft.title}
            roles={form.draft.roles}
            canPublish={form.checklist.canPublish}
            statusMessage={form.liveMessage}
            onPublish={form.publish}
            onSaveDraft={form.saveDraft}
          />
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {form.liveMessage}
      </p>
    </div>
  );
}
