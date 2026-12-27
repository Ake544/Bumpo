import { cn } from '@/lib/cn';

import { landingStats } from '../data';

const valueToneClasses = {
  blue: 'text-blue',
  orange: 'text-orange-text',
  ink: 'text-ink',
} as const;

export function StatStrip() {
  return (
    <section className="container-page pb-6 pt-[72px]">
      <div className="grid gap-5 md:grid-cols-3">
        {landingStats.map((stat) => (
          <div
            key={stat.value}
            className="flex flex-col gap-2 rounded-lg border border-line bg-white p-5"
          >
            <span
              className={cn(
                'text-[40px] font-extrabold leading-none tracking-[-0.03em]',
                valueToneClasses[stat.tone]
              )}
            >
              {stat.value}
            </span>
            <span className="text-muted">{stat.description}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
