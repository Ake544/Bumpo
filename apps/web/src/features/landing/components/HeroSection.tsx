import { AvatarStack, Badge, Button, Flag } from '@/components/ui';

import { heroAvatars } from '../data';
import { HeroCollage } from './HeroCollage';
import { LandingNav } from './LandingNav';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-blue pb-24 text-white">
      {/* Flat background circles — no gradients or blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <span className="absolute right-[-120px] top-[120px] block h-[640px] w-[640px] rounded-full bg-orange" />
        <span className="absolute bottom-[-60px] left-[-80px] block h-[260px] w-[260px] rounded-full bg-blue-dark" />
        <span className="absolute left-[46%] top-[60px] block h-[120px] w-[120px] rounded-full bg-orange-100" />
      </div>

      <div className="container-page relative z-10">
        <LandingNav />

        <div className="mt-[72px] flex flex-col gap-12 lg:flex-row lg:items-stretch lg:gap-8">
          <div className="flex max-w-[640px] flex-1 flex-col gap-6">
            <div>
              <Badge variant="glass" size="tag">
                <Flag />
                Launching first in Ethiopia
              </Badge>
            </div>

            <h1 className="text-display text-white">
              Find your team. Ship your idea.
            </h1>

            <p className="max-w-[540px] text-lead text-[#E3E9FF]">
              Bumpo is where self-taught builders and creators meet, form a
              team in one click, and ship a real project together in their
              first 14 days.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button
                href="/auth/signup?path=idea"
                variant="accent"
                size="large"
              >
                I have an idea
              </Button>
              <Button
                href="/auth/signup?path=skill"
                variant="glass"
                size="large"
              >
                I have a skill
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <AvatarStack people={heroAvatars} />
              <span className="text-small text-[#E3E9FF]">
                Builders in Addis Ababa, Adama, Bahir Dar and Hawassa
              </span>
            </div>
          </div>

          <HeroCollage />
        </div>
      </div>
    </section>
  );
}
