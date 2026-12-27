import { FinalCtaSection } from './components/FinalCtaSection';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { LandingFooter } from './components/LandingFooter';
import { PodTypesSection } from './components/PodTypesSection';
import { StatStrip } from './components/StatStrip';
import { TrustSafetySection } from './components/TrustSafetySection';
import { WhyBumpoSection } from './components/WhyBumpoSection';

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background text-ink">
      <HeroSection />
      <StatStrip />
      <HowItWorksSection />
      <WhyBumpoSection />
      <PodTypesSection />
      <TrustSafetySection />
      <FinalCtaSection />
      <LandingFooter />
    </main>
  );
}
