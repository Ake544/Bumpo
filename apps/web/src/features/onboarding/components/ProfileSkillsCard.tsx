'use client';

import { useState } from 'react';

import { cn } from '@/lib/cn';
import type { ProfileSkill, SkillLevel } from '@/lib/onboarding-draft';

import {
  getSkillSuggestions,
  MAX_SKILL_LENGTH,
  PROFILE_COPY,
  sameSkillName,
  SKILL_LEVEL_OPTIONS,
} from '../profile-data';

const skillChipClass =
  "relative inline-flex h-[26px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-2.5 text-xs font-bold transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 lg:h-[34px] lg:px-3.5 lg:text-[13px] lg:font-semibold";

const inputClass =
  'block h-11 w-full rounded-[12px] border bg-white px-3.5 text-[15px] text-ink placeholder:text-muted transition-colors focus:outline-none focus:ring-1';

export function ProfileSkillsCard({
  activeSkills,
  skillRows,
  customSkills,
  compactLayout,
  error,
  onToggleSkill,
  onLevelChange,
  onAddSkill,
}: {
  activeSkills: string[];
  skillRows: ProfileSkill[];
  customSkills: string[];
  compactLayout: boolean;
  error?: string;
  onToggleSkill: (name: string) => void;
  onLevelChange: (name: string, level: SkillLevel) => void;
  onAddSkill: (name: string) => string | null;
}) {
  const [addingSkill, setAddingSkill] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [addError, setAddError] = useState('');

  const baseSuggestions = getSkillSuggestions(compactLayout);
  const baseSuggestionNames = baseSuggestions.map(
    (suggestion) => suggestion.label
  );
  const extraCustom = customSkills.filter(
    (name) => !baseSuggestionNames.some((label) => sameSkillName(label, name))
  );
  const chips = [...baseSuggestionNames, ...extraCustom];

  function focusNewSkillInput() {
    window.requestAnimationFrame(() => {
      document.getElementById('onboarding-new-skill')?.focus();
    });
  }

  function handleToggleAddSkill() {
    const next = !addingSkill;
    setAddingSkill(next);
    setAddError('');
    if (next) focusNewSkillInput();
  }

  function handleSubmitNewSkill() {
    const nextError = onAddSkill(newSkillName);
    if (nextError) {
      setAddError(nextError);
      focusNewSkillInput();
      return;
    }

    setNewSkillName('');
    setAddError('');
    setAddingSkill(false);
    window.requestAnimationFrame(() => {
      document.getElementById('onboarding-add-skill')?.focus();
    });
  }

  return (
    <section
      aria-labelledby="onboarding-skills-heading"
      className="glass flex flex-col gap-3 rounded-[20px] p-4 lg:gap-4 lg:rounded-[24px] lg:p-6"
    >
      <h2
        id="onboarding-skills-heading"
        className="text-[15px] font-bold leading-[1.5] text-ink lg:text-[17px] lg:leading-[1.3]"
      >
        <span className="lg:hidden">{PROFILE_COPY.skillsHeadingCompact}</span>
        <span className="hidden lg:inline">{PROFILE_COPY.skillsHeading}</span>
      </h2>

      <div
        role="group"
        aria-labelledby="onboarding-skills-heading"
        aria-describedby={error ? 'onboarding-skills-error' : undefined}
        className="flex flex-wrap gap-2"
      >
        {chips.map((label) => {
          const selected = activeSkills.some((name) =>
            sameSkillName(name, label)
          );

          return (
            <button
              key={label}
              type="button"
              data-skill-chip={label}
              aria-pressed={selected}
              onClick={() => onToggleSkill(label)}
              className={cn(
                skillChipClass,
                selected
                  ? 'border-transparent bg-blue-50 text-blue'
                  : 'border-line bg-white text-ink-2 hover:border-blue-100 hover:text-ink'
              )}
            >
              {label}
            </button>
          );
        })}

        <button
          id="onboarding-add-skill"
          type="button"
          aria-expanded={addingSkill}
          aria-controls="onboarding-add-skill-panel"
          onClick={handleToggleAddSkill}
          className={cn(
            skillChipClass,
            'border-line bg-white text-ink-2 hover:border-blue-100 hover:text-ink'
          )}
        >
          <span className="lg:hidden">{PROFILE_COPY.addSkillCompact}</span>
          <span className="hidden lg:inline">{PROFILE_COPY.addSkill}</span>
        </button>
      </div>

      {error ? (
        <p
          id="onboarding-skills-error"
          role="alert"
          className="text-xs leading-[1.5] text-orange-text"
        >
          {error}
        </p>
      ) : null}

      {addingSkill ? (
        <div
          id="onboarding-add-skill-panel"
          className="flex flex-col gap-1.5"
        >
          <div className="flex items-center gap-2">
            <div className="min-w-0 flex-1">
              <label htmlFor="onboarding-new-skill" className="sr-only">
                New skill name
              </label>
              <input
                id="onboarding-new-skill"
                type="text"
                value={newSkillName}
                maxLength={MAX_SKILL_LENGTH}
                autoComplete="off"
                placeholder="Add a skill"
                aria-invalid={addError ? true : undefined}
                aria-describedby={
                  addError ? 'onboarding-new-skill-error' : undefined
                }
                onChange={(event) => {
                  setNewSkillName(event.target.value);
                  if (addError) setAddError('');
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    handleSubmitNewSkill();
                  }
                }}
                className={cn(
                  inputClass,
                  addError
                    ? 'border-orange-text focus:border-orange-text focus:ring-orange-text'
                    : 'border-line focus:border-blue focus:ring-blue'
                )}
              />
            </div>
            <button
              type="button"
              onClick={handleSubmitNewSkill}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-[12px] bg-blue px-4 text-small font-bold text-white transition-colors hover:bg-blue-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              {compactLayout ? 'Add' : 'Add skill'}
            </button>
          </div>

          {addError ? (
            <p
              id="onboarding-new-skill-error"
              role="alert"
              className="text-xs leading-[1.5] text-orange-text"
            >
              {addError}
            </p>
          ) : null}
        </div>
      ) : null}

      {skillRows.length > 0 ? (
        <div className="flex flex-col gap-3">
          {skillRows.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center justify-between gap-2"
            >
              <span className="text-[13.5px] font-bold leading-[1.5] text-ink lg:text-[15px]">
                {skill.name}
              </span>

              <div
                role="group"
                aria-label={`${skill.name} level`}
                className="inline-flex shrink-0 items-center gap-0.5 rounded-[13px] bg-[#E7EAF3] p-1"
              >
                {SKILL_LEVEL_OPTIONS.map((option) => {
                  const active = skill.level === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      aria-label={option.label}
                      onClick={() => onLevelChange(skill.name, option.value)}
                      className={cn(
                        "relative min-w-11 rounded-[10px] px-2 py-[6px] text-xs font-bold leading-[1.5] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 lg:min-w-0 lg:px-[18px] lg:py-[9px] lg:text-[14px]",
                        active
                          ? 'bg-white text-ink shadow-seg'
                          : 'text-muted hover:text-ink'
                      )}
                    >
                      <span className="lg:hidden">{option.compactLabel}</span>
                      <span className="hidden lg:inline">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
