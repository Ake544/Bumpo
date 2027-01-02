'use client';

import { cn } from '@/lib/cn';

import { NETWORK_LOCATION } from '../network-data';

export function NetworkSkillChips({
  variant,
  skills,
  activeSkill,
  onSkillChange,
}: {
  variant: 'desktop' | 'mobile';
  skills: readonly string[];
  activeSkill: string;
  onSkillChange: (skill: string) => void;
}) {
  if (variant === 'mobile') {
    return (
      <div
        role="group"
        aria-label="Peer circles by skill"
        className="-my-[9px] flex items-center gap-2 overflow-x-auto py-[9px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {skills.map((skill) => {
          const isActive = skill === activeSkill;
          return (
            <button
              key={skill}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSkillChange(skill)}
              className={cn(
                "relative inline-flex h-[26px] shrink-0 items-center justify-center whitespace-nowrap rounded-full border px-2.5 text-xs font-bold leading-[1.5] transition-colors after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-[''] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2",
                isActive
                  ? 'border-ink bg-ink text-white'
                  : 'border-line bg-white text-ink-2'
              )}
            >
              {skill}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Peer circles by skill"
      className="mt-4 flex flex-wrap items-center gap-2"
    >
      {skills.map((skill) => {
        const isActive = skill === activeSkill;
        return (
          <button
            key={skill}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSkillChange(skill)}
            className={cn(
              'inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[13px] font-semibold leading-[1.5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2',
              isActive
                ? 'border-ink bg-ink text-white'
                : 'border-line bg-white text-ink-2 hover:bg-background'
            )}
          >
            {skill}
          </button>
        );
      })}
      <span
        className="inline-flex h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full border border-transparent bg-blue-50 px-3.5 text-[13px] font-semibold leading-[1.5] text-blue"
        aria-label={`Your city: ${NETWORK_LOCATION}`}
      >
        {NETWORK_LOCATION}
      </span>
    </div>
  );
}
