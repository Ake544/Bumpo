import { IconBox } from '@/components/ui/IconBox';

import { howItWorksSteps } from '../data';

export function HowItWorksSection() {
  return (
    <section id="how" className="container-page scroll-mt-6 pt-[72px]">
      <div className="flex max-w-[640px] flex-col gap-3">
        <span className="text-eyebrow text-blue">How it works</span>
        <h2 className="text-h2">From idea to a team that actually starts</h2>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {howItWorksSteps.map((step) => (
          <div
            key={step.title}
            className="flex flex-col gap-3 rounded-lg border border-line bg-white p-5"
          >
            <IconBox icon={step.icon} tone={step.tone} />
            <h3 className="text-h4">{step.title}</h3>
            <p className="text-small text-muted">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
