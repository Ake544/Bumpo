import { safetyPoints } from '../data';

export function TrustSafetySection() {
  return (
    <section id="safety" className="container-page scroll-mt-6 pt-24">
      <div className="relative overflow-hidden rounded-[28px] bg-ink p-8 text-white sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <span className="absolute right-[-60px] top-[-80px] block h-[300px] w-[300px] rounded-full bg-blue" />
        </div>

        <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-1 flex-col gap-3">
            <span className="text-eyebrow text-[#FFB59B]">
              Trust and safety
            </span>
            <h2 className="text-h2 text-white">Built to keep spam out</h2>
            <p className="max-w-[520px] text-[#C9D0E4]">
              Every Pod needs a clear problem, one open role and a first
              deliverable. Messages unlock only after a match, and every
              profile, Pod and message can be reported.
            </p>
          </div>

          <div className="glass-dark flex w-full flex-none flex-col gap-3 rounded-[20px] p-5 lg:w-[360px]">
            {safetyPoints.map((point) => (
              <div key={point} className="flex items-center gap-3">
                <span className="inline-block h-[9px] w-[9px] shrink-0 rounded-full bg-orange" />
                <span className="font-bold">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
