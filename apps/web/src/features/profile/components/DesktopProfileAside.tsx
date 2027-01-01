import { CoverCircle, PodCover, Tag } from '@/components/ui';

import {
  PROFILE_COPY,
  PROFILE_PROOF,
  PROFILE_SKILLS,
} from '../profile-data';

export function DesktopProfileAside() {
  return (
    <aside
      aria-label="Profile highlights"
      className="flex w-[380px] shrink-0 flex-col gap-4"
    >
      <section
        aria-labelledby="profile-skills-heading"
        className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-5"
      >
        <h2
          id="profile-skills-heading"
          className="text-[17px] font-bold leading-[1.3] text-ink"
        >
          {PROFILE_COPY.desktopSkillsHeading}
        </h2>
        {PROFILE_SKILLS.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center justify-between"
          >
            <span className="text-[15px] font-bold leading-[1.5] text-ink">
              {skill.name}
            </span>
            <Tag variant={skill.tone}>{skill.level}</Tag>
          </div>
        ))}
      </section>

      <section
        aria-labelledby="profile-proof-heading"
        className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-5"
      >
        <h2
          id="profile-proof-heading"
          className="text-[17px] font-bold leading-[1.3] text-ink"
        >
          {PROFILE_COPY.desktopProofHeading}
        </h2>
        {PROFILE_PROOF.map((item) => (
          <div key={item.id} className="flex items-center gap-3">
            <PodCover
              tone={item.coverTone}
              className="h-[60px] w-[96px] shrink-0"
            >
              <CoverCircle
                tone={item.circleTone}
                className="left-[33px] top-[15px]"
                style={{ width: 30, height: 30 }}
              />
            </PodCover>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
                {item.title}
              </span>
              <span className="text-[12px] leading-[1.5] text-muted">
                {item.source}
              </span>
            </div>
          </div>
        ))}
      </section>

      <section className="relative flex flex-col gap-2 overflow-hidden rounded-[20px] bg-blue p-5 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span
            className="absolute block rounded-full bg-orange"
            style={{ width: 120, height: 120, right: -30, bottom: -40 }}
          />
        </div>
        <span className="relative z-[1] text-[12px] font-extrabold uppercase leading-[1.5] tracking-[0.09em] text-[#C9D6FF]">
          {PROFILE_COPY.comingSoonEyebrow}
        </span>
        <span className="relative z-[1] text-[15px] font-bold leading-[1.5] text-white">
          {PROFILE_COPY.comingSoonText}
        </span>
      </section>
    </aside>
  );
}
