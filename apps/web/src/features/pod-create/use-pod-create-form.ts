'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

import type { PodCreateVariant, TemplateId } from './pod-create-data';
import {
  getInitialPodDraft,
  publishPod,
  readPodDraft,
  savePodDraft,
  type PodCreateDraft,
  type PodRoleDraft,
} from './pod-create-storage';

export type PodCreateChecklist = {
  conceptDone: boolean;
  roleDone: boolean;
  deliverableDone: boolean;
  canPublish: boolean;
};

export function usePodCreateForm(variant: PodCreateVariant) {
  const [draft, setDraft] = useState<PodCreateDraft>(() =>
    getInitialPodDraft(variant)
  );
  const [liveMessage, setLiveMessage] = useState('');
  const [published, setPublished] = useState(false);
  const nextRoleId = useRef(20);

  useEffect(() => {
    const saved = readPodDraft(variant);
    if (saved) setDraft(saved);
  }, [variant]);

  const checklist = useMemo<PodCreateChecklist>(() => {
    const conceptDone =
      draft.title.trim().length > 0 && draft.summary.trim().length > 0;
    const roleDone = draft.roles.some(
      (role) => role.role.trim().length > 0
    );
    const deliverableDone = draft.deliverable.trim().length > 0;
    return {
      conceptDone,
      roleDone,
      deliverableDone,
      canPublish: conceptDone && roleDone && deliverableDone,
    };
  }, [draft]);

  function updateField<K extends keyof PodCreateDraft>(
    key: K,
    value: PodCreateDraft[K]
  ) {
    setLiveMessage('');
    setDraft((current) => ({ ...current, [key]: value }));
  }

  function selectTemplate(templateId: TemplateId) {
    setLiveMessage('');
    setDraft((current) => ({ ...current, templateId }));
  }

  function updateRole(id: string, patch: Partial<PodRoleDraft>) {
    setLiveMessage('');
    setDraft((current) => ({
      ...current,
      roles: current.roles.map((role) =>
        role.id === id ? { ...role, ...patch } : role
      ),
    }));
  }

  function addRole() {
    setLiveMessage('');
    const id = `role-${nextRoleId.current}`;
    nextRoleId.current += 1;
    setDraft((current) => ({
      ...current,
      roles: [
        ...current.roles,
        {
          id,
          role: '',
          hours: variant === 'mobile' ? '8h' : '',
          compensation: variant === 'mobile' ? 'Rev-share' : '',
          screeningQuestion: '',
          includeScreening: variant === 'desktop',
        },
      ],
    }));
  }

  function removeRole(id: string) {
    setLiveMessage('');
    setDraft((current) => ({
      ...current,
      roles:
        current.roles.length > 1
          ? current.roles.filter((role) => role.id !== id)
          : current.roles,
    }));
  }

  function toggleReadiness(label: string) {
    setLiveMessage('');
    setDraft((current) => {
      const active = current.readiness.includes(label);
      return {
        ...current,
        readiness: active
          ? current.readiness.filter((item) => item !== label)
          : [...current.readiness, label],
      };
    });
  }

  function saveDraft() {
    const saved = savePodDraft(variant, draft);
    setLiveMessage(
      saved ? 'Draft saved.' : 'Could not save draft. Storage is unavailable.'
    );
    return saved;
  }

  function publish() {
    if (!checklist.canPublish) return false;
    const ok = publishPod(variant, draft);
    if (ok) {
      setPublished(true);
      setLiveMessage('Pod published.');
    } else {
      setLiveMessage('Could not publish Pod. Storage is unavailable.');
    }
    return ok;
  }

  return {
    variant,
    draft,
    checklist,
    liveMessage,
    published,
    updateField,
    selectTemplate,
    updateRole,
    addRole,
    removeRole,
    toggleReadiness,
    saveDraft,
    publish,
  };
}

export type PodCreateFormState = ReturnType<typeof usePodCreateForm>;
