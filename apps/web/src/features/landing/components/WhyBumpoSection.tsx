import { Badge } from '@/components/ui';
import { IconBox } from '@/components/ui/IconBox';

import { whyBumpoFeatures } from '../data';

export function WhyBumpoSection() {
  return (
    <section id="builders" className="container-page scroll-mt-6 pt-24">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-stretch">
        <div className="flex max-w-[520px] flex-1 flex-col gap-4">
          <span className="text-eyebrow text-orange-text">Why Bumpo</span>
          <h2 className="text-h2">Proof of work beats a résumé</h2>
          <p className="text-lead">
            Profiles are built on links to real work and verified shipped
            collaborations, so a good editor in Adama is as visible as one in
            Addis.
          </p>
          <div className="flex flex-wrap gap-3">
            <Badge variant="blue">Semantic matching</Badge>
            <Badge variant="orange">Verified shipped collabs</Badge>
            <Badge variant="green">Low-bandwidth ready</Badge>
          </div>
        </div>

        <div className="grid flex-1 gap-5 sm:grid-cols-2">
          {whyBumpoFeatures.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-2 rounded-[20px] border border-white/80 bg-white p-5 shadow-glass"
            >
              <IconBox icon={feature.icon} tone={feature.tone} />
              <h3 className="text-h4">{feature.title}</h3>
              <p className="text-small text-muted">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
