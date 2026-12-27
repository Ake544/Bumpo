import { Button } from '@/components/ui';

export function FinalCtaSection() {
  return (
    <section className="container-page pb-24 pt-24">
      <div className="relative overflow-hidden rounded-[28px] bg-orange p-8 sm:p-[56px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="absolute right-[-80px] top-[-120px] block h-[360px] w-[360px] rounded-full bg-orange-100" />
          <span className="absolute bottom-[-80px] right-[220px] block h-[160px] w-[160px] rounded-full bg-blue" />
        </div>

        <div className="relative z-10 flex max-w-[640px] flex-col gap-4">
          <h2 className="text-h2">Your first team is one Pod away</h2>
          <p className="text-[18px] leading-[1.5] text-ink">
            Join free, add one proof-of-work link, and start matching in under
            three minutes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/auth/signup" variant="dark" size="large">
              Create your profile
            </Button>
            <Button href="/feed" variant="glass-light" size="large">
              See open Pods
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
