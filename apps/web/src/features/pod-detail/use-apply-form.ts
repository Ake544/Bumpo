'use client';

import { useEffect, useState, type FormEvent } from 'react';

import {
  APPLY_COPY,
  APPLY_PROOF_LINKS,
  type ApplyFieldName,
  type ApplyRoleConfig,
} from './apply-data';

export type ApplyVariant = 'desktop' | 'mobile';

export type ApplyFieldErrors = Partial<Record<ApplyFieldName, string>>;

export type ApplySubmitPayload = {
  roleId: string;
  roleTitle: string;
  pitch: string;
  hours: string;
  start: string;
  question: string;
  proofTitle: string;
  proofMeta: string;
};

const FIELD_ORDER: ApplyFieldName[] = [
  'pitch',
  'hours',
  'start',
  'question',
];

export function useApplyForm({
  variant,
  roleConfig,
  remaining,
  onSubmit,
}: {
  variant: ApplyVariant;
  roleConfig: ApplyRoleConfig;
  remaining: number;
  onSubmit: (payload: ApplySubmitPayload) => boolean;
}) {
  const initialPitch =
    variant === 'desktop' ? APPLY_COPY.desktopPitch : APPLY_COPY.mobilePitch;
  const defaultHours =
    variant === 'desktop'
      ? roleConfig.hoursDesktopValue
      : roleConfig.hoursMobileValue;
  const defaultStart =
    variant === 'desktop'
      ? APPLY_COPY.startingDesktopValue
      : APPLY_COPY.startingMobileValue;
  const defaultAnswer =
    variant === 'desktop'
      ? roleConfig.screeningAnswerDesktop
      : roleConfig.screeningAnswerMobile;

  const [pitch, setPitchState] = useState<string>(initialPitch);
  const [pitchCount, setPitchCount] = useState(
    variant === 'desktop'
      ? APPLY_COPY.referenceCharacterCount
      : initialPitch.length
  );
  const [hours, setHoursState] = useState<string>(defaultHours);
  const [start, setStartState] = useState<string>(defaultStart);
  const [question, setQuestionState] = useState<string>(defaultAnswer);
  const [proofIndex, setProofIndex] = useState(0);
  const [errors, setErrors] = useState<ApplyFieldErrors>({});
  const [formError, setFormError] = useState('');

  const idPrefix = `apply-${variant}`;

  useEffect(() => {
    setHoursState(
      variant === 'desktop'
        ? roleConfig.hoursDesktopValue
        : roleConfig.hoursMobileValue
    );
    setQuestionState(
      variant === 'desktop'
        ? roleConfig.screeningAnswerDesktop
        : roleConfig.screeningAnswerMobile
    );
    setErrors({});
    setFormError('');
  }, [
    roleConfig.id,
    roleConfig.hoursDesktopValue,
    roleConfig.hoursMobileValue,
    roleConfig.screeningAnswerDesktop,
    roleConfig.screeningAnswerMobile,
    variant,
  ]);

  function clearFieldError(field: ApplyFieldName) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setFormError('');
  }

  function handlePitchChange(value: string) {
    setPitchState(value);
    setPitchCount(
      value === initialPitch
        ? variant === 'desktop'
          ? APPLY_COPY.referenceCharacterCount
          : initialPitch.length
        : Math.min(value.length, APPLY_COPY.characterLimit)
    );
    clearFieldError('pitch');
  }

  function handleHoursChange(value: string) {
    setHoursState(value);
    clearFieldError('hours');
  }

  function handleStartChange(value: string) {
    setStartState(value);
    clearFieldError('start');
  }

  function handleQuestionChange(value: string) {
    setQuestionState(value);
    clearFieldError('question');
  }

  function cycleProof() {
    setProofIndex((index) => (index + 1) % APPLY_PROOF_LINKS.length);
  }

  function validate(): ApplyFieldErrors {
    const next: ApplyFieldErrors = {};

    if (!pitch.trim()) {
      next.pitch = 'Write a short pitch.';
    } else if (pitch.length > APPLY_COPY.characterLimit) {
      next.pitch = `Keep the pitch under ${APPLY_COPY.characterLimit} characters.`;
    }

    if (!hours.trim()) {
      next.hours = 'Add your weekly hours.';
    }

    if (!start.trim()) {
      next.start = 'Add a start date.';
    }

    if (!question.trim()) {
      next.question = 'Answer the screening question.';
    }

    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (remaining <= 0) {
      setFormError('No applications left today. Try again tomorrow.');
      return;
    }

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
      if (firstInvalid) {
        const target = document.getElementById(
          `${idPrefix}-${firstInvalid}`
        );
        target?.focus();
      }
      return;
    }

    const proof = APPLY_PROOF_LINKS[proofIndex] ?? APPLY_PROOF_LINKS[0];
    const accepted = onSubmit({
      roleId: roleConfig.id,
      roleTitle: roleConfig.chipLabel,
      pitch: pitch.trim(),
      hours: hours.trim(),
      start: start.trim(),
      question: question.trim(),
      proofTitle:
        variant === 'desktop' ? proof.desktopTitle : proof.mobileTitle,
      proofMeta: variant === 'desktop' ? proof.desktopMeta : proof.mobileMeta,
    });

    if (!accepted) {
      setFormError('No applications left today. Try again tomorrow.');
    }
  }

  return {
    pitch,
    pitchCount,
    hours,
    start,
    question,
    proofIndex,
    errors,
    formError,
    setPitch: handlePitchChange,
    setHours: handleHoursChange,
    setStart: handleStartChange,
    setQuestion: handleQuestionChange,
    cycleProof,
    handleSubmit,
    ids: {
      pitch: `${idPrefix}-pitch`,
      pitchHint: `${idPrefix}-pitch-hint`,
      hours: `${idPrefix}-hours`,
      start: `${idPrefix}-start`,
      question: `${idPrefix}-question`,
    },
  };
}
