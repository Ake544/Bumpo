'use client';

import Link from 'next/link';

import { Button, Icon } from '@/components/ui';
import { cn } from '@/lib/cn';

import {
  MOBILE_COMPENSATION_OPTIONS,
  MOBILE_QUICK_POST_COPY,
  MOBILE_READINESS_OPTIONS,
  TEMPLATE_OPTIONS,
} from '../pod-create-data';
import {
  fieldLabelClass,
  mobileInputCompactClass,
  mobileInputTallClass,
  desktopTextareaClass,
} from '../pod-create-styles';
import { usePodCreateForm } from '../use-pod-create-form';
import { PodCreateBackdrop } from './PodCreateBackdrop';

const mobileChipClass =
  "relative inline-flex h-[26px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[999px] border px-2.5 text-[12px] font-bold leading-[1.5] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2";

const mobileTextButtonClass =
  "relative inline-flex h-[38px] items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-transparent px-[14px] text-[13.5px] font-bold leading-[1.5] text-blue transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2";

export function MobileQuickPost() {
  const form = usePodCreateForm('mobile');
  const { draft, checklist } = form;

  return (
    <div
      data-pod-create="mobile"
      className="relative mx-auto flex h-screen min-h-[844px] w-full max-w-[390px] flex-col overflow-hidden bg-background text-ink lg:hidden"
    >
      <PodCreateBackdrop variant="mobile" />

      <header className="relative z-[2] flex h-[60px] shrink-0 items-center justify-between px-4">
        <Link
          href="/feed"
          aria-label={MOBILE_QUICK_POST_COPY.closeLabel}
          className="relative inline-flex h-[38px] w-11 items-center justify-center rounded-[10px] border border-line bg-white text-ink transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
        >
          <Icon name="close" size={20} />
        </Link>

        <h1 className="text-[15px] font-bold leading-[1.5] text-ink">
          {MOBILE_QUICK_POST_COPY.title}
        </h1>

        <button
          type="button"
          onClick={form.saveDraft}
          className={mobileTextButtonClass}
        >
          {MOBILE_QUICK_POST_COPY.draft}
        </button>
      </header>

      <div className="relative z-[1] flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4">
        <div
          data-mobile-categories
          className="flex items-center gap-2"
          role="group"
          aria-label="Pod category"
        >
          {TEMPLATE_OPTIONS.map((option) => {
            const selected = option.id === draft.templateId;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => form.selectTemplate(option.id)}
                className={cn(
                  mobileChipClass,
                  selected
                    ? 'border-ink bg-ink text-white'
                    : 'border-line bg-white text-ink-2'
                )}
              >
                {option.mobileLabel}
              </button>
            );
          })}
        </div>

        <section className="glass flex flex-col gap-3 rounded-[20px] p-4">
          <div>
            <label
              htmlFor="pod-title-mobile"
              className={fieldLabelClass}
            >
              {MOBILE_QUICK_POST_COPY.titleLabel}
            </label>
            <input
              id="pod-title-mobile"
              type="text"
              value={draft.title}
              onChange={(event) =>
                form.updateField('title', event.target.value)
              }
              className={mobileInputTallClass}
              autoComplete="off"
            />
          </div>
          <div>
            <label
              htmlFor="pod-problem-mobile"
              className={fieldLabelClass}
            >
              {MOBILE_QUICK_POST_COPY.problemLabel}
            </label>
            <textarea
              id="pod-problem-mobile"
              rows={3}
              value={draft.summary}
              onChange={(event) =>
                form.updateField('summary', event.target.value)
              }
              className={desktopTextareaClass}
            />
          </div>
        </section>

        <section
          data-mobile-roles
          className="glass flex flex-col gap-2 rounded-[20px] p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-bold leading-[1.5] text-ink">
              {MOBILE_QUICK_POST_COPY.openRole}
            </span>
            <button
              type="button"
              onClick={form.addRole}
              className={mobileTextButtonClass}
            >
              {MOBILE_QUICK_POST_COPY.addRole}
            </button>
          </div>

          {draft.roles.map((role, index) => (
            <div
              key={role.id}
              data-mobile-role={role.id}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  aria-label={MOBILE_QUICK_POST_COPY.roleAriaLabel}
                  value={role.role}
                  onChange={(event) =>
                    form.updateRole(role.id, {
                      role: event.target.value,
                    })
                  }
                  className={cn(mobileInputCompactClass, 'min-w-0 flex-1')}
                />
                <input
                  type="text"
                  aria-label={MOBILE_QUICK_POST_COPY.hoursAriaLabel}
                  value={role.hours}
                  onChange={(event) =>
                    form.updateRole(role.id, {
                      hours: event.target.value,
                    })
                  }
                  className={cn(
                    mobileInputCompactClass,
                    'w-20 shrink-0'
                  )}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {MOBILE_COMPENSATION_OPTIONS.map((option) => {
                  const selected = role.compensation === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        form.updateRole(role.id, {
                          compensation: option,
                        })
                      }
                      className={cn(
                        mobileChipClass,
                        selected
                          ? 'border-ink bg-ink text-white'
                          : 'border-line bg-white text-ink-2'
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {index > 0 ? (
                <button
                  type="button"
                  onClick={() => form.removeRole(role.id)}
                  className="relative self-end rounded-[10px] px-2 py-1 text-[12px] font-bold leading-[1.5] text-orange-text after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
                >
                  {MOBILE_QUICK_POST_COPY.removeRole}
                </button>
              ) : null}
            </div>
          ))}
        </section>

        <section className="glass flex flex-col gap-2 rounded-[20px] border-2 border-orange p-4">
          <label
            htmlFor="pod-deliverable-mobile"
            className={fieldLabelClass}
          >
            {MOBILE_QUICK_POST_COPY.deliverableLabel}
          </label>
          <input
            id="pod-deliverable-mobile"
            type="text"
            value={draft.deliverable}
            onChange={(event) =>
              form.updateField('deliverable', event.target.value)
            }
            placeholder={MOBILE_QUICK_POST_COPY.deliverablePlaceholder}
            className={cn(mobileInputCompactClass, 'w-full')}
          />
        </section>

        <div
          data-mobile-readiness
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="What you already bring"
        >
          {MOBILE_READINESS_OPTIONS.map((label) => {
            const selected = draft.readiness.includes(label);
            return (
              <button
                key={label}
                type="button"
                aria-pressed={selected}
                onClick={() => form.toggleReadiness(label)}
                className={cn(
                  mobileChipClass,
                  selected
                    ? 'border-transparent bg-green-50 text-green'
                    : 'border-line bg-white text-ink-2'
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {form.liveMessage ? (
        <div
          aria-hidden="true"
          data-mobile-status
          className={cn(
            'pointer-events-none absolute bottom-[104px] left-1/2 z-[5] -translate-x-1/2 whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-[12px] font-bold leading-[1.5] shadow-[0_8px_32px_rgba(20,68,245,0.10)]',
            form.liveMessage.startsWith('Could not')
              ? 'text-orange-text'
              : 'text-green'
          )}
        >
          {form.liveMessage}
        </div>
      ) : null}

      <div
        data-mobile-publish-bar
        className="glass absolute inset-x-0 bottom-0 z-[4] rounded-none border border-white/80 bg-white/90 px-4 pb-6 pt-3"
      >
        <Button
          type="button"
          variant="primary"
          size="large"
          disabled={!checklist.canPublish}
          style={{ opacity: checklist.canPublish ? 1 : 0.6 }}
          onClick={form.publish}
          className="w-full"
        >
          {MOBILE_QUICK_POST_COPY.publish}
        </Button>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {form.liveMessage}
      </p>
    </div>
  );
}
