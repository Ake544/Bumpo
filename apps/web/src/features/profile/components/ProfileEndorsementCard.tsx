import { Avatar, Tag } from '@/components/ui';

import { PROFILE_COPY, PROFILE_ENDORSEMENT } from '../profile-data';

export function ProfileEndorsementCard() {
  const { quote, author, podLabel } = PROFILE_ENDORSEMENT;

  return (
    <section
      data-profile-endorsement
      aria-labelledby="profile-endorsements-heading"
      className="flex flex-col gap-3 rounded-[18px] border border-line bg-white p-5"
    >
      <h2
        id="profile-endorsements-heading"
        className="text-[24px] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink"
      >
        {PROFILE_COPY.desktopEndorsementsHeading}
      </h2>
      <p className="text-[13.5px] leading-[1.5] text-muted">
        {PROFILE_COPY.desktopEndorsementsHint}
      </p>
      <div className="flex flex-col gap-2 rounded-[14px] bg-[#EEF0F6] p-4">
        <p className="text-[15px] leading-[1.5] text-ink">{quote}</p>
        <div className="flex items-center gap-2">
          <Avatar
            initials={author.initials}
            tone={author.tone}
            size="sm"
          />
          <span className="text-[13.5px] font-bold leading-[1.5] text-ink">
            {author.name}
          </span>
          <Tag variant="green">{podLabel}</Tag>
        </div>
      </div>
    </section>
  );
}
